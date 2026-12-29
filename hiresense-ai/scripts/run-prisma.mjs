import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import { withPostgresSchema } from '../backend/shared/src/config/envValidator.js';

const [, , layer, schemaName, ...prismaArgs] = process.argv;

if (!layer || !schemaName || prismaArgs.length === 0) {
  console.error('Usage: node scripts/run-prisma.mjs <backend|ai> <schemaName> <prisma args...>');
  process.exit(1);
}

const rootDir = path.resolve(import.meta.dirname, '..');
const envPath = path.join(rootDir, layer, '.env');
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
}

const scopedUrl = process.env.DATABASE_URL
  ? withPostgresSchema(process.env.DATABASE_URL, schemaName)
  : undefined;

const res = spawnSync('npx', ['prisma', ...prismaArgs], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: {
    ...process.env,
    ...(scopedUrl ? { DATABASE_URL: scopedUrl } : {}),
  },
});

process.exit(res.status ?? 1);
