import { db } from '../db/db.js';
import { embedTexts } from '../ai/embeddings.js';

export async function indexRepositories(repos, { enrichText = (r)=> r.description || '' } = {}) {
  if (!repos.length) return [];
  const inserted = [];
  const insertRepo = db.prepare(`INSERT INTO repositories (platform, repo_full_name, url, description, stars, forks, language, last_indexed_ts)
    VALUES (?, ?, ?, ?, ?, ?, ?, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
    ON CONFLICT(platform, repo_full_name) DO UPDATE SET
      url=excluded.url, description=excluded.description, stars=excluded.stars, forks=excluded.forks, language=excluded.language, last_indexed_ts=excluded.last_indexed_ts`);

  for (const r of repos) {
    insertRepo.run(r.platform, r.repo_full_name, r.url, r.description, r.stars ?? 0, r.forks ?? 0, r.language ?? '');
    const row = await db.get(`SELECT id FROM repositories WHERE platform=? AND repo_full_name=?`, r.platform, r.repo_full_name);
    inserted.push({ ...r, id: row.id });
  }

  const texts = [];
  const mapping = [];
  for (const r of inserted) {
    const text = [r.repo_full_name, r.description, await enrichText(r)].filter(Boolean).join('\n');
    texts.push(text);
    mapping.push(r.id);
  }
  const vectors = await embedTexts(texts);

  const insEmb = db.prepare(`INSERT INTO repo_embeddings (repository_id, vector, provider)
    VALUES (?, ?, ?) ON CONFLICT(repository_id) DO UPDATE SET vector=excluded.vector, provider=excluded.provider`);

  for (let i = 0; i < mapping.length; i++) {
    insEmb.run(mapping[i], Buffer.from(JSON.stringify(vectors[i])), 'openai');
  }
  return inserted;
}
