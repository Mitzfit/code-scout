import { loadCrawlPolicy } from '../policies.js';
import { fetchHtml, basicExtract, readabilityExtract } from '../providers/extractors.js';
import { canFetch } from '../../connectors/robots.js';

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

export async function runCrawlBot({ seeds = [], maxPages, maxDepth }) {
  const policy = loadCrawlPolicy();
  const seen = new Set();
  const queue = seeds.map(u => ({ url: u, depth: 0 }));
  const out = [];
  const LIMIT_PAGES = Math.min(maxPages ?? policy.maxPagesPerTask, policy.maxPagesPerTask);

  while (queue.length && out.length < LIMIT_PAGES) {
    const { url, depth } = queue.shift();
    if (seen.has(url) || depth > (maxDepth ?? policy.maxDepth)) continue;
    seen.add(url);

    const host = new URL(url).hostname;
    if (policy.blockedDomains.includes(host)) continue;
    if (policy.allowedDomains.length && !policy.allowedDomains.includes(host)) continue;

    if (policy.respectRobots && !(await canFetch(url))) continue;

    await sleep(policy.perDomainRateMs);

    try {
      const html = await fetchHtml(url);
      const a = basicExtract(html);
      const b = readabilityExtract(html);
      const text = (a.text?.length || 0) > (b.text?.length || 0) ? a.text : b.text;

      out.push({ url, title: a.title || b.title || '', chars: text.length, preview: text.slice(0, 800) });

      if (depth < (maxDepth ?? policy.maxDepth)) {
        const linkRegex = /href="([^"]+)"/g;
        const origin = new URL(url).origin;
        let m;
        while ((m = linkRegex.exec(html)) !== null && queue.length < LIMIT_PAGES * 3) {
          try {
            const href = new URL(m[1], origin).href;
            if (new URL(href).hostname === host && !seen.has(href)) queue.push({ url: href, depth: depth + 1 });
          } catch {}
        }
      }
    } catch {}
  }
  return out;
}
