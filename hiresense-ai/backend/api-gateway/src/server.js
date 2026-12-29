import { env } from './config/env.js';
import { createGatewayApp } from './app.js';

const { app, logger } = createGatewayApp();

if (process.env.NODE_ENV !== 'test') {
  app.listen(env.PORT, () => {
    logger.info({ port: env.PORT }, 'HireSense API Gateway listening');
  });
}

export default app;
