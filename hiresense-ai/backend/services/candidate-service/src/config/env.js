import dotenv from 'dotenv';
import { z } from 'zod';
import { validateEnv, baseServiceEnvSchema } from '@hiresense/backend-shared';

dotenv.config({ path: new URL('../../../../.env', import.meta.url) });

const candidateEnvSchema = baseServiceEnvSchema.extend({
  PORT: z.coerce.number().int().positive().default(5004),
  SERVICE_NAME: z.string().default('candidate-service'),
  STORAGE_PROVIDER: z.enum(['local', 's3', 'cloudinary']).default('local'),
  LOCAL_UPLOAD_DIR: z.string().default('./uploads'),
  MAX_RESUME_SIZE_MB: z.coerce.number().int().positive().default(5),
  JOB_SERVICE_URL: z.string().url().default('http://localhost:5003'),
  AWS_REGION: z.string().optional(),
  AWS_ACCESS_KEY_ID: z.string().optional(),
  AWS_SECRET_ACCESS_KEY: z.string().optional(),
  AWS_S3_BUCKET: z.string().optional(),
  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),
});

export const env = validateEnv(candidateEnvSchema, 'candidate-service', {
  portKey: 'CANDIDATE_SERVICE_PORT',
  defaultPort: 5004,
  pgSchema: 'candidate_schema',
});
