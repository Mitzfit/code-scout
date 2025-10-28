import { db } from '../db/db.js';
import { hrTimeMs } from '../utils/timing.js';

export function sessionLoggerMiddleware(req, res, next) {
  const start = process.hrtime();
  const ip = req.headers['x-forwarded-for']?.toString().split(',')[0]?.trim() || req.socket.remoteAddress;
  const ua = req.headers['user-agent'] || '';
  const path = req.path;
  const method = req.method;

  res.on('finish', () => {
    const duration_ms = hrTimeMs(start);
    db.prepare(`INSERT INTO sessions (ts, ip, user_agent, method, path, status, duration_ms)
      VALUES (strftime('%Y-%m-%dT%H:%M:%fZ','now'), ?, ?, ?, ?, ?, ?)`)
      .run(ip ?? '', ua, method, path, res.statusCode, duration_ms);
  });

  next();
}
