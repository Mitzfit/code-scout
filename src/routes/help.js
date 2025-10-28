import { Router } from 'express';

const router = Router();

const commands = [
  { method: 'GET',  path: '/health', desc: 'Service heartbeat' },
  { method: 'GET',  path: '/help',   desc: 'This help index (JSON)' },
  { method: 'GET',  path: '/docs',   desc: 'Interactive API documentation (Swagger UI)' },
  { method: 'GET',  path: '/sessions', desc: 'Recent session logs' },
  { method: 'POST', path: '/search',  desc: 'Search GitHub/GitLab/Bitbucket; semantic re-rank' },
  { method: 'POST', path: '/crawl',   desc: 'Respectful crawl & index a repo URL' },
  { method: 'GET',  path: '/bots/templates', desc: 'List available bot templates' },
  { method: 'POST', path: '/bots',    desc: 'Create a new bot instance (returns bot token)' },
  { method: 'POST', path: '/bots/:id/tasks', desc: 'Run a task for a bot (x-bot-token required)' },
  { method: 'GET',  path: '/bots/:id', desc: 'Inspect bot status (x-bot-token required)' },
  { method: 'GET',  path: '/bots/:id/report', desc: 'Download bot findings (x-bot-token required)' },
  { method: 'GET',  path: '/ui', desc: 'Web UI' }
];

router.get('/', (_req, res) => {
  res.json({
    name: 'Code Scout',
    version: '1.1.0',
    auth: 'Send x-api-key header with your APP_API_KEY for all endpoints except /health',
    headers: {
      'x-api-key': 'required',
      'x-bot-token': 'required for /bots/:id/*'
    },
    commands
  });
});

export default router;
