import type { AnswerSpec, ARChoice, Question, Response } from '../types';
import { sameExpression } from './expr';

export const AR_OPTIONS: { key: ARChoice; text: string }[] = [
  { key: 'A', text: 'Both A and R are true, and R is the correct explanation of A.' },
  { key: 'B', text: 'Both A and R are true, but R is NOT the correct explanation of A.' },
  { key: 'C', text: 'A is true, but R is false.' },
  { key: 'D', text: 'A is false, but R is true.' },
];

/** Matching answers are stored as "2,0,-1,1": for each left item, the index of the right item paired with it (−1 = not yet). */
export const parseMatch = (r: unknown, n: number): number[] => {
  const v = typeof r === 'string' && r ? r.split(',').map(Number) : [];
  return Array.from({ length: n }, (_, i) => (Number.isInteger(v[i]) ? v[i] : -1));
};
export const matchRightCount = (q: Extract<Question, { type: 'match' }>, r: Response) =>
  parseMatch(r, q.pairs.length).filter((v, i) => v === i).length;

/** Is this question from the Marathi book? */
export const isMarathi = (q: { topicId: string }) => q.topicId.startsWith('mr');
/** Is this question from the Hindi book? */
export const isHindi = (q: { topicId: string }) => q.topicId.startsWith('hi');
/** True/False labels in the book's language. */
export const tfLabel = (q: { topicId: string }, v: boolean) =>
  isMarathi(q) ? (v ? 'बरोबर (True)' : 'चूक (False)') : isHindi(q) ? (v ? 'सही (True)' : 'गलत (False)') : v ? 'True' : 'False';

const clean = (s: string) => s.replace(/[\u2010-\u2015\u2212]/g, '-').replace(/\s+/g, ' ').trim();

/** Reads "45", "-3", "₹ 1,250", "75%", "3/4", "1 1/2", "54 cm" → number (or null). */
export function parseNumber(input: string): number | null {
  let s = clean(input).toLowerCase();
  s = s.replace(/^(₹|rs\.?|\$)\s*/, '');
  s = s.replace(/\s*(%|°|cm|mm|km|kg|g|m|l|ml|rupees|students|people|sticks|matchsticks|dots)$/, '');
  s = s.trim();
  const mixed = s.match(/^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (mixed) {
    const v = Number(mixed[2]) + Number(mixed[3]) / Number(mixed[4]);
    return mixed[1] ? -v : v;
  }
  s = s.replace(/,/g, '').replace(/\s+/g, '');
  const frac = s.match(/^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/);
  if (frac) {
    const d = Number(frac[2]);
    return d === 0 ? null : Number(frac[1]) / d;
  }
  if (/^[-+]?(\d+\.?\d*|\.\d+)$/.test(s)) return Number(s);
  return null;
}

export function parseNumberList(input: string): number[] | null {
  const parts = clean(input)
    .split(/[,;]|\s+(?=[-\d.])/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length === 0) return null;
  const nums = parts.map(parseNumber);
  return nums.some((n) => n === null) ? null : (nums as number[]);
}

const normText = (s: string) =>
  clean(s)
    .toLowerCase()
    .replace(/[.!?।]+$/, '')
    .replace(/[\u200c\u200d\u093c]/g, '') // Hindi: joiners and the nukta dot do not matter (ज़ = ज)
    .replace(/\u0901/g, '\u0902') // chandrabindu = anusvara (माँ = मां)
    .replace(/([a-z])[-−–](?=[a-z])/g, '$1 ') // "high-yielding" = "high yielding"
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC') // "Harṣha" = "Harsha"
    .replace(/\s+/g, ' ');

export function checkTyped(spec: AnswerSpec, input: string): boolean {
  if (!input || !input.trim()) return false;
  switch (spec.kind) {
    case 'number': {
      const n = parseNumber(input);
      if (n === null) return false;
      const tol = spec.tolerance ?? 1e-9;
      return Math.abs(n - spec.value) <= tol + 1e-9 * Math.abs(spec.value);
    }
    case 'numbers': {
      const list = parseNumberList(input);
      if (!list || list.length !== spec.values.length) return false;
      return list.every((n, i) => Math.abs(n - spec.values[i]) < 1e-9);
    }
    case 'expr': {
      // allow "T(n) = 3n + 2", "y = 2x - 1", "nth term = ..."
      const rhs = input.includes('=') ? input.slice(input.lastIndexOf('=') + 1) : input;
      return sameExpression(rhs, spec.value, spec.variable);
    }
    case 'text': {
      // "the retina" and "retina" both count
      const core = (s: string) => normText(s).replace(/^(the|a|an) /, '');
      // "south-east", "south east" and "southeast" all count, whatever dash the keyboard makes
      const compact = (s: string) => core(s).replace(/[\s\-\u2010-\u2015\u2212\u00ad]/g, '');
      return spec.accept.some((a) => core(a) === core(input) || compact(a) === compact(input));
    }
  }
}

export function isCorrect(q: Question, r: Response): boolean {
  if (r === null || r === undefined) return false;
  switch (q.type) {
    case 'mcq':
      return r === q.answer;
    case 'tf':
      return r === q.answer;
    case 'ar':
      return r === q.answer;
    case 'input':
      return typeof r === 'string' && checkTyped(q.answer, r);
    case 'match':
      return matchRightCount(q, r) === q.pairs.length;
    case 'write':
      return r === true; // she marks it herself after comparing with the model answer
  }
}

export function isAnswered(q: Question, r: Response): boolean {
  if (r === null || r === undefined) return false;
  if (q.type === 'input') return typeof r === 'string' && r.trim().length > 0;
  if (q.type === 'match') return parseMatch(r, q.pairs.length).every((v) => v >= 0);
  return true;
}

const fmtNum = (n: number) => {
  const s = String(Math.round(n * 1e6) / 1e6);
  return s.replace('-', '−');
};

/** The correct answer written out, for showing after a question. */
export function answerText(q: Question): string {
  switch (q.type) {
    case 'mcq':
      return q.options[q.answer];
    case 'tf':
      return tfLabel(q, q.answer);
    case 'match':
      return q.pairs.map(([a, b]) => `${a} → ${b}`).join(';  ');
    case 'write':
      return q.model;
    case 'ar':
      return `(${q.answer}) ${AR_OPTIONS.find((o) => o.key === q.answer)!.text}`;
    case 'input': {
      const a = q.answer;
      const core =
        a.kind === 'number' ? fmtNum(a.value)
        : a.kind === 'numbers' ? a.values.map(fmtNum).join(', ')
        : a.kind === 'expr' ? a.value
        : a.accept[0];
      return `${q.prefix ?? ''}${core}${q.suffix ? (q.suffix === '%' || q.suffix === '°' ? '' : ' ') + q.suffix : ''}`.trim();
    }
  }
}

/** Plain answer text that the checker accepts — used by tests. */
export function typedAnswerFor(spec: AnswerSpec): string {
  switch (spec.kind) {
    case 'number':
      return String(spec.value);
    case 'numbers':
      return spec.values.join(', ');
    case 'expr':
      return spec.value;
    case 'text':
      return spec.accept[0];
  }
}

/** What the student answered, as text. */
export function responseText(q: Question, r: Response): string {
  if (r === null || r === undefined || r === '') return '(no answer)';
  switch (q.type) {
    case 'mcq':
      return q.options[r as number] ?? '(no answer)';
    case 'tf':
      return r ? 'True' : 'False';
    case 'ar':
      return `(${r})`;
    case 'input':
      return String(r);
    case 'match': {
      const m = parseMatch(r, q.pairs.length);
      return q.pairs.map(([a], i) => `${a} → ${m[i] >= 0 ? q.pairs[m[i]][1] : '?'}`).join(';  ');
    }
    case 'write':
      return r ? 'I got it right' : 'Not yet';
  }
}
