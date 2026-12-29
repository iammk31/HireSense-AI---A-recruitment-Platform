import express from 'express';
import {
  createLogger,
  correlationIdMiddleware,
  verifyInternalSecret,
  createErrorHandler,
} from '@hiresense/backend-shared';
import { env } from './config/env.js';
import resumeAiRoutes from './routes/resumeAi.routes.js';
import { startResumeWorkers } from './workers/resumeWorker.js';

export function createAiResumeApp() {
  const logger = createLogger(env.SERVICE_NAME, env.LOG_LEVEL);
  const app = express();

  app.use(express.json({ limit: '2mb' }));
  app.use(correlationIdMiddleware);

  app.get('/health', (_req, res) => {
    res.json({ success: true, service: env.SERVICE_NAME, status: 'ok', provider: 'grok' });
  });

  app.use('/api/v1/ai/resumes', verifyInternalSecret(env.INTERNAL_SERVICE_SECRET), resumeAiRoutes);
  app.use(createErrorHandler(logger));

  startResumeWorkers(logger);

  return { app, logger };
}
