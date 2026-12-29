import { Server } from 'socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import jwt from 'jsonwebtoken';
import { createRedisClient } from '@hiresense/backend-shared';
import { env } from '../config/env.js';

export function initSocketServer(httpServer, logger) {
  const io = new Server(httpServer, {
    cors: {
      origin: env.CORS_ORIGIN.split(',').map((o) => o.trim()),
      credentials: true,
    },
  });

  if (env.NODE_ENV !== 'test') {
    try {
      const pubClient = createRedisClient(env.REDIS_URL);
      const subClient = pubClient.duplicate();
      io.adapter(createAdapter(pubClient, subClient));
    } catch (err) {
      logger?.warn({ err: err.message }, 'Socket.IO Redis adapter fallback to memory');
    }
  }

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error('Authentication required'));
    try {
      const payload = jwt.verify(token, env.JWT_ACCESS_SECRET);
      socket.user = { userId: payload.sub, companyId: payload.companyId, role: payload.role };
      return next();
    } catch {
      return next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    if (socket.user?.companyId) {
      socket.join(`company:${socket.user.companyId}`);
    }
    if (socket.user?.userId) {
      socket.join(`user:${socket.user.userId}`);
    }
    logger?.debug({ userId: socket.user?.userId }, 'Socket client connected');
  });

  return io;
}
