import robotsParser from 'robots-parser';
import axios from 'axios';
import { env } from '../config.js';

export async function canFetch(url) {
  if (!env.RESPECT_ROBOTS) return true;
  try {
    const { origin } = new URL(url);
    const robotsUrl = `${origin}/robots.txt`;
    const res = await axios.get(robotsUrl, { timeout: 5000 });
    const robots = robotsParser(robotsUrl, res.data);
    return robots.isAllowed(url, 'code-scout-bot');
  } catch {
    return true;
  }
}
