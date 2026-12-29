import dotenv from 'dotenv';
import { z } from 'zod';
import { validateEnv, baseServiceEnvSchema } from '@hiresense/backend-shared';

dotenv.config({ path: new URL('../../../../.env', import.meta.url) });

const authEnvSchema = baseServiceEnvSchema.extend({
  PORT: z.coerce.number().int().positive().default(5001),
  SERVICE_NAME: z.string().default('auth-service'),
  JWT_ACCESS_SECRET: z.string().min(16),
  JWT_REFRESH_SECRET: z.string().min(16),
  JWT_ACCESS_EXPIRES_IN: z.string().default('15m'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
  BCRYPT_SALT_ROUNDS: z.coerce.number().int().min(10).max(15).default(12),
  FRONTEND_URL: z.string().url().default('http://localhost:5173'),
});

export const env = validateEnv(authEnvSchema, 'auth-service', {
  portKey: 'AUTH_SERVICE_PORT',
  defaultPort: 5001,
  pgSchema: 'auth_schema',
});
