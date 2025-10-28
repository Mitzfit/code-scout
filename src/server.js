import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer } from 'http';
import { env } from './config.js';
import { pinoHttpLogger } from './logging/logger.js';
import { apiKeyAuth } from './security/auth.js';
import { applySecurityHeaders } from './security/headers.js';
import { rateLimiter } from './security/rateLimit.js';
import { sanitize } from './security/sanitize.js';
import { initDb, migrate } from './db/db.js';
import healthRoute from './routes/health.js';
import sessionsRoute from './routes/sessions.js';
import searchRoute from './routes/search.js';
import crawlRoute from './routes/crawl.js';
import botsRoute from './routes/bots.js';
import helpRoute from './routes/help.js';
import docsRoute from './routes/docs.js';
import { sessionLoggerMiddleware } from './logging/sessionLogger.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function startServer() {
  await initDb();
  await migrate();

  const app = express();
  app.set('trust proxy', true);

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(cors());
  app.use(helmet());
  applySecurityHeaders(app);
  app.use(rateLimiter);
  app.use(pinoHttpLogger);
  app.use(sanitize);
  app.use(apiKeyAuth);
  app.use(sessionLoggerMiddleware);

  app.use('/health', healthRoute);
  app.use('/help', helpRoute);
  app.use('/docs', docsRoute);
  app.use('/sessions', sessionsRoute);
  app.use('/search', searchRoute);
  app.use('/crawl', crawlRoute);
  app.use('/bots', botsRoute);

  app.get('/ui', (_req, res) => {
    res.sendFile(path.join(__dirname, '../public/ui.html'));
  });

  app.use((err, req, res, _next) => {
    req.log?.error({ err }, 'Unhandled error');
    const status = err.status || 500;
    res.status(status).json({ error: err.message || 'Internal Server Error' });
  });

  const server = createServer(app);
  server.listen(env.PORT, () => {
    console.log(`Code Scout running on http://localhost:${env.PORT}`);
  });

  return server;
}
