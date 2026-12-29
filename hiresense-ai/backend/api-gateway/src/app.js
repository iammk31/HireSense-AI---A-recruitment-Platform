import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import {
  createLogger,
  correlationIdMiddleware,
  createErrorHandler,
  ApiError,
} from '@hiresense/backend-shared';
import { env } from './config/env.js';
import { SERVICE_REGISTRY } from './config/serviceRegistry.js';
import { mountSwagger } from './config/swagger.js';
import { jwtAuthMiddleware } from './middleware/auth.js';
import { createRateLimiter } from './middleware/rateLimiter.js';
import { mountServiceProxies } from './routes/proxyRoutes.js';

export function createGatewayApp() {
  const logger = createLogger(env.SERVICE_NAME, env.LOG_LEVEL);
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.CORS_ORIGIN.split(',').map((o) => o.trim()),
      credentials: true,
    })
  );
  app.use(correlationIdMiddleware);
  app.use(createRateLimiter(logger));

  app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      logger.info(
        {
          method: req.method,
          path: req.originalUrl,
          statusCode: res.statusCode,
          durationMs: Date.now() - start,
          correlationId: req.correlationId,
        },
        'Gateway request'
      );
    });
    next();
  });

  app.get('/health', (_req, res) => {
    res.json({
      success: true,
      service: env.SERVICE_NAME,
      status: 'ok',
      routesMapped: SERVICE_REGISTRY.map((s) => ({
        key: s.key,
        prefix: s.prefix,
        target: s.target,
        layer: s.layer,
      })),
    });
  });

  mountSwagger(app);
  app.use(jwtAuthMiddleware);
  mountServiceProxies(app, logger);

  app.use((_req, _res, next) => {
    next(new ApiError(404, 'Route not found on API Gateway', 'NOT_FOUND'));
  });

  app.use(createErrorHandler(logger));
  return { app, logger };
}
