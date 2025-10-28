import { embedTexts, cosine } from './embeddings.js';

export async function semanticRerank(query, items, picker) {
  if (items.length === 0) return [];
  const texts = [query, ...items.map(picker)];
  const vecs = await embedTexts(texts);
  const [qv, ...ivs] = vecs;
  const scored = items.map((it, i) => ({ item: it, score: cosine(qv, ivs[i]) }));
  scored.sort((a, b) => b.score - a.score);
  return scored;
}
