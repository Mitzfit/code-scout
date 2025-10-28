import { env } from '../config.js';
import OpenAI from 'openai';
import { pipeline } from '@xenova/transformers';

let localEmbedder;

export async function embedTexts(texts) {
  if (env.AI_PROVIDER === 'openai') {
    if (!env.OPENAI_API_KEY) throw new Error('OPENAI_API_KEY missing');
    const openai = new OpenAI({ apiKey: env.OPENAI_API_KEY });
    const res = await openai.embeddings.create({
      input: texts,
      model: env.OPENAI_EMBED_MODEL
    });
    return res.data.map(x => x.embedding);
  } else {
    if (!localEmbedder) {
      localEmbedder = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
    }
    const embeddings = [];
    for (const t of texts) {
      const out = await localEmbedder(t, { pooling: 'mean', normalize: true });
      embeddings.push(Array.from(out.data));
    }
    return embeddings;
  }
}

export function cosine(a, b) {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) {
    const x = a[i], y = b[i];
    dot += x * y; na += x * x; nb += y * y;
  }
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}
