import dotenv from 'dotenv';
import { z } from 'zod';
import { validateEnv } from '@hiresense/backend-shared';

dotenv.config({ path: new URL('../../../.env', import.meta.url) });

const gatewayEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(5000),
  SERVICE_NAME: z.string().default('api-gateway'),
  CORS_ORIGIN: z.string().default('http://localhost:5173'),
  REDIS_URL: z.string().min(1),
  JWT_ACCESS_SECRET: z.string().min(16),
  INTERNAL_SERVICE_SECRET: z.string().min(16),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(900000),
  RATE_LIMIT_MAX_REQUESTS: z.coerce.number().int().positive().default(300),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),

  API_PREFIX: z.string().default('/api/v1'),
  GATEWAY_AUTH_PREFIX: z.string().default('/auth'),
  GATEWAY_COMPANY_PREFIX: z.string().default('/companies'),
  GATEWAY_JOBS_PREFIX: z.string().default('/jobs'),
  GATEWAY_CANDIDATES_PREFIX: z.string().default('/candidates'),
  GATEWAY_AI_RESUME_PREFIX: z.string().default('/ai/resumes'),
  GATEWAY_AI_INTERVIEW_PREFIX: z.string().default('/ai/interviews'),
  GATEWAY_ANALYTICS_PREFIX: z.string().default('/analytics'),
  GATEWAY_NOTIFICATIONS_PREFIX: z.string().default('/notifications'),

  AUTH_SERVICE_URL: z.string().url(),
  COMPANY_SERVICE_URL: z.string().url(),
  JOB_SERVICE_URL: z.string().url(),
  CANDIDATE_SERVICE_URL: z.string().url(),
  AI_RESUME_SERVICE_URL: z.string().url(),
  AI_INTERVIEW_SERVICE_URL: z.string().url(),
  ANALYTICS_SERVICE_URL: z.string().url(),
  NOTIFICATION_SERVICE_URL: z.string().url(),
});

export const env = validateEnv(gatewayEnvSchema, 'api-gateway', {
  portKey: 'API_GATEWAY_PORT',
  defaultPort: 5000,
});
