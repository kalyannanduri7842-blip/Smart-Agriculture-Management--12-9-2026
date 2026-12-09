import http from 'http';
import { createApp } from './app';
import { connectDatabase, getDbMode } from './config/database';
import { env } from './config/env';
import { seedAgricoreData } from './scripts/seedData';
import { attachSocketServer } from './sockets/socketManager';

async function bootstrap() {
  await connectDatabase();
  await seedAgricoreData();

  const app = createApp();
  const server = http.createServer(app);
  attachSocketServer(server);

  server.listen(env.port, () => {
    console.log(`[AGRICORE Backend] Running at http://localhost:${env.port} | DB=${getDbMode()} | Swagger=/api-docs`);
  });
}

bootstrap().catch((err) => {
  console.error('[AGRICORE Backend] Fatal error:', err);
  process.exit(1);
});
