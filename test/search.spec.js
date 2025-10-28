import test from 'node:test';
import assert from 'node:assert';
import { cosine } from '../src/ai/embeddings.js';

test('cosine range', () => {
  const a = [1, 0, 0];
  const b = [1, 0, 0];
  assert.ok(Math.abs(cosine(a, b) - 1) < 1e-6);
});
