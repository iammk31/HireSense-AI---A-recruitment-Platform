# HireSense AI — Complete Tech Stack & Interview Preparation Guide

> Enterprise AI Recruitment, Talent Intelligence, Coding Assessment & Video Interview Platform

---

## 1. High-Level Architecture

HireSense AI is built as an **npm workspaces monorepo** running **11 containerized services** orchestrated via `docker-compose.yml` on a shared `node:22-alpine` runtime and `hiresense-net` bridge network:

| Layer | Service | Port | Responsibility |
| --- | --- | --- | --- |
| **Frontend** | `hiresense-frontend` | `5173` | React + Vite SPA (Admin/HR Suite, Candidate Portal, Coding IDE, WebRTC Room) |
| **Edge** | `api-gateway` | `5000` | JWT Auth, RBAC, Redis Rate Limiting, Swagger Docs, HTTP Proxy |
| **Backend** | `auth-service` | `5001` | Registration, Login, JWT + Rotating Refresh Tokens, Sessions, Password Reset |
| **Backend** | `company-service` | `5002` | Multi-tenant Company Workspaces, Team Roles, Invitations, Settings |
| **Backend** | `job-service` | `5003` | JD Management, Skills/Requirements, Candidate Portal JD Feed, Job Embedding Queue |
| **Backend** | `candidate-service` | `5004` | Candidate Profiles, Portal Profiles, Resume Upload (Magic Bytes), Applications |
| **Backend** | `analytics-service` | `5007` | Cross-service KPIs, Pipeline Funnel, Job Performance, AI Metrics |
| **Backend** | `notification-service` | `5008` | Socket.IO Server (Notifications + WebRTC Signaling), Redis Pub/Sub Subscriber, Nodemailer SMTP |
| **AI** | `ai-resume-service` | `5005` | OCR + Document Parsing, BullMQ Workers, `pgvector` Embeddings, RAG Q&A, JD Generation |
| **AI** | `ai-interview-service` | `5006` | AI MCQ/Coding Test Generation, 12-Language Compiler, Video Interview Rooms & Recordings |
| **Infra** | `redis` (`redis:7-alpine`) | `6379` | BullMQ Job Queues, Pub/Sub Domain Events, Rate Limit Store, Socket.IO Adapter |
| **Database** | **Neon Serverless PostgreSQL** | TLS | Single Postgres cluster with **8 isolated schemas** + `pgvector` extension |

### Database-per-Service Schema Isolation
Initialized in `infrastructure/docker/postgres/init-schemas.sql` and scoped per service via `withPostgresSchema()` in `backend/shared/src/config/envValidator.js`:
- `auth_schema`
- `company_schema`
- `job_schema`
- `candidate_schema`
- `ai_resume_schema` (includes `public.vector(1536)` for `pgvector`)
- `ai_interview_schema`
- `analytics_schema`
- `notification_schema`

---

## 2. Frontend Tech Stack (`frontend/`)

- **Framework & Build**:
  - **React `18.3.1`** & **React DOM `18.3.1`**
  - **Vite `6.0.11`** (`@vitejs/plugin-react ^4.3.4`) with ES Modules (`"type": "module"`)
- **Styling & Icons**:
  - **Tailwind CSS `3.4.17`**, **PostCSS `8.4.49`**, **Autoprefixer `10.4.20`**
  - **Lucide React `0.474.0`** for consistent UI iconography
  - Custom CSS keyframe aurora animations in `frontend/src/index.css`
- **Routing & Role-Based Access Control**:
  - **React Router DOM `7.1.5`**
  - Unified auth (`ADMIN`, `RECRUITER`, `CANDIDATE`) with `ProtectedRoute.jsx` enforcing separate portals:
    - **HR / Admin Suite**: `/`, `/jobs`, `/jobs/new`, `/candidates`, `/resume-screening`, `/assessments`, `/video-interviews`, `/ai-interviews`, `/analytics`, `/team`, `/settings`
    - **Candidate Portal**: `/candidate/jobs` (Open JDs — excludes already-applied JDs), `/candidate/applications` (Applied JDs + direct test launch), `/candidate/tests` & `/candidate/tests/:assessmentId` (MCQ + Multi-Language Compiler IDE), `/candidate/resume`, `/candidate/profile`
    - **Shared Video Interview Room**: `/interview-room/:roomCode` (email-gated WebRTC room)
- **Server State & HTTP Client**:
  - **TanStack React Query `5.64.1`** for query caching, background polling (OCR parsing status & pending tests), and automatic refetching
  - **Axios `1.7.9`** (`frontend/src/api/axiosClient.js`) with Bearer token injection and an automatic **401 Refresh Token rotation** interceptor (deduplicated via a shared `refreshPromise`)
- **Forms & Validation**:
  - **React Hook Form `7.54.2`**, **Zod `3.24.1`**, **`@hookform/resolvers` `3.9.1`**
- **Charts**:
  - **Recharts `2.15.0`**
- **Real-Time WebSockets, WebRTC & Media Recording**:
  - **Socket.IO Client `4.8.1`** (notifications + WebRTC signaling)
  - **WebRTC (`RTCPeerConnection` mesh)** + `navigator.mediaDevices.getUserMedia` / `getDisplayMedia` (up to 10 participants, STUN servers, screen sharing, in-call chat)
  - **Composite Video + Voice Recorder**: Combines all active `<video>` tiles onto an HTML5 `<canvas>` (`captureStream`) and mixes all local + remote audio tracks via the **Web Audio API** (`AudioContext` + `createMediaStreamDestination`) into `MediaRecorder` (`video/webm`) for upload to the HR Portal.

---

## 3. Backend Tech Stack (`backend/`)

### Core Shared Libraries (`backend/shared/` — `@hiresense/backend-shared`)
- **Node.js `22`** + **Express `4.21.2`**
- **Prisma `6.3.1`** (`@prisma/client`)
- **Zod `3.24.1`** (request body/query/params & environment validation)
- **Pino `9.6.0`** (structured JSON logging + `x-correlation-id` tracing)
- **BullMQ `5.34.0`** + **IORedis `5.4.2`** (async queues with exponential backoff retries & Redis Pub/Sub event bus)

### API Gateway (`backend/api-gateway/`, Port `5000`)
- **`express-http-proxy` `2.1.1`**: Proxies `/api/v1/*` to backend & AI microservices, including raw multipart streaming for resume uploads and `.webm` video recording uploads (up to 210 MB).
- **Security**:
  - **Helmet `8.0.0`** (HTTP security headers)
  - **CORS `2.8.5`**
  - **`express-rate-limit` `7.5.0`** + **`rate-limit-redis` `4.2.0`**
  - **JWT (`jsonwebtoken` `9.0.2`)**: Validates Bearer tokens (and `?token=` on `/stream` media playback), enforces `CANDIDATE` vs Staff RBAC at the gateway, and injects signed internal headers (`x-internal-secret`, `x-user-id`, `x-company-id`, `x-user-role`, `x-user-email`) verified via `crypto.timingSafeEqual` in downstream services.
- **API Documentation**: **`swagger-jsdoc` `6.2.8`** + **`swagger-ui-express` `5.0.1`** (`/api-docs`).

### Backend Microservices
1. **`auth-service` (`5001`)**:
   - **`bcryptjs` `2.4.3`** password hashing
   - **`jsonwebtoken` `9.0.2`** short-lived access tokens + SHA-256 hashed rotating refresh tokens with **token-family reuse detection**
   - Supports `SUPER_ADMIN`, `COMPANY_ADMIN`, `RECRUITER`, `INTERVIEWER`, and `CANDIDATE` roles
2. **`company-service` (`5002`)**:
   - Multi-tenant company workspaces, team membership/role management, SHA-256 hashed team invitations, and company settings
3. **`job-service` (`5003`)**:
   - JD CRUD (`skills`, weighted `requirements`, `salaryRange`, `employmentType`, `workMode`, `min/maxExperienceYears`)
   - Candidate Portal published-JD feed (`GET /portal`, `GET /portal/:jobId`) enriched with company metadata
   - Publishes `JOB_EMBED` jobs to BullMQ and `job.published` domain events
4. **`candidate-service` (`5004`)**:
   - **Multer `1.4.5-lts.1`** + **`file-type` `20.0.0`** binary magic-byte verification (PDF, DOCX, DOC, PNG, JPG, WEBP)
   - Multi-adapter storage (`LOCAL`, **AWS S3** `@aws-sdk/client-s3` + `@aws-sdk/s3-request-presigner`, **Cloudinary `2.5.1`**)
   - `CandidatePortalProfile` (portal resume + OCR state) and company-scoped `Candidate`, `Resume`, `Application`, `ApplicationStatusHistory`, and `CandidateActivity`
5. **`analytics-service` (`5007`)**:
   - Aggregates real-time metrics across `job-service`, `candidate-service`, `ai-resume-service`, and `ai-interview-service`
6. **`notification-service` (`5008`)**:
   - **Socket.IO `4.8.1`** + **`@socket.io/redis-adapter` `8.3.0`** for real-time notifications and WebRTC signaling (`video:join`, `video:offer`, `video:answer`, `video:ice-candidate`, `video:chat`, `video:recording-status`)
   - **Nodemailer `6.10.0`** SMTP email engine (reads `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM_EMAIL`, `SMTP_FROM_NAME`) with `EmailLog` tracking

---

## 4. AI, OCR, RAG & Compiler Stack (`ai/`)

### Shared AI Layer (`ai/shared/` — `@hiresense/ai-shared`)
- **LLM Client**: **OpenAI SDK `4.83.0`** (alongside **`@langchain/core` `0.3.36`** and **`@langchain/openai` `0.4.2`**) pointed at Groq's OpenAI-compatible inference endpoint (`OPENAI_URL=https://api.groq.com/openai/v1/chat/completions`, `OPENAI_MODEL=openai/gpt-oss-120b`).
- **Structured Outputs (`generateStructuredJson`)**: Requests `response_format: { type: 'json_object' }` with automatic fallback and strict **Zod** schema validation.
- **Prompt Injection Defense (`promptGuard.js`)**: Wraps untrusted resume text, candidate answers, and source code in explicit boundary tags (`wrapUntrustedContent`) plus system-level anti-injection instructions.
- **Document Parsing & OCR Pipeline (`documentParser.js`)**:
  - **Digital PDFs**: **`pdf-parse` `1.1.1`**
  - **DOCX / DOC**: **`mammoth` `1.8.0`**
  - **Scanned PDFs & Images (`PNG`, `JPG`, `WEBP`)**: **`poppler-utils` (`pdftoppm`)** converts PDF pages to PNG, then **`tesseract-ocr` (`5.5.5`)** native CLI (with **`tesseract.js`** WASM fallback) extracts text via OCR.

### `ai-resume-service` (`5005`)
- **Async Processing**: BullMQ workers (`RESUME_PROCESS`, `JOB_EMBED`) with idempotency keys (`resumeId:jobId:checksumSha256`) and shared `uploads_data` volume + internal HTTP file fallback.
- **Vector Embeddings & `pgvector` Similarity**:
  - Stores 1536-dimensional embeddings (`public.vector(1536)`) in `ai_resume_schema.resume_embeddings` and `job_embeddings`.
  - Uses OpenAI `/v1/embeddings` when configured, or deterministic **1536-dim SHA-256 unigram + bigram feature hashing** (`buildLocalSemanticVector`) when `EMBEDDING_PROVIDER=local` or using Groq.
  - Computes cosine similarity via PostgreSQL `pgvector` operator `<=>`.
- **Hybrid Candidate Match Scoring**: Weighted formula combining `50%` skill match (with weights) + `25%` experience match + `25%` `pgvector` semantic similarity, plus AI-generated explainable evidence snippets.
- **Grounded Resume RAG Q&A**: Retrieves top-K relevant resume chunks via `pgvector` cosine distance and answers HR questions strictly grounded in the resume with chunk citations.

### `ai-interview-service` (`5006`)
- **AI Interview & Assessment Generation**:
  - Generates tailored **MCQ** (4 options, correct answer index, explanation) + **Coding** problems (stdin/stdout specification, constraints, sample & hidden test cases) from any JD + candidate resume analysis.
  - Auto-grades MCQ selections, runs all coding submissions against sample + hidden test cases, and generates AI code reviews & rubric-based interview reports.
- **Sandboxed 12-Language Compiler Engine (`compiler.service.js`)**:
  - Runs each submission in an isolated `os.tmpdir()` directory with a **20s compile timeout**, **5s execution timeout**, and **64KB output cap**:
    1. **JavaScript** (`node` 22)
    2. **TypeScript** (`tsc` + `@types/node` -> `node`)
    3. **Python 3** (`python3`)
    4. **C** (`gcc -O2 -lm`)
    5. **C++** (`g++ -std=c++17 -O2`)
    6. **Java** (`openjdk17` `javac` + `java`)
    7. **Go** (`go build`)
    8. **Rust** (`rustc -O`)
    9. **PHP** (`php84`)
    10. **Ruby** (`ruby`)
    11. **Bash** (`bash`)
    12. **SQL** (`sqlite3`)
- **Live Video Rooms & Recordings**:
  - Email-whitelisted rooms (`maxParticipants <= 10`), SMTP invite tracking, **Multer** `.webm` upload (up to 200 MB), and HTTP `206` Range video streaming.

---

## 5. Key Interview Q&A Talking Points

1. **Why use an API Gateway + Internal Service Secret instead of verifying JWT in every microservice?**
   - Centralizes JWT verification, RBAC boundaries, and Redis-backed rate limiting at a single edge (`api-gateway`), while internal services verify `x-internal-secret` with `crypto.timingSafeEqual` and read trusted `x-user-*` headers.
2. **Why schema-per-service on one PostgreSQL instance instead of 8 separate databases?**
   - Gives strict logical data isolation (each service has its own Prisma schema and client) without the cost/latency of managing 8 separate database clusters, while leveraging Neon's serverless Postgres + `pgvector` in `ai_resume_schema`.
3. **Why BullMQ + Redis for Resume OCR & Matching?**
   - OCR (`pdftoppm` + `tesseract`), LLM structured extraction, and vector embedding take several seconds. Offloading to BullMQ with idempotency keys prevents HTTP timeouts, enables exponential-backoff retries, and pushes real-time completion updates via Redis Pub/Sub -> Socket.IO.
4. **How do you prevent LLM hallucinations and prompt injection?**
   - Untrusted resume text, candidate answers, and code are wrapped with boundary delimiters (`promptGuard.js`), all outputs are constrained by JSON mode + Zod validation (`generateStructuredJson`), and RAG Q&A forces chunk citations from `pgvector`.
5. **How does multi-party video calling & recording work without a heavy media server?**
   - Uses a WebRTC `RTCPeerConnection` mesh coordinated over Socket.IO (ideal for panels capped at 10 participants), and composites all video feeds onto an HTML5 `<canvas>` + mixes all audio tracks via Web Audio API into a single `.webm` `MediaRecorder` stream.
