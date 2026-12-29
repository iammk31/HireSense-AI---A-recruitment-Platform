import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';

process.env.NODE_ENV = 'test';

const { createGatewayApp } = await import('../src/app.js');
const { SERVICE_REGISTRY } = await import('../src/config/serviceRegistry.js');

test('API Gateway /health returns 8 mapped services across backend and AI layers', async () => {
  const { app } = createGatewayApp();
  const server = app.listen(0);
  await once(server, 'listening');
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.equal(body.routesMapped.length, SERVICE_REGISTRY.length);
  } finally {
    server.close();
  }
});

test('API Gateway rejects protected route without Bearer JWT', async () => {
  const { app } = createGatewayApp();
  const server = app.listen(0);
  await once(server, 'listening');
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/v1/jobs`);
    assert.equal(res.status, 401);
    const body = await res.json();
    assert.equal(body.code, 'UNAUTHORIZED');
  } finally {
    server.close();
  }
});
