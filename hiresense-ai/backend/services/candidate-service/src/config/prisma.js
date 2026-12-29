import { PrismaClient } from '../generated/prisma/index.js';
import { env } from './env.js';

export const prisma = new PrismaClient({
  datasources: { db: { url: env.DATABASE_URL } },
});
