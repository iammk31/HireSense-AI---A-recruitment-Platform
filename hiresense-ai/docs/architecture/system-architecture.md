# HireSense AI — System Architecture

## 3-Tier Monorepo Structure

- **`frontend/`**: React + Vite SPA. Imports all endpoint definitions from `src/constants/apiConfig.js`, which maps directly to `VITE_API_GATEWAY_URL`.
- **`backend/`**:
  - `api-gateway/` (Port `5000`): Single entry point, JWT verification, Redis rate limiting, correlation ID injection, and reverse proxy mapped via `.env` (`*_SERVICE_URL`).
  - `services/auth-service` (`5001`): Auth, JWT rotation, RBAC (`auth_schema`).
  - `services/company-service` (`5002`): Multi-tenant company profile, members, invitations, settings (`company_schema`).
  - `services/job-service` (`5003`): Job CRUD, status lifecycle, skills & requirements (`job_schema`).
  - `services/candidate-service` (`5004`): Candidate profiles, PDF/DOCX uploads, application pipeline (`candidate_schema`).
  - `services/analytics-service` (`5007`): KPI snapshots and hiring funnel metrics (`analytics_schema`).
  - `services/notification-service` (`5008`): Socket.IO real-time notifications & transactional emails (`notification_schema`).
- **`ai/`**:
  - `shared/`: xAI Grok API client (`https://api.x.ai/v1`), embedding client, prompt-injection delimiters, PDF/DOCX parsers, BullMQ worker factory.
  - `services/ai-resume-service` (`5005`): BullMQ resume parsing worker, Grok JSON extraction, `pgvector` embeddings, semantic matching, RAG Q&A, AI JD generation (`ai_resume_schema`).
  - `services/ai-interview-service` (`5006`): AI interview question generation, 5-dimension rubric answer evaluation, interview reports (`ai_interview_schema`).
