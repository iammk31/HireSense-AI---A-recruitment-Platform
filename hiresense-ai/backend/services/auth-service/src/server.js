import { env } from './config/env.js';
import { createAuthApp } from './app.js';

const { app, logger } = createAuthApp();

if (process.env.NODE_ENV !== 'test') {
  app.listen(env.PORT, () => logger.info({ port: env.PORT }, 'Auth Service listening'));
}

export default app;
