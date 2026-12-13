import type { Level, Question, QuestionDraft, Rng } from '../../types';

// Builders for science questions. topicId is filled in by `inTopic` (from ../helpers).

/** Match the pairs: [left, right]; the right column is shuffled on screen. */
export const match = (id: string, level: Level, prompt: string, pairs: [string, string][], hints: string[], solution: string[], extra: { left?: string; right?: string; figure?: string } = {}): Question =>
  ({ type: 'match', id, topicId: '', level, prompt, pairs, leftTitle: extra.left ?? 'Column A', rightTitle: extra.right ?? 'Column B', hints, solution, figure: extra.figure, source: 'bank' }) as Question;

/** Short or long written answer: she writes it in her notebook, then compares with the model answer. */
export const write = (id: string, level: Level, marks: number, prompt: string, model: string, hints: string[], figure?: string): Question =>
  ({ type: 'write', id, topicId: '', level, prompt, model, marks, hints, solution: [], figure, source: 'bank' }) as Question;

/** Fill in the blank with one word (or a short phrase). `accept` lists every spelling that counts. */
export const word = (id: string, level: Level, prompt: string, accept: string[], hints: string[], solution: string[], figure?: string): Question =>
  ({ type: 'input', id, topicId: '', level, prompt, answer: { kind: 'text', accept }, hints, solution, figure, source: 'bank' }) as Question;

/** Pick `k` items from `pool`, in random order. */
export const pickSome = <T,>(r: Rng, pool: readonly T[], k: number): T[] => r.shuffle(pool).slice(0, k);

/** A four-option MCQ with the right answer first (options are shuffled on screen). */
export function mcq4(prompt: string, right: string, wrong: string[], hints: string[], solution: string[], figure?: string): QuestionDraft {
  const w = [...new Set(wrong.filter((x) => x !== right))].slice(0, 3);
  return { type: 'mcq', prompt, options: [right, ...w], answer: 0, hints, solution, figure };
}

/** An MCQ whose options keep their written order (e.g. "Goes up / Goes down / Stays the same"). */
export function mcqFixed(prompt: string, options: string[], answer: number, hints: string[], solution: string[], figure?: string): QuestionDraft {
  return { type: 'mcq', prompt, options, answer, fixedOrder: true, hints, solution, figure };
}

export function matchDraft(prompt: string, pairs: [string, string][], hints: string[], solution: string[], extra: { left?: string; right?: string; figure?: string } = {}): QuestionDraft {
  return { type: 'match', prompt, pairs, leftTitle: extra.left ?? 'Column A', rightTitle: extra.right ?? 'Column B', hints, solution, figure: extra.figure };
}

/** A true/false fact from a pool: [statement, true?, why]. */
export type Fact = [string, boolean, string];
export function factTF(r: Rng, pool: readonly Fact[], hint: string): QuestionDraft {
  const [s, ok, why] = r.pick(pool);
  return { type: 'tf', prompt: `True or false? ${s}`, answer: ok, hints: [hint], solution: [why, ok ? '→ True' : '→ False'] };
}

/** One MCQ from a pool: [question, right, wrong[], why]. */
export type PoolMCQ = [string, string, string[], string];
export function poolMCQ(r: Rng, pool: readonly PoolMCQ[], hint: string): QuestionDraft {
  const [q, right, wrong, why] = r.pick(pool);
  return mcq4(q, right, r.shuffle(wrong), [hint], [why]);
}
