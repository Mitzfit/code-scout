import { chromium } from 'playwright';
import { env } from '../config.js';
const pool = { browser: null, started: false };

export async function getBrowser() {
  if (!pool.started) {
    pool.browser = await chromium.launch({ headless: env.PLAYWRIGHT_HEADLESS });
    pool.started = true;
  }
  return pool.browser;
}

export async function newContext({ userAgent, proxy } = {}) {
  const browser = await getBrowser();
  return browser.newContext({
    userAgent: userAgent || 'Code-Scout/1.0 (+bots)',
    proxy: proxy ? { server: proxy } : undefined
  });
}
