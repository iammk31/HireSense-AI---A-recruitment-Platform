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
      socket.user = {
        userId: payload.sub,
        email: payload.email || null,
        companyId: payload.companyId || null,
        role: payload.role,
      };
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

    socket.on('video:join', async ({ roomCode, displayName } = {}, ack) => {
      try {
        if (!roomCode) {
          return ack?.({ ok: false, error: 'Room code is required' });
        }

        const authRes = await fetch(
          `${env.AI_INTERVIEW_SERVICE_URL}/api/v1/ai/interviews/internal/video-rooms/${encodeURIComponent(roomCode)}/authorize`,
          {
            method: 'POST',
            headers: {
              'content-type': 'application/json',
              'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
            },
            body: JSON.stringify({
              userId: socket.user.userId,
              email: socket.user.email,
              role: socket.user.role,
            }),
            signal: AbortSignal.timeout(5000),
          }
        );
        const authJson = await authRes.json().catch(() => null);
        if (!authRes.ok || !authJson?.data?.room) {
          return ack?.({
            ok: false,
            error: authJson?.message || 'Your email is not authorized for this interview room',
          });
        }

        const room = authJson.data.room;
        const maxParticipants = Math.min(10, Math.max(2, Number(room.maxParticipants || 10)));
        const socketRoomKey = `video:${roomCode}`;

        const existingSockets = await io.in(socketRoomKey).fetchSockets();
        const others = existingSockets.filter((s) => s.id !== socket.id);
        if (others.length >= maxParticipants) {
          return ack?.({
            ok: false,
            error: `Interview room is full (maximum ${maxParticipants} participants allowed)`,
          });
        }

        socket.data.videoRoom = roomCode;
        socket.data.displayName = displayName || socket.user.email || 'Participant';
        socket.data.email = socket.user.email;
        socket.data.role = socket.user.role;
        socket.data.media = { micOn: true, camOn: true, screenSharing: false };

        await socket.join(socketRoomKey);

        const peers = others.map((s) => ({
          socketId: s.id,
          userId: s.user?.userId,
          email: s.data?.email || s.user?.email,
          displayName: s.data?.displayName || s.user?.email,
          role: s.data?.role || s.user?.role,
          media: s.data?.media || { micOn: true, camOn: true, screenSharing: false },
        }));

        socket.to(socketRoomKey).emit('video:peer-joined', {
          socketId: socket.id,
          userId: socket.user.userId,
          email: socket.user.email,
          displayName: socket.data.displayName,
          role: socket.user.role,
          media: socket.data.media,
        });

        return ack?.({ ok: true, room, peers });
      } catch (err) {
        logger?.error({ err: err.message }, 'video:join failed');
        return ack?.({ ok: false, error: 'Failed to join video interview room' });
      }
    });

    socket.on('video:offer', ({ targetSocketId, offer } = {}) => {
      if (!targetSocketId || !offer) return;
      io.to(targetSocketId).emit('video:offer', {
        fromSocketId: socket.id,
        offer,
        email: socket.user?.email,
        displayName: socket.data?.displayName,
        role: socket.user?.role,
      });
    });

    socket.on('video:answer', ({ targetSocketId, answer } = {}) => {
      if (!targetSocketId || !answer) return;
      io.to(targetSocketId).emit('video:answer', {
        fromSocketId: socket.id,
        answer,
      });
    });

    socket.on('video:ice-candidate', ({ targetSocketId, candidate } = {}) => {
      if (!targetSocketId || !candidate) return;
      io.to(targetSocketId).emit('video:ice-candidate', {
        fromSocketId: socket.id,
        candidate,
      });
    });

    socket.on('video:media-state', (media = {}) => {
      const roomCode = socket.data?.videoRoom;
      if (!roomCode) return;
      socket.data.media = { ...(socket.data.media || {}), ...media };
      socket.to(`video:${roomCode}`).emit('video:media-state', {
        socketId: socket.id,
        media: socket.data.media,
      });
    });

    socket.on('video:chat', ({ message } = {}) => {
      const roomCode = socket.data?.videoRoom;
      if (!roomCode || !message?.trim()) return;
      io.to(`video:${roomCode}`).emit('video:chat', {
        id: `${Date.now()}-${socket.id}`,
        senderName: socket.data?.displayName || socket.user?.email,
        senderEmail: socket.user?.email,
        role: socket.user?.role,
        message: message.trim().slice(0, 1000),
        timestamp: new Date().toISOString(),
      });
    });

    socket.on('video:recording-status', ({ recording } = {}) => {
      const roomCode = socket.data?.videoRoom;
      if (!roomCode) return;
      io.to(`video:${roomCode}`).emit('video:recording-status', {
        recording: Boolean(recording),
        by: socket.data?.displayName || socket.user?.email,
      });
    });

    const leaveCurrentRoom = () => {
      const roomCode = socket.data?.videoRoom;
      if (!roomCode) return;
      socket.leave(`video:${roomCode}`);
      socket.to(`video:${roomCode}`).emit('video:peer-left', {
        socketId: socket.id,
        email: socket.user?.email,
      });
      socket.data.videoRoom = null;
    };

    socket.on('video:leave', leaveCurrentRoom);
    socket.on('disconnecting', leaveCurrentRoom);
  });

  return io;
}
