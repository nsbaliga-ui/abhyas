import type { Rng } from '../types';
import { tidy } from '../lib/rng';

export interface DrillQ {
  text: string;
  answer: number;
}
export interface Drill {
  id: string;
  title: string;
  description: string;
  make(r: Rng): DrillQ;
}

const fmt = (x: number) => (x < 0 ? `(−${-x})` : String(x));

export const DRILLS: Drill[] = [
  {
    id: 'tables', title: 'Times tables', description: 'Multiplication up to 12 × 12',
    make: (r) => { const a = r.int(2, 12), b = r.int(2, 12); return { text: `${a} × ${b}`, answer: a * b }; },
  },
  {
    id: 'division', title: 'Division facts', description: 'The opposite of times tables',
    make: (r) => { const a = r.int(2, 12), b = r.int(2, 12); return { text: `${a * b} ÷ ${a}`, answer: b }; },
  },
  {
    id: 'integers', title: 'Negative numbers', description: 'Add and subtract with negatives',
    make: (r) => {
      const a = r.int(-15, 15), b = r.int(-15, 15);
      return r.next() < 0.5 ? { text: `${fmt(a)} + ${fmt(b)}`, answer: a + b } : { text: `${fmt(a)} − ${fmt(b)}`, answer: a - b };
    },
  },
  {
    id: 'squares', title: 'Squares, cubes and roots', description: '12², 4³, √81 …',
    make: (r) => {
      const k = r.int(0, 2);
      if (k === 0) { const a = r.int(1, 15); return { text: `${a}²`, answer: a * a }; }
      if (k === 1) { const a = r.int(1, 5); return { text: `${a}³`, answer: a ** 3 }; }
      const a = r.int(1, 13); return { text: `√${a * a}`, answer: a };
    },
  },
  {
    id: 'percent', title: 'Percentages of amounts', description: '10%, 25%, 50%, 5% …',
    make: (r) => {
      const p = r.pick([1, 5, 10, 20, 25, 50, 75]);
      const base = p === 1 ? 100 * r.int(1, 9) : p === 75 || p === 25 ? 4 * r.int(2, 30) : 20 * r.int(1, 25);
      return { text: `${p}% of ${base}`, answer: tidy((p * base) / 100) };
    },
  },
  {
    id: 'multiplier', title: 'Multipliers', description: 'e.g. increase by 15% → × 1.15',
    make: (r) => {
      const up = r.next() < 0.5;
      const p = r.pick([3, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50]);
      return { text: `Multiplier: ${up ? 'increase' : 'decrease'} by ${p}%`, answer: tidy(up ? 1 + p / 100 : 1 - p / 100) };
    },
  },
  {
    id: 'nthterm', title: 'Terms of sequences', description: 'Find a term from the nth term',
    make: (r) => {
      const a = r.int(2, 9), b = r.int(-5, 9), k = r.int(2, 12);
      const rule = b === 0 ? `${a}n` : b > 0 ? `${a}n + ${b}` : `${a}n − ${-b}`;
      return { text: `${rule}, n = ${k}`, answer: a * k + b };
    },
  },
  {
    id: 'decimals', title: '× and ÷ by 10, 100, 0.1, 0.01', description: 'Place value practice',
    make: (r) => {
      const x = r.pick([3.6, 0.45, 12, 7.2, 0.8, 25, 1.25, 4.07, 60]);
      const op = r.pick(['× 10', '× 100', '÷ 10', '÷ 100', '× 0.1', '× 0.01', '÷ 0.1']);
      const v = op === '× 10' ? x * 10 : op === '× 100' ? x * 100 : op === '÷ 10' || op === '× 0.1' ? x / 10 : op === '÷ 100' || op === '× 0.01' ? x / 100 : x * 10;
      return { text: `${x} ${op}`, answer: tidy(v) };
    },
  },
];
