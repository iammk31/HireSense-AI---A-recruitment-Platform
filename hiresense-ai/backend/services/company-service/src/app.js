import express from 'express';
import {
  createLogger,
  correlationIdMiddleware,
  verifyInternalSecret,
  createErrorHandler,
} from '@hiresense/backend-shared';
import { env } from './config/env.js';
import companyRoutes from './routes/company.routes.js';

export function createCompanyApp() {
  const logger = createLogger(env.SERVICE_NAME, env.LOG_LEVEL);
  const app = express();

  app.use(express.json({ limit: '1mb' }));
  app.use(correlationIdMiddleware);

  app.get('/health', (_req, res) => {
    res.json({ success: true, service: env.SERVICE_NAME, status: 'ok' });
  });

  app.use('/api/v1/companies', verifyInternalSecret(env.INTERNAL_SERVICE_SECRET), companyRoutes);
  app.use(createErrorHandler(logger));

  return { app, logger };
}
