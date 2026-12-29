import { env } from './config/env.js';
import { createAnalyticsApp } from './app.js';

const { app, logger } = createAnalyticsApp();

if (process.env.NODE_ENV !== 'test') {
  app.listen(env.PORT, () => logger.info({ port: env.PORT }, 'Analytics Service listening'));
}

export default app;
