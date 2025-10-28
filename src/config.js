export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: Number(process.env.PORT || 8080),
  APP_API_KEY: process.env.APP_API_KEY,
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
  LOG_DIR: process.env.LOG_DIR || './logs',
  DB_FILE: process.env.DB_FILE || './data/scout.db',
  AI_PROVIDER: process.env.AI_PROVIDER || 'local',
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || '',
  OPENAI_EMBED_MODEL: process.env.OPENAI_EMBED_MODEL || 'text-embedding-3-large',
  GITHUB_TOKEN: process.env.GITHUB_TOKEN || '',
  GITLAB_TOKEN: process.env.GITLAB_TOKEN || '',
  BITBUCKET_USER: process.env.BITBUCKET_USER || '',
  BITBUCKET_APP_PASSWORD: process.env.BITBUCKET_APP_PASSWORD || '',
  PLAYWRIGHT_HEADLESS: (process.env.PLAYWRIGHT_HEADLESS || 'true') === 'true',
  RESPECT_ROBOTS: (process.env.RESPECT_ROBOTS || 'true') === 'true'
};

if (!env.APP_API_KEY) throw new Error('APP_API_KEY is required');
