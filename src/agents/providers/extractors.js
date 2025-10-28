import axios from 'axios';
import * as cheerio from 'cheerio';
import { JSDOM } from 'jsdom';
import { Readability } from 'node-readability';

export async function fetchHtml(url, { timeout = 12000 } = {}) {
  const res = await axios.get(url, { timeout, responseType: 'text', maxContentLength: 1_500_000 });
  return res.data;
}

export function basicExtract(html) {
  const $ = cheerio.load(html);
  const title = $('title').first().text().trim();
  const readme = $('#readme, .markdown-body, article').text().trim();
  const codeBlocks = $('pre code').slice(0, 8).map((_, el) => $(el).text()).get().join('\n\n');
  return { title, text: [readme, codeBlocks].filter(Boolean).join('\n\n') };
}

export function readabilityExtract(html) {
  const dom = new JSDOM(html);
  const doc = dom.window.document;
  const reader = new (Readability)(doc);
  const article = reader.parse();
  if (!article) return { title: doc.title || '', text: '' };
  return { title: article.title || doc.title || '', text: article.textContent?.trim() || '' };
}
