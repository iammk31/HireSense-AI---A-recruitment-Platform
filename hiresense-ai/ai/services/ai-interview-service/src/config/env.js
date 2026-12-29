import dotenv from 'dotenv';
import { z } from 'zod';
import { validateEnv } from '@hiresense/backend-shared';
import { createAiEnvSchema } from '@hiresense/ai-shared';

dotenv.config({ path: new URL('../../../../.env', import.meta.url) });

const aiInterviewEnvSchema = createAiEnvSchema({
  PORT: z.coerce.number().int().positive().default(5006),
  SERVICE_NAME: z.string().default('ai-interview-service'),
  JOB_SERVICE_URL: z.string().url().default('http://localhost:5003'),
  CANDIDATE_SERVICE_URL: z.string().url().default('http://localhost:5004'),
  AI_RESUME_SERVICE_URL: z.string().url().default('http://localhost:5005'),
});

export const env = validateEnv(aiInterviewEnvSchema, 'ai-interview-service', {
  portKey: 'AI_INTERVIEW_SERVICE_PORT',
  defaultPort: 5006,
  pgSchema: 'ai_interview_schema',
});
