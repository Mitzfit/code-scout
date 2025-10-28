import axios from 'axios';
import * as cheerio from 'cheerio';
import { canFetch } from '../connectors/robots.js';

export async function fetchCheerioText(url, selector = 'article, #readme, .markdown-body') {
  if (!(await canFetch(url))) return '';
  const res = await axios.get(url, { timeout: 10000 });
  const $ = cheerio.load(res.data);
  const text = $(selector).text();
  return text?.trim() || '';
}
