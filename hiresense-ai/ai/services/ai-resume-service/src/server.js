import { env } from './config/env.js';
import { createAiResumeApp } from './app.js';

const { app, logger } = createAiResumeApp();

if (process.env.NODE_ENV !== 'test') {
  app.listen(env.PORT, () => logger.info({ port: env.PORT }, 'AI Resume Service + BullMQ Workers listening'));
}

export default app;
