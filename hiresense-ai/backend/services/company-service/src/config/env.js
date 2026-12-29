import dotenv from 'dotenv';
import { z } from 'zod';
import { validateEnv, baseServiceEnvSchema } from '@hiresense/backend-shared';

dotenv.config({ path: new URL('../../../../.env', import.meta.url) });

const companyEnvSchema = baseServiceEnvSchema.extend({
  PORT: z.coerce.number().int().positive().default(5002),
  SERVICE_NAME: z.string().default('company-service'),
  AUTH_SERVICE_URL: z.string().url().default('http://localhost:5001'),
  FRONTEND_URL: z.string().url().default('http://localhost:5173'),
});

export const env = validateEnv(companyEnvSchema, 'company-service', {
  portKey: 'COMPANY_SERVICE_PORT',
  defaultPort: 5002,
  pgSchema: 'company_schema',
});
