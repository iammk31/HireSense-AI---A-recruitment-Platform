import express from 'express';
import {
  createLogger,
  correlationIdMiddleware,
  verifyInternalSecret,
  createErrorHandler,
} from '@hiresense/backend-shared';
import { env } from './config/env.js';
import analyticsRoutes from './routes/analytics.routes.js';

export function createAnalyticsApp() {
  const logger = createLogger(env.SERVICE_NAME, env.LOG_LEVEL);
  const app = express();

  app.use(express.json({ limit: '1mb' }));
  app.use(correlationIdMiddleware);

  app.get('/health', (_req, res) => {
    res.json({ success: true, service: env.SERVICE_NAME, status: 'ok' });
  });

  app.use('/api/v1/analytics', verifyInternalSecret(env.INTERNAL_SERVICE_SECRET), analyticsRoutes);
  app.use(createErrorHandler(logger));

  return { app, logger };
}
