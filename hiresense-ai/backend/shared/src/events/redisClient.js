import Redis from 'ioredis';

/**
 * Creates a Redis connection compatible with local Redis and TLS-enabled managed Redis.
 */
export function createRedisClient(redisUrl, options = {}) {
  const isTls = redisUrl?.startsWith('rediss://');
  return new Redis(redisUrl, {
    maxRetriesPerRequest: null, // Required by BullMQ
    enableReadyCheck: false,
    ...(isTls ? { tls: { rejectUnauthorized: false } } : {}),
    ...options,
  });
}
