import { QUEUE_NAMES, createRedisClient } from '@hiresense/backend-shared';
import { createBullWorker } from '@hiresense/ai-shared';
import { env } from '../config/env.js';
import { processResumeJob, processJobEmbedding } from '../services/resumeAi.service.js';

export function startResumeWorkers(logger) {
  if (env.NODE_ENV === 'test') return [];

  const connection = createRedisClient(env.REDIS_URL);

  const resumeWorker = createBullWorker({
    queueName: QUEUE_NAMES.RESUME_PROCESS,
    connection,
    concurrency: 2,
    logger,
    processor: async (job) => processResumeJob(job.data, job.id, logger),
  });

  const jobEmbedWorker = createBullWorker({
    queueName: QUEUE_NAMES.JOB_EMBED,
    connection: connection.duplicate(),
    concurrency: 2,
    logger,
    processor: async (job) => processJobEmbedding(job.data, logger),
  });

  logger?.info('AI Resume & Job Embedding BullMQ workers started');
  return [resumeWorker, jobEmbedWorker];
}
