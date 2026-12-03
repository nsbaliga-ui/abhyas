import type { ARChoice, AnswerSpec, Level, Question, QuestionDraft } from '../types';

type Extra = { figure?: string; prefix?: string; suffix?: string; fixedOrder?: boolean };

// Builders keep the content files short. topicId is filled in by `inTopic`.
export const mcq = (id: string, level: Level, prompt: string, options: string[], answer: number, hints: string[], solution: string[], extra: Extra = {}): Question =>
  ({ type: 'mcq', id, topicId: '', level, prompt, options, answer, hints, solution, source: 'bank', ...extra }) as Question;

export const tf = (id: string, level: Level, prompt: string, answer: boolean, hints: string[], solution: string[], extra: Extra = {}): Question =>
  ({ type: 'tf', id, topicId: '', level, prompt, answer, hints, solution, source: 'bank', ...extra }) as Question;

export const ar = (id: string, level: Level, assertion: string, reason: string, answer: ARChoice, hints: string[], solution: string[]): Question =>
  ({ type: 'ar', id, topicId: '', level, prompt: '', assertion, reason, answer, hints, solution, source: 'bank' }) as Question;

const input = (id: string, level: Level, prompt: string, answer: AnswerSpec, hints: string[], solution: string[], extra: Extra = {}): Question =>
  ({ type: 'input', id, topicId: '', level, prompt, answer, hints, solution, source: 'bank', ...extra }) as Question;

export const num = (id: string, level: Level, prompt: string, value: number, hints: string[], solution: string[], extra: Extra = {}) =>
  input(id, level, prompt, { kind: 'number', value }, hints, solution, extra);

export const list = (id: string, level: Level, prompt: string, values: number[], hints: string[], solution: string[], extra: Extra = {}) =>
  input(id, level, prompt, { kind: 'numbers', values }, hints, solution, extra);

export const expr = (id: string, level: Level, prompt: string, value: string, variable: string, hints: string[], solution: string[], extra: Extra = {}) =>
  input(id, level, prompt, { kind: 'expr', value, variable }, hints, solution, extra);

export function inTopic(topicId: string, qs: Question[]): Question[] {
  return qs.map((q) => ({ ...q, topicId, id: `${topicId}:${q.id}` }));
}

/** Format a number for display: −3 with a real minus sign, 1,250 style grouping off (kids type plain). */
export const n = (x: number) => (x < 0 ? `−${Math.abs(x)}` : String(x));

/** "3n + 2", "4n − 1", "28 − 3n", "5n" */
export function linear(a: number, b: number, v = 'n'): string {
  const ax = a === 1 ? v : a === -1 ? `−${v}` : `${n(a)}${v}`;
  if (b === 0) return ax;
  if (a < 0) return `${b} − ${Math.abs(a) === 1 ? '' : Math.abs(a)}${v}`;
  return b > 0 ? `${ax} + ${b}` : `${ax} − ${Math.abs(b)}`;
}

/** Same as `linear` but in a form the checker can read ("-" instead of "−"). */
export const linearPlain = (a: number, b: number, v = 'n') => linear(a, b, v).replace(/−/g, '-');

export const seqText = (xs: number[], more = true) => xs.map(n).join(', ') + (more ? ', …' : '');

export const AR_HINTS = {
  checkA: 'Step 1: Decide if Assertion (A) is true or false on its own. Work it out!',
  checkR: 'Step 2: Decide if Reason (R) is true or false on its own.',
  explain: 'Step 3: If both are true, read it as "A is true BECAUSE R". Does R really explain WHY A is true?',
};

export function draft(d: QuestionDraft): QuestionDraft {
  return d;
}

/** Pick 3 distinct wrong options different from the right answer. */
export function distractors(correct: number, candidates: number[]): number[] {
  const out: number[] = [];
  for (const c of candidates) {
    if (c !== correct && !out.includes(c) && Number.isFinite(c)) out.push(c);
    if (out.length === 3) break;
  }
  let k = 1;
  while (out.length < 3) {
    const c = correct + k * (k % 2 ? 1 : -1) * 3;
    if (!out.includes(c) && c !== correct) out.push(c);
    k++;
  }
  return out;
}

// ---------- Figures (SVG, drawn with currentColor so they work in light and dark) ----------

function frame(width: number, height: number, body: string) {
  return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">${body}</svg>`;
}

/** Matchstick patterns: a row of k squares for k = 1..count */
export function squaresPatterns(count = 3, s = 26) {
  let x = 10;
  let body = '';
  for (let k = 1; k <= count; k++) {
    const y = 16;
    for (let i = 0; i <= k; i++) body += `<line x1="${x + i * s}" y1="${y}" x2="${x + i * s}" y2="${y + s}"/>`;
    for (let i = 0; i < k; i++) {
      body += `<line x1="${x + i * s}" y1="${y}" x2="${x + (i + 1) * s}" y2="${y}"/>`;
      body += `<line x1="${x + i * s}" y1="${y + s}" x2="${x + (i + 1) * s}" y2="${y + s}"/>`;
    }
    body += `<text x="${x + (k * s) / 2}" y="${y + s + 24}" text-anchor="middle" font-size="13" fill="currentColor" stroke="none">Pattern ${k}</text>`;
    x += k * s + 40;
  }
  return frame(x, 72, body);
}

/** Matchstick patterns: a strip of k triangles for k = 1..count */
export function trianglesPatterns(count = 3, s = 30) {
  const h = s * 0.866;
  let x0 = 10;
  let body = '';
  for (let k = 1; k <= count; k++) {
    const y = 12;
    const zig: [number, number][] = [];
    for (let i = 0; i < k + 2; i++) {
      const bottom = i % 2 === 0;
      zig.push([x0 + (i * s) / 2, bottom ? y + h : y]);
    }
    const seg = (a: [number, number], b: [number, number]) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;
    for (let i = 0; i < k + 1; i++) body += seg(zig[i], zig[i + 1]);
    for (let i = 0; i < k; i++) body += seg(zig[i], zig[i + 2]);
    const width = ((k + 1) * s) / 2;
    body += `<text x="${x0 + width / 2}" y="${y + h + 24}" text-anchor="middle" font-size="13" fill="currentColor" stroke="none">Pattern ${k}</text>`;
    x0 += width + 40;
  }
  return frame(x0, 68, body);
}

/** A simple two-step function machine diagram */
export function machine(steps: string[], input = 'input', output = 'output') {
  const boxW = 64, gap = 34;
  let x = 8;
  let body = `<text x="${x}" y="38" font-size="15" fill="currentColor" stroke="none">${input}</text>`;
  x += input.length * 8 + 10;
  for (const st of steps) {
    body += `<line x1="${x}" y1="33" x2="${x + gap - 8}" y2="33" stroke-width="2"/><path d="M${x + gap - 14} 27 L${x + gap - 6} 33 L${x + gap - 14} 39" stroke-width="2"/>`;
    x += gap;
    body += `<rect x="${x}" y="12" width="${boxW}" height="42" rx="8" stroke-width="2"/><text x="${x + boxW / 2}" y="39" text-anchor="middle" font-size="17" font-weight="600" fill="currentColor" stroke="none">${st}</text>`;
    x += boxW;
  }
  body += `<line x1="${x}" y1="33" x2="${x + gap - 8}" y2="33" stroke-width="2"/><path d="M${x + gap - 14} 27 L${x + gap - 6} 33 L${x + gap - 14} 39" stroke-width="2"/>`;
  x += gap;
  body += `<text x="${x + 4}" y="38" font-size="15" fill="currentColor" stroke="none">${output}</text>`;
  x += output.length * 8 + 16;
  return frame(x, 66, body);
}
