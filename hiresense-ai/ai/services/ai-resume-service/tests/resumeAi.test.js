import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';

process.env.NODE_ENV = 'test';

const { createAiResumeApp } = await import('../src/app.js');

test('AI Resume Service /health responds with Grok provider status', async () => {
  const { app } = createAiResumeApp();
  const server = app.listen(0);
  await once(server, 'listening');
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.service, 'ai-resume-service');
    assert.equal(body.provider, 'grok');
  } finally {
    server.close();
  }
});

test('AI Resume Service rejects requests without internal secret', async () => {
  const { app } = createAiResumeApp();
  const server = app.listen(0);
  await once(server, 'listening');
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/v1/ai/resumes/jobs/00000000-0000-0000-0000-000000000000/matches`);
    assert.equal(res.status, 401);
  } finally {
    server.close();
  }
});
