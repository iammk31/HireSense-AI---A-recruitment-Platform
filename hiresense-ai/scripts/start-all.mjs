import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const SERVICES = [
  { name: 'gateway', cwd: 'backend/api-gateway', cmd: 'npm', args: ['run', 'start'] },
  { name: 'auth', cwd: 'backend/services/auth-service', cmd: 'npm', args: ['run', 'start'] },
  { name: 'company', cwd: 'backend/services/company-service', cmd: 'npm', args: ['run', 'start'] },
  { name: 'job', cwd: 'backend/services/job-service', cmd: 'npm', args: ['run', 'start'] },
  { name: 'candidate', cwd: 'backend/services/candidate-service', cmd: 'npm', args: ['run', 'start'] },
  { name: 'analytics', cwd: 'backend/services/analytics-service', cmd: 'npm', args: ['run', 'start'] },
  { name: 'notification', cwd: 'backend/services/notification-service', cmd: 'npm', args: ['run', 'start'] },
  { name: 'ai-resume', cwd: 'ai/services/ai-resume-service', cmd: 'npm', args: ['run', 'start'] },
  { name: 'ai-interview', cwd: 'ai/services/ai-interview-service', cmd: 'npm', args: ['run', 'start'] },
  { name: 'frontend', cwd: 'frontend', cmd: 'npm', args: ['run', 'dev'] },
];

const children = [];

function prefixPipe(stream, label, writeFn) {
  let buffer = '';
  stream.on('data', (chunk) => {
    buffer += chunk.toString();
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? '';
    for (const line of lines) {
      if (line.trim()) writeFn(`[${label}] ${line}\n`);
    }
  });
}

for (const svc of SERVICES) {
  const child = spawn(svc.cmd, svc.args, {
    cwd: path.join(rootDir, svc.cwd),
    shell: process.platform === 'win32',
    env: process.env,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  prefixPipe(child.stdout, svc.name, (msg) => process.stdout.write(msg));
  prefixPipe(child.stderr, svc.name, (msg) => process.stderr.write(msg));
  child.on('exit', (code) => {
    console.log(`[${svc.name}] exited with code ${code}`);
  });
  children.push(child);
}

function shutdown() {
  for (const child of children) {
    try {
      child.kill('SIGTERM');
    } catch {
      // ignore
    }
  }
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
