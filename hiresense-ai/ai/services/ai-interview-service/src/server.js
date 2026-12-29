import { env } from './config/env.js';
import { createAiInterviewApp } from './app.js';

const { app, logger } = createAiInterviewApp();

if (process.env.NODE_ENV !== 'test') {
  app.listen(env.PORT, () => logger.info({ port: env.PORT }, 'AI Interview Service listening'));
}

export default app;
