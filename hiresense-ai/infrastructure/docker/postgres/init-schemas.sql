-- Initialize pgvector extension and isolated microservice schemas
-- Run once on your Neon PostgreSQL database (or automatically via local Docker Postgres)

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS vector;

CREATE SCHEMA IF NOT EXISTS auth_schema;
CREATE SCHEMA IF NOT EXISTS company_schema;
CREATE SCHEMA IF NOT EXISTS job_schema;
CREATE SCHEMA IF NOT EXISTS candidate_schema;
CREATE SCHEMA IF NOT EXISTS ai_resume_schema;
CREATE SCHEMA IF NOT EXISTS ai_interview_schema;
CREATE SCHEMA IF NOT EXISTS analytics_schema;
CREATE SCHEMA IF NOT EXISTS notification_schema;
