import type { Question } from '../types';
import { makeRng } from './rng';

/** Stable shuffle per question id, so options don't jump around when coming back to a question. */
export function optionOrder(q: Question): number[] {
  if (q.type !== 'mcq') return [];
  const idx = q.options.map((_, i) => i);
  if (q.fixedOrder) return idx;
  let h = 0;
  for (const c of q.id) h = (h * 31 + c.charCodeAt(0)) | 0;
  return makeRng(h).shuffle(idx);
}
