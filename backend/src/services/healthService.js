import { checkDatabaseHealth } from '../config/prisma.js';
import { env } from '../config/env.js';

export async function getHealthStatus() {
  const database = await checkDatabaseHealth();

  return {
    service: 'jomney-backend',
    status: 'ok',
    environment: env.nodeEnv,
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    database,
  };
}
