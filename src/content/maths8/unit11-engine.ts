import type { Generator, Rng } from '../../types';
import { NAMES, arQuestion, fourOptions, nonZero } from '../genkit';
import { n } from '../helpers';
import { grid, plot } from './graphfig';

// Question recipes for Unit 11 (Graphs). Every answer is calculated, never typed in by hand.

const T1 = 'm8-u11-1', T2 = 'm8-u11-2', T3 = 'm8-u11-3', T4 = 'm8-u11-4';

/** "3x", "x", "−x", "−2x" */
const mx = (m: number) => (m === 1 ? 'x' : m === -1 ? '−x' : `${n(m)}x`);
/** "y = 3x − 2", "y = −x + 4", "y = 5" */
export const eq = (m: number, c: number) => (m === 0 ? `y = ${n(c)}` : `y = ${mx(m)}${c === 0 ? '' : c > 0 ? ` + ${c}` : ` − ${-c}`}`);
/** The right-hand side only, in a form the answer checker reads */
const rhsPlain = (m: number, c: number) => eq(m, c).slice(4).replace(/−/g, '-');
const pt = (x: number, y: number) => `(${n(x)}, ${n(y)})`;
/** Working for y = mx + c at a given x */
const sub = (m: number, c: number, x: number) => {
  const y = m * x + c;
  const mult = m === 1 ? `${n(x)}` : `${n(m)} × ${x < 0 ? `(${n(x)})` : x}`;
  return `y = ${mult}${c === 0 ? '' : c > 0 ? ` + ${c}` : ` − ${-c}`} = ${n(y)}`;
};

/** A gradient and intercept that keep the line inside a −5…5 grid for a few whole-number x values. */
function niceLine(r: Rng, ms = [-3, -2, -1, 1, 2, 3], cs = [-3, -2, -1, 0, 1, 2, 3]) {
  for (;;) {
    const m = r.pick(ms), c = r.pick(cs);
    const xs = [-4, -3, -2, -1, 0, 1, 2, 3, 4].filter((x) => Math.abs(m * x + c) <= 5);
    if (xs.length >= 3) return { m, c, xs };
  }
}

// ---------- real-life situations: y = m x + c ----------
interface Story { text: (m: number, c: number) => string; x: string; y: string; unit: string; pre: string; m: number[]; c: number[]; down?: boolean; xs: number[] }
const STORIES: Story[] = [
  { text: (m, c) => `A taxi charges a fixed ₹${c} plus ₹${m} for every kilometre.`, x: 'number of kilometres', y: 'total cost in rupees', unit: '', pre: '₹', m: [12, 15, 18, 20, 25], c: [30, 40, 50, 60], xs: [3, 4, 5, 8, 10, 12] },
  { text: (m, c) => `A mobile plan costs ₹${c} a month plus ₹${m} for every GB of data used.`, x: 'number of GB', y: 'monthly bill in rupees', unit: '', pre: '₹', m: [10, 15, 20, 25], c: [99, 149, 199], xs: [2, 3, 4, 5, 6, 8] },
  { text: (m, c) => `A plant is ${c} cm tall. It grows ${m} cm every week.`, x: 'number of weeks', y: 'height in cm', unit: ' cm', pre: '', m: [2, 3, 4, 5], c: [5, 8, 10, 12], xs: [3, 4, 5, 6, 8] },
  { text: (m, c) => `A gym charges a joining fee of ₹${c} and then ₹${m} for each visit.`, x: 'number of visits', y: 'total cost in rupees', unit: '', pre: '₹', m: [50, 60, 75, 80, 100], c: [200, 300, 500], xs: [4, 5, 6, 8, 10] },
  { text: (m, c) => `A candle is ${c} cm tall. It burns down ${m} cm every hour.`, x: 'number of hours', y: 'height in cm', unit: ' cm', pre: '', m: [2, 3, 4], c: [24, 30, 36], down: true, xs: [2, 3, 4, 5] },
  { text: (m, c) => `A water tank holds ${c} litres. It drains at ${m} litres per minute.`, x: 'number of minutes', y: 'litres left', unit: ' litres', pre: '', m: [5, 10, 20, 25], c: [200, 300, 400, 500], down: true, xs: [2, 4, 5, 6, 8] },
  { text: (m, c) => `A lift starts ${c} m above the ground and rises ${m} m every second.`, x: 'number of seconds', y: 'height in metres', unit: ' m', pre: '', m: [2, 3, 4], c: [5, 10, 15], xs: [3, 4, 5, 6, 10] },
];
function story(r: Rng, upOnly = false) {
  const s = r.pick(upOnly ? STORIES.filter((x) => !x.down) : STORIES);
  const m = r.pick(s.m), c = r.pick(s.c);
  const slope = s.down ? -m : m;
  return { s, m, c, slope, x: r.pick(s.xs) };
}
const money = (s: Story, v: number) => `${s.pre}${v}${s.unit}`;

/** Wrong equations that students often write instead of y = mx + c */
const eqDistractors = (m: number, c: number) => [eq(c, m), eq(m, -c), eq(-m, c), eq(m + 1, c), eq(m, c + 1), eq(m, 0), eq(1, c)];

export const generators: Generator[] = [
  // ======================= 11.1 Functions =======================
  {
    id: 'g111-eval', topicId: T1, level: 1,
    make(r) {
      const m = nonZero(r, -4, 6), c = r.int(-9, 9), x = r.pick([-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 10]);
      return {
        type: 'input', prompt: `The function is ${eq(m, c)}. Work out the value of y when x = ${n(x)}.`,
        answer: { kind: 'number', value: m * x + c },
        hints: [`Swap x for ${n(x)} in the equation.`, `Multiply first: ${n(m)} × ${x < 0 ? `(${n(x)})` : x} = ${n(m * x)}. Then ${c >= 0 ? 'add' : 'subtract'} ${Math.abs(c)}.`],
        solution: [sub(m, c, x)],
      };
    },
  },
  {
    id: 'g111-xfromy', topicId: T1, level: 2,
    make(r) {
      const m = r.pick([2, 3, 4, 5, -2, -3]), c = r.int(-8, 9), x = r.int(-4, 8);
      const y = m * x + c;
      return {
        type: 'input', prompt: `For the function ${eq(m, c)}, what is the value of x when y = ${n(y)}?`,
        answer: { kind: 'number', value: x },
        hints: [`Write it as an equation: ${n(y)} = ${mx(m)}${c === 0 ? '' : c > 0 ? ` + ${c}` : ` − ${-c}`}`, 'Undo the steps: first undo the + or −, then divide by the number in front of x.'],
        solution: [`${n(y)} = ${mx(m)}${c === 0 ? '' : c > 0 ? ` + ${c}` : ` − ${-c}`}`, `${mx(m)} = ${n(y)} ${c >= 0 ? '−' : '+'} ${Math.abs(c)} = ${n(y - c)}`, `x = ${n(y - c)} ÷ ${n(m)} = ${n(x)}`],
      };
    },
  },
  {
    id: 'g111-table', topicId: T1, level: 1,
    make(r) {
      const m = nonZero(r, -3, 5), c = r.int(-5, 6), start = r.pick([-2, -1, 0]);
      const xs = [0, 1, 2, 3].map((i) => start + i), ys = xs.map((x) => m * x + c);
      return {
        type: 'input',
        prompt: `Complete the table of values for ${eq(m, c)}.\n- x: ${xs.map(n).join(', ')}\n- y: ?, ?, ?, ?\nType the four y values in order, with commas.`,
        answer: { kind: 'numbers', values: ys },
        hints: ['Put each x value into the equation, one at a time.', `For x = ${n(xs[0])}: ${sub(m, c, xs[0])}`],
        solution: xs.map((x) => sub(m, c, x)).concat([`y values: ${ys.map(n).join(', ')}`, `Check: they go ${m > 0 ? 'up' : 'down'} by ${Math.abs(m)} each time (the gradient).`]),
      };
    },
  },
  {
    id: 'g111-machine', topicId: T1, level: 1,
    make(r) {
      const m = nonZero(r, -4, 6), c = nonZero(r, -7, 9);
      const words = `multiply by ${n(m)}, then ${c > 0 ? `add ${c}` : `subtract ${-c}`}`;
      return {
        type: 'input', prompt: `A function machine does this to x: **${words}**. Write the function as an equation, y = …`,
        answer: { kind: 'expr', value: rhsPlain(m, c), variable: 'x' },
        hints: ['"Multiply by m" gives mx.', 'Then add (or subtract) the second number.'],
        solution: [`x → ${mx(m)} → ${mx(m)} ${c > 0 ? `+ ${c}` : `− ${-c}`}`, eq(m, c)],
      };
    },
  },
  {
    id: 'g111-arrow', topicId: T1, level: 1,
    make(r) {
      const m = nonZero(r, -5, 7), c = nonZero(r, -9, 9);
      const right = eq(m, c);
      return {
        type: 'mcq', prompt: `Which equation means the same as the function x → ${mx(m)} ${c > 0 ? `+ ${c}` : `− ${-c}`}?`,
        options: fourOptions(right, [eq(c, m), eq(m, -c), `x = ${mx(m).replace('x', 'y')}${c > 0 ? ` + ${c}` : ` − ${-c}`}`, eq(-m, c)], (k) => eq(m + k, c)),
        answer: 0,
        hints: ['The input is x and the output is y.', 'So "x → output" is the same as "y = output".'],
        solution: [`x → ${mx(m)} ${c > 0 ? `+ ${c}` : `− ${-c}`} means the output y is ${mx(m)} ${c > 0 ? `+ ${c}` : `− ${-c}`}.`, right],
      };
    },
  },
  {
    id: 'g111-onpoint', topicId: T1, level: 1,
    make(r) {
      const m = nonZero(r, -4, 5), c = r.int(-6, 6), x = r.int(-3, 5);
      const yes = r.next() < 0.5;
      const y = m * x + c + (yes ? 0 : r.pick([-2, -1, 1, 2]));
      return {
        type: 'tf', prompt: `The point ${pt(x, y)} lies on the line ${eq(m, c)}.`,
        answer: yes,
        hints: ['A point is on the line if its numbers fit the equation.', `Put x = ${n(x)} into the equation. Do you get y = ${n(y)}?`],
        solution: [sub(m, c, x), yes ? `That matches y = ${n(y)}, so the point IS on the line → True.` : `But the point has y = ${n(y)}, so it is NOT on the line → False.`],
      };
    },
  },
  {
    id: 'g111-words', topicId: T1, level: 2,
    make(r) {
      const { s, m, c, slope } = story(r);
      const right = eq(slope, c);
      return {
        type: 'mcq', prompt: `${s.text(m, c)} Let x = ${s.x} and y = ${s.y}. Which equation shows this?`,
        options: fourOptions(right, [eq(c, slope), eq(slope, -c), eq(-slope, c), eq(slope, 0), eq(c, -slope)], (k) => eq(slope + k, c)),
        answer: 0,
        hints: ['The amount that changes with x is multiplied by x.', s.down ? 'It goes DOWN as x goes up, so the number in front of x is negative.' : 'The fixed amount (it does not change) is added on.'],
        solution: [`y changes by ${n(slope)} for each 1 of x → ${mx(slope)}`, `y starts at ${c} (when x = 0) → + ${c}`, right],
      };
    },
  },
  {
    id: 'g111-wordsx', topicId: T1, level: 3,
    make(r) {
      const { s, m, c, slope } = story(r);
      return {
        type: 'input', prompt: `${s.text(m, c)} Write an equation for y (${s.y}) in terms of x (${s.x}).`,
        answer: { kind: 'expr', value: rhsPlain(slope, c), variable: 'x' },
        hints: ['Ask: what is the amount at the start (x = 0)? That is the number on its own.', `Ask: how much does y change for each 1 of x? That goes in front of x${s.down ? ' (with a minus sign, because it goes down)' : ''}.`],
        solution: [`Start (x = 0): ${c}`, `Change for each 1 of x: ${n(slope)}`, eq(slope, c)],
      };
    },
  },
  {
    id: 'g111-story-eval', topicId: T1, level: 1,
    make(r) {
      const { s, m, c, slope, x } = story(r);
      const y = slope * x + c;
      return {
        type: 'input', prompt: `${s.text(m, c)} The equation is ${eq(slope, c)}, where x = ${s.x} and y = ${s.y}. Find y when x = ${x}.`,
        answer: { kind: 'number', value: y }, prefix: s.pre || undefined, suffix: s.unit.trim() || undefined,
        hints: [`Put x = ${x} into the equation.`],
        solution: [sub(slope, c, x), `So y = ${money(s, y)}.`],
      };
    },
  },
  {
    id: 'g111-fromtable', topicId: T1, level: 3,
    make(r) {
      const m = nonZero(r, -4, 5), c = r.int(-6, 7);
      const xs = [0, 1, 2, 3], ys = xs.map((x) => m * x + c);
      return {
        type: 'input', prompt: `This table of values comes from a straight-line function.\n- x: ${xs.join(', ')}\n- y: ${ys.map(n).join(', ')}\nWrite the equation, y = …`,
        answer: { kind: 'expr', value: rhsPlain(m, c), variable: 'x' },
        hints: ['How much does y change when x goes up by 1? That number goes in front of x.', 'What is y when x = 0? That is the number added on.'],
        solution: [`y changes by ${n(m)} each time → ${mx(m)}`, `When x = 0, y = ${n(c)}`, eq(m, c)],
      };
    },
  },
  {
    id: 'g111-ar', topicId: T1, level: 2,
    make(r) {
      const m = r.int(2, 5), c = r.int(1, 7), x = r.int(1, 4);
      return arQuestion(r, {
        aTrue: `The point ${pt(x, m * x + c)} lies on the line ${eq(m, c)}.`,
        aFalse: `The point ${pt(x, m * x + c + 1)} lies on the line ${eq(m, c)}.`,
        rExplains: `When x = ${x}, ${m} × ${x} + ${c} = ${m * x + c}.`,
        rUnrelated: `The line ${eq(m, c)} crosses the y-axis at (0, ${c}).`,
        rFalse: `When x = ${x}, ${m} × ${x} + ${c} = ${m * x + c + 2}.`,
        whyATrue: `${m} × ${x} + ${c} = ${m * x + c}, so the point fits`,
        whyAFalse: `${m} × ${x} + ${c} = ${m * x + c}, not ${m * x + c + 1}`,
        whyRFalse: `${m} × ${x} + ${c} is ${m * x + c}`,
        whyUnrelated: 'where the line crosses the y-axis does not tell us whether THIS point is on it',
      });
    },
  },

  // ======================= 11.2 Plotting graphs =======================
  {
    id: 'g112-readx', topicId: T2, level: 1,
    make(r) {
      const { m, c, xs } = niceLine(r);
      const x = r.pick(xs);
      return {
        type: 'input', figure: grid([{ m, c }]), prompt: `Use the graph. What is the value of y when x = ${n(x)}?`,
        answer: { kind: 'number', value: m * x + c },
        hints: [`Find ${n(x)} on the x-axis (across the bottom).`, 'Go straight up (or down) to the line, then straight across to the y-axis.'],
        solution: [`At x = ${n(x)} the line is at y = ${n(m * x + c)}.`],
      };
    },
  },
  {
    id: 'g112-ready', topicId: T2, level: 2,
    make(r) {
      const { m, c, xs } = niceLine(r);
      const x = r.pick(xs), y = m * x + c;
      return {
        type: 'input', figure: grid([{ m, c }]), prompt: `Use the graph. What is the value of x when y = ${n(y)}?`,
        answer: { kind: 'number', value: x },
        hints: [`Find ${n(y)} on the y-axis (up the side).`, 'Go straight across to the line, then straight up or down to the x-axis.'],
        solution: [`The line reaches y = ${n(y)} at x = ${n(x)}.`],
      };
    },
  },
  {
    id: 'g112-whichpoint', topicId: T2, level: 1,
    make(r) {
      const m = nonZero(r, -3, 4), c = r.int(-4, 5), x = r.int(-2, 4), y = m * x + c;
      const right = pt(x, y);
      return {
        type: 'mcq', prompt: `Which point lies on the line ${eq(m, c)}?`,
        // a wrong choice must really be off the line (e.g. swapping x and y stays ON y = −x + c)
        options: fourOptions(right, ([[y, x], [x, y + 1], [x + 1, y], [x, -y], [x - 1, y]] as [number, number][]).filter(([a, b]) => b !== m * a + c).map(([a, b]) => pt(a, b)), (k) => pt(x, y + k + 1)),
        answer: 0,
        hints: ['Test each point: put its x into the equation.', 'The point is on the line if you get its y.'],
        solution: [sub(m, c, x), `So ${right} is on the line.`, 'Careful: coordinates are written (x, y) — across first, then up.'],
      };
    },
  },
  {
    id: 'g112-whichgraph', topicId: T2, level: 2,
    make(r) {
      const { m, c } = niceLine(r);
      const right = eq(m, c);
      return {
        type: 'mcq', figure: grid([{ m, c }]), prompt: 'Which equation matches the line on the graph?',
        options: fourOptions(right, eqDistractors(m, c), (k) => eq(m, c + k + 1)),
        answer: 0,
        hints: ['Where does the line cross the y-axis? That is the number added on.', 'Move 1 square right along the line. How many squares does it go up (or down)?'],
        solution: [`Crosses the y-axis at ${n(c)}.`, `For every 1 across, it goes ${m > 0 ? 'up' : 'down'} ${Math.abs(m)} → gradient ${n(m)}.`, right],
      };
    },
  },
  {
    id: 'g112-twolines', topicId: T2, level: 2,
    make(r) {
      // two lines that cross at a whole-number point
      const x = r.int(-2, 3), y = r.int(-2, 3);
      const m1 = r.pick([1, 2, 3]), m2 = r.pick([-1, -2]);
      const c1 = y - m1 * x, c2 = y - m2 * x;
      const right = pt(x, y);
      return {
        type: 'mcq', figure: grid([{ m: m1, c: c1, label: 'A' }, { m: m2, c: c2, label: 'B' }]),
        prompt: `Lines A and B are ${eq(m1, c1)} and ${eq(m2, c2)}. Where do the two lines cross?`,
        options: fourOptions(right, [pt(y, x), pt(x + 1, y), pt(x, y + 1), pt(0, c1), pt(0, c2)], (k) => pt(x - k, y)),
        answer: 0,
        hints: ['Look at the graph for the point where the lines meet.', 'Check it: the point must fit BOTH equations.'],
        solution: [`They cross at ${right}.`, `Check A: ${sub(m1, c1, x)} ✓`, `Check B: ${sub(m2, c2, x)} ✓`],
      };
    },
  },
  {
    id: 'g112-hv', topicId: T2, level: 1,
    make(r) {
      const k = nonZero(r, -4, 5);
      const vertical = r.next() < 0.5;
      const right = vertical ? `x = ${n(k)}` : `y = ${n(k)}`;
      return {
        type: 'mcq',
        figure: vertical ? grid([], { vlines: [{ x: k }] }) : grid([], { hlines: [{ y: k }] }),
        prompt: `What is the equation of the ${vertical ? 'vertical' : 'horizontal'} line on the graph?`,
        options: fourOptions(right, [vertical ? `y = ${n(k)}` : `x = ${n(k)}`, vertical ? `x = ${n(-k)}` : `y = ${n(-k)}`, eq(k, 0), eq(1, k)], (j) => `${vertical ? 'x' : 'y'} = ${n(k + j)}`),
        answer: 0,
        hints: [vertical ? 'Every point on a vertical line has the SAME x-coordinate.' : 'Every point on a horizontal line has the SAME y-coordinate.', 'Read where it crosses the axis.'],
        solution: [vertical ? `Points on it: (${n(k)}, 0), (${n(k)}, 1), (${n(k)}, 2)… — x is always ${n(k)}.` : `Points on it: (0, ${n(k)}), (1, ${n(k)}), (2, ${n(k)})… — y is always ${n(k)}.`, right],
      };
    },
  },
  {
    id: 'g112-hvtf', topicId: T2, level: 1,
    make(r) {
      const k = nonZero(r, -6, 6);
      const isX = r.next() < 0.5, sayVert = r.next() < 0.5;
      const truth = isX === sayVert;
      return {
        type: 'tf', prompt: `The line ${isX ? 'x' : 'y'} = ${n(k)} is a ${sayVert ? 'vertical' : 'horizontal'} line.`,
        answer: truth,
        hints: [`Write down some points on ${isX ? 'x' : 'y'} = ${n(k)}. Which coordinate stays the same?`],
        solution: [isX ? `x = ${n(k)}: (${n(k)}, 0), (${n(k)}, 1), (${n(k)}, 2)… — straight up and down → vertical.` : `y = ${n(k)}: (0, ${n(k)}), (1, ${n(k)}), (2, ${n(k)})… — straight across → horizontal.`, truth ? 'So the statement is True.' : 'So the statement is False.'],
      };
    },
  },
  {
    id: 'g112-meet', topicId: T2, level: 2,
    make(r) {
      const a = nonZero(r, -5, 5), b = nonZero(r, -5, 5);
      const right = pt(a, b);
      return {
        type: 'mcq', prompt: `Where do the lines x = ${n(a)} and y = ${n(b)} cross?`,
        options: fourOptions(right, [pt(b, a), pt(a, 0), pt(0, b), pt(-a, b)], (k) => pt(a, b + k)),
        answer: 0,
        hints: ['On x = … every point has that x. On y = … every point has that y.', 'The crossing point is on both, so it has BOTH.'],
        solution: [`x must be ${n(a)} and y must be ${n(b)} → ${right}`],
      };
    },
  },
  {
    id: 'g112-missing', topicId: T2, level: 1,
    make(r) {
      const m = nonZero(r, -4, 5), c = r.int(-6, 6), x = r.int(-3, 6);
      return {
        type: 'input', prompt: `The point (${n(x)}, ?) is on the line ${eq(m, c)}. What is the missing y-coordinate?`,
        answer: { kind: 'number', value: m * x + c },
        hints: [`The x-coordinate is ${n(x)}. Put it into the equation.`],
        solution: [sub(m, c, x), `The point is ${pt(x, m * x + c)}.`],
      };
    },
  },
  {
    id: 'g112-plotcheck', topicId: T2, level: 2,
    make(r) {
      const { m, c, xs } = niceLine(r);
      const good = r.pick(xs);
      const wrongX = r.pick(xs.filter((x) => x !== good));
      const yw = m * wrongX + c;
      const wrongY = yw + (yw >= 5 ? -1 : yw <= -5 ? 1 : r.pick([-1, 1]));
      const pts = r.shuffle([{ x: good, y: m * good + c, label: 'P' }, { x: wrongX, y: wrongY, label: 'Q' }]);
      const bad = pts.find((p) => p.y !== m * p.x + c)!;
      const opts = ['P', 'Q'];
      return {
        type: 'mcq', fixedOrder: true, figure: grid([{ m, c }], { points: pts }),
        prompt: `Riya drew the line ${eq(m, c)} and marked two points, P and Q. Which point is NOT on the line ${eq(m, c)}?`,
        options: opts, answer: opts.indexOf(bad.label),
        hints: ['Read the coordinates of each point.', 'Put each x into the equation and check the y.'],
        solution: pts.map((p) => `${p.label} ${pt(p.x, p.y)}: ${sub(m, c, p.x)} → ${p.y === m * p.x + c ? 'on the line ✓' : 'NOT on the line ✗'}`),
      };
    },
  },
  {
    id: 'g112-ar', topicId: T2, level: 2,
    make(r) {
      const k = nonZero(r, -5, 6);
      return arQuestion(r, {
        aTrue: `The line x = ${n(k)} is a vertical line.`,
        aFalse: `The line x = ${n(k)} is a horizontal line.`,
        rExplains: `Every point on x = ${n(k)} has an x-coordinate of ${n(k)}.`,
        rUnrelated: `The line y = ${n(k)} crosses the y-axis at (0, ${n(k)}).`,
        rFalse: `Every point on x = ${n(k)} has a y-coordinate of ${n(k)}.`,
        whyATrue: `points like (${n(k)}, 0), (${n(k)}, 1), (${n(k)}, 2) go straight up`,
        whyAFalse: `points like (${n(k)}, 0), (${n(k)}, 1) go straight UP, so it is vertical, not horizontal`,
        whyRFalse: 'on x = … it is the x-coordinate that stays the same, not y',
        whyUnrelated: 'R is about a different line (y = …)',
      });
    },
  },

  // ======================= 11.3 Gradient and intercept =======================
  {
    id: 'g113-read', topicId: T3, level: 1,
    make(r) {
      const m = nonZero(r, -6, 8), c = nonZero(r, -9, 9);
      const askM = r.next() < 0.5;
      return {
        type: 'input', prompt: `What is the ${askM ? 'gradient' : 'y-intercept'} of the line ${eq(m, c)}?`,
        answer: { kind: 'number', value: askM ? m : c },
        hints: ['Compare with y = mx + c.', askM ? 'The gradient is m, the number in front of x (keep its sign).' : 'The y-intercept is c, the number on its own (keep its sign).'],
        solution: [`${eq(m, c)} is y = mx + c with m = ${n(m)} and c = ${n(c)}.`, askM ? `Gradient = ${n(m)}` : `y-intercept = ${n(c)} (it crosses the y-axis at (0, ${n(c)}))`],
      };
    },
  },
  {
    id: 'g113-rearr', topicId: T3, level: 2,
    make(r) {
      const m0 = nonZero(r, -5, 6), c = nonZero(r, -9, 9);
      const form = r.int(0, 2);
      const m = form === 1 ? -1 : m0;
      const absX = `${Math.abs(m) === 1 ? '' : Math.abs(m)}x`;
      let shown: string, why: string;
      if (form === 0) { shown = `y = ${n(c)} ${m > 0 ? '+' : '−'} ${absX}`; why = `Swap the order: ${eq(m, c)}`; }
      else if (form === 1) { shown = `x + y = ${n(c)}`; why = `Take x from both sides: y = ${n(c)} − x, which is ${eq(m, c)}`; }
      else { shown = c > 0 ? `y − ${c} = ${mx(m)}` : `y + ${-c} = ${mx(m)}`; why = `${c > 0 ? `Add ${c} to` : `Take ${-c} from`} both sides: ${eq(m, c)}`; }
      const askM = r.next() < 0.6;
      return {
        type: 'input', prompt: `What is the ${askM ? 'gradient' : 'y-intercept'} of the line ${shown}?`,
        answer: { kind: 'number', value: askM ? m : c },
        hints: ['First write it in the form y = mx + c.', askM ? 'Then the gradient is the number in front of x.' : 'Then the y-intercept is the number on its own.'],
        solution: [why, askM ? `Gradient = ${n(m)}` : `y-intercept = ${n(c)}`],
      };
    },
  },
  {
    id: 'g113-gradgraph', topicId: T3, level: 2,
    make(r) {
      const { m, c } = niceLine(r);
      return {
        type: 'input', figure: grid([{ m, c }]), prompt: 'Work out the gradient of the line on the graph.',
        answer: { kind: 'number', value: m },
        hints: ['Pick two points where the line crosses grid corners exactly.', 'Gradient = change in y ÷ change in x. Going DOWN to the right means a negative gradient.'],
        solution: [`From (0, ${n(c)}) to (1, ${n(m + c)}): y changes by ${n(m)} while x changes by 1.`, `Gradient = ${n(m)} ÷ 1 = ${n(m)}`],
      };
    },
  },
  {
    id: 'g113-intgraph', topicId: T3, level: 1,
    make(r) {
      const { m, c } = niceLine(r);
      return {
        type: 'input', figure: grid([{ m, c }]), prompt: 'What is the y-intercept of the line on the graph?',
        answer: { kind: 'number', value: c },
        hints: ['The y-intercept is where the line crosses the y-axis (the up-and-down axis).'],
        solution: [`The line crosses the y-axis at (0, ${n(c)}), so the y-intercept is ${n(c)}.`],
      };
    },
  },
  {
    id: 'g113-build', topicId: T3, level: 2,
    make(r) {
      const m = nonZero(r, -5, 6), c = r.int(-8, 9);
      return {
        type: 'input', prompt: `A straight line has a gradient of ${n(m)} and crosses the y-axis at (0, ${n(c)}). Write its equation, y = …`,
        answer: { kind: 'expr', value: rhsPlain(m, c), variable: 'x' },
        hints: ['Use y = mx + c.', `m is the gradient (${n(m)}) and c is the y-intercept (${n(c)}).`],
        solution: [`m = ${n(m)}, c = ${n(c)}`, eq(m, c)],
      };
    },
  },
  {
    id: 'g113-twopts', topicId: T3, level: 3,
    make(r) {
      const m = nonZero(r, -4, 5), c = r.int(-5, 6), x = r.pick([2, 3, 4]);
      const askEq = r.next() < 0.5;
      const p2 = pt(x, m * x + c);
      return {
        type: 'input', prompt: `A straight line goes through (0, ${n(c)}) and ${p2}. ${askEq ? 'Write its equation, y = …' : 'What is its gradient?'}`,
        answer: askEq ? { kind: 'expr', value: rhsPlain(m, c), variable: 'x' } : { kind: 'number', value: m },
        hints: ['Gradient = change in y ÷ change in x.', `Change in y = ${n(m * x + c)} − ${c < 0 ? `(${n(c)})` : c}. Change in x = ${x} − 0.`],
        solution: [`Gradient = (${n(m * x + c)} − ${c < 0 ? `(${n(c)})` : c}) ÷ ${x} = ${n(m * x)} ÷ ${x} = ${n(m)}`, ...(askEq ? [`It crosses the y-axis at (0, ${n(c)}), so c = ${n(c)}.`, eq(m, c)] : [])],
      };
    },
  },
  {
    id: 'g113-parallel', topicId: T3, level: 2,
    make(r) {
      const m = nonZero(r, -4, 5), c = r.int(-5, 5), c2 = c + nonZero(r, -6, 6);
      const right = eq(m, c2);
      return {
        type: 'mcq', prompt: `Which line is parallel to ${eq(m, c)}?`,
        options: fourOptions(right, [eq(c, m), eq(-m, c), eq(m + 1, c), eq(m * 2, c2), eq(-m, c2)].filter((e) => e !== eq(m, c)), (k) => eq(m + k + 1, c2)),
        answer: 0,
        hints: ['Parallel lines have the SAME gradient (same steepness).', `The gradient of ${eq(m, c)} is ${n(m)}.`],
        solution: [`Gradient of ${eq(m, c)} = ${n(m)}`, `${right} also has gradient ${n(m)}, so they are parallel. (Only the y-intercept is different.)`],
      };
    },
  },
  {
    id: 'g113-steepest', topicId: T3, level: 1,
    make(r) {
      const ms = r.shuffle([1, 2, 3, 4, 5, 6]).slice(0, 4).sort((a, b) => b - a);
      const lines = ms.map((m) => eq(m * (r.next() < 0.3 ? -1 : 1), r.int(-5, 9)));
      return {
        type: 'mcq', prompt: 'Which of these lines is the steepest?',
        options: lines, answer: 0,
        hints: ['Steepness depends only on the gradient (the number in front of x).', 'A bigger number (ignoring the minus sign) means steeper.'],
        solution: [`Gradients (size): ${ms.join(', ')}`, `${lines[0]} has the biggest gradient, so it is the steepest.`],
      };
    },
  },
  {
    id: 'g113-updown', topicId: T3, level: 1,
    make(r) {
      const m = nonZero(r, -6, 6), c = r.int(-8, 8);
      const sayUp = r.next() < 0.5;
      return {
        type: 'tf', prompt: `The line ${eq(m, c)} goes ${sayUp ? 'UP' : 'DOWN'} from left to right.`,
        answer: sayUp === m > 0,
        hints: ['Look at the sign of the gradient (the number in front of x).', 'Positive gradient → up to the right. Negative gradient → down to the right.'],
        solution: [`Gradient = ${n(m)}, which is ${m > 0 ? 'positive → the line goes UP' : 'negative → the line goes DOWN'}.`, sayUp === m > 0 ? 'True.' : 'False.'],
      };
    },
  },
  {
    id: 'g113-match', topicId: T3, level: 3,
    make(r) {
      // three lines; ask which label is a given equation
      const all = [{ m: 2, c: 1 }, { m: -1, c: 3 }, { m: 1, c: -2 }, { m: -2, c: -1 }, { m: 3, c: 0 }, { m: 1, c: 2 }, { m: -3, c: 2 }, { m: 2, c: -3 }];
      const ls = r.shuffle(all).slice(0, 3);
      const k = r.int(0, 2);
      const labels = ['A', 'B', 'C'];
      return {
        type: 'mcq', fixedOrder: true, figure: grid(ls.map((l, i) => ({ ...l, label: labels[i] }))),
        prompt: `Which line on the graph is ${eq(ls[k].m, ls[k].c)}?`,
        options: labels.map((l) => `Line ${l}`), answer: k,
        hints: ['First find the y-intercept: where does each line cross the y-axis?', 'Then check up or down, and how steep.'],
        solution: [`${eq(ls[k].m, ls[k].c)} crosses the y-axis at ${n(ls[k].c)} and has gradient ${n(ls[k].m)}.`, `That is line ${labels[k]}.`],
      };
    },
  },
  {
    id: 'g113-ar', topicId: T3, level: 2,
    make(r) {
      const m = nonZero(r, -4, 5), c1 = r.int(-4, 4), c2 = c1 + r.pick([2, 3, 5]);
      return arQuestion(r, {
        aTrue: `The lines ${eq(m, c1)} and ${eq(m, c2)} are parallel.`,
        aFalse: `The lines ${eq(m, c1)} and ${eq(-m, c2)} are parallel.`,
        rExplains: 'Lines with the same gradient are parallel.',
        rUnrelated: `The line ${eq(m, c2)} crosses the y-axis at (0, ${n(c2)}).`,
        rFalse: 'Lines with the same y-intercept are always parallel.',
        whyATrue: `both have gradient ${n(m)}`,
        whyAFalse: `the gradients are ${n(m)} and ${n(-m)}, which are different`,
        whyRFalse: 'lines with the same y-intercept meet at that point, so they are NOT parallel (unless they are the same line)',
        whyUnrelated: 'where one line crosses the y-axis does not explain why the lines are parallel',
      });
    },
  },

  // ======================= 11.4 Interpreting graphs =======================
  {
    id: 'g114-conv', topicId: T4, level: 1,
    make(r) {
      const rate = r.pick([20, 25, 40, 50]); // ₹ per kg
      const item = r.pick(['tomatoes', 'onions', 'potatoes', 'apples', 'rice']);
      const kg = r.int(1, 8);
      return {
        type: 'input', prefix: '₹',
        figure: plot({ x: [0, 10, 1], y: [0, rate * 10, rate], w: 300, h: 220, lines: [{ m: rate, c: 0 }], xLabel: `Mass of ${item} (kg)`, yLabel: 'Cost (₹)', labelEvery: 1 }),
        prompt: `The graph shows the cost of ${item}. How much do ${kg} kg cost?`,
        answer: { kind: 'number', value: rate * kg },
        hints: [`Find ${kg} kg on the bottom axis.`, 'Go up to the line, then across to read the cost.'],
        solution: [`At ${kg} kg the line is at ₹${rate * kg}.`, `(Each kg costs ₹${rate}, so ${kg} × ${rate} = ${rate * kg}.)`],
      };
    },
  },
  {
    id: 'g114-proportion', topicId: T4, level: 2,
    make(r) {
      const m = r.pick([2, 3, 5, 10]), c = r.pick([0, 0, 10, 20, 30]);
      const origin = c === 0;
      return {
        type: 'tf', figure: plot({ x: [0, 10, 1], y: [0, 10 * m + c, (10 * m + c) / 10], w: 300, h: 200, lines: [{ m, c }], xLabel: 'Number of items', yLabel: 'Total cost (₹)', labelEvery: 2 }),
        prompt: 'The graph shows the total cost of buying some items. The total cost is in direct proportion to the number of items.',
        answer: origin,
        hints: ['A direct proportion graph is a straight line that goes through (0, 0).', 'Where does this line start when x = 0?'],
        solution: [origin ? 'The line is straight and goes through (0, 0): zero items cost ₹0.' : `The line starts at ₹${c}, not ₹0 (there is a fixed charge).`, origin ? 'So it IS direct proportion → True.' : 'So it is NOT direct proportion → False.'],
      };
    },
  },
  {
    id: 'g114-plan', topicId: T4, level: 2,
    make(r) {
      const c = r.pick([100, 150, 200]), m = r.pick([10, 20, 25, 50]);
      const askFixed = r.next() < 0.5;
      const top = c + 10 * m;
      return {
        type: 'input', prefix: '₹',
        figure: plot({ x: [0, 10, 1], y: [0, Math.ceil(top / 100) * 100, 50], w: 300, h: 240, lines: [{ m, c }], xLabel: 'Hours of use', yLabel: 'Cost (₹)', labelEvery: 2 }),
        prompt: askFixed ? 'The graph shows how much it costs to hire a machine. How much is the fixed charge (the cost before any hours are used)?' : 'The graph shows how much it costs to hire a machine. How much does each extra hour cost?',
        answer: { kind: 'number', value: askFixed ? c : m },
        hints: askFixed ? ['The fixed charge is the cost when hours = 0.', 'Read where the line meets the cost axis.'] : ['Read the cost at 0 hours and at 10 hours (or any two whole hours).', 'Cost per hour = change in cost ÷ change in hours (this is the gradient).'],
        solution: askFixed ? [`At 0 hours the cost is ₹${c}.`] : [`0 hours: ₹${c}. 10 hours: ₹${top}.`, `(${top} − ${c}) ÷ 10 = ₹${m} per hour`],
      };
    },
  },
  {
    id: 'g114-dt', topicId: T4, level: 2,
    make(r) {
      const name = r.pick(NAMES);
      const v1 = r.pick([10, 20, 30]), t1 = r.pick([1, 2]), stop = r.pick([1, 2]);
      const d1 = v1 * t1, t2 = t1 + stop, back = r.pick([2, 3, 4]);
      const pts: [number, number][] = [[0, 0], [t1, d1], [t2, d1], [t2 + back, 0]];
      const T = t2 + back;
      const q = r.int(0, 2);
      const prompts = [
        `${name} cycled to a lake and back. How far from home was the lake (in km)?`,
        `${name} cycled to a lake, stopped, then came home. For how many hours did ${name} stop?`,
        `${name} cycled to a lake and back. What was ${name}’s speed on the way to the lake, in km per hour?`,
      ];
      const answers = [d1, stop, v1];
      const sols = [
        [`The flat part is the furthest point: ${d1} km.`],
        [`The graph is flat (not moving) from ${t1} h to ${t2} h.`, `${t2} − ${t1} = ${stop} hours`],
        [`${d1} km in ${t1} hour${t1 > 1 ? 's' : ''}.`, `Speed = distance ÷ time = ${d1} ÷ ${t1} = ${v1} km/h`],
      ];
      return {
        type: 'input', suffix: ['km', 'hours', 'km/h'][q],
        figure: plot({ x: [0, T, 1], y: [0, Math.ceil(d1 / 10) * 10 + 10, 10], w: 300, h: 200, polys: [{ pts }], xLabel: 'Time (hours)', yLabel: 'Distance from home (km)' }),
        prompt: prompts[q],
        answer: { kind: 'number', value: answers[q] },
        hints: ['Going up = moving away from home. Flat = stopped. Going down = coming back.', q === 2 ? 'Speed = distance ÷ time for the first (upward) part.' : 'Read the numbers off the axes carefully.'],
        solution: sols[q],
      };
    },
  },
  {
    id: 'g114-predict', topicId: T4, level: 1,
    make(r) {
      const { s, m, c, slope } = story(r, true);
      const x = r.pick([12, 15, 20, 25, 30]);
      const y = slope * x + c;
      return {
        type: 'input', prompt: `${s.text(m, c)} The graph of this is a straight line, ${eq(slope, c)}. The graph only goes up to x = 10. Use the equation to predict y when x = ${x}.`,
        answer: { kind: 'number', value: y }, prefix: s.pre || undefined, suffix: s.unit.trim() || undefined,
        hints: ['You do not need the graph: use the equation.', `Put x = ${x} into ${eq(slope, c)}.`],
        solution: [sub(slope, c, x), `Prediction: ${money(s, y)}`],
      };
    },
  },
  {
    id: 'g114-empty', topicId: T4, level: 3,
    make(r) {
      const rate = r.pick([5, 10, 20, 25]), t = r.pick([6, 8, 10, 12, 15, 20]);
      const c = rate * t;
      const what = r.pick([['A water tank', 'litres', 'drains'], ['A phone battery', '% charge', 'loses'], ['A candle', 'mm of wax', 'burns']]);
      return {
        type: 'input', suffix: 'minutes',
        prompt: `${what[0]} starts with ${c} ${what[1]} and ${what[2]} ${rate} ${what[1]} every minute. The equation is ${eq(-rate, c)}, where x is the time in minutes. After how many minutes will it reach 0?`,
        answer: { kind: 'number', value: t },
        hints: ['It reaches 0 when y = 0.', `Solve 0 = ${c} − ${rate}x.`],
        solution: [`0 = ${c} − ${rate}x`, `${rate}x = ${c}`, `x = ${c} ÷ ${rate} = ${t} minutes`, `(On the graph, this is where the line crosses the x-axis.)`],
      };
    },
  },
  {
    id: 'g114-compare', topicId: T4, level: 3,
    make(r) {
      // Plan A: fixed fee + low rate; Plan B: no fee + higher rate. Same cost at x = k.
      const k = r.pick([4, 5, 6, 8, 10]), mB = r.pick([30, 40, 50]), mA = mB - r.pick([10, 20]);
      const cA = (mB - mA) * k;
      const x = k + r.pick([-3, -2, 2, 3, 5]);
      const costA = cA + mA * x, costB = mB * x;
      const askSame = r.next() < 0.4;
      if (askSame) {
        return {
          type: 'input', suffix: 'hours',
          figure: plot({ x: [0, 2 * k, k <= 6 ? 1 : 2], y: [0, mB * 2 * k, mB * 2 * k / 10], w: 300, h: 220, lines: [{ m: mA, c: cA, label: 'A' }, { m: mB, c: 0, label: 'B' }], xLabel: 'Hours', yLabel: 'Cost (₹)', labelEvery: 2 }),
          prompt: `Hall A charges ₹${cA} plus ₹${mA} per hour. Hall B charges ₹${mB} per hour. For how many hours do they cost the same?`,
          answer: { kind: 'number', value: k },
          hints: ['They cost the same where the two lines cross.', `Solve ${cA} + ${mA}x = ${mB}x.`],
          solution: [`${cA} + ${mA}x = ${mB}x`, `${cA} = ${mB - mA}x`, `x = ${cA} ÷ ${mB - mA} = ${k} hours`],
        };
      }
      const cheaper = costA < costB ? 'Hall A' : costA > costB ? 'Hall B' : 'Both cost the same';
      return {
        type: 'mcq', fixedOrder: true,
        prompt: `Hall A charges ₹${cA} plus ₹${mA} per hour. Hall B charges ₹${mB} per hour. Which is cheaper for ${x} hours?`,
        options: ['Hall A', 'Hall B', 'Both cost the same'], answer: ['Hall A', 'Hall B', 'Both cost the same'].indexOf(cheaper),
        hints: [`Work out each cost for x = ${x}.`],
        solution: [`A: ${cA} + ${mA} × ${x} = ₹${costA}`, `B: ${mB} × ${x} = ₹${costB}`, `${cheaper}${cheaper.startsWith('Both') ? '' : ' is cheaper'}.`],
      };
    },
  },
  {
    id: 'g114-meaning', topicId: T4, level: 1,
    make(r) {
      const { s, m, c, slope } = story(r);
      const askGrad = r.next() < 0.5;
      const right = askGrad ? `${s.down ? 'How much y goes down' : 'How much y goes up'} for each 1 of x (${m} each time)` : `The value of y at the start, when x = 0 (${c})`;
      const opts = [
        `${s.down ? 'How much y goes down' : 'How much y goes up'} for each 1 of x (${m} each time)`,
        `The value of y at the start, when x = 0 (${c})`,
        `The value of x when y = 0`,
        `The total after 10 of x (${slope * 10 + c})`,
      ];
      return {
        type: 'mcq', fixedOrder: true,
        prompt: `${s.text(m, c)} This is shown by the line ${eq(slope, c)} (x = ${s.x}, y = ${s.y}). What does the ${askGrad ? `gradient, ${n(slope)},` : `y-intercept, ${c},`} mean here?`,
        options: opts, answer: opts.indexOf(right),
        hints: ['Gradient = the rate: how much y changes for each 1 of x.', 'y-intercept = the starting value, when x = 0.'],
        solution: [askGrad ? `Gradient ${n(slope)}: y ${s.down ? 'falls' : 'rises'} by ${m} for every 1 of x.` : `y-intercept ${c}: the value when x = 0 (the start / fixed amount).`],
      };
    },
  },
  {
    id: 'g114-ar', topicId: T4, level: 2,
    make(r) {
      const m = r.pick([20, 25, 40]);
      return arQuestion(r, {
        aTrue: `The cost of apples at ₹${m} per kg is in direct proportion to the mass bought.`,
        aFalse: `A taxi fare of ₹50 plus ₹${m} per km is in direct proportion to the distance.`,
        rExplains: 'Its graph is a straight line through (0, 0): double the mass, double the cost.',
        rUnrelated: 'The gradient of the graph is positive.',
        rFalse: 'Its graph is a curve.',
        whyATrue: `0 kg costs ₹0 and the cost goes up by ₹${m} every kg`,
        whyAFalse: '0 km would still cost ₹50, so the graph does not start at (0, 0)',
        whyRFalse: `the cost goes up by the same ₹${m} each kg, so the graph is a straight line`,
        whyUnrelated: 'a positive gradient alone does not make it direct proportion (it must also go through (0, 0))',
      });
    },
  },
];

/** For lessons: a worked example figure */
export const exampleFigure = (): string => grid([{ m: 2, c: -1, label: 'y = 2x − 1' }], { points: [{ x: 0, y: -1 }, { x: 1, y: 1 }, { x: 2, y: 3 }] });

