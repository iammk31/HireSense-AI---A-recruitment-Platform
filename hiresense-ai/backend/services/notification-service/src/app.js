import http from 'node:http';
import express from 'express';
import {
  createLogger,
  correlationIdMiddleware,
  verifyInternalSecret,
  createErrorHandler,
} from '@hiresense/backend-shared';
import { env } from './config/env.js';
import notificationRoutes from './routes/notification.routes.js';
import { initSocketServer } from './services/socket.service.js';
import { startDomainEventSubscriber } from './events/domainEventSubscriber.js';

export function createNotificationApp() {
  const logger = createLogger(env.SERVICE_NAME, env.LOG_LEVEL);
  const app = express();
  const httpServer = http.createServer(app);

  app.use(express.json({ limit: '1mb' }));
  app.use(correlationIdMiddleware);

  app.get('/health', (_req, res) => {
    res.json({ success: true, service: env.SERVICE_NAME, status: 'ok' });
  });

  app.use('/api/v1/notifications', verifyInternalSecret(env.INTERNAL_SERVICE_SECRET), notificationRoutes);
  app.use(createErrorHandler(logger));

  const io = initSocketServer(httpServer, logger);
  startDomainEventSubscriber(io, logger);

  return { app, httpServer, io, logger };
}
