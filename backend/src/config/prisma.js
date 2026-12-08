import { PrismaClient } from '@prisma/client';
import { env } from './env.js';

const globalForPrisma = globalThis;

export const prisma =
  globalForPrisma.__jomneyPrisma ??
  new PrismaClient({
    log: env.nodeEnv === 'development' ? ['warn', 'error'] : ['error'],
  });

if (env.nodeEnv !== 'production') {
  globalForPrisma.__jomneyPrisma = prisma;
}

export async function checkDatabaseHealth() {
  if (!env.hasDatabaseUrl) {
    return {
      configured: false,
      connected: false,
      message: 'DATABASE_URL is not configured with real PostgreSQL credentials.',
    };
  }

  try {
    await prisma.$queryRaw`SELECT 1`;
    return {
      configured: true,
      connected: true,
      message: 'PostgreSQL connection healthy.',
    };
  } catch (error) {
    return {
      configured: true,
      connected: false,
      message: error instanceof Error ? error.message : 'Database connection failed.',
    };
  }
}
