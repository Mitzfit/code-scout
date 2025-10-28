import pinoHttp from 'pino-http';
import pino from 'pino';
import fs from 'fs';
import { env } from '../config.js';

if (!fs.existsSync(env.LOG_DIR)) fs.mkdirSync(env.LOG_DIR, { recursive: true });

export const baseLogger = pino({
  level: env.LOG_LEVEL,
  transport: env.NODE_ENV === 'development' ? { target: 'pino-pretty' } : undefined,
});

export const pinoHttpLogger = pinoHttp({
  logger: baseLogger,
  customLogLevel: (res, err) => {
    if (err || res.statusCode >= 500) return 'error';
    if (res.statusCode >= 400) return 'warn';
    return 'info';
  },
});
