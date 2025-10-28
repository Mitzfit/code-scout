import { db } from '../db/db.js';
import { semanticRerank } from '../ai/rerank.js';

export async function semanticSearch(query, limit = 25) {
  const candidates = await db.all(`SELECT r.*, e.vector
    FROM repositories r
    LEFT JOIN repo_embeddings e ON e.repository_id=r.id
    ORDER BY r.stars DESC LIMIT ?`, Math.max(limit * 5, 50));

  const items = candidates.map(r => ({
    ...r,
    vector: r.vector ? JSON.parse(Buffer.from(r.vector).toString('utf8')) : null,
    text: [r.repo_full_name, r.description].filter(Boolean).join('\n')
  }));

  const withVec = items.filter(i => Array.isArray(i.vector));
  const reranked = await semanticRerank(query, withVec, (i) => i.text);
  return reranked.slice(0, limit).map(({ item, score }) => ({
    platform: item.platform,
    repo_full_name: item.repo_full_name,
    url: item.url,
    description: item.description,
    stars: item.stars,
    forks: item.forks,
    language: item.language,
    score
  }));
}
