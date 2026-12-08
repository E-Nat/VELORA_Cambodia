import app from './app.js';
import { env } from './config/env.js';
import { prisma } from './config/prisma.js';

const server = app.listen(env.port, () => {
  console.log(
    `[JOMNEY Backend] Listening on http://localhost:${env.port}${env.apiPrefix} (${env.nodeEnv})`
  );
  if (!env.hasDatabaseUrl) {
    console.warn(
      '[JOMNEY Backend] DATABASE_URL is not configured. Catalog endpoints will return 503 until PostgreSQL is connected.'
    );
  }
});

async function shutdown(signal) {
  console.log(`[JOMNEY Backend] Received ${signal}. Shutting down gracefully...`);
  server.close(async () => {
    await prisma.$disconnect().catch(() => {});
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
