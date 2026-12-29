import { env } from './config/env.js';
import { createCompanyApp } from './app.js';

const { app, logger } = createCompanyApp();

if (process.env.NODE_ENV !== 'test') {
  app.listen(env.PORT, () => logger.info({ port: env.PORT }, 'Company Service listening'));
}

export default app;
