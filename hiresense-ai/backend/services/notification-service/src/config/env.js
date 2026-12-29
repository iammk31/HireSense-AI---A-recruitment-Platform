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
  SMTP_SECURE: z.string().optional().default('false'),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  SMTP_FROM_EMAIL: z.string().optional(),
  SMTP_FROM_NAME: z.string().optional(),
  EMAIL_FROM: z.string().optional(),
  AI_INTERVIEW_SERVICE_URL: z.string().url().default('http://localhost:5006'),
});

const rawEnv = validateEnv(notificationEnvSchema, 'notification-service', {
  portKey: 'NOTIFICATION_SERVICE_PORT',
  defaultPort: 5008,
  pgSchema: 'notification_schema',
});

const resolvedHost = rawEnv.SMTP_HOST || (rawEnv.SMTP_USER ? 'smtp.gmail.com' : '');
const fromEmail = rawEnv.SMTP_FROM_EMAIL || rawEnv.SMTP_USER || 'noreply@hiresense.ai';
const fromName = rawEnv.SMTP_FROM_NAME || 'HireSense AI';
const resolvedFrom = rawEnv.EMAIL_FROM || `"${fromName}" <${fromEmail}>`;

export const env = {
  ...rawEnv,
  SMTP_HOST: resolvedHost,
  SMTP_SECURE_BOOL: rawEnv.SMTP_SECURE === 'true' || rawEnv.SMTP_PORT === 465,
  EMAIL_FROM: resolvedFrom,
};
