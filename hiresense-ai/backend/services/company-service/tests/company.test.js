import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';

process.env.NODE_ENV = 'test';

const { createCompanyApp } = await import('../src/app.js');

test('Company Service /health responds with ok', async () => {
  const { app } = createCompanyApp();
  const server = app.listen(0);
  await once(server, 'listening');
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.service, 'company-service');
  } finally {
    server.close();
  }
});

test('Company Service enforces internal gateway secret', async () => {
  const { app } = createCompanyApp();
  const server = app.listen(0);
  await once(server, 'listening');
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/v1/companies/current`);
    assert.equal(res.status, 401);
  } finally {
    server.close();
  }
});
