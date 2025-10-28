import fs from 'fs';
import path from 'path';

let _policy;
export function loadCrawlPolicy() {
  if (_policy) return _policy;
  const p = path.resolve('config/crawl-policy.json');
  _policy = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : {
    respectRobots: true,
    perDomainRateMs: 1500,
    maxPagesPerTask: 20,
    maxDepth: 2,
    allowedDomains: [],
    blockedDomains: [ "accounts.google.com", "facebook.com" ],
    maxBytes: 1_200_000
  };
  return _policy;
}
