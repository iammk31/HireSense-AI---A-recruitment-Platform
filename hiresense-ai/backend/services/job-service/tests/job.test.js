import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';

process.env.NODE_ENV = 'test';

const { createJobApp } = await import('../src/app.js');

test('Job Service /health responds with ok', async () => {
  const { app } = createJobApp();
  const server = app.listen(0);
  await once(server, 'listening');
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.service, 'job-service');
  } finally {
    server.close();
  }
});

test('Job Service rejects requests without internal secret', async () => {
  const { app } = createJobApp();
  const server = app.listen(0);
  await once(server, 'listening');
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/v1/jobs`);
    assert.equal(res.status, 401);
  } finally {
    server.close();
  }
});
