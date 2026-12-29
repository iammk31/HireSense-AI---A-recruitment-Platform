import crypto from 'node:crypto';
import { Queue } from 'bullmq';
import { EVENT_CHANNELS } from './constants.js';

export function createQueue(queueName, connection) {
  return new Queue(queueName, {
    connection,
    defaultJobOptions: {
      attempts: 3,
      backoff: { type: 'exponential', delay: 3000 },
      removeOnComplete: { count: 500 },
      removeOnFail: { count: 1000 },
    },
  });
}

export async function publishDomainEvent(redisPub, eventType, payload, correlationId = crypto.randomUUID()) {
  const envelope = {
    eventId: crypto.randomUUID(),
    eventType,
    correlationId,
    timestamp: new Date().toISOString(),
    payload,
  };
  await redisPub.publish(EVENT_CHANNELS.DOMAIN_EVENTS, JSON.stringify(envelope));
  return envelope;
}
