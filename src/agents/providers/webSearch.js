import axios from 'axios';

export async function providerSearchWeb(query, { limit = 10 } = {}) {
  const engine = process.env.WEB_SEARCH_PROVIDER || 'none';
  if (engine === 'serpapi' && process.env.SERPAPI_KEY) {
    const res = await axios.get('https://serpapi.com/search.json', {
      params: { q: query, num: limit, engine: 'google', api_key: process.env.SERPAPI_KEY },
      timeout: 8000
    });
    const items = res.data.organic_results || [];
    return items.map(i => ({ url: i.link, title: i.title, snippet: i.snippet || '' }));
  }
  return [];
}
