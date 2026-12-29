import dotenv from 'dotenv';
import { z } from 'zod';
import { validateEnv, baseServiceEnvSchema } from '@hiresense/backend-shared';

dotenv.config({ path: new URL('../../../../.env', import.meta.url) });

const notificationEnvSchema = baseServiceEnvSchema.extend({
  PORT: z.coerce.number().int().positive().default(5008),
  SERVICE_NAME: z.string().default('notification-service'),
  JWT_ACCESS_SECRET: z.string().min(16),
  CORS_ORIGIN: z.string().default('http://localhost:5173'),
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().int().positive().default(587),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  EMAIL_FROM: z.string().default('HireSense AI <noreply@hiresense.ai>'),
});

export const env = validateEnv(notificationEnvSchema, 'notification-service', {
  portKey: 'NOTIFICATION_SERVICE_PORT',
  defaultPort: 5008,
  pgSchema: 'notification_schema',
});
