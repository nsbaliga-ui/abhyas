import type { Generator, Level, QuestionDraft, Rng } from '../../types';
import type { Explain } from '../explain';
import { matchDraft, mcq4, pickSome, type Fact } from '../science8/scikit';

// Builders for English questions. The question-bank helpers are the same as Social Science;
// the recipes below register their own "What is this asking?" text in EN_GEN_EXPLAIN.
export { bank, fib, mc, mt, no, wr, yes, type Pair } from '../social7/kit';
import type { Pair } from '../social7/kit';

const ELIM = 'Cross out the answers you know are wrong first.';
const letters = (a: string) => {
  const w = a.replace(/^(the|a|an) /i, '').split(/[\s-]+/);
  return w.length > 1 ? `The answer has ${w.length} words. The first letters are ${w.map((x) => x[0].toUpperCase()).join(', ')}.` : `It is one word with ${w[0].length} letters, starting with "${w[0][0].toUpperCase()}".`;
};

/** "What is this question asking?" for every recipe below, used by ../explain. */
export const EN_GEN_EXPLAIN: Record<string, Explain> = {};

export function recipe(id: string, topicId: string, level: Level, explain: Explain, make: (r: Rng) => QuestionDraft, notebook = false): Generator {
  EN_GEN_EXPLAIN[id] = explain;
  return notebook ? { id, topicId, level, make, notebook } : { id, topicId, level, make };
}

/** Match 4 random pairs. Pairs that share a side are never shown together. */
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

/** True or false, from a pool: [sentence, true?, why]. */
export function tfGen(id: string, topicId: string, level: Level, what: string, pool: Fact[]): Generator {
  return recipe(id, topicId, level,
    { given: `One sentence about **${what}**.`, find: 'Is the whole sentence true, or is some part of it false?', start: 'Check every word. One wrong name or detail makes the sentence false.' },
    (r) => {
      const [s, ok, why] = r.pick(pool);
      return { type: 'tf', prompt: `True or false? ${s}`, answer: ok, hints: ['Check every part: the names, the events, and words like "only", "all" and "never".'], solution: [why, ok ? '→ True' : '→ False'] };
    });
}

/** MCQ from a pool: [question, right, wrong[], why]. */
export function mcGen(id: string, topicId: string, level: Level, what: string, pool: [string, string, string[], string][], start = 'Read the question twice, then cross out the choices that cannot be right.'): Generator {
  return recipe(id, topicId, level,
    { given: `A question about **${what}**, with four choices.`, find: 'The one correct choice.', start },
    (r) => {
      const [q, right, wrong, why] = r.pick(pool);
      return mcq4(q, right, r.shuffle(wrong), [ELIM], [why]);
    });
}

/** Fill in the blank from a pool: [sentence with ____, accepted answers, why]. */
export function fibGen(id: string, topicId: string, level: Level, what: string, pool: [string, string[], string][]): Generator {
  return recipe(id, topicId, level,
    { given: `A sentence about **${what}** with a word missing.`, find: 'The missing word. Capital letters do not matter.', start: 'Read the whole sentence first, with "what" in place of the blank.' },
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

/** "What kind is the bold part?" from a pool: [sentence with **bold** part, kind, why]. */
export function kindGen(id: string, topicId: string, level: Level, what: string, kinds: string[], pool: [string, string, string][], hint: string): Generator {
  return recipe(id, topicId, level,
    { given: `A sentence with one part in **bold**. The question is about **${what}**.`, find: 'What kind of group of words the bold part is.', start: hint },
    (r) => {
      const [s, kind, why] = r.pick(pool);
      return mcq4(`What is the part in bold? ${s}`, kind, kinds.filter((k) => k !== kind), [hint], [why]);
    });
}
