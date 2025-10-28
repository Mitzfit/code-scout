import { Router } from 'express';
import { db } from '../db/db.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const rows = await db.all(`SELECT ts, ip, user_agent, method, path, status, duration_ms
      FROM sessions ORDER BY id DESC LIMIT 200`);
    res.json({ sessions: rows });
  } catch (e) { next(e); }
});

export default router;
