import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';

process.env.NODE_ENV = 'test';

const { createAnalyticsApp } = await import('../src/app.js');

test('Analytics Service /health responds with ok', async () => {
  const { app } = createAnalyticsApp();
  const server = app.listen(0);
  await once(server, 'listening');
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.service, 'analytics-service');
  } finally {
    server.close();
  }
});
