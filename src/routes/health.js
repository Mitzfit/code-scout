import { Router } from 'express';

const router = Router();

router.get('/', (_req, res) => {
  res.json({ ok: true, service: 'code-scout', ts: new Date().toISOString() });
});

export default router;
