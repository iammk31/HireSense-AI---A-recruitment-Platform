import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';

process.env.NODE_ENV = 'test';

const { createNotificationApp } = await import('../src/app.js');

test('Notification Service /health responds with ok', async () => {
  const { httpServer } = createNotificationApp();
  httpServer.listen(0);
  await once(httpServer, 'listening');
  const { port } = httpServer.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.service, 'notification-service');
  } finally {
    httpServer.close();
  }
});
