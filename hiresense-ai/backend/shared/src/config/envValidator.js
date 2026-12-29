import { z } from 'zod';

/**
 * Ensures a PostgreSQL connection URL targets a specific isolated schema (?schema=<name>).
 */
export function withPostgresSchema(databaseUrl, schemaName) {
  if (!databaseUrl || !schemaName) return databaseUrl;
  try {
    const parsed = new URL(databaseUrl);
    parsed.searchParams.set('schema', schemaName);
    return parsed.toString();
  } catch {
    const cleaned = databaseUrl.replace(/([?&])schema=[^&]*/g, '');
    const sep = cleaned.includes('?') ? '&' : '?';
    return `${cleaned}${sep}schema=${schemaName}`;
  }
}

/**
 * Validates process.env against a Zod schema with optional service-specific port & schema resolution
 * so one unified backend/.env and one unified ai/.env can power all services cleanly.
 */
export function validateEnv(schema, serviceName = 'service', options = {}) {
  const { portKey, defaultPort, pgSchema } = options;

  const merged = {
    ...process.env,
    SERVICE_NAME: process.env.SERVICE_NAME || serviceName,
    ...(portKey || defaultPort
      ? { PORT: process.env[portKey] || process.env.PORT || defaultPort }
      : {}),
    ...(pgSchema && process.env.DATABASE_URL
      ? { DATABASE_URL: withPostgresSchema(process.env.DATABASE_URL, pgSchema) }
      : {}),
  };

  const parsed = schema.safeParse(merged);
  if (!parsed.success) {
    const formatted = parsed.error.issues
      .map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`)
      .join('\n');
    throw new Error(`[${serviceName}] Invalid environment configuration:\n${formatted}`);
  }
  return parsed.data;
}

export const baseServiceEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive(),
  SERVICE_NAME: z.string().min(1),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  REDIS_URL: z.string().min(1, 'REDIS_URL is required'),
  INTERNAL_SERVICE_SECRET: z.string().min(16, 'INTERNAL_SERVICE_SECRET must be at least 16 characters'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
});
