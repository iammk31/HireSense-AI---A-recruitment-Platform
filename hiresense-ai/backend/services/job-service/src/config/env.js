import dotenv from 'dotenv';
import { z } from 'zod';
import { validateEnv, baseServiceEnvSchema } from '@hiresense/backend-shared';

dotenv.config({ path: new URL('../../../../.env', import.meta.url) });

const jobEnvSchema = baseServiceEnvSchema.extend({
  PORT: z.coerce.number().int().positive().default(5003),
  SERVICE_NAME: z.string().default('job-service'),
  AI_RESUME_SERVICE_URL: z.string().url().default('http://localhost:5005'),
  COMPANY_SERVICE_URL: z.string().url().default('http://localhost:5002'),
});

export const env = validateEnv(jobEnvSchema, 'job-service', {
  portKey: 'JOB_SERVICE_PORT',
  defaultPort: 5003,
  pgSchema: 'job_schema',
});
