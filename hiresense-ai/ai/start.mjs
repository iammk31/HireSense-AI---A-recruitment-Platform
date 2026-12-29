import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const mode = process.argv.includes('--prod') ? 'start' : 'dev';

const AI_SERVICES = [
  { name: 'ai-resume', cwd: path.join(__dirname, 'services', 'ai-resume-service') },
  { name: 'ai-interview', cwd: path.join(__dirname, 'services', 'ai-interview-service') },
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

for (const svc of AI_SERVICES) {
  const child = spawn('npm', ['run', mode], {
    cwd: svc.cwd,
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
