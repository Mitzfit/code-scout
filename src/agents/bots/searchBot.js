import { providerSearchWeb } from '../providers/webSearch.js';
import { semanticRerank } from '../../ai/rerank.js';
import { fetchCheerioText } from '../../scrape/cheerio.js';

export async function runSearchBot({ goal, limit = 10, preview = false }) {
  const items = await providerSearchWeb(goal, { limit: Math.min(limit, 20) });

  const enriched = [];
  for (const it of items.slice(0, limit)) {
    let text = '';
    try { text = await fetchCheerioText(it.url); } catch {}
    enriched.push({ ...it, text: text.slice(0, 2000) });
  }

  const reranked = await semanticRerank(goal, enriched, i => [i.title, i.snippet, i.text].join('\n'));
  const results = reranked.map(({ item, score }) => ({ ...item, score }));

  if (preview) {
    return results.map(r => ({ url: r.url, title: r.title, score: r.score, snippet: r.snippet?.slice(0,160) }));
  }
  return results;
}
