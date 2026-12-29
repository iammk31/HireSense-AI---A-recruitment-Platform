import { env } from './config/env.js';
import { createNotificationApp } from './app.js';

const { httpServer, logger } = createNotificationApp();

if (process.env.NODE_ENV !== 'test') {
  httpServer.listen(env.PORT, () => logger.info({ port: env.PORT }, 'Notification Service (REST + Socket.IO) listening'));
}

export default httpServer;
