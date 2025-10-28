import { chromium } from 'playwright';
import { env } from '../config.js';
import { canFetch } from '../connectors/robots.js';

export async function fetchRenderedHtml(url) {
  if (!(await canFetch(url))) return '';
  const browser = await chromium.launch({ headless: env.PLAYWRIGHT_HEADLESS });
  const page = await browser.newPage();
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
    const html = await page.content();
    return html || '';
  } finally {
    await browser.close();
  }
}
