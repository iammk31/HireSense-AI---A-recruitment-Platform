# HireSense AI — Enterprise AI Recruitment & Talent Intelligence Platform

HireSense AI is a multi-tenant, microservices-based AI recruitment SaaS platform built with separated **Frontend (`frontend/`)**, **Backend (`backend/`)**, and **AI (`ai/`)** layers, backed by **Neon Serverless PostgreSQL (`pgvector`)**, **Redis + BullMQ**, **Socket.IO**, and **xAI Grok API**.

## Architecture Overview

- `frontend/` — React + Vite SPA with centralized `src/constants/apiConfig.js` mapped 1:1 to Gateway & service `.env` configs.
- `backend/` — API Gateway + 6 core microservices (`auth-service`, `company-service`, `job-service`, `candidate-service`, `analytics-service`, `notification-service`) + `backend/shared/`.
- `ai/` — Dedicated AI microservices (`ai-resume-service`, `ai-interview-service`) + `ai/shared/` (xAI Grok client, embedding client, PDF/DOCX parser, prompt-injection guard, BullMQ worker factory).
- `infrastructure/` — Docker, Redis, and Neon/PostgreSQL schema initialization scripts (`pgvector` + 8 isolated schemas).

## Quick Infrastructure Start (Phase 2)

1. Initialize schemas and `pgvector` on your Neon database using `infrastructure/docker/postgres/init-schemas.sql` (or start local Docker Postgres with `--profile local-db`).
2. Start Redis:
   ```bash
   docker compose up -d redis
   ```
3. Copy `.env.example` to `.env` inside `frontend/`, `backend/api-gateway/`, `backend/services/*`, and `ai/services/*`.
4. Install workspace dependencies and generate all 8 isolated Prisma clients:
   ```bash
   npm install
   npm run prisma:generate:all
   ```
