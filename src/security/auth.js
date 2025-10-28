import { env } from '../config.js';

export function apiKeyAuth(req, res, next) {
  if (req.path.startsWith('/health')) return next(); // public
  const key = req.header('x-api-key');
  if (!key || key !== env.APP_API_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}
