import dotenv from 'dotenv';
import { z } from 'zod';
import { validateEnv, baseServiceEnvSchema } from '@hiresense/backend-shared';

dotenv.config({ path: new URL('../../../../.env', import.meta.url) });

const analyticsEnvSchema = baseServiceEnvSchema.extend({
  PORT: z.coerce.number().int().positive().default(5007),
  SERVICE_NAME: z.string().default('analytics-service'),
  COMPANY_SERVICE_URL: z.string().url().default('http://localhost:5002'),
  JOB_SERVICE_URL: z.string().url().default('http://localhost:5003'),
  CANDIDATE_SERVICE_URL: z.string().url().default('http://localhost:5004'),
  AI_RESUME_SERVICE_URL: z.string().url().default('http://localhost:5005'),
  AI_INTERVIEW_SERVICE_URL: z.string().url().default('http://localhost:5006'),
});

export const env = validateEnv(analyticsEnvSchema, 'analytics-service', {
  portKey: 'ANALYTICS_SERVICE_PORT',
  defaultPort: 5007,
  pgSchema: 'analytics_schema',
});
