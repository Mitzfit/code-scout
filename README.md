# Code Scout

AI-powered code search engine for GitHub, GitLab, and Bitbucket with optional respectful scraping, strong security, session logging, **bot generator**, **Web UI**, **Help**, and **Swagger docs**.

## Features
- Multi-platform search (GitHub REST/GraphQL, GitLab, Bitbucket)
- Optional scraping via Cheerio/Playwright (respects robots.txt)
- AI semantic re-ranking (OpenAI or local `@xenova/transformers`)
- **Bots**: on-demand Search/Crawl agents with guardrails
- Secure: API key auth, rate limiting, Helmet, Zod validation
- Session logging to SQLite (IP, UA, route, status, latency)
- **Web UI** at `/ui`, **Help** at `/help`, **Swagger** at `/docs`
- Dockerized, tests included

## Quick start
```bash
cp .env.example .env
# set APP_API_KEY and optional tokens (GITHUB_TOKEN, etc.)
npm ci
npm run migrate
npm start
```

### UI & Help
- Web UI: `http://localhost:8080/ui` (enter your `x-api-key` at the top)
- API Docs: `http://localhost:8080/docs`
- Help JSON: `http://localhost:8080/help`

### API examples
```bash
curl -X POST http://localhost:8080/search   -H "x-api-key: $APP_API_KEY" -H "content-type: application/json"   -d '{"q":"kubernetes autoscaler","platforms":["github"],"min_stars":1000,"limit":10,"ai":true}'
```

Create bot:
```bash
curl -s -X POST http://localhost:8080/bots   -H "x-api-key: $APP_API_KEY" -H "content-type: application/json"   -d '{"kind":"search"}'
```

Run task:
```bash
curl -s -X POST http://localhost:8080/bots/<BOT_ID>/tasks   -H "x-api-key: $APP_API_KEY" -H "x-bot-token: <BOT_TOKEN>"   -H "content-type: application/json"   -d '{"goal":"best open source code review tools","limit":8,"preview":true}'
```

## Production notes
- `NODE_ENV=production`
- Put behind TLS reverse proxy; rotate `APP_API_KEY`
- Persist `./data` and `./logs`
- Respect platform TOS; prefer official APIs.
