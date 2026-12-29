import dotenv from 'dotenv';
import { z } from 'zod';
import { validateEnv } from '@hiresense/backend-shared';
import { createAiEnvSchema } from '@hiresense/ai-shared';

dotenv.config({ path: new URL('../../../../.env', import.meta.url) });
dotenv.config({ path: new URL('../../../../../backend/.env', import.meta.url) });

const aiInterviewEnvSchema = createAiEnvSchema({
  PORT: z.coerce.number().int().positive().default(5006),
  SERVICE_NAME: z.string().default('ai-interview-service'),
  JOB_SERVICE_URL: z.string().url().default('http://localhost:5003'),
  CANDIDATE_SERVICE_URL: z.string().url().default('http://localhost:5004'),
  AI_RESUME_SERVICE_URL: z.string().url().default('http://localhost:5005'),
  NOTIFICATION_SERVICE_URL: z.string().url().default('http://localhost:5008'),
  FRONTEND_URL: z.string().url().default('http://localhost:5173'),
  LOCAL_UPLOAD_DIR: z.string().default('/app/uploads'),
  CLOUDINARY_CLOUD_NAME: z.string().optional().default(''),
  CLOUDINARY_API_KEY: z.string().optional().default(''),
  CLOUDINARY_API_SECRET: z.string().optional().default(''),
});

export const env = validateEnv(aiInterviewEnvSchema, 'ai-interview-service', {
  portKey: 'AI_INTERVIEW_SERVICE_PORT',
  defaultPort: 5006,
  pgSchema: 'ai_interview_schema',
});
