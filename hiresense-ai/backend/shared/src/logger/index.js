import pino from 'pino';

/**
 * Creates a structured JSON logger bound to a service name.
 */
export function createLogger(serviceName, level = process.env.LOG_LEVEL || 'info') {
  return pino({
    name: serviceName,
    level,
    base: { service: serviceName },
    timestamp: pino.stdTimeFunctions.isoTime,
    redact: {
      paths: [
        'req.headers.authorization',
        'req.headers["x-internal-signature"]',
        'password',
        'passwordHash',
        'token',
        'refreshToken',
        'apiKey',
      ],
      censor: '[REDACTED]',
    },
  });
}
