import dotenv from 'dotenv';
import { z } from 'zod';
import { validateEnv } from '@hiresense/backend-shared';
import { createAiEnvSchema } from '@hiresense/ai-shared';

dotenv.config({ path: new URL('../../../../.env', import.meta.url) });

const aiResumeEnvSchema = createAiEnvSchema({
  PORT: z.coerce.number().int().positive().default(5005),
  SERVICE_NAME: z.string().default('ai-resume-service'),
  STORAGE_PROVIDER: z.enum(['local', 's3', 'cloudinary']).default('local'),
  LOCAL_UPLOAD_DIR: z.string().default('../backend/services/candidate-service/uploads'),
  AWS_REGION: z.string().optional(),
  AWS_ACCESS_KEY_ID: z.string().optional(),
  AWS_SECRET_ACCESS_KEY: z.string().optional(),
  AWS_S3_BUCKET: z.string().optional(),
  JOB_SERVICE_URL: z.string().url().default('http://localhost:5003'),
  CANDIDATE_SERVICE_URL: z.string().url().default('http://localhost:5004'),
});

export const env = validateEnv(aiResumeEnvSchema, 'ai-resume-service', {
  portKey: 'AI_RESUME_SERVICE_PORT',
  defaultPort: 5005,
  pgSchema: 'ai_resume_schema',
});
