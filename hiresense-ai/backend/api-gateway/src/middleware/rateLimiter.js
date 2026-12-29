import rateLimit from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';
import { createRedisClient } from '@hiresense/backend-shared';
import { env } from '../config/env.js';

export function createRateLimiter(logger) {
  let store;

  if (env.NODE_ENV !== 'test') {
    try {
      const redisClient = createRedisClient(env.REDIS_URL, { lazyConnect: true });
      redisClient.on('error', (err) => logger?.warn({ err: err.message }, 'Gateway Redis rate-limit fallback'));
      store = new RedisStore({
        sendCommand: (...args) => redisClient.call(...args),
      });
    } catch {
      store = undefined;
    }
  }

  return rateLimit({
    windowMs: env.RATE_LIMIT_WINDOW_MS,
    max: env.RATE_LIMIT_MAX_REQUESTS,
    standardHeaders: true,
    legacyHeaders: false,
    ...(store ? { store } : {}),
    message: {
      success: false,
      message: 'Too many requests, please try again later.',
      code: 'RATE_LIMIT_EXCEEDED',
    },
  });
}
