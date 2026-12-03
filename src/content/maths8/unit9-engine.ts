import type { Generator } from '../../types';
import { linear, linearPlain, machine, seqText, squaresPatterns, trianglesPatterns } from '../helpers';
import { NAMES, SHOP_ITEMS, TEAMS, arQuestion, cap, fourOptions, n, nonZero, ordinal, posRule, sgn, terms } from '../genkit';

// Extra question recipes for Unit 9. Every answer is calculated, never typed in by hand.

const T1 = 'm8-u9-1', T2 = 'm8-u9-2', T3 = 'm8-u9-3', T4 = 'm8-u9-4';

export const generators: Generator[] = [
  // ======================= 9.1 Generating sequences =======================
  {
    id: 'e91-nets', topicId: T1, level: 1,
    make(r) {
      const name = r.pick(NAMES), a = r.int(2, 8), d = r.int(3, 9), k = r.int(4, 8);
      const v = a + (k - 1) * d;
      return {
        type: 'input', suffix: 'runs',
        prompt: `In net practice, ${name} has scored ${a} runs after the 1st over. ${name} adds ${d} runs every over after that. How many runs will ${name} have after the ${ordinal(k)} over?`,
        answer: { kind: 'number', value: v },
        hints: [`Write the sequence: ${a}, ${a + d}, ${a + 2 * d}, …`, `From the 1st to the ${ordinal(k)} over there are ${k - 1} jumps of ${d}.`],
        solution: [`Sequence: ${seqText(terms(d, a - d, 4))}`, `${a} + ${k - 1} × ${d} = ${a} + ${(k - 1) * d} = ${v} runs`],
      };
    },
  },
  {
    id: 'e91-savings', topicId: T1, level: 1,
    make(r) {
      const name = r.pick(NAMES), item = r.pick(SHOP_ITEMS).name;
      const start = 10 * r.int(2, 15), d = 10 * r.int(2, 10), k = r.int(3, 10);
      const v = start + d * k;
      return {
        type: 'input', prefix: '₹',
        prompt: `${name} is saving for a ${item}. ${name} has ₹${start} now and adds ₹${d} every week. How much will ${name} have after ${k} weeks?`,
        answer: { kind: 'number', value: v },
        hints: [`After 1 week: ${start} + ${d} = ${start + d}. After 2 weeks: ${start + 2 * d}.`, `After ${k} weeks, ${name} has added ${d} × ${k}.`],
        solution: [`Money added = ${d} × ${k} = ₹${d * k}`, `Total = ${start} + ${d * k} = ₹${v}`],
      };
    },
  },
  {
    id: 'e91-missing', topicId: T1, level: 2,
    make(r) {
      const d = r.pick([3, 4, 5, 6, 7, 8, 9, 11, 12, -3, -4, -5, -6, -7]);
      const a = d > 0 ? r.int(1, 30) : r.int(60, 100);
      const t = [0, 1, 2, 3, 4].map((i) => a + i * d);
      const gap = r.int(1, 3);
      const shown = t.map((v, i) => (i === gap ? '___' : n(v))).join(', ');
      return {
        type: 'input', prompt: `Find the missing term: ${shown}, …`,
        answer: { kind: 'number', value: t[gap] },
        hints: ['Look at two terms next to each other to find the difference.', `The terms go ${d > 0 ? 'up' : 'down'} by ${Math.abs(d)}.`],
        solution: [`Difference = ${n(d)}`, `${n(t[gap - 1])} ${sgn(d)} = ${n(t[gap])}`],
      };
    },
  },
  {
    id: 'e91-nonlinear', topicId: T1, level: 2,
    make(r) {
      const kind = r.int(0, 4);
      let t: number[], next: number, rule: string;
      if (kind === 0) { const a = r.pick([1, 2, 3, 5]), m = r.pick([2, 3]); t = [a, a * m, a * m * m, a * m ** 3]; next = a * m ** 4; rule = `multiply by ${m}`; }
      else if (kind === 1) { const s = r.int(1, 4); t = [s, s + 1, s + 2, s + 3].map((x) => x * x); next = (s + 4) ** 2; rule = 'square numbers (add 2 more each time)'; }
      else if (kind === 2) { const a = r.int(1, 10); t = [a, a + 1, a + 3, a + 6]; next = a + 10; rule = 'add 1, then 2, then 3, then 4 …'; }
      else if (kind === 3) { const a = r.pick([64, 96, 128, 160, 320]); t = [a, a / 2, a / 4, a / 8]; next = a / 16; rule = 'divide by 2 (halve)'; }
      else { const a = r.int(2, 5); t = [a, a + 2, a + 6, a + 12]; next = a + 20; rule = 'add 2, then 4, then 6, then 8 …'; }
      return {
        type: 'input', prompt: `What is the next term? ${seqText(t)}`,
        answer: { kind: 'number', value: next },
        hints: ['The differences are NOT the same, so try something else.', 'Write the differences underneath, or try multiplying or dividing.'],
        solution: [`Rule: ${rule}`, `Next term = ${next}`],
      };
    },
  },
  {
    id: 'e91-islinear', topicId: T1, level: 1,
    make(r) {
      const linearSeq = r.next() < 0.5;
      let t: number[];
      if (linearSeq) { const d = nonZero(r, -8, 9), a = r.int(d < 0 ? 40 : 1, d < 0 ? 70 : 20); t = [0, 1, 2, 3, 4].map((i) => a + i * d); }
      else { const a = r.int(1, 6); t = r.next() < 0.5 ? [a, 2 * a, 4 * a, 8 * a, 16 * a] : [a, a + 1, a + 3, a + 6, a + 10]; }
      const diffs = t.slice(1).map((v, i) => v - t[i]);
      return {
        type: 'tf', prompt: `The sequence ${seqText(t)} is a **linear** sequence.`, answer: linearSeq,
        hints: ['Find the differences between neighbouring terms.', 'Linear means the difference is always the same.'],
        solution: [`Differences: ${diffs.map(n).join(', ')}`, linearSeq ? 'All the same → linear. True.' : 'They change → not linear. False.'],
      };
    },
  },
  {
    id: 'e91-pattern', topicId: T1, level: 2,
    make(r) {
      const squares = r.next() < 0.5;
      const k = r.int(5, 12);
      const v = squares ? 3 * k + 1 : 2 * k + 1;
      return {
        type: 'input', suffix: 'matchsticks', figure: squares ? squaresPatterns(3) : trianglesPatterns(3),
        prompt: `Here are some matchstick patterns. How many matchsticks will Pattern ${k} need?`,
        answer: { kind: 'number', value: v },
        hints: [`Count the matchsticks in Patterns 1, 2 and 3: ${squares ? '4, 7, 10' : '3, 5, 7'}.`, `Each new pattern needs ${squares ? 3 : 2} more matchsticks.`],
        solution: squares
          ? ['4, 7, 10, … goes up by 3.', `Rule: matchsticks = 3 × pattern number + 1`, `Pattern ${k}: 3 × ${k} + 1 = ${v}`]
          : ['3, 5, 7, … goes up by 2.', `Rule: matchsticks = 2 × pattern number + 1`, `Pattern ${k}: 2 × ${k} + 1 = ${v}`],
      };
    },
  },
  {
    id: 'e91-stadium', topicId: T1, level: 3,
    make(r) {
      const a = r.pick([20, 24, 30, 36, 40]), d = r.int(2, 6), k = r.int(10, 25);
      const v = a + (k - 1) * d;
      return {
        type: 'input', suffix: 'seats',
        prompt: `In a cricket stadium, the 1st row of a stand has ${a} seats. Each row has ${d} more seats than the row in front. How many seats are in row ${k}?`,
        answer: { kind: 'number', value: v },
        hints: [`Rows: ${a}, ${a + d}, ${a + 2 * d}, …`, `From row 1 to row ${k} there are ${k - 1} jumps of ${d}.`],
        solution: [`${a} + ${k - 1} × ${d}`, `= ${a} + ${(k - 1) * d} = ${v} seats`],
      };
    },
  },
  {
    id: 'e91-firstover', topicId: T1, level: 3,
    make(r) {
      const a = r.int(1, 15), d = r.int(3, 9), target = r.pick([50, 75, 100, 150, 200]);
      let k = 1;
      while (a + (k - 1) * d <= target) k++;
      const v = a + (k - 1) * d;
      return {
        type: 'input', prompt: `A sequence starts at ${a} and the term-to-term rule is "add ${d}". What is the first term that is **greater than ${target}**?`,
        answer: { kind: 'number', value: v },
        hints: [`The terms are ${a}, ${a + d}, ${a + 2 * d}, … — all ${a % d === 0 ? 'multiples of ' + d : `${a % d} more than a multiple of ${d}`}.`, `Find the term just below ${target}, then add ${d}.`],
        solution: [`The ${ordinal(k - 1)} term is ${v - d}, which is not greater than ${target}.`, `The ${ordinal(k)} term is ${v - d} + ${d} = ${v}.`],
      };
    },
  },
  {
    id: 'e91-twostep5', topicId: T1, level: 3,
    make(r) {
      const m = r.pick([2, 3]), c = r.pick([-1, 1, 2, -2]), a = r.int(1, 3);
      const t = [a];
      for (let i = 0; i < 4; i++) t.push(t[i] * m + c);
      return {
        type: 'input', prompt: `The first term of a sequence is ${a}. The term-to-term rule is "multiply by ${m}, then ${c > 0 ? 'add' : 'subtract'} ${Math.abs(c)}". What is the 5th term?`,
        answer: { kind: 'number', value: t[4] },
        hints: ['Work out each term in turn — do both steps each time.', `2nd term = ${a} × ${m} ${sgn(c)} = ${t[1]}`],
        solution: t.slice(1).map((v, i) => `${ordinal(i + 2)} term = ${t[i]} × ${m} ${sgn(c)} = ${v}`),
      };
    },
  },
  {
    id: 'e91-ar', topicId: T1, level: 2,
    make(r) {
      const d = r.int(2, 9), a = r.int(1, 20);
      const t = [a, a + d, a + 2 * d, a + 3 * d];
      const next = a + 4 * d;
      const kind = r.int(0, 1);
      if (kind === 0) {
        return arQuestion(r, {
          aTrue: `The sequence ${seqText(t)} is linear.`,
          aFalse: `The sequence ${seqText(t)} is NOT linear.`,
          rExplains: `Each term is ${d} more than the term before it.`,
          rUnrelated: `The first term of the sequence is ${a}.`,
          rFalse: `Each term is ${d + 1} more than the term before it.`,
          whyATrue: `the differences are all ${d}`,
          whyAFalse: `the differences are all ${d}, so it IS linear`,
          whyRFalse: `the terms go up by ${d}, not ${d + 1}`,
          whyUnrelated: 'knowing the first term does not tell you the sequence is linear',
          hintA: 'Find the differences.',
        });
      }
      return arQuestion(r, {
        aTrue: `The next term of ${seqText(t)} is ${next}.`,
        aFalse: `The next term of ${seqText(t)} is ${next + d}.`,
        rExplains: `The term-to-term rule is "add ${d}".`,
        rUnrelated: `All the terms of this sequence are ${a > 0 ? 'positive' : 'whole numbers'}.`,
        rFalse: `The term-to-term rule is "multiply by ${d}".`,
        whyATrue: `${t[3]} + ${d} = ${next}`,
        whyAFalse: `${t[3]} + ${d} = ${next}, not ${next + d}`,
        whyRFalse: `${a} × ${d} = ${a * d}, which is not ${t[1]}`,
        whyUnrelated: 'that does not tell you what the next term is',
      });
    },
  },

  // ======================= 9.2 Finding rules =======================
  {
    id: 'e92-posmcq', topicId: T2, level: 2,
    make(r) {
      const a = r.int(2, 9), b = nonZero(r, -6, 9);
      const t = terms(a, b);
      const right = posRule(a, b);
      const options = fourOptions(right, [posRule(a, t[0]), `term = position ${sgn(a)}`, posRule(a, -b), posRule(t[0], 0), posRule(a + 1, b - 1)], (k) => posRule(a, b + k));
      return {
        type: 'mcq', prompt: `Which position-to-term rule gives ${seqText(t)}`, options, answer: 0,
        hints: [`The difference is ${a}, so the rule starts with "${a} × position".`, `Test each option with position 1. Which one gives ${n(t[0])}?`],
        solution: [`Difference = ${a} → ${a} × position`, `${a} × 1 = ${a}; to get ${n(t[0])} we ${b > 0 ? 'add' : 'subtract'} ${Math.abs(b)}`, right],
      };
    },
  },
  {
    id: 'e92-scoreboard', topicId: T2, level: 2,
    make(r) {
      const team = r.pick(TEAMS), a = r.int(5, 12), b = r.int(1, 9);
      const t = terms(a, b);
      return {
        type: 'input', prefix: 'runs = ',
        prompt: `The scoreboard shows the total runs of ${team} after each over:\n- After over 1, 2, 3, 4: ${t.join(', ')}\n\nThey keep scoring at the same rate. Write a rule for the total runs after $n$ overs.`,
        answer: { kind: 'expr', value: linearPlain(a, b), variable: 'n' },
        hints: [`The runs go up by ${a} each over → start with ${a}n.`, `${a}n gives ${terms(a, 0).join(', ')}. How many more is the scoreboard?`],
        solution: [`Difference = ${a} → ${a}n`, `${a}n: ${terms(a, 0).join(', ')}`, `Scoreboard is ${b} more`, `runs = ${linear(a, b)}`],
      };
    },
  },
  {
    id: 'e92-pens', topicId: T2, level: 2,
    make(r) {
      const price = r.pick([10, 12, 15, 20, 25, 30]), fee = r.pick([20, 30, 40, 50]), k = r.int(8, 20);
      const t = terms(price, fee);
      return {
        type: 'input', prefix: '₹',
        prompt: `An online store sells pens. The total cost (with delivery) for 1, 2, 3, 4 pens is ₹${t.join(', ₹')}. Find the cost of ${k} pens.`,
        answer: { kind: 'number', value: price * k + fee },
        hints: [`Each extra pen adds ₹${price}. So the rule starts with ${price} × number of pens.`, `${price} × 1 = ${price}, but 1 pen costs ₹${t[0]} → the delivery charge is ₹${fee}.`],
        solution: [`Rule: cost = ${price} × pens + ${fee}`, `${k} pens: ${price} × ${k} + ${fee} = ${price * k} + ${fee} = ₹${price * k + fee}`],
      };
    },
  },
  {
    id: 'e92-tf', topicId: T2, level: 2,
    make(r) {
      const a = r.int(2, 9), b = nonZero(r, -6, 9);
      const t = terms(a, b);
      const ok = r.next() < 0.5;
      const shownB = ok ? b : r.pick([t[0], -b, b + a].filter((x) => x !== b));
      return {
        type: 'tf', prompt: `The position-to-term rule for ${seqText(t)} is ${posRule(a, shownB)}.`, answer: ok,
        hints: ['Test the rule with position 1 and position 2.', `Position 1 should give ${n(t[0])}.`],
        solution: [`Position 1: ${a} × 1 ${sgn(shownB)} = ${n(a + shownB)}`, ok ? 'It matches the sequence → True.' : `But the 1st term is ${n(t[0])} → False. The correct rule is ${posRule(a, b)}.`],
      };
    },
  },
  {
    id: 'e92-special', topicId: T2, level: 3,
    make(r) {
      const sets = [
        { t: [1, 4, 9, 16, 25], name: 'Square numbers' },
        { t: [1, 8, 27, 64, 125], name: 'Cube numbers' },
        { t: [1, 3, 6, 10, 15], name: 'Triangular numbers' },
        { t: [2, 4, 8, 16, 32], name: 'Powers of 2 (multiply by 2)' },
        { t: [2, 3, 5, 7, 11], name: 'Prime numbers' },
      ];
      const right = r.pick(sets);
      const options = [right.name, ...r.shuffle(sets.filter((s) => s !== right)).slice(0, 3).map((s) => s.name)];
      return {
        type: 'mcq', prompt: `Which special sequence is this? ${seqText(right.t)}`, options, answer: 0,
        hints: ['Look at the differences, or think about how each number is made.', 'Square = n × n, cube = n × n × n, triangular = 1, 1+2, 1+2+3, …'],
        solution: [`${right.t.join(', ')} are the ${right.name.toLowerCase()}.`],
      };
    },
  },
  {
    id: 'e92-ar', topicId: T2, level: 2,
    make(r) {
      const a = r.int(2, 9), b = r.int(1, 9);
      const t = terms(a, b);
      return arQuestion(r, {
        aTrue: `The position-to-term rule for ${seqText(t)} starts with "${a} × position".`,
        aFalse: `The position-to-term rule for ${seqText(t)} is ${posRule(a, t[0])}.`,
        rExplains: `The terms of the sequence go up by ${a} each time.`,
        rUnrelated: `The 2nd term of the sequence is ${t[1]}.`,
        rFalse: `The terms of the sequence go up by ${a + 1} each time.`,
        whyATrue: `the difference is ${a}`,
        whyAFalse: `position 1 gives ${a} + ${t[0]} = ${a + t[0]}, not ${t[0]}`,
        whyRFalse: `${t[1]} − ${t[0]} = ${a}`,
        whyUnrelated: 'one term on its own does not explain the rule',
      });
    },
  },
  {
    id: 'e92-geonext', topicId: T2, level: 1,
    make(r) {
      const m = r.pick([2, 3, 4, 5, 10]), a = r.pick([1, 2, 3]);
      const t = [a, a * m, a * m * m];
      return {
        type: 'input', prompt: `Find the term-to-term rule, then write the next term: ${seqText(t)}`,
        answer: { kind: 'number', value: a * m ** 3 },
        hints: ['The jumps are not the same — try multiplying.', `${a} × ? = ${a * m}`],
        solution: [`Rule: multiply by ${m}`, `${t[2]} × ${m} = ${a * m ** 3}`],
      };
    },
  },

  // ======================= 9.3 Using the nth term =======================
  {
    id: 'e93-whichmcq', topicId: T3, level: 2,
    make(r) {
      const a = r.int(2, 9), b = nonZero(r, -7, 9);
      const t = terms(a, b);
      const right = `$${linear(a, b)}$`;
      const options = fourOptions(right, [`$${linear(a, t[0])}$`, `$${linear(1, a)}$`, `$${linear(a, -b)}$`, `$${linear(t[0], 0)}$`], (k) => `$${linear(a + k, b - k)}$`);
      return {
        type: 'mcq', prompt: `Which nth term gives the sequence ${seqText(t)}`, options, answer: 0,
        hints: [`Difference = ${a}, so it starts with ${a}n.`, `Put n = 1 into each option. Which gives ${n(t[0])}?`],
        solution: [`${a}n: ${terms(a, 0).join(', ')}`, `The sequence is ${Math.abs(b)} ${b > 0 ? 'more' : 'less'}`, `nth term = ${linear(a, b)}`],
      };
    },
  },
  {
    id: 'e93-notebooks', topicId: T3, level: 2,
    make(r) {
      const p = r.pick([35, 40, 45, 50, 60]), fee = r.pick([25, 30, 40, 50]), k = r.int(5, 15);
      return {
        type: 'input', prefix: '₹',
        prompt: `A stationery shop charges ₹$(${p}n + ${fee})$ for $n$ notebooks (₹${fee} is the delivery charge). How much do ${k} notebooks cost?`,
        answer: { kind: 'number', value: p * k + fee },
        hints: [`Put n = ${k}.`, `${p} × ${k} = ${p * k}`],
        solution: [`${p} × ${k} + ${fee} = ${p * k} + ${fee} = ₹${p * k + fee}`],
      };
    },
  },
  {
    id: 'e93-diff', topicId: T3, level: 1,
    make(r) {
      const a = r.pick([2, 3, 4, 5, 6, 7, 8, 9, -2, -3, -4]), b = a < 0 ? r.int(20, 40) : nonZero(r, -9, 9);
      const options = fourOptions(n(a), [n(b), n(-a), n(a + b), String(Math.abs(b) + 1)], (k) => n(a + k * 2));
      return {
        type: 'mcq', prompt: `The nth term of a sequence is $${linear(a, b)}$. What is the difference between neighbouring terms?`, options, answer: 0,
        hints: ['The number in front of n tells you the difference.', `Check: n = 1 gives ${n(a + b)}, n = 2 gives ${n(2 * a + b)}.`],
        solution: [`Terms: ${seqText(terms(a, b, 3))}`, `Difference = ${n(a)}`],
      };
    },
  },
  {
    id: 'e93-meet', topicId: T3, level: 3,
    make(r) {
      const a1 = r.int(2, 5), a2 = a1 + r.int(1, 4), n0 = r.int(3, 12), b2 = r.int(-5, 8);
      const b1 = b2 + (a2 - a1) * n0;
      const v = a1 * n0 + b1;
      return {
        type: 'input', prefix: 'n = ',
        prompt: `Two sequences have nth terms $${linear(a1, b1)}$ and $${linear(a2, b2)}$. For which value of $n$ are the two terms equal?`,
        answer: { kind: 'number', value: n0 },
        hints: [`Make an equation: ${linear(a1, b1)} = ${linear(a2, b2)}.`, `Get the n's on one side: ${b1 - b2} = ${a2 - a1}n.`],
        solution: [`${linear(a1, b1)} = ${linear(a2, b2)}`, `${b1} ${sgn(-b2)} = ${a2}n − ${a1}n`, `${b1 - b2} = ${a2 - a1}n`, `n = ${n0}`, `Check: both give ${v} ✓`],
      };
    },
  },
  {
    id: 'e93-termtf', topicId: T3, level: 2,
    make(r) {
      const a = r.int(2, 9), b = nonZero(r, -7, 9), k = r.int(6, 30);
      const v = a * k + b;
      const ok = r.next() < 0.5;
      const shown = ok ? v : r.pick([v + a, v - a, Number(`${a}${k}`) + b]);
      return {
        type: 'tf', prompt: `The ${ordinal(k)} term of the sequence with nth term $${linear(a, b)}$ is ${shown}.`, answer: ok,
        hints: [`Put n = ${k}.`, `${a} × ${k} = ${a * k}`],
        solution: [`${a} × ${k} ${sgn(b)} = ${v}`, ok ? 'True.' : `Not ${shown} → False.`],
      };
    },
  },
  {
    id: 'e93-firstover', topicId: T3, level: 3,
    make(r) {
      const a = r.int(3, 9), b = nonZero(r, -6, 6), target = r.pick([50, 100, 150, 200, 250]);
      let k = 1;
      while (a * k + b <= target) k++;
      return {
        type: 'input', prompt: `A sequence has nth term $${linear(a, b)}$. What is the first term that is **greater than ${target}**?`,
        answer: { kind: 'number', value: a * k + b },
        hints: [`Try n = ${Math.floor(target / a)} and the numbers around it.`, `n = ${k - 1} gives ${a * (k - 1) + b}.`],
        solution: [`n = ${k - 1}: ${a * (k - 1) + b} (not greater than ${target})`, `n = ${k}: ${a * k + b}`],
      };
    },
  },
  {
    id: 'e93-ar2', topicId: T3, level: 3,
    make(r) {
      const a = r.int(3, 9), b = nonZero(r, -6, 8), k = r.int(10, 30);
      const v = a * k + b;
      const notV = v + r.int(1, a - 1);
      return arQuestion(r, {
        aTrue: `${v} is a term of the sequence with nth term $${linear(a, b)}$.`,
        aFalse: `${notV} is a term of the sequence with nth term $${linear(a, b)}$.`,
        rExplains: `Solving ${linear(a, b)} = ${v} gives n = ${k}, a whole number.`,
        rUnrelated: `The sequence with nth term $${linear(a, b)}$ goes up by ${a} each time.`,
        rFalse: `Solving ${linear(a, b)} = ${v} gives n = ${k + 1}.`,
        whyATrue: `${linear(a, b)} = ${v} → n = ${k}, a whole number`,
        whyAFalse: `${linear(a, b)} = ${notV} → n = ${((notV - b) / a).toFixed(2)}…, not a whole number`,
        whyRFalse: `n = ${k + 1} gives ${a * (k + 1) + b}, not ${v}`,
        whyUnrelated: 'the difference alone does not show that this number is in the sequence',
        hintA: `Solve ${linear(a, b)} = the number.`,
      });
    },
  },

  // ======================= 9.4 Functions =======================
  {
    id: 'e94-mapping', topicId: T4, level: 1,
    make(r) {
      const m = r.int(2, 9), c = r.int(0, 9), x = r.int(1, 12);
      const f = c === 0 ? `${m}x` : `${m}x + ${c}`;
      return {
        type: 'input', prompt: `The function is $x \\to ${f}$. What is the output when the input is ${x}?`,
        answer: { kind: 'number', value: m * x + c },
        hints: [`Replace x with ${x}.`, `${m} × ${x} = ${m * x}`],
        solution: [`${m} × ${x}${c ? ` + ${c}` : ''} = ${m * x + c}`],
      };
    },
  },
  {
    id: 'e94-shopcost', topicId: T4, level: 2,
    make(r) {
      const rate = r.pick([40, 50, 60, 80, 120]), fee = r.pick([10, 20, 30]), x = r.int(2, 9);
      const fruit = r.pick(['apples', 'mangoes', 'grapes', 'bananas', 'oranges']);
      return {
        type: 'input', prefix: '₹',
        prompt: `At the market, ${fruit} cost ₹${rate} per kg, and there is a ₹${fee} charge for a bag. The cost is $y = ${rate}x + ${fee}$, where $x$ is the number of kg. Find the cost of ${x} kg.`,
        answer: { kind: 'number', value: rate * x + fee },
        hints: [`Put x = ${x}.`, `${rate} × ${x} = ${rate * x}`],
        solution: [`y = ${rate} × ${x} + ${fee} = ${rate * x} + ${fee} = ₹${rate * x + fee}`],
      };
    },
  },
  {
    id: 'e94-autofare', topicId: T4, level: 3,
    make(r) {
      const base = r.pick([25, 30, 40]), perKm = r.pick([12, 15, 18, 20]), km = r.int(3, 15);
      const fare = base + perKm * km;
      return {
        type: 'input', suffix: 'km',
        prompt: `An auto-rickshaw charges ₹${base} to start, plus ₹${perKm} for every km. ${r.pick(NAMES)} paid ₹${fare} to go to the cricket ground. How many km was the journey?`,
        answer: { kind: 'number', value: km },
        hints: [`Take away the starting charge first: ${fare} − ${base}.`, `${fare - base} is for the km. Divide by ${perKm}.`],
        solution: [`${fare} − ${base} = ${fare - base}`, `${fare - base} ÷ ${perKm} = ${km} km`],
      };
    },
  },
  {
    id: 'e94-table', topicId: T4, level: 2,
    make(r) {
      const m = r.int(2, 7), c = nonZero(r, -5, 9);
      const xs = r.next() < 0.5 ? [0, 1, 2, 3] : [1, 2, 3, 4];
      return {
        type: 'input', prompt: `The function is $y = ${linear(m, c, 'x')}$. Find the outputs for the inputs ${xs.join(', ')}.`,
        answer: { kind: 'numbers', values: xs.map((x) => m * x + c) },
        hints: ['Put each input into the function in turn.', `x = ${xs[0]}: ${m} × ${xs[0]} ${sgn(c)} = ${n(m * xs[0] + c)}`],
        solution: xs.map((x) => `x = ${x}: ${m} × ${x} ${sgn(c)} = ${n(m * x + c)}`),
      };
    },
  },
  {
    id: 'e94-inverse', topicId: T4, level: 2,
    make(r) {
      const m = r.int(2, 6);
      let c = r.int(1, 9);
      if (c === m) c++;
      const mulFirst = r.next() < 0.5;
      const steps = mulFirst ? [`× ${m}`, `+ ${c}`] : [`+ ${c}`, `× ${m}`];
      const right = mulFirst ? `output → − ${c} → ÷ ${m} → input` : `output → ÷ ${m} → − ${c} → input`;
      const options = [
        right,
        mulFirst ? `output → ÷ ${m} → − ${c} → input` : `output → − ${c} → ÷ ${m} → input`,
        mulFirst ? `output → + ${c} → × ${m} → input` : `output → × ${m} → + ${c} → input`,
        mulFirst ? `output → − ${m} → ÷ ${c} → input` : `output → ÷ ${c} → − ${m} → input`,
      ];
      return {
        type: 'mcq', figure: machine(steps), prompt: 'What is the **inverse** of this function machine?', options, answer: 0,
        hints: ['Undo the LAST step first.', `The opposite of ${steps[1]} is ${steps[1].startsWith('+') ? '−' : '÷'} ${steps[1].slice(2)}.`],
        solution: ['Reverse the order and use inverse operations.', right],
      };
    },
  },
  {
    id: 'e94-same', topicId: T4, level: 2,
    make(r) {
      const m = r.int(2, 6), c = r.int(1, 7);
      const same = r.next() < 0.5;
      const other = same ? `${m}x + ${m * c}` : `${m}x + ${c}`;
      return {
        type: 'tf', prompt: `The functions $x \\to ${m}(x + ${c})$ and $x \\to ${other}$ give the same output for every input.`, answer: same,
        hints: [`Expand the brackets: ${m}(x + ${c}) = ?`, 'Or try the same input, like x = 1, in both.'],
        solution: [`${m}(x + ${c}) = ${m}x + ${m * c}`, same ? 'Same function → True.' : `${m}x + ${m * c} is not ${m}x + ${c} → False.`],
      };
    },
  },
  {
    id: 'e94-ar', topicId: T4, level: 2,
    make(r) {
      const m = r.int(2, 6), c = r.int(1, 9), x = r.int(2, 10);
      const y = m * x + c;
      return arQuestion(r, {
        aTrue: `If the output of $x \\to ${m}x + ${c}$ is ${y}, then the input is ${x}.`,
        aFalse: `If the output of $x \\to ${m}x + ${c}$ is ${y}, then the input is ${x + 1}.`,
        rExplains: `To work backwards you subtract ${c} and then divide by ${m}.`,
        rUnrelated: `The function $x \\to ${m}x + ${c}$ has two steps.`,
        rFalse: `To work backwards you divide by ${m} first and then subtract ${c}.`,
        whyATrue: `${y} − ${c} = ${y - c}, ${y - c} ÷ ${m} = ${x}`,
        whyAFalse: `${y} − ${c} = ${y - c}, ${y - c} ÷ ${m} = ${x}, not ${x + 1}`,
        whyRFalse: 'you must undo the LAST step (+ ' + c + ') first',
        whyUnrelated: 'having two steps does not tell you what the input is',
      });
    },
  },
  {
    id: 'e94-cap', topicId: T4, level: 3,
    make(r) {
      const team = r.pick(TEAMS), perWin = r.pick([2, 3, 4]), bonus = r.int(1, 5), wins = r.int(3, 10);
      const pts = perWin * wins + bonus;
      return {
        type: 'input', suffix: 'wins',
        prompt: `In a school cricket league, points $= ${perWin} \\times \\text{wins} + ${bonus}$ (the ${bonus} is a bonus for fair play). ${cap(team)} finished with ${pts} points. How many matches did they win?`,
        answer: { kind: 'number', value: wins },
        hints: [`Take away the bonus first: ${pts} − ${bonus}.`, `Then divide by ${perWin}.`],
        solution: [`${pts} − ${bonus} = ${pts - bonus}`, `${pts - bonus} ÷ ${perWin} = ${wins} wins`],
      };
    },
  },
];
