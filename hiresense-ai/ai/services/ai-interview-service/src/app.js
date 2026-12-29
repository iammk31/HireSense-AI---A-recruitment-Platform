import express from 'express';
import {
  createLogger,
  correlationIdMiddleware,
  verifyInternalSecret,
  createErrorHandler,
} from '@hiresense/backend-shared';
import { env } from './config/env.js';
import interviewAiRoutes from './routes/interviewAi.routes.js';

export function createAiInterviewApp() {
  const logger = createLogger(env.SERVICE_NAME, env.LOG_LEVEL);
  const app = express();

  app.use(express.json({ limit: '2mb' }));
  app.use(correlationIdMiddleware);

  app.get('/health', (_req, res) => {
    res.json({ success: true, service: env.SERVICE_NAME, status: 'ok', provider: 'grok' });
  });

  app.use('/api/v1/ai/interviews', verifyInternalSecret(env.INTERNAL_SERVICE_SECRET), interviewAiRoutes);
  app.use(createErrorHandler(logger));

  return { app, logger };
}
