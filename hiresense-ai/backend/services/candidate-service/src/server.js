import { env } from './config/env.js';
import { createCandidateApp } from './app.js';

const { app, logger } = createCandidateApp();

if (process.env.NODE_ENV !== 'test') {
  app.listen(env.PORT, () => logger.info({ port: env.PORT }, 'Candidate Service listening'));
}

export default app;
