import { env } from './config/env.js';
import { createJobApp } from './app.js';

const { app, logger } = createJobApp();

if (process.env.NODE_ENV !== 'test') {
  app.listen(env.PORT, () => logger.info({ port: env.PORT }, 'Job Service listening'));
}

export default app;
