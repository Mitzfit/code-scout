export const BotKinds = {
  SEARCH: 'search',
  CRAWL: 'crawl'
};

export const BotTemplates = {
  [BotKinds.SEARCH]: { name: 'SearchBot', description: 'Queries web providers and summarizes ranked results.' },
  [BotKinds.CRAWL]:  { name: 'CrawlBot',  description: 'Fetches and extracts content from whitelisted pages.' }
};
