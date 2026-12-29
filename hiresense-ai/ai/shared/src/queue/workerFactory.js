import { Worker } from 'bullmq';

export function createBullWorker({ queueName, connection, processor, logger, concurrency = 3 }) {
  const worker = new Worker(queueName, processor, {
    connection,
    concurrency,
  });

  worker.on('completed', (job) => {
    logger?.info({ queueName, jobId: job.id, correlationId: job.data?.correlationId }, 'Worker job completed');
  });

  worker.on('failed', (job, err) => {
    logger?.error(
      { queueName, jobId: job?.id, attemptsMade: job?.attemptsMade, err, correlationId: job?.data?.correlationId },
      'Worker job failed'
    );
  });

  return worker;
}
