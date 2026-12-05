import type { Generator } from '../../types';
import { arQuestion } from '../genkit';

/** "A square" but "An equilateral triangle" */
const an = (name: string) => (/^[aeiou]/i.test(name) ? 'An' : 'A') + ' ' + name;

const T = 'm8-p3';
const POLYS: [number, string][] = [[3, 'equilateral triangle'], [4, 'square'], [5, 'regular pentagon'], [6, 'regular hexagon'], [8, 'regular octagon'], [10, 'regular decagon'], [12, 'regular dodecagon (12 sides)']];
const interior = (k: number) => ((k - 2) * 180) / k;

export const generators: Generator[] = [
  {
    id: 'ep3-fourth', topicId: T, level: 1,
    make(r) {
      let a = 0, b = 0, c = 0, d = 0;
      do {
        a = r.int(50, 130); b = r.int(50, 130); c = r.int(50, 130);
        d = 360 - a - b - c;
      } while (d < 40 || d > 170);
      return {
        type: 'input', suffix: '°', prompt: `Three angles of a quadrilateral are ${a}°, ${b}° and ${c}°. What is the fourth angle?`,
        answer: { kind: 'number', value: d },
        hints: ['The four angles of a quadrilateral add up to 360°.', `${a} + ${b} + ${c} = ${a + b + c}`],
        solution: [`${a} + ${b} + ${c} = ${a + b + c}`, `360 − ${a + b + c} = ${d}°`],
      };
    },
  },
  {
    id: 'ep3-algebra', topicId: T, level: 3,
    make(r) {
      let k: number[] = [], x = 0;
      do {
        k = [r.int(1, 4), r.int(1, 4), r.int(1, 5), r.int(2, 5)];
        const s = k.reduce((p, q) => p + q, 0);
        x = 360 / s;
      } while (!Number.isInteger(x));
      const terms = k.map((c) => (c === 1 ? 'x' : `${c}x`));
      const s = k.reduce((p, q) => p + q, 0);
      return {
        type: 'input', prefix: 'x = ', prompt: `The angles of a quadrilateral are ${terms.slice(0, 3).join(', ')} and ${terms[3]}. Find $x$.`,
        answer: { kind: 'number', value: x },
        hints: ['The angles add up to 360°.', `${terms.join(' + ')} = ${s}x`],
        solution: [`${s}x = 360`, `x = 360 ÷ ${s} = ${x}`],
      };
    },
  },
  {
    id: 'ep3-point', topicId: T, level: 2,
    make(r) {
      let a = 0, b = 0, c = 0;
      do {
        a = r.int(60, 140); b = r.int(40, 130); c = 360 - a - b - 90;
      } while (c < 20);
      return {
        type: 'input', suffix: '°', prompt: `Four tiles meet at a point. Three of the angles at the point are ${a}°, ${b}° and 90°. What is the fourth angle?`,
        answer: { kind: 'number', value: c },
        hints: ['Angles around a point add up to 360°.', `${a} + ${b} + 90 = ${a + b + 90}`],
        solution: [`${a} + ${b} + 90 = ${a + b + 90}`, `360 − ${a + b + 90} = ${c}°`],
      };
    },
  },
  {
    id: 'ep3-regular', topicId: T, level: 2,
    make(r) {
      const [k, name] = r.pick(POLYS);
      const ang = interior(k);
      const tiles = Number.isInteger(360 / ang);
      return {
        type: 'tf', prompt: `${an(name)} tessellates on its own (no gaps, no overlaps).`, answer: tiles,
        hints: [`Each interior angle of a ${name} is ${ang}°. At a meeting point the angles must add to exactly 360°.`, `Does ${ang}° divide exactly into 360°?`],
        solution: [`360 ÷ ${ang} = ${Number.isInteger(360 / ang) ? 360 / ang : (360 / ang).toFixed(2) + '…'}`, tiles ? 'A whole number → it tessellates. True.' : 'Not a whole number → gaps are left. False.'],
      };
    },
  },
  {
    id: 'ep3-parallelogram', topicId: T, level: 2,
    make(r) {
      const a = r.int(40, 85);
      return {
        type: 'input', suffix: '°', prompt: `One angle of a parallelogram is ${a}°. What is the size of the angle next to it (an adjacent angle)?`,
        answer: { kind: 'number', value: 180 - a },
        hints: ['Opposite angles of a parallelogram are equal.', 'So two neighbouring angles add up to 360 ÷ 2 = 180°.'],
        solution: [`The four angles are ${a}°, x, ${a}°, x and add to 360°.`, `2x = 360 − ${2 * a} = ${360 - 2 * a}`, `x = ${180 - a}°`],
      };
    },
  },
  {
    id: 'ep3-ar', topicId: T, level: 2,
    make(r) {
      const tilesList = POLYS.filter(([k]) => Number.isInteger(360 / interior(k)));
      const noList = POLYS.filter(([k]) => !Number.isInteger(360 / interior(k)));
      const [k, name] = r.pick(tilesList);
      const [k2, name2] = r.pick(noList);
      const ang = interior(k);
      return arQuestion(r, {
        aTrue: `${an(name)} tessellates on its own.`,
        aFalse: `${an(name2)} tessellates on its own.`,
        rExplains: `Each angle of a ${name} is ${ang}°, and ${360 / ang} × ${ang}° = 360°.`,
        rUnrelated: `${an(name)} has ${k} equal sides.`,
        rFalse: `Each angle of a ${name} is ${ang + 10}°.`,
        whyATrue: `${360 / ang} corners of ${ang}° fit exactly round a point`,
        whyAFalse: `each angle is ${interior(k2)}°, and 360 ÷ ${interior(k2)} is not a whole number`,
        whyRFalse: `each angle is ${ang}°`,
        whyUnrelated: 'equal sides alone do not explain it — the angles must fit round a point',
      });
    },
  },
];
