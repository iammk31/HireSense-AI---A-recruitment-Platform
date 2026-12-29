import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';

process.env.NODE_ENV = 'test';

const { createCandidateApp } = await import('../src/app.js');

test('Candidate Service /health responds with ok', async () => {
  const { app } = createCandidateApp();
  const server = app.listen(0);
  await once(server, 'listening');
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.service, 'candidate-service');
  } finally {
    server.close();
  }
});

test('Candidate Service rejects calls missing internal secret', async () => {
  const { app } = createCandidateApp();
  const server = app.listen(0);
  await once(server, 'listening');
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/v1/candidates`);
    assert.equal(res.status, 401);
  } finally {
    server.close();
  }
});
