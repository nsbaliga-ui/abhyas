import type { Generator, Rng } from '../../types';
import { AR_HINTS, linear, linearPlain, machine, n, seqText } from '../helpers';

const nonZero = (r: Rng, min: number, max: number) => {
  let v = 0;
  while (v === 0) v = r.int(min, max);
  return v;
};
const terms = (a: number, b: number, count = 4) => Array.from({ length: count }, (_, i) => a * (i + 1) + b);
const ordinal = (k: number) => {
  const s = k % 100 >= 11 && k % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[k % 10] ?? 'th';
  return `${k}${s}`;
};

type Op = { label: string; apply: (x: number) => number; inv: string; invApply: (x: number) => number };
const ops = {
  add: (k: number): Op => ({ label: `+ ${k}`, apply: (x) => x + k, inv: `− ${k}`, invApply: (x) => x - k }),
  sub: (k: number): Op => ({ label: `− ${k}`, apply: (x) => x - k, inv: `+ ${k}`, invApply: (x) => x + k }),
  mul: (k: number): Op => ({ label: `× ${k}`, apply: (x) => x * k, inv: `÷ ${k}`, invApply: (x) => x / k }),
};

export const generators: Generator[] = [
  // ---------- 9.1 ----------
  {
    id: 'g91-next', topicId: 'm8-u9-1', level: 1,
    make(r) {
      const d = r.pick([2, 3, 4, 5, 6, 7, 8, 9, -2, -3, -4, -5]);
      const a = d > 0 ? r.int(1, 20) : r.int(30, 60);
      const t = [a, a + d, a + 2 * d, a + 3 * d];
      const next = a + 4 * d;
      return {
        type: 'input', prompt: `A sequence starts ${seqText(t)} What is the next term?`, answer: { kind: 'number', value: next },
        hints: ['Find the difference between neighbouring terms.', `The terms go ${d > 0 ? 'up' : 'down'} by ${Math.abs(d)} each time.`],
        solution: [`Each term is ${Math.abs(d)} ${d > 0 ? 'more' : 'less'} than the one before.`, `${n(t[3])} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${n(next)}`],
      };
    },
  },
  {
    id: 'g91-write', topicId: 'm8-u9-1', level: 1,
    make(r) {
      const d = nonZero(r, -6, 9);
      const a = r.int(1, 25);
      const t = [0, 1, 2, 3].map((i) => a + i * d);
      const rule = d > 0 ? `add ${d}` : `subtract ${-d}`;
      return {
        type: 'input', prompt: `The first term of a sequence is ${a}. The term-to-term rule is "${rule}". Write the first four terms.`,
        answer: { kind: 'numbers', values: t },
        hints: [`Start with ${a}.`, `${a} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${n(t[1])}. Keep going.`],
        solution: [`${t.map(n).join(', ')}`],
      };
    },
  },
  {
    id: 'g91-twostep', topicId: 'm8-u9-1', level: 2,
    make(r) {
      const m = r.pick([2, 3]);
      const c = r.pick([-2, -1, 1, 2, 3]);
      const a = r.int(1, 4);
      const t = [a];
      for (let i = 0; i < 3; i++) t.push(t[i] * m + c);
      const rule = `multiply by ${m}, then ${c > 0 ? 'add' : 'subtract'} ${Math.abs(c)}`;
      return {
        type: 'input', prompt: `The first term is ${a}. The term-to-term rule is "${rule}". Write the first four terms.`,
        answer: { kind: 'numbers', values: t },
        hints: ['Do BOTH steps every time.', `2nd term = ${a} × ${m} ${c > 0 ? '+' : '−'} ${Math.abs(c)} = ${t[1]}`],
        solution: [`1st = ${a}`, ...[1, 2, 3].map((i) => `${ordinal(i + 1)} = ${t[i - 1]} × ${m} ${c > 0 ? '+' : '−'} ${Math.abs(c)} = ${t[i]}`)],
      };
    },
  },
  {
    id: 'g91-pos', topicId: 'm8-u9-1', level: 2,
    make(r) {
      const a = r.int(2, 9);
      const b = nonZero(r, -5, 9);
      const k = r.pick([10, 12, 15, 20, 25, 30, 50, 100]);
      const v = a * k + b;
      const rule = `term = ${a} × position ${b > 0 ? '+' : '−'} ${Math.abs(b)}`;
      return {
        type: 'input', prompt: `The position-to-term rule is: ${rule}. What is the ${ordinal(k)} term?`, answer: { kind: 'number', value: v },
        hints: [`Put position = ${k} into the rule.`, `${a} × ${k} = ${a * k}`],
        solution: [`${a} × ${k} ${b > 0 ? '+' : '−'} ${Math.abs(b)} = ${a * k} ${b > 0 ? '+' : '−'} ${Math.abs(b)} = ${v}`],
      };
    },
  },
  {
    id: 'g91-back', topicId: 'm8-u9-1', level: 3,
    make(r) {
      const d = r.int(3, 9);
      const k = r.int(4, 6);
      const first = r.int(1, 15);
      const kth = first + (k - 1) * d;
      return {
        type: 'input', prompt: `A sequence has the term-to-term rule "add ${d}". The ${ordinal(k)} term is ${kth}. What is the 1st term?`,
        answer: { kind: 'number', value: first },
        hints: [`Work backwards: subtract ${d} to go back one term.`, `You need to go back ${k - 1} terms: subtract ${d} × ${k - 1} = ${d * (k - 1)} altogether.`],
        solution: [`Going back ${k - 1} steps: ${kth} − ${k - 1} × ${d} = ${kth} − ${d * (k - 1)} = ${first}`],
      };
    },
  },
  // ---------- 9.2 ----------
  {
    id: 'g92-tt', topicId: 'm8-u9-2', level: 1,
    make(r) {
      const d = r.pick([3, 4, 5, 6, 7, 8, 9, 11, -3, -4, -5, -6, -7]);
      const a = d > 0 ? r.int(1, 20) : r.int(40, 80);
      const t = [0, 1, 2, 3].map((i) => a + i * d);
      const label = (x: number) => (x > 0 ? `Add ${x}` : `Subtract ${-x}`);
      const opts = [label(d), label(-d), `Multiply by ${Math.abs(d)}`, label(d + (d > 0 ? 1 : -1))];
      return {
        type: 'mcq', prompt: `What is the term-to-term rule for ${seqText(t)}`, options: opts, answer: 0,
        hints: ['Find the difference between neighbouring terms.', `${n(t[1])} − ${n(t[0])} = ?`],
        solution: [`${n(t[1])} − ${n(t[0])} = ${n(d)}, and it is the same every time.`, `Rule: ${label(d).toLowerCase()}`],
      };
    },
  },
  {
    id: 'g92-box', topicId: 'm8-u9-2', level: 2,
    make(r) {
      const a = r.int(2, 9);
      const b = nonZero(r, -6, 10);
      const t = terms(a, b);
      return {
        type: 'input', prompt: `The position-to-term rule for ${seqText(t)} is: term = ${a} × position + □. What number goes in the box?`,
        answer: { kind: 'number', value: b },
        hints: [`The ${a} times table is ${terms(a, 0).join(', ')}.`, `What do you add to ${a} to get ${n(t[0])}? (It could be negative.)`],
        solution: [`${a} × 1 = ${a}, but the 1st term is ${n(t[0])}.`, `${n(t[0])} − ${a} = ${n(b)}`, `term = ${a} × position ${b > 0 ? '+' : '−'} ${Math.abs(b)}`],
      };
    },
  },
  {
    id: 'g92-50th', topicId: 'm8-u9-2', level: 3,
    make(r) {
      const a = r.int(3, 9);
      const b = nonZero(r, -6, 8);
      const k = r.pick([20, 30, 40, 50, 100]);
      const t = terms(a, b);
      return {
        type: 'input', prompt: `Here is a sequence: ${seqText(t)} Find the position-to-term rule, then use it to find the ${ordinal(k)} term.`,
        answer: { kind: 'number', value: a * k + b },
        hints: [`Difference = ${a}. Compare with the ${a} times table.`, `term = ${a} × position ${b > 0 ? '+' : '−'} ${Math.abs(b)}. Now put position = ${k}.`],
        solution: [`Difference = ${a} → ${a} × position`, `term = ${a} × position ${b > 0 ? '+' : '−'} ${Math.abs(b)}`, `${ordinal(k)} term = ${a} × ${k} ${b > 0 ? '+' : '−'} ${Math.abs(b)} = ${a * k + b}`],
      };
    },
  },
  {
    id: 'g92-geo', topicId: 'm8-u9-2', level: 2,
    make(r) {
      const m = r.pick([2, 3, 4, 5, 10]);
      const a = r.pick([1, 2, 3, 5]);
      const t = [a, a * m, a * m * m, a * m * m * m];
      const opts = [`Multiply by ${m}`, `Add ${t[1] - t[0]}`, `Multiply by ${m + 1}`, `Add ${t[2] - t[1]}`];
      return {
        type: 'mcq', prompt: `What is the term-to-term rule for ${seqText(t)}`, options: opts, answer: 0,
        hints: ['Are the jumps the same each time? If not, try multiplying.', `${t[0]} × ? = ${t[1]}`],
        solution: [`${t[0]} × ${m} = ${t[1]}, ${t[1]} × ${m} = ${t[2]}, ${t[2]} × ${m} = ${t[3]}`, `Rule: multiply by ${m}`],
      };
    },
  },
  // ---------- 9.3 ----------
  {
    id: 'g93-kth', topicId: 'm8-u9-3', level: 1,
    make(r) {
      const a = r.int(2, 9);
      const b = nonZero(r, -9, 12);
      const k = r.pick([5, 8, 10, 12, 15, 20, 25, 40]);
      return {
        type: 'input', prompt: `The nth term of a sequence is $${linear(a, b)}$. Find the ${ordinal(k)} term.`,
        answer: { kind: 'number', value: a * k + b },
        hints: [`Put n = ${k}.`, `${a} × ${k} = ${a * k}`],
        solution: [`${a} × ${k} ${b > 0 ? '+' : '−'} ${Math.abs(b)} = ${a * k + b}`],
      };
    },
  },
  {
    id: 'g93-first4', topicId: 'm8-u9-3', level: 1,
    make(r) {
      const a = r.pick([2, 3, 4, 5, 6, 7, 10, -2, -3]);
      const b = a < 0 ? r.int(15, 30) : nonZero(r, -6, 9);
      const t = terms(a, b);
      return {
        type: 'input', prompt: `Write the first four terms of the sequence with nth term $${linear(a, b)}$.`,
        answer: { kind: 'numbers', values: t },
        hints: ['Put n = 1, 2, 3, 4.', `n = 1 gives ${n(t[0])}.`],
        solution: t.map((v, i) => `n = ${i + 1}: ${linear(a, b).replace(/(\d*)n/, (_m, c) => `${c || 1} × ${i + 1}`)} = ${n(v)}`),
      };
    },
  },
  {
    id: 'g93-find', topicId: 'm8-u9-3', level: 2,
    make(r) {
      const a = r.int(2, 9);
      const b = nonZero(r, -6, 10);
      const t = terms(a, b);
      return {
        type: 'input', prompt: `Find the nth term of the sequence ${seqText(t)}`, prefix: 'nth term = ',
        answer: { kind: 'expr', value: linearPlain(a, b), variable: 'n' },
        hints: [`Difference = ${a}, so it starts with ${a}n.`, `${a}n gives ${terms(a, 0).join(', ')}. How do you get from these to the sequence?`],
        solution: [`Difference = ${a} → ${a}n`, `${a}n: ${terms(a, 0).join(', ')}`, `Sequence is ${Math.abs(b)} ${b > 0 ? 'more' : 'less'}`, `nth term = ${linear(a, b)}`],
      };
    },
  },
  {
    id: 'g93-find-down', topicId: 'm8-u9-3', level: 3,
    make(r) {
      const a = -r.int(2, 6);
      const b = r.int(20, 40);
      const t = terms(a, b);
      return {
        type: 'input', prompt: `Find the nth term of the sequence ${seqText(t)}`, prefix: 'nth term = ',
        answer: { kind: 'expr', value: linearPlain(a, b), variable: 'n' },
        hints: [`The sequence goes DOWN by ${-a}, so use ${a}n (written −${-a}n).`, `−${-a}n gives ${terms(a, 0).map(n).join(', ')}. How much do you add?`],
        solution: [`Difference = ${n(a)} → ${n(a)}n`, `${n(a)}n: ${terms(a, 0).map(n).join(', ')}`, `Sequence is ${b} more`, `nth term = ${linear(a, b)}`],
      };
    },
  },
  {
    id: 'g93-which', topicId: 'm8-u9-3', level: 3,
    make(r) {
      const a = r.int(2, 9);
      const b = nonZero(r, -7, 9);
      const k = r.int(12, 60);
      const v = a * k + b;
      return {
        type: 'input', prompt: `A sequence has nth term $${linear(a, b)}$. Which term (position number) is equal to ${v}?`, prefix: 'n = ',
        answer: { kind: 'number', value: k },
        hints: [`Make an equation: ${linear(a, b)} = ${v}.`, `${a}n = ${v - b}. Now divide by ${a}.`],
        solution: [`${linear(a, b)} = ${v}`, `${a}n = ${v - b}`, `n = ${k}`],
      };
    },
  },
  {
    id: 'g93-isin', topicId: 'm8-u9-3', level: 3,
    make(r) {
      const a = r.int(3, 9);
      const b = nonZero(r, -7, 9);
      const yes = r.next() < 0.5;
      const k = r.int(10, 40);
      const v = a * k + b + (yes ? 0 : r.int(1, a - 1));
      const nn = (v - b) / a;
      return {
        type: 'tf', prompt: `${v} is a term of the sequence with nth term $${linear(a, b)}$.`, answer: yes,
        hints: [`Solve ${linear(a, b)} = ${v}.`, 'Is n a whole number?'],
        solution: [`${a}n = ${v - b} → n = ${Number.isInteger(nn) ? nn : nn.toFixed(2) + '…'}`, yes ? `Whole number, so ${v} IS the ${ordinal(k)} term. True.` : 'Not a whole number, so it is NOT a term. False.'],
      };
    },
  },
  {
    id: 'g93-ar', topicId: 'm8-u9-3', level: 2,
    make(r) {
      const a = r.int(2, 9);
      const b = nonZero(r, -5, 9);
      const k = r.pick([10, 20, 30, 50]);
      const right = a * k + b;
      const kind = r.pick(['A', 'B', 'C', 'D'] as const);
      const sub = `Putting n = ${k} into $${linear(a, b)}$ gives ${a} × ${k} ${b > 0 ? '+' : '−'} ${Math.abs(b)} = ${right}.`;
      const diff = `The sequence with nth term $${linear(a, b)}$ goes up by ${a} each time.`;
      const wrongDiff = `The sequence with nth term $${linear(a, b)}$ goes up by ${Math.abs(b) === a ? a + 1 : Math.abs(b)} each time.`;
      const A = `The ${ordinal(k)} term of the sequence with nth term $${linear(a, b)}$ is ${kind === 'D' ? right + a : right}.`;
      const R = kind === 'A' ? sub : kind === 'B' ? diff : kind === 'C' ? wrongDiff : diff;
      const why = {
        A: ['A is TRUE.', 'R is TRUE.', 'Substituting n is exactly how we find the term, so R explains A → (A)'],
        B: ['A is TRUE.', `R is TRUE (the number in front of n is ${a}).`, 'But the difference is not WHY the term is that value — substitution is. → (B)'],
        C: ['A is TRUE.', `R is FALSE — the difference is ${a}, the number in front of n.`, 'A true, R false → (C)'],
        D: [`A is FALSE — the ${ordinal(k)} term is ${right}.`, `R is TRUE (it goes up by ${a}).`, 'A false, R true → (D)'],
      }[kind];
      return {
        type: 'ar', prompt: '', assertion: A, reason: R, answer: kind,
        hints: [AR_HINTS.checkA + ` Put n = ${k}.`, AR_HINTS.checkR, AR_HINTS.explain],
        solution: [`${a} × ${k} ${b > 0 ? '+' : '−'} ${Math.abs(b)} = ${right}`, ...why],
      };
    },
  },
  // ---------- 9.4 ----------
  {
    id: 'g94-fwd', topicId: 'm8-u9-4', level: 1,
    make(r) {
      const steps = r.shuffle([ops.mul(r.int(2, 6)), r.next() < 0.5 ? ops.add(r.int(1, 9)) : ops.sub(r.int(1, 5))]);
      const x = r.int(2, 12);
      const mid = steps[0].apply(x);
      const out = steps[1].apply(mid);
      return {
        type: 'input', prompt: `Here is a function machine. The input is ${x}. What is the output?`, figure: machine(steps.map((s) => s.label)),
        answer: { kind: 'number', value: out },
        hints: [`Do the steps in order: first ${steps[0].label}, then ${steps[1].label}.`, `${x} ${steps[0].label} = ${n(mid)}`],
        solution: [`${x} ${steps[0].label} = ${n(mid)}`, `${n(mid)} ${steps[1].label} = ${n(out)}`],
      };
    },
  },
  {
    id: 'g94-back', topicId: 'm8-u9-4', level: 2,
    make(r) {
      const steps = r.shuffle([ops.mul(r.int(2, 6)), r.next() < 0.5 ? ops.add(r.int(1, 9)) : ops.sub(r.int(1, 5))]);
      const x = r.int(2, 12);
      const out = steps[1].apply(steps[0].apply(x));
      const mid = steps[1].invApply(out);
      return {
        type: 'input', prompt: `Here is a function machine. The output is ${n(out)}. What was the input?`, figure: machine(steps.map((s) => s.label)),
        answer: { kind: 'number', value: x },
        hints: [`Work backwards. Undo the LAST step first: ${steps[1].inv}.`, `${n(out)} ${steps[1].inv} = ${n(mid)}. Now undo ${steps[0].label}.`],
        solution: [`${n(out)} ${steps[1].inv} = ${n(mid)}`, `${n(mid)} ${steps[0].inv} = ${x}`, `Check: ${x} ${steps[0].label} ${steps[1].label} = ${n(out)} ✓`],
      };
    },
  },
  {
    id: 'g94-eq', topicId: 'm8-u9-4', level: 2,
    make(r) {
      const m = r.int(2, 9);
      const c = nonZero(r, -9, 12);
      const x = r.int(1, 12);
      const y = m * x + c;
      return {
        type: 'input', prompt: `The function is $y = ${linear(m, c, 'x')}$. Find $y$ when $x = ${x}$.`, prefix: 'y = ',
        answer: { kind: 'number', value: y },
        hints: [`Replace x with ${x}.`, `${m} × ${x} = ${m * x}`],
        solution: [`y = ${m} × ${x} ${c > 0 ? '+' : '−'} ${Math.abs(c)} = ${n(y)}`],
      };
    },
  },
  {
    id: 'g94-eq-back', topicId: 'm8-u9-4', level: 3,
    make(r) {
      const m = r.int(2, 9);
      const c = nonZero(r, -9, 12);
      const x = r.int(1, 12);
      const y = m * x + c;
      return {
        type: 'input', prompt: `The function is $y = ${linear(m, c, 'x')}$. Find $x$ when $y = ${n(y)}$.`, prefix: 'x = ',
        answer: { kind: 'number', value: x },
        hints: [`Write the equation: ${linear(m, c, 'x')} = ${n(y)}.`, `${c > 0 ? 'Subtract' : 'Add'} ${Math.abs(c)} first: ${m}x = ${n(y - c)}.`],
        solution: [`${linear(m, c, 'x')} = ${n(y)}`, `${m}x = ${n(y - c)}`, `x = ${x}`],
      };
    },
  },
  {
    id: 'g94-table', topicId: 'm8-u9-4', level: 3,
    make(r) {
      const m = r.int(2, 7);
      const c = nonZero(r, -5, 9);
      const xs = [1, 2, 3, 4];
      const ys = xs.map((x) => m * x + c);
      return {
        type: 'input', prompt: `Here is a table for a function.\n- Input $x$: ${xs.join(', ')}\n- Output $y$: ${ys.map(n).join(', ')}\n\nFind the function.`, prefix: 'y = ',
        answer: { kind: 'expr', value: linearPlain(m, c, 'x'), variable: 'x' },
        hints: [`When x goes up by 1, y goes up by ${m} → starts with ${m}x.`, `${m}x gives ${xs.map((x) => m * x).join(', ')}. How do you get y?`],
        solution: [`y goes up by ${m} → ${m}x`, `${m}x: ${xs.map((x) => m * x).join(', ')}`, `y is ${Math.abs(c)} ${c > 0 ? 'more' : 'less'}`, `y = ${linear(m, c, 'x')}`],
      };
    },
  },
  {
    id: 'g94-match', topicId: 'm8-u9-4', level: 2,
    make(r) {
      const m = r.int(2, 6);
      let c = r.int(1, 9);
      if (c === m) c = m + 1;
      const mulFirst = r.next() < 0.5;
      const right = mulFirst ? `$x \\to ${m}x + ${c}$` : `$x \\to ${m}(x + ${c})$`;
      const opts = [right, mulFirst ? `$x \\to ${m}(x + ${c})$` : `$x \\to ${m}x + ${c}$`, `$x \\to ${c}x + ${m}$`, `$x \\to x + ${m + c}$`];
      return {
        type: 'mcq', prompt: `Which function matches this machine?`, figure: machine(mulFirst ? [`× ${m}`, `+ ${c}`] : [`+ ${c}`, `× ${m}`]),
        options: opts, answer: 0,
        hints: ['Start with x and follow the steps in order.', mulFirst ? `x × ${m} = ${m}x. Then + ${c}.` : `x + ${c} first — then the WHOLE thing is × ${m}, so use brackets.`],
        solution: mulFirst ? [`x × ${m} = ${m}x`, `${m}x + ${c}`] : [`x + ${c}`, `(x + ${c}) × ${m} = ${m}(x + ${c})`],
      };
    },
  },
];

