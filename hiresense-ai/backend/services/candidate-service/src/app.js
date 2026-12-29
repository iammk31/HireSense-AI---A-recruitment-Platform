import express from 'express';
import {
  createLogger,
  correlationIdMiddleware,
  verifyInternalSecret,
  createErrorHandler,
} from '@hiresense/backend-shared';
import { env } from './config/env.js';
import candidateRoutes from './routes/candidate.routes.js';

export function createCandidateApp() {
  const logger = createLogger(env.SERVICE_NAME, env.LOG_LEVEL);
  const app = express();

  app.use(express.json({ limit: '2mb' }));
  app.use(correlationIdMiddleware);

  app.get('/health', (_req, res) => {
    res.json({ success: true, service: env.SERVICE_NAME, status: 'ok' });
  });

  app.use('/api/v1/candidates', verifyInternalSecret(env.INTERNAL_SERVICE_SECRET), candidateRoutes);
  app.use(createErrorHandler(logger));

  return { app, logger };
}
