import type { Generator } from '../../types';
import { tidy } from '../../lib/rng';
import { linear, seqText } from '../helpers';
import { NAMES, SHOP_ITEMS, cap, fourOptions, n, nonZero, ordinal } from '../genkit';

// More EASY (level 1) question recipes for Units 9 and 10, so warm-up practice does not feel the same every time.
// Every answer is calculated, never typed in by hand.

const U91 = 'm8-u9-1', U92 = 'm8-u9-2', U93 = 'm8-u9-3', U94 = 'm8-u9-4', U101 = 'm8-u10-1', U102 = 'm8-u10-2';
const addRule = (d: number) => (d >= 0 ? `add ${d}` : `subtract ${-d}`);
const seq = (a: number, d: number, k = 4) => Array.from({ length: k }, (_, i) => a + i * d);

export const generators: Generator[] = [
  // ======================= 9.1 / 9.2 Sequences and rules =======================
  {
    id: 'x91-down', topicId: U91, level: 1,
    make(r) {
      const d = r.int(2, 9), a = d * r.int(5, 9) + r.int(0, 9);
      const t = seq(a, -d);
      return {
        type: 'input', prompt: `Write the next term of this sequence: ${seqText(t)}`,
        answer: { kind: 'number', value: a - 4 * d },
        hints: ['The numbers are getting smaller. By how much each time?', `${t[0]} − ${t[1]} = ${d}`],
        solution: [`Term-to-term rule: subtract ${d}`, `${t[3]} − ${d} = ${a - 4 * d}`],
      };
    },
  },
  {
    id: 'x92-ttmcq', topicId: U92, level: 1,
    make(r) {
      const d = r.next() < 0.75 ? r.int(2, 12) : -r.int(2, 8), a = d > 0 ? r.int(1, 20) : r.int(40, 70);
      const t = seq(a, d);
      const right = cap(addRule(d));
      const options = fourOptions(right, [cap(addRule(-d)), cap(addRule(a)), `Multiply by ${Math.abs(d)}`, cap(addRule(d + 1))], (k) => cap(addRule(d + k + 1)));
      return {
        type: 'mcq', prompt: `What is the term-to-term rule for ${seqText(t)}`, options, answer: 0,
        hints: ['Look at how you get from one term to the NEXT term.', `${n(t[0])} → ${n(t[1])}: what changed?`],
        solution: [`${n(t[1])} − ${n(t[0])} = ${n(d)}, ${n(t[2])} − ${n(t[1])} = ${n(d)}`, `Rule: ${addRule(d)}`],
      };
    },
  },
  {
    id: 'x92-gap', topicId: U92, level: 1,
    make(r) {
      const d = r.int(2, 11), a = r.int(1, 15), gap = r.int(1, 3);
      const t = seq(a, d, 5);
      const shown = t.map((v, i) => (i === gap ? '__' : String(v))).join(', ');
      return {
        type: 'input', prompt: `Find the missing term: ${shown}`,
        answer: { kind: 'number', value: t[gap] },
        hints: ['Find the term-to-term rule from two terms that are next to each other.', `The rule is ${addRule(d)}.`],
        solution: [`Rule: ${addRule(d)}`, `${t[gap - 1]} + ${d} = ${t[gap]}`, `Check: ${t[gap]} + ${d} = ${t[gap + 1]} ✓`],
      };
    },
  },
  {
    id: 'x92-times', topicId: U92, level: 1,
    make(r) {
      const d = r.int(2, 12), k = r.pick([5, 6, 8, 10, 12, 20]);
      return {
        type: 'input', prompt: `The position-to-term rule of a sequence is **term = ${d} × position**. What is the ${ordinal(k)} term?`,
        answer: { kind: 'number', value: d * k },
        hints: ['Put the position number into the rule.', `${d} × ${k}`],
        solution: [`Term = ${d} × ${k} = ${d * k}`],
      };
    },
  },
  {
    id: 'x92-tf', topicId: U92, level: 1,
    make(r) {
      const d = r.int(2, 9), a = r.int(1, 12), t = seq(a, d, 3), truth = r.next() < 0.5;
      const said = truth ? d : r.pick([d + 1, d - 1 || d + 2, a]);
      const ok = said === d;
      return {
        type: 'tf', prompt: `True or false? The term-to-term rule of ${seqText(t)} is "add ${said}".`, answer: ok,
        hints: [`Work out ${t[1]} − ${t[0]}.`],
        solution: [`${t[1]} − ${t[0]} = ${d}, so the rule is add ${d}`, ok ? '→ True' : '→ False'],
      };
    },
  },

  // ======================= 9.3 Using the nth term =======================
  {
    id: 'x93-multiples', topicId: U93, level: 1,
    make(r) {
      const d = r.int(2, 12), t = seq(d, d);
      return {
        type: 'input', prompt: `Write the nth term of the sequence ${seqText(t)}`,
        answer: { kind: 'expr', value: `${d}n`, variable: 'n' },
        hints: [`These are the multiples of ${d} (the ${d} times table).`, `The 1st term is ${d} × 1, the 2nd is ${d} × 2, …`],
        solution: [`Each term is ${d} × its position`, `nth term = ${d}n`],
      };
    },
  },
  {
    id: 'x93-diff', topicId: U93, level: 1,
    make(r) {
      const a = r.int(2, 9), b = nonZero(r, -6, 9), k = r.int(1, 4);
      const v = a * k + b;
      return {
        type: 'input', prompt: `A sequence has nth term **${linear(a, b)}**. What is the ${ordinal(k)} term?`,
        answer: { kind: 'number', value: v },
        hints: [`Put n = ${k} into ${linear(a, b)}.`, `${a} × ${k} first.`],
        solution: [`${a} × ${k} ${b >= 0 ? '+' : '−'} ${Math.abs(b)} = ${a * k} ${b >= 0 ? '+' : '−'} ${Math.abs(b)} = ${n(v)}`],
      };
    },
  },
  {
    id: 'x93-tf', topicId: U93, level: 1,
    make(r) {
      const a = r.int(2, 6), b = r.int(1, 7), truth = r.next() < 0.5;
      const real = seq(a + b, a, 3);
      const shown = truth ? real : r.pick([seq(b + 1, a, 3), seq(a + b, b, 3), seq(a, a, 3)]);
      const ok = shown.every((v, i) => v === real[i]);
      return {
        type: 'tf', prompt: `True or false? The sequence with nth term ${linear(a, b)} starts ${seqText(shown)}`, answer: ok,
        hints: ['Put n = 1, then n = 2, then n = 3 into the nth term.'],
        solution: [`n = 1: ${a} + ${b} = ${real[0]}`, `n = 2: ${2 * a} + ${b} = ${real[1]}`, `n = 3: ${3 * a} + ${b} = ${real[2]}`, `So it starts ${seqText(real)} → ${ok ? 'True' : 'False'}`],
      };
    },
  },

  // ======================= 9.4 Functions =======================
  {
    id: 'x94-onestep', topicId: U94, level: 1,
    make(r) {
      const kind = r.pick(['+', '−', '×']), k = kind === '×' ? r.int(2, 9) : r.int(3, 20), x = r.int(2, 12);
      const y = kind === '+' ? x + k : kind === '−' ? x - k : x * k;
      const rule = kind === '+' ? `x + ${k}` : kind === '−' ? `x − ${k}` : `${k}x`;
      const undo = kind === '+' ? `${n(y)} − ${k}` : kind === '−' ? `${n(y)} + ${k}` : `${y} ÷ ${k}`;
      return {
        type: 'input', prompt: `The function is **x → ${rule}**. The output is ${n(y)}. What was the input?`,
        answer: { kind: 'number', value: x },
        hints: ['Work backwards: do the opposite (inverse) operation.', `Undo it: ${undo}`],
        solution: [`Inverse: ${undo} = ${x}`, `Check: ${kind === '×' ? `${k} × ${x}` : `${x} ${kind} ${k}`} = ${n(y)} ✓`],
      };
    },
  },
  {
    id: 'x94-tablemcq', topicId: U94, level: 1,
    make(r) {
      const a = r.int(2, 6), b = r.int(0, 5);
      const xs = [1, 2, 3];
      const ys = xs.map((x) => a * x + b);
      const right = `x → ${linear(a, b, 'x')}`;
      const options = fourOptions(right, [`x → ${linear(1, ys[0] - 1, 'x')}`, `x → ${linear(a + 1, b - 1, 'x')}`, `x → ${linear(1, a, 'x')}`, `x → ${linear(a, b + 1, 'x')}`], (k) => `x → ${linear(a + k, b, 'x')}`);
      return {
        type: 'mcq', prompt: `Which function gives this table?\n- x: ${xs.join(', ')}\n- y: ${ys.join(', ')}`, options, answer: 0,
        hints: ['Test each option with x = 1, then x = 2. It must work for ALL of them.'],
        solution: [`${linear(a, b, 'x')}: x = 1 → ${ys[0]}, x = 2 → ${ys[1]}, x = 3 → ${ys[2]} ✓`],
      };
    },
  },
  {
    id: 'x94-tf', topicId: U94, level: 1,
    make(r) {
      const a = r.int(2, 9), b = r.int(1, 9), x = r.int(2, 10), truth = r.next() < 0.5;
      const y = a * x + b, said = truth ? y : r.pick([a * (x + b), a + x + b, y + a]);
      return {
        type: 'tf', prompt: `True or false? The function **x → ${linear(a, b, 'x')}** maps ${x} to ${said}.`, answer: said === y,
        hints: ['Multiply first, then add.'],
        solution: [`${a} × ${x} + ${b} = ${a * x} + ${b} = ${y}`, said === y ? '→ True' : `${said} ≠ ${y} → False`],
      };
    },
  },
  {
    id: 'x94-machine', topicId: U94, level: 1,
    make(r) {
      const a = r.int(2, 6), b = r.int(1, 12), x = r.int(1, 10);
      const subtract = r.next() < 0.4 && a * x > b;
      const y = subtract ? a * x - b : a * x + b;
      return {
        type: 'input', prompt: `A function machine does **× ${a}** and then **${subtract ? '−' : '+'} ${b}**. What comes out when ${x} goes in?`,
        answer: { kind: 'number', value: y },
        hints: ['Do the steps in order: first the ×, then the next step.', `${x} × ${a} = ${a * x}`],
        solution: [`${x} × ${a} = ${a * x}`, `${a * x} ${subtract ? '−' : '+'} ${b} = ${y}`],
      };
    },
  },

  // ======================= 10.1 Percentages =======================
  {
    id: 'x101-ten', topicId: U101, level: 1,
    make(r) {
      const x = 10 * r.int(3, 90), p = r.pick([10, 20, 30, 50, 5, 1]);
      const v = tidy((p * x) / 100);
      const how = p === 50 ? `half of ${x}` : p === 1 ? `${x} ÷ 100` : p === 5 ? `half of 10% (${x / 10})` : `${p / 10} × 10% (10% = ${x / 10})`;
      return {
        type: 'input', prompt: `Work out **${p}% of ${x}** in your head.`,
        answer: { kind: 'number', value: v },
        hints: ['10% means divide by 10.', `${p}% = ${how}`],
        solution: p === 10 ? [`10% of ${x} = ${x} ÷ 10 = ${v}`] : [`10% of ${x} = ${x / 10}`, `${p}% = ${how} = ${v}`],
      };
    },
  },
  {
    id: 'x101-marks', topicId: U101, level: 1,
    make(r) {
      const out = r.pick([10, 20, 25, 50]), got = r.int(Math.ceil(out / 3), out);
      const pct = tidy((got / out) * 100);
      return {
        type: 'input', suffix: '%', prompt: `${cap(r.pick(NAMES))} scored ${got} out of ${out} in a quiz. What is that as a percentage?`,
        answer: { kind: 'number', value: pct },
        hints: [`Make the "out of" into 100: ${out} × ${100 / out} = 100.`, `Do the same to ${got}.`],
        solution: [`${got}/${out} = ${got * (100 / out)}/100 = ${pct}%`],
      };
    },
  },
  {
    id: 'x101-frac', topicId: U101, level: 1,
    make(r) {
      const pairs: [string, string, string[]][] = [
        ['50%', '½', ['⅕', '¼', '⅒']], ['25%', '¼', ['½', '⅕', '⅖']], ['75%', '¾', ['⅞', '⅔', '⅗']], ['10%', '⅒', ['⅕', '1/100', '¼']],
        ['20%', '⅕', ['½', '⅒', '¼']], ['1%', '1/100', ['⅒', '1/1000', '⅕']], ['40%', '⅖', ['¼', '⅗', '¾']], ['5%', '1/20', ['⅕', '1/50', '⅒']],
      ];
      const [p, fr, wrong] = r.pick(pairs);
      return {
        type: 'mcq', prompt: `Which fraction is the same as **${p}**?`, options: [fr, ...wrong], answer: 0,
        hints: ['Per cent means "out of 100". Write it over 100, then simplify.'],
        solution: [fr === '1/100' ? `${p} = 1/100` : `${p} = ${parseInt(p)}/100 = ${fr}`],
      };
    },
  },
  {
    id: 'x101-up10', topicId: U101, level: 1,
    make(r) {
      const it = r.pick(SHOP_ITEMS), price = 100 * r.int(1, 20), up = r.next() < 0.5, p = r.pick([10, 50, 20]);
      const ch = (p * price) / 100, v = up ? price + ch : price - ch;
      return {
        type: 'input', prefix: '₹',
        prompt: up ? `A ${it.name} cost ₹${price}. The price went **up** by ${p}%. What is the new price?` : `A ${it.name} cost ₹${price}. The price went **down** by ${p}%. What is the new price?`,
        answer: { kind: 'number', value: v },
        hints: [`First find ${p}% of ${price}.`, up ? 'Up: add it on.' : 'Down: take it away.'],
        solution: [`${p}% of ${price} = ${ch}`, `${price} ${up ? '+' : '−'} ${ch} = ₹${v}`],
      };
    },
  },

  // ======================= 10.2 Multipliers =======================
  {
    id: 'x102-decimal', topicId: U102, level: 1,
    make(r) {
      const p = r.pick([3, 5, 7, 8, 12, 15, 25, 30, 45, 60, 75, 120, 150]);
      return {
        type: 'input', prompt: `Write **${p}%** as a decimal.`,
        answer: { kind: 'number', value: tidy(p / 100) },
        hints: ['Divide by 100: move the digits two places to the right of the point.', p < 10 ? `${p}% = 0.0${p} (careful with the 0!)` : `${p} ÷ 100`],
        solution: [`${p}% = ${p} ÷ 100 = ${tidy(p / 100)}`],
      };
    },
  },
  {
    id: 'x102-updown', topicId: U102, level: 1,
    make(r) {
      const m = r.pick([1.05, 1.1, 1.25, 1.4, 0.9, 0.75, 0.6, 0.95, 1.02, 0.98]);
      const sayUp = r.next() < 0.5, up = m > 1;
      return {
        type: 'tf', prompt: `True or false? Multiplying by **${m}** makes an amount ${sayUp ? 'bigger (an increase)' : 'smaller (a decrease)'}.`, answer: sayUp === up,
        hints: ['Is the multiplier more than 1 or less than 1?'],
        solution: [`${m} is ${up ? 'more' : 'less'} than 1, so it is ${up ? 'an increase' : 'a decrease'} → ${sayUp === up ? 'True' : 'False'}`],
      };
    },
  },
  {
    id: 'x102-mult', topicId: U102, level: 1,
    make(r) {
      const up = r.next() < 0.5, p = r.pick([5, 10, 20, 25, 30, 40, 50]);
      const m = tidy(up ? 1 + p / 100 : 1 - p / 100);
      return {
        type: 'input', prompt: `What decimal multiplier gives a ${p}% **${up ? 'increase' : 'decrease'}**?`,
        answer: { kind: 'number', value: m },
        hints: [`${up ? 'Increase: 100% + ' : 'Decrease: 100% − '}${p}% = ${up ? 100 + p : 100 - p}%`, 'Now write that percentage as a decimal.'],
        solution: [`${up ? 100 + p : 100 - p}% = ${m}`],
      };
    },
  },
  {
    id: 'x102-use', topicId: U102, level: 1,
    make(r) {
      const m = r.pick([1.1, 1.2, 1.5, 0.5, 0.9, 0.8]), x = 10 * r.int(2, 30);
      const v = tidy(x * m);
      return {
        type: 'input', prompt: `Multiply ${x} by the multiplier **${m}**. What is the answer?`,
        answer: { kind: 'number', value: v },
        hints: [`${m} = ${m > 1 ? `1 + ${tidy(m - 1)}` : `1 − ${tidy(1 - m)}`}`, `So ${x} × ${m} = ${x} ${m > 1 ? '+' : '−'} ${tidy(Math.abs(m - 1))} × ${x}`],
        solution: [`${tidy(Math.abs(m - 1))} × ${x} = ${tidy(Math.abs(m - 1) * x)}`, `${x} ${m > 1 ? '+' : '−'} ${tidy(Math.abs(m - 1) * x)} = ${v}`],
      };
    },
  },
];

