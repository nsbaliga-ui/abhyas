import type { Level, Question, QuestionDraft, Rng } from '../../types';

// Builders for Marathi questions. topicId is filled in by `inTopic` (from ../helpers).

/** जोड्या जुळवा: pairs are [left, right]; the right column is shuffled on screen. */
export const match = (id: string, level: Level, prompt: string, pairs: [string, string][], hints: string[], solution: string[], titles: { left?: string; right?: string } = {}): Question =>
  ({ type: 'match', id, topicId: '', level, prompt, pairs, leftTitle: titles.left ?? 'गट अ', rightTitle: titles.right ?? 'गट ब', hints, solution, source: 'bank' }) as Question;

/** Written in her notebook, then compared with the model answer. */
export const write = (id: string, level: Level, prompt: string, model: string, modelEn: string, hints: string[], solution: string[] = []): Question =>
  ({ type: 'write', id, topicId: '', level, prompt, model, modelEn, hints, solution, source: 'bank' }) as Question;

/** Pick `k` items from `pool` that pass `ok`, in random order. */
export function pickSome<T>(r: Rng, pool: readonly T[], k: number, ok: (x: T) => boolean = () => true): T[] {
  return r.shuffle(pool.filter(ok)).slice(0, k);
}

/** A four-option MCQ with the right answer first (options are shuffled on screen). */
export function mcq4(prompt: string, right: string, wrong: string[], hints: string[], solution: string[]): QuestionDraft {
  const w = [...new Set(wrong.filter((x) => x !== right))].slice(0, 3);
  return { type: 'mcq', prompt, options: [right, ...w], answer: 0, hints, solution };
}

export function matchDraft(prompt: string, pairs: [string, string][], hints: string[], solution: string[], left = 'गट अ', right = 'गट ब'): QuestionDraft {
  return { type: 'match', prompt, pairs, leftTitle: left, rightTitle: right, hints, solution };
}
