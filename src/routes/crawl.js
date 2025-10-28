import { Router } from 'express';
import { crawlBodySchema } from '../validation/schemas.js';
import { fetchRenderedHtml } from '../scrape/playwright.js';
import { fetchCheerioText } from '../scrape/cheerio.js';
import { indexRepositories } from '../search/indexer.js';

const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const { repo_url, platform, use_scraper } = crawlBodySchema.parse(req.body);
    let text = '';

    if (use_scraper) {
      text = await fetchCheerioText(repo_url);
      if (!text) text = await fetchRenderedHtml(repo_url);
    }

    const repo_full_name = repo_url.split('/').slice(-2).join('/');
    await indexRepositories([{
      platform, repo_full_name, url: repo_url, description: text.slice(0, 500)
    }], { enrichText: () => text });

    res.json({ ok: true, indexed: repo_full_name, chars_indexed: text.length });
  } catch (e) { next(e); }
});

export default router;
