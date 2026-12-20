import type { Generator, Level, Question, QuestionDraft, Rng } from '../../types';
import type { Explain } from '../explain';
import { matchDraft, mcq4, pickSome, type Fact } from '../science8/scikit';

// Builders for social science questions and recipes.

// ============================== QUESTION BANK ==============================

type Draft = QuestionDraft & { level: Level };
const ELIM = 'Cross out the answers you know are wrong first.';
const letters = (a: string) => {
  const w = a.replace(/^(the|a|an) /i, '').split(/[\s-]+/);
  return w.length > 1 ? `The answer has ${w.length} words. The first letters are ${w.map((x) => x[0].toUpperCase()).join(', ')}.` : `It is one word with ${w[0].length} letters, starting with "${w[0][0].toUpperCase()}".`;
};

/** MCQ, right answer first (options are shuffled on screen). */
export const mc = (level: Level, prompt: string, right: string, wrong: string[], hint: string, why: string): Draft =>
  ({ ...mcq4(prompt, right, wrong, [hint], [why]), level });
/** Fill in the blank. `accept[0]` is the answer shown; spelling marks, capitals and hyphens do not matter. */
export const fib = (level: Level, prompt: string, accept: string[], hint: string, why: string): Draft =>
  ({ type: 'input', prompt, answer: { kind: 'text', accept }, hints: [hint, letters(accept[0])], solution: [why], level });
export const yes = (level: Level, s: string, hint: string, why: string): Draft => ({ type: 'tf', prompt: `True or false? ${s}`, answer: true, hints: [hint], solution: [why, '→ True'], level });
export const no = (level: Level, s: string, hint: string, why: string): Draft => ({ type: 'tf', prompt: `True or false? ${s}`, answer: false, hints: [hint], solution: [why, '→ False'], level });
/** Match the pairs. */
export const mt = (level: Level, prompt: string, pairs: [string, string][], hint: string, left = 'Column A', right = 'Column B'): Draft =>
  ({ ...matchDraft(prompt, pairs, [hint], pairs.map(([a, b]) => `${a} → ${b}`), { left, right }), level });
/** Written answer in the notebook. 4 marks or more counts as a long answer in the mock test. */
export const wr = (level: Level, marks: number, prompt: string, model: string, hint: string): Draft =>
  ({ type: 'write', prompt, model, marks, hints: [hint], solution: [], level }) as Draft;

/** Question ids come from the position in the list, so add new questions only at the END of a list. */
export const bank = (topicId: string, qs: Draft[]): Question[] =>
  qs.map((q, i) => ({ ...q, id: `${topicId}-q${i + 1}`, topicId, source: 'bank' }) as unknown as Question);

// ============================== RECIPES ==============================

/** "What is this question asking?" for every recipe below, used by ../explain. */
export const SS_GEN_EXPLAIN: Record<string, Explain> = {};

function recipe(id: string, topicId: string, level: Level, explain: Explain, make: (r: Rng) => QuestionDraft): Generator {
  SS_GEN_EXPLAIN[id] = explain;
  return { id, topicId, level, make };
}

export type Pair = [string, string];

/** Match 4 random pairs. Pairs that share a right side are never shown together. */
export function matchGen(id: string, topicId: string, level: Level, what: string, prompt: string, pool: Pair[], left: string, right: string): Generator {
  const kinds = new Set(pool.map((p) => p[1])).size;
  return recipe(id, topicId, level,
    { given: `Two lists about **${what}**, mixed up.`, find: 'The correct partner for each item on the left.', start: 'Do the ones you are sure of first. Then only a few are left to choose from.' },
    (r) => {
      const pairs: Pair[] = [];
      for (const p of r.shuffle(pool)) if (pairs.length < Math.min(4, kinds) && !pairs.some((x) => x[1] === p[1] || x[0] === p[0])) pairs.push(p);
      return matchDraft(prompt, pairs, ['Start with the pair you are most sure about.'], pairs.map(([a, b]) => `${a} → ${b}`), { left, right });
    });
}

/** MCQ from a list of pairs: given the left side, choose the right side. */
export function pairGen(id: string, topicId: string, level: Level, what: string, ask: (x: string) => string, pool: Pair[], hint = ELIM): Generator {
  const all = [...new Set(pool.map((p) => p[1]))];
  return recipe(id, topicId, level,
    { given: `A question about **${what}**, with choices.`, find: 'The one choice that fits.', start: 'Try to say the answer in your head before you look at the choices.' },
    (r) => {
      const [a, b] = r.pick(pool);
      return mcq4(ask(a), b, r.shuffle(all.filter((x) => x !== b)), [hint], [`${a} → ${b}`]);
    });
}

/** True or false, from a pool of facts. */
export function tfGen(id: string, topicId: string, level: Level, what: string, pool: Fact[]): Generator {
  return recipe(id, topicId, level,
    { given: `One sentence about **${what}**.`, find: 'Is the whole sentence true, or is some part of it false?', start: 'Check every word. One wrong name, number or place makes the sentence false.' },
    (r) => {
      const [s, ok, why] = r.pick(pool);
      return { type: 'tf', prompt: `True or false? ${s}`, answer: ok, hints: ['Check every part: the names, the places, and words like "only", "all" and "never".'], solution: [why, ok ? '→ True' : '→ False'] };
    });
}

/** MCQ from a pool: [question, right, wrong[], why]. */
export function mcGen(id: string, topicId: string, level: Level, what: string, pool: [string, string, string[], string][]): Generator {
  return recipe(id, topicId, level,
    { given: `A question about **${what}**, with four choices.`, find: 'The one correct choice.', start: 'Read the question twice, then cross out the choices that cannot be right.' },
    (r) => {
      const [q, right, wrong, why] = r.pick(pool);
      return mcq4(q, right, r.shuffle(wrong), [ELIM], [why]);
    });
}

/** Fill in the blank from a pool: [sentence with ____, accepted answers, why]. */
export function fibGen(id: string, topicId: string, level: Level, what: string, pool: [string, string[], string][]): Generator {
  return recipe(id, topicId, level,
    { given: `A sentence about **${what}** with a word missing.`, find: 'The missing word. Capital letters and small spelling marks do not matter.', start: 'Read the whole sentence first, with "what" in place of the blank.' },
    (r) => {
      const [s, accept, why] = r.pick(pool);
      return { type: 'input', prompt: `Fill in the blank: ${s}`, answer: { kind: 'text', accept }, hints: [letters(accept[0])], solution: [why] };
    });
}

/** "Which of these is NOT …?" from groups: [what the others are, members, outsiders]. */
export function oddGen(id: string, topicId: string, level: Level, what: string, groups: [string, string[], string[]][]): Generator {
  return recipe(id, topicId, level,
    { given: `Four choices about **${what}**. Three of them belong together.`, find: 'The one that does NOT belong.', start: 'Tick the three that fit. The one left over is the answer.' },
    (r) => {
      const [label, members, outs] = r.pick(groups);
      const out = r.pick(outs), three = pickSome(r, members, 3);
      return mcq4(`Which of these is NOT ${label}?`, out, three, ['Look for the word NOT. Tick the three that fit, then choose the one left over.'], [`${three.join(', ')}: these fit.`, `${out} does not.`]);
    });
}

/** "Which happened first?" from a timeline: [year for sorting, date shown, event]. */
export function firstGen(id: string, topicId: string, level: Level, what: string, events: [number, string, string][]): Generator {
  return recipe(id, topicId, level,
    { given: `Four events about **${what}**.`, find: 'The event that came first or last.', start: 'Try to remember a date for each one. Picture them on a timeline, earliest on the left.' },
    (r) => {
      const four: typeof events = [];
      for (const e of r.shuffle(events)) if (four.length < 4 && !four.some((x) => x[0] === e[0])) four.push(e);
      const sorted = [...four].sort((a, b) => a[0] - b[0]);
      const first = r.pick([true, false]);
      const ans = first ? sorted[0] : sorted[sorted.length - 1];
      return mcq4(`Which of these happened ${first ? 'FIRST' : 'LAST'}?`, ans[2], four.filter((x) => x !== ans).map((x) => x[2]), ['Think of the date of each one.'], sorted.map((x) => `${x[1]}: ${x[2]}`));
    });
}
