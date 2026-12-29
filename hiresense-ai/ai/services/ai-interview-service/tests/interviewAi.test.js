import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';

process.env.NODE_ENV = 'test';

const { createAiInterviewApp } = await import('../src/app.js');

test('AI Interview Service /health responds with Grok provider status', async () => {
  const { app } = createAiInterviewApp();
  const server = app.listen(0);
  await once(server, 'listening');
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.service, 'ai-interview-service');
    assert.equal(body.provider, 'grok');
  } finally {
    server.close();
  }
});

test('AI Interview Service rejects requests without internal secret', async () => {
  const { app } = createAiInterviewApp();
  const server = app.listen(0);
  await once(server, 'listening');
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/v1/ai/interviews`);
    assert.equal(res.status, 401);
  } finally {
    server.close();
  }
});
