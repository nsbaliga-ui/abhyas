import type { ARChoice, QuestionDraft, Rng } from '../types';
import { AR_HINTS, n } from './helpers';

// ---------- small maths helpers shared by all question recipes ----------

export const nonZero = (r: Rng, min: number, max: number) => {
  let v = 0;
  while (v === 0) v = r.int(min, max);
  return v;
};

export const ordinal = (k: number) => {
  const s = k % 100 >= 11 && k % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[k % 10] ?? 'th';
  return `${k}${s}`;
};

/** a·1 + b, a·2 + b, … */
export const terms = (a: number, b: number, count = 4) => Array.from({ length: count }, (_, i) => a * (i + 1) + b);

/** "+ 5" or "− 5" */
export const sgn = (b: number) => (b >= 0 ? `+ ${b}` : `− ${-b}`);

/** "term = 3 × position + 2" */
export const posRule = (a: number, b: number) => (b === 0 ? `term = ${a} × position` : `term = ${a} × position ${sgn(b)}`);

/** Pick 3 different wrong answers, as strings, that are not equal to the right one. */
export function wrongOptions(right: string, candidates: string[]): string[] {
  const out: string[] = [];
  for (const c of candidates) if (c !== right && !out.includes(c)) out.push(c);
  return out.slice(0, 3);
}

/** Make sure there are exactly 4 distinct options with the correct one first. */
export function fourOptions(right: string, candidates: string[], filler: (k: number) => string): string[] {
  const wrong = wrongOptions(right, candidates);
  let k = 1;
  while (wrong.length < 3) {
    const f = filler(k++);
    if (f !== right && !wrong.includes(f)) wrong.push(f);
  }
  return [right, ...wrong];
}

// ---------- themes ----------

export const NAMES = ['Aarav', 'Diya', 'Riya', 'Kabir', 'Ananya', 'Ishaan', 'Meera', 'Rohan', 'Saanvi', 'Arjun', 'Tara', 'Vihaan', 'Anika', 'Dev', 'Kiara', 'Neel'];

export const SHOP_ITEMS: { name: string; prices: number[] }[] = [
  { name: 'school bag', prices: [600, 800, 900, 1000, 1200, 1500] },
  { name: 'cricket bat', prices: [800, 1000, 1200, 1500, 2000, 2500, 3000] },
  { name: 'pair of sports shoes', prices: [900, 1200, 1500, 1800, 2000, 2400] },
  { name: 'T-shirt', prices: [300, 400, 500, 600, 800] },
  { name: 'water bottle', prices: [200, 250, 300, 400, 500] },
  { name: 'geometry box', prices: [100, 120, 150, 200, 250] },
  { name: 'pair of headphones', prices: [500, 800, 1000, 1200, 1500, 2000] },
  { name: 'cricket ball', prices: [100, 150, 200, 250, 300, 400] },
  { name: 'pair of batting gloves', prices: [400, 500, 600, 800, 1000] },
  { name: 'storybook', prices: [200, 250, 300, 400, 450] },
  { name: 'watch', prices: [800, 1000, 1500, 2000, 2500] },
  { name: 'cricket helmet', prices: [1000, 1200, 1500, 1800, 2000] },
];

export const SHOPS = ['a sports shop', 'the mall', 'an online store', 'the market', 'a stationery shop'];

export const TEAMS = ['Mumbai Mavericks', 'Pune Panthers', 'Delhi Daredevils XI', 'Chennai Chargers', 'Bengaluru Blasters', 'Kolkata Kings XI'];

export const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

// ---------- Assertion & Reasoning recipe ----------

export interface ARParts {
  /** The assertion when it is TRUE, and a version of it that is FALSE */
  aTrue: string;
  aFalse: string;
  /** A true reason that EXPLAINS the true assertion */
  rExplains: string;
  /** A true statement that does NOT explain the assertion */
  rUnrelated: string;
  /** A false reason */
  rFalse: string;
  /** Short notes used in the worked solution */
  whyATrue: string;
  whyAFalse: string;
  whyRFalse: string;
  whyUnrelated: string;
  hintA?: string;
}

/** Build an A&R question with a random correct option (A, B, C or D). */
export function arQuestion(r: Rng, p: ARParts): QuestionDraft {
  const answer = r.pick(['A', 'B', 'C', 'D'] as const) as ARChoice;
  const assertion = answer === 'D' ? p.aFalse : p.aTrue;
  const reason = answer === 'A' ? p.rExplains : answer === 'B' ? p.rUnrelated : answer === 'C' ? p.rFalse : r.pick([p.rExplains, p.rUnrelated]);
  const solution =
    answer === 'A' ? [`A: ${p.whyATrue} → TRUE.`, 'R: TRUE.', 'R is the reason WHY A is true → (A)']
    : answer === 'B' ? [`A: ${p.whyATrue} → TRUE.`, 'R: TRUE.', `But ${p.whyUnrelated} → (B)`]
    : answer === 'C' ? [`A: ${p.whyATrue} → TRUE.`, `R: ${p.whyRFalse} → FALSE.`, 'A true, R false → (C)']
    : [`A: ${p.whyAFalse} → FALSE.`, 'R: TRUE.', 'A false, R true → (D)'];
  return {
    type: 'ar', prompt: '', assertion, reason, answer,
    hints: [AR_HINTS.checkA + (p.hintA ? ' ' + p.hintA : ''), AR_HINTS.checkR, AR_HINTS.explain],
    solution,
  };
}

export { n };
