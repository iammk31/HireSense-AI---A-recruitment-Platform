# HireSense AI — Database Ownership & Isolation

Each microservice connects to Neon Serverless PostgreSQL using its own `DATABASE_URL` scoped to an isolated PostgreSQL schema (`?schema=<service_schema>`) and compiles an independent Prisma Client into `src/generated/prisma/`.

| Service | Schema | Tables |
| :--- | :--- | :--- |
| `auth-service` | `auth_schema` | `users`, `refresh_tokens`, `password_reset_tokens`, `user_sessions` |
| `company-service` | `company_schema` | `companies`, `company_members`, `invitations`, `company_settings` |
| `job-service` | `job_schema` | `jobs`, `job_skills`, `job_requirements` |
| `candidate-service` | `candidate_schema` | `candidates`, `resumes`, `applications`, `application_status_history`, `candidate_activity` |
| `ai-resume-service` | `ai_resume_schema` | `ai_processing_jobs`, `resume_analysis`, `extracted_skills`, `resume_embeddings` (`pgvector`), `job_embeddings` (`pgvector`), `job_match_results` |
| `ai-interview-service` | `ai_interview_schema` | `interviews`, `interview_questions`, `interview_answers`, `interview_evaluations`, `interview_reports` |
| `analytics-service` | `analytics_schema` | `analytics_snapshots`, `report_metadata` |
| `notification-service` | `notification_schema` | `notifications`, `email_logs` |
