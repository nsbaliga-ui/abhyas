import type { Generator, Level, Question, QuestionDraft, Rng } from '../../types';
import type { Explain } from '../explain';
import { matchDraft, mcq4 } from '../science8/scikit';

// Builders for Hindi questions and recipes. Wording is in simple Hindi; hard words get an English meaning in brackets.

type Draft = QuestionDraft & { level: Level };
const ELIM = 'पहले वे विकल्प काटो जो पक्के गलत हैं।';

/** First letter (akshara) of a Hindi word, with its matras. */
const first = (w: string) => (w.match(/^.[\u0900-\u0903\u093a-\u094f\u0951-\u0957\u0962\u0963]*/u)?.[0] ?? w[0]);
const letters = (a: string) => {
  const w = a.split(/\s+/);
  return w.length > 1 ? `उत्तर में ${w.length} शब्द हैं। पहला शब्द "${first(w[0])}" से शुरू होता है।` : `उत्तर "${first(a)}" से शुरू होता है।`;
};

/** MCQ, right answer first (options are shuffled on screen). */
export const mc = (level: Level, prompt: string, right: string, wrong: string[], hint: string, why: string): Draft =>
  ({ ...mcq4(prompt, right, wrong, [hint], [why]), level });
/** Fill in the blank, typed in Hindi. `accept[0]` is the answer shown. */
export const fib = (level: Level, prompt: string, accept: string[], hint: string, why: string): Draft =>
  ({ type: 'input', prompt: `रिक्त स्थान भरो: ${prompt}`, answer: { kind: 'text', accept }, hints: [hint, letters(accept[0])], solution: [why], level });
/** सही या गलत. */
export const sahi = (level: Level, s: string, hint: string, why: string): Draft => ({ type: 'tf', prompt: `सही या गलत? ${s}`, answer: true, hints: [hint], solution: [why, '→ सही'], level });
export const galat = (level: Level, s: string, hint: string, why: string): Draft => ({ type: 'tf', prompt: `सही या गलत? ${s}`, answer: false, hints: [hint], solution: [why, '→ गलत'], level });
/** जोड़ी मिलाओ. */
export const mt = (level: Level, prompt: string, pairs: [string, string][], hint: string, left = 'स्तंभ 1', right = 'स्तंभ 2'): Draft =>
  ({ ...matchDraft(prompt, pairs, [hint], pairs.map(([a, b]) => `${a} → ${b}`), { left, right }), level });
/** Written answer in the notebook. 4 marks or more counts as a long answer in the mock test. */
export const wr = (level: Level, marks: number, prompt: string, model: string, hint: string): Draft =>
  ({ type: 'write', prompt, model, marks, hints: [hint], solution: [], level }) as Draft;

/** Question ids come from the position in the list, so add new questions only at the END of a list. */
export const bank = (topicId: string, qs: Draft[]): Question[] =>
  qs.map((q, i) => ({ ...q, id: `${topicId}-q${i + 1}`, topicId, source: 'bank' }) as unknown as Question);

// ============================== RECIPES ==============================

/** "What is this question asking?" for every recipe below, used by ../explain. */
export const HI_GEN_EXPLAIN: Record<string, Explain> = {};

function recipe(id: string, topicId: string, level: Level, explain: Explain, make: (r: Rng) => QuestionDraft): Generator {
  HI_GEN_EXPLAIN[id] = explain;
  return { id, topicId, level, make };
}

export type Pair = [string, string];

/** जोड़ी मिलाओ: 4 random pairs. Pairs that share a side are never shown together. */
export function matchGen(id: string, topicId: string, level: Level, what: string, prompt: string, pool: Pair[], left: string, right: string): Generator {
  const kinds = new Set(pool.map((p) => p[1])).size;
  return recipe(id, topicId, level,
    { given: `**${what}** की दो सूचियाँ, मिली-जुली (mixed up)।`, find: 'बाईं ओर के हर शब्द का सही जोड़ा।', start: 'जो जोड़े पक्के पता हैं, पहले वे मिलाओ। फिर बचे हुए आसान हो जाते हैं।' },
    (r) => {
      const pairs: Pair[] = [];
      for (const p of r.shuffle(pool)) if (pairs.length < Math.min(4, kinds) && !pairs.some((x) => x[1] === p[1] || x[0] === p[0])) pairs.push(p);
      return matchDraft(prompt, pairs, ['सबसे पक्के जोड़े से शुरू करो।'], pairs.map(([a, b]) => `${a} → ${b}`), { left, right });
    });
}

/** MCQ from pairs: given the left side, choose the right side. */
export function pairGen(id: string, topicId: string, level: Level, what: string, ask: (x: string) => string, pool: Pair[], hint = ELIM): Generator {
  const all = [...new Set(pool.map((p) => p[1]))];
  return recipe(id, topicId, level,
    { given: `**${what}** पर एक प्रश्न, चार विकल्पों के साथ।`, find: 'वह एक विकल्प जो सही बैठता है।', start: 'विकल्प देखने से पहले उत्तर मन में सोचो।' },
    (r) => {
      const [a, b] = r.pick(pool);
      return mcq4(ask(a), b, r.shuffle(all.filter((x) => x !== b)), [hint], [`${a} → ${b}`]);
    });
}

/** सही या गलत, from [sentence, true?, why]. */
export function tfGen(id: string, topicId: string, level: Level, what: string, pool: [string, boolean, string][]): Generator {
  return recipe(id, topicId, level,
    { given: `**${what}** के बारे में एक वाक्य।`, find: 'पूरा वाक्य सही है, या उसका कोई हिस्सा गलत है?', start: 'हर शब्द जाँचो। एक गलत नाम या बात से पूरा वाक्य गलत हो जाता है।' },
    (r) => {
      const [s, ok, why] = r.pick(pool);
      return { type: 'tf', prompt: `सही या गलत? ${s}`, answer: ok, hints: ['नाम, घटनाएँ और "हमेशा", "कभी नहीं" जैसे शब्द ध्यान से देखो।'], solution: [why, ok ? '→ सही' : '→ गलत'] };
    });
}

/** MCQ from a pool: [question, right, wrong[], why]. */
export function mcGen(id: string, topicId: string, level: Level, what: string, pool: [string, string, string[], string][]): Generator {
  return recipe(id, topicId, level,
    { given: `**${what}** पर एक प्रश्न, चार विकल्पों के साथ।`, find: 'एक सही विकल्प।', start: 'प्रश्न दो बार पढ़ो, फिर गलत विकल्प काटते जाओ।' },
    (r) => {
      const [q, right, wrong, why] = r.pick(pool);
      return mcq4(q, right, r.shuffle(wrong), [ELIM], [why]);
    });
}

/** Fill in the blank from a pool: [sentence with ____, accepted answers, why]. Typed in Hindi. */
export function fibGen(id: string, topicId: string, level: Level, what: string, pool: [string, string[], string][]): Generator {
  return recipe(id, topicId, level,
    { given: `**${what}** का एक वाक्य, जिसमें एक शब्द छूटा है।`, find: 'छूटा हुआ शब्द। उसे हिंदी में लिखो। ँ/ं और नुक्ता (़) से फ़र्क नहीं पड़ता।', start: 'पहले पूरा वाक्य पढ़ो, खाली जगह पर "क्या?" लगाकर।' },
    (r) => {
      const [s, accept, why] = r.pick(pool);
      return { type: 'input', prompt: `रिक्त स्थान भरो: ${s}`, answer: { kind: 'text', accept }, hints: [letters(accept[0])], solution: [why] };
    });
}

/** "इनमें से कौन-सा … नहीं है?" from groups: [what the others are, members, outsiders]. */
export function oddGen(id: string, topicId: string, level: Level, what: string, groups: [string, string[], string[]][]): Generator {
  return recipe(id, topicId, level,
    { given: `**${what}** के चार विकल्प। तीन एक जैसे हैं।`, find: 'वह एक जो बाकी तीन से अलग है।', start: 'जो तीन मेल खाते हैं, उन पर सही लगाओ। बचा हुआ उत्तर है।' },
    (r) => {
      const [label, members, outs] = r.pick(groups);
      const out = r.pick(outs), three = r.shuffle(members).slice(0, 3);
      return mcq4(`इनमें से कौन-सा ${label} नहीं है?`, out, three, ['"नहीं" शब्द पर ध्यान दो। जो तीन मेल खाते हैं, उन्हें छोड़ दो।'], [`${three.join(', ')}: ये मेल खाते हैं।`, `${out} मेल नहीं खाता।`]);
    });
}
