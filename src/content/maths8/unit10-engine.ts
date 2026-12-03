import type { Generator } from '../../types';
import { tidy } from '../../lib/rng';
import { NAMES, SHOPS, SHOP_ITEMS, TEAMS, arQuestion, cap, fourOptions } from '../genkit';

// Extra question recipes for Unit 10 (percentages). Every answer is calculated, never typed in by hand.

const T1 = 'm8-u10-1', T2 = 'm8-u10-2';
const PCTS = [5, 10, 15, 20, 25, 30, 40, 50];
const pctOf = (p: number, x: number) => tidy((p * x) / 100);
const rs = (x: number) => `₹${tidy(x, 2)}`;

/** Steps for finding p% of x using 10% / 5% building blocks */
function findPct(p: number, x: number): string[] {
  if (p === 50) return [`50% = half of ${x} = ${pctOf(50, x)}`];
  if (p === 25) return [`25% = ${x} ÷ 4 = ${pctOf(25, x)}`];
  const ten = pctOf(10, x);
  const steps = [`10% of ${x} = ${ten}`];
  const tens = Math.floor(p / 10), five = p % 10 === 5;
  if (tens > 1) steps.push(`${tens * 10}% = ${tens} × ${ten} = ${tidy(tens * ten)}`);
  if (five) steps.push(`5% = half of ${ten} = ${tidy(ten / 2)}`);
  if (tens >= 1 && five) steps.push(`${p}% = ${tidy(tens * ten)} + ${tidy(ten / 2)} = ${pctOf(p, x)}`);
  if (tens === 0 && !five) steps.push(`${p}% = ${pctOf(p, x)}`);
  return steps;
}

export const generators: Generator[] = [
  // ======================= 10.1 Percentage increases and decreases =======================
  {
    id: 'e101-save', topicId: T1, level: 1,
    make(r) {
      const it = r.pick(SHOP_ITEMS), price = r.pick(it.prices), p = r.pick(PCTS);
      const save = pctOf(p, price);
      return {
        type: 'input', prefix: '₹',
        prompt: `A ${it.name} costs ₹${price} at ${r.pick(SHOPS)}. There is ${p}% off in a sale. How much money do you **save**?`,
        answer: { kind: 'number', value: save },
        hints: [`The saving is ${p}% of ${price}.`, findPct(p, price)[0]],
        solution: [...findPct(p, price), `You save ${rs(save)}`],
      };
    },
  },
  {
    id: 'e101-sale', topicId: T1, level: 2,
    make(r) {
      const it = r.pick(SHOP_ITEMS), price = r.pick(it.prices), p = r.pick(PCTS);
      const save = pctOf(p, price);
      return {
        type: 'input', prefix: '₹',
        prompt: `${cap(r.pick(NAMES))} wants a ${it.name} that costs ₹${price}. The shop has a "${p}% OFF" sale. What is the sale price?`,
        answer: { kind: 'number', value: tidy(price - save) },
        hints: [`First find ${p}% of ${price}.`, '"Off" means take it away from the price.'],
        solution: [...findPct(p, price), `Sale price = ${price} − ${save} = ${rs(price - save)}`],
      };
    },
  },
  {
    id: 'e101-rise', topicId: T1, level: 2,
    make(r) {
      const it = r.pick(SHOP_ITEMS), price = r.pick(it.prices), p = r.pick([5, 10, 15, 20, 25]);
      const inc = pctOf(p, price);
      return {
        type: 'input', prefix: '₹',
        prompt: `The price of a ${it.name} was ₹${price}. It goes up by ${p}%. What is the new price?`,
        answer: { kind: 'number', value: tidy(price + inc) },
        hints: [`Find ${p}% of ${price}.`, 'It is an INCREASE, so add it on.'],
        solution: [...findPct(p, price), `New price = ${price} + ${inc} = ${rs(price + inc)}`],
      };
    },
  },
  {
    id: 'e101-gst', topicId: T1, level: 2,
    make(r) {
      const it = r.pick(SHOP_ITEMS), price = 100 * r.int(2, 30), p = r.pick([5, 12, 18]);
      const tax = pctOf(p, price);
      return {
        type: 'input', prefix: '₹',
        prompt: `A ${it.name} costs ₹${price} plus ${p}% GST (tax). What is the total price?`,
        answer: { kind: 'number', value: tidy(price + tax) },
        hints: [`1% of ${price} = ${price / 100}.`, `${p}% = ${p} × ${price / 100}. Then add it on.`],
        solution: [`1% of ${price} = ${price / 100}`, `${p}% = ${p} × ${price / 100} = ${tax}`, `Total = ${price} + ${tax} = ${rs(price + tax)}`],
      };
    },
  },
  {
    id: 'e101-matches', topicId: T1, level: 1,
    make(r) {
      const team = r.pick(TEAMS);
      const total = r.pick([10, 20, 25, 40, 50]);
      const pct = r.pick([20, 40, 60, 80, 30, 70, 50].filter((x) => Number.isInteger((x * total) / 100)));
      const won = (pct * total) / 100;
      return {
        type: 'input', suffix: '%',
        prompt: `${team} played ${total} matches this season and won ${won} of them. What percentage of their matches did they win?`,
        answer: { kind: 'number', value: pct },
        hints: [`Write it as a fraction: ${won}/${total}.`, 'Divide, then multiply by 100.'],
        solution: [`${won} ÷ ${total} = ${tidy(won / total)}`, `× 100 = ${pct}%`],
      };
    },
  },
  {
    id: 'e101-boundaries', topicId: T1, level: 2,
    make(r) {
      const name = r.pick(NAMES), runs = r.pick([40, 50, 60, 80, 100, 120]);
      const pct = r.pick([20, 25, 40, 50, 60, 75].filter((x) => Number.isInteger((x * runs) / 100) && ((x * runs) / 100) % 2 === 0));
      const bRuns = (pct * runs) / 100;
      return {
        type: 'input', suffix: '%',
        prompt: `${name} scored ${runs} runs. ${bRuns} of those runs came from boundaries (4s and 6s). What percentage of ${name}'s runs came from boundaries?`,
        answer: { kind: 'number', value: pct },
        hints: [`Fraction = ${bRuns}/${runs}.`, 'Divide, then multiply by 100.'],
        solution: [`${bRuns} ÷ ${runs} = ${tidy(bRuns / runs)}`, `× 100 = ${pct}%`],
      };
    },
  },
  {
    id: 'e101-strikerate', topicId: T1, level: 3,
    make(r) {
      const name = r.pick(NAMES), balls = r.pick([20, 25, 40, 50]), sr = r.pick([80, 100, 120, 125, 150, 160, 200].filter((x) => Number.isInteger((x * balls) / 100)));
      const runs = (sr * balls) / 100;
      return {
        type: 'input',
        prompt: `In cricket, **strike rate** = runs ÷ balls faced × 100. ${name} scored ${runs} runs off ${balls} balls. What is ${name}'s strike rate?`,
        answer: { kind: 'number', value: sr },
        hints: [`${runs} ÷ ${balls} = ?`, 'Then multiply by 100.'],
        solution: [`${runs} ÷ ${balls} = ${tidy(runs / balls)}`, `× 100 = ${sr}`],
      };
    },
  },
  {
    id: 'e101-compare', topicId: T1, level: 3,
    make(r) {
      const name = r.pick(NAMES);
      const make = () => {
        const tot = r.pick([20, 25, 40, 50, 60, 80]);
        const p = r.pick([50, 60, 65, 70, 75, 80, 85, 90].filter((x) => Number.isInteger((x * tot) / 100)));
        return { tot, p, got: (p * tot) / 100 };
      };
      const a = make();
      let b = make();
      while (b.p === a.p) b = make();
      return {
        type: 'mcq', fixedOrder: true,
        prompt: `${name} scored ${a.got} out of ${a.tot} in a Maths test and ${b.got} out of ${b.tot} in a Science test. In which test did ${name} do better?`,
        options: [a.p > b.p ? 'Maths' : 'Science', a.p > b.p ? 'Science' : 'Maths', 'Both the same'],
        answer: 0,
        hints: ['Change both scores into percentages.', `${a.got} ÷ ${a.tot} × 100 and ${b.got} ÷ ${b.tot} × 100`],
        solution: [`Maths: ${a.got} ÷ ${a.tot} × 100 = ${a.p}%`, `Science: ${b.got} ÷ ${b.tot} × 100 = ${b.p}%`, `${a.p > b.p ? 'Maths' : 'Science'} is higher.`],
      };
    },
  },
  {
    id: 'e101-reverse', topicId: T1, level: 3,
    make(r) {
      const it = r.pick(SHOP_ITEMS), price = r.pick(it.prices), p = r.pick([10, 20, 25, 50]);
      const save = pctOf(p, price);
      return {
        type: 'input', prefix: '₹',
        prompt: `In a "${p}% off" sale, ${r.pick(NAMES)} saved ₹${save} on a ${it.name}. What was the original price?`,
        answer: { kind: 'number', value: price },
        hints: [`₹${save} is ${p}% of the original price.`, `Find 1% (or 10%) first, then 100%.`],
        solution: [`${p}% = ₹${save}`, `1% = ${save} ÷ ${p} = ${tidy(save / p)}`, `100% = ${tidy(save / p)} × 100 = ₹${price}`],
      };
    },
  },
  {
    id: 'e101-tf', topicId: T1, level: 2,
    make(r) {
      const price = r.pick([200, 300, 400, 500, 600, 800, 1000, 1200]), p = r.pick(PCTS), up = r.next() < 0.5;
      const right = up ? price + pctOf(p, price) : price - pctOf(p, price);
      const ok = r.next() < 0.5;
      const shown = ok ? right : up ? price - pctOf(p, price) : price + pctOf(p, price);
      return {
        type: 'tf', prompt: `${up ? 'Increasing' : 'Decreasing'} ₹${price} by ${p}% gives ₹${tidy(shown)}.`, answer: ok,
        hints: [`Find ${p}% of ${price}.`, up ? 'Increase → add it on.' : 'Decrease → take it away.'],
        solution: [...findPct(p, price), `${price} ${up ? '+' : '−'} ${pctOf(p, price)} = ${tidy(right)}`, ok ? 'True.' : 'False.'],
      };
    },
  },
  {
    id: 'e101-ar', topicId: T1, level: 2,
    make(r) {
      const price = r.pick([200, 400, 500, 600, 800, 1000, 1500, 2000]), p = r.pick([10, 20, 25, 50]);
      const save = pctOf(p, price);
      return arQuestion(r, {
        aTrue: `A ${p}% discount on ₹${price} gives a sale price of ₹${price - save}.`,
        aFalse: `A ${p}% discount on ₹${price} gives a sale price of ₹${save}.`,
        rExplains: `${p}% of ₹${price} is ₹${save}, and ₹${price} − ₹${save} = ₹${price - save}.`,
        rUnrelated: `A discount always makes the price smaller.`,
        rFalse: `${p}% of ₹${price} is ₹${save * 2}.`,
        whyATrue: `${p}% of ${price} = ${save}, and ${price} − ${save} = ${price - save}`,
        whyAFalse: `₹${save} is the SAVING; the sale price is ₹${price - save}`,
        whyRFalse: `${p}% of ${price} is ${save}`,
        whyUnrelated: 'R does not tell us how much smaller',
      });
    },
  },

  // ======================= 10.2 Using a multiplier =======================
  {
    id: 'e102-mcq', topicId: T2, level: 1,
    make(r) {
      const up = r.next() < 0.5, p = r.pick([3, 5, 8, 10, 12, 15, 20, 25, 30, 35, 40]);
      const m = tidy(up ? 1 + p / 100 : 1 - p / 100);
      const options = fourOptions(String(m), [String(tidy(up ? 1 - p / 100 : 1 + p / 100)), String(tidy(p / 100)), String(tidy(up ? 1 + p / 10 : 1 - p / 1000)), String(p)], (k) => String(tidy(m + k / 100)));
      return {
        type: 'mcq', prompt: `What is the multiplier for ${up ? 'an increase' : 'a decrease'} of ${p}%?`, options, answer: 0,
        hints: [`${up ? '100% + ' : '100% − '}${p}% = ${up ? 100 + p : 100 - p}%`, 'Write that as a decimal.'],
        solution: [`${up ? 100 + p : 100 - p}% = ${m}`],
      };
    },
  },
  {
    id: 'e102-shop', topicId: T2, level: 2,
    make(r) {
      const it = r.pick(SHOP_ITEMS), price = r.pick(it.prices), p = r.pick([5, 10, 15, 20, 25, 30, 35, 40]), up = r.next() < 0.4;
      const m = tidy(up ? 1 + p / 100 : 1 - p / 100);
      const v = tidy(price * m, 2);
      return {
        type: 'input', prefix: '₹',
        prompt: up ? `The price of a ${it.name} (₹${price}) goes up by ${p}%. Use a multiplier to find the new price.` : `A ${it.name} costs ₹${price}. Use a multiplier to find the price after ${p}% off.`,
        answer: { kind: 'number', value: v, tolerance: 0.005 },
        hints: [`Multiplier = ${up ? 100 + p : 100 - p}% = ${m}`, `${price} × ${m} = ?`],
        solution: [`Multiplier = ${m}`, `${price} × ${m} = ₹${v}`],
      };
    },
  },
  {
    id: 'e102-crowd', topicId: T2, level: 2,
    make(r) {
      const crowd = 1000 * r.int(10, 50), p = r.pick([5, 10, 12, 15, 20, 25]), up = r.next() < 0.5;
      const m = tidy(up ? 1 + p / 100 : 1 - p / 100);
      const v = tidy(crowd * m);
      return {
        type: 'input', suffix: 'people',
        prompt: `${crowd} people watched the first match at a cricket stadium. For the final, the crowd was ${p}% ${up ? 'bigger' : 'smaller'}. Use a multiplier to find the size of the crowd at the final.`,
        answer: { kind: 'number', value: v },
        hints: [`Multiplier = ${m}`, `${crowd} × ${m}`],
        solution: [`${up ? 'Increase' : 'Decrease'} of ${p}% → × ${m}`, `${crowd} × ${m} = ${v} people`],
      };
    },
  },
  {
    id: 'e102-pctfrom', topicId: T2, level: 2,
    make(r) {
      const p = r.pick([2, 4, 5, 8, 12, 15, 20, 30, 35, 45, 60]), up = r.next() < 0.5;
      const m = tidy(up ? 1 + p / 100 : 1 - p / 100);
      return {
        type: 'input', suffix: '%',
        prompt: `A price is multiplied by ${m}. By what percentage has it ${up ? 'increased' : 'decreased'}?`,
        answer: { kind: 'number', value: p },
        hints: [`${m} = ${tidy(m * 100)}%`, `Compare with 100%.`],
        solution: [`${m} = ${tidy(m * 100)}%`, `${up ? `${tidy(m * 100)}% − 100%` : `100% − ${tidy(m * 100)}%`} = ${p}%`],
      };
    },
  },
  {
    id: 'e102-twochanges', topicId: T2, level: 3,
    make(r) {
      const p = r.pick([10, 20, 25, 50]), q = r.pick([10, 20, 25, 50]);
      const m1 = tidy(1 + p / 100), m2 = tidy(1 - q / 100);
      const overall = tidy(m1 * m2);
      return {
        type: 'input',
        prompt: `A price goes up by ${p}% and then the new price comes down by ${q}%. What single multiplier gives the overall change?`,
        answer: { kind: 'number', value: overall },
        hints: [`Multipliers: ${m1} and ${m2}.`, `Multiply them together.`],
        solution: [`${m1} × ${m2} = ${overall}`, overall > 1 ? `Overall: ${tidy((overall - 1) * 100)}% increase` : overall < 1 ? `Overall: ${tidy((1 - overall) * 100)}% decrease` : 'No change overall'],
      };
    },
  },
  {
    id: 'e102-deal', topicId: T2, level: 3,
    make(r) {
      const it = r.pick(SHOP_ITEMS), price = r.pick(it.prices);
      const p = r.pick([20, 30, 40]);
      const flat = r.pick([0.5, 1, 1.5]) * pctOf(p, price) ;
      const a = tidy(price * (1 - p / 100));
      const b = tidy(price - flat);
      const best = a < b ? 'Shop A' : b < a ? 'Shop B' : 'Both the same';
      return {
        type: 'mcq', fixedOrder: true,
        prompt: `A ${it.name} usually costs ₹${price}.\n- **Shop A:** ${p}% off\n- **Shop B:** ₹${tidy(flat)} off\n\nWhere is it cheaper?`,
        options: ['Shop A', 'Shop B', 'Both the same'], answer: ['Shop A', 'Shop B', 'Both the same'].indexOf(best),
        hints: [`Shop A: multiply ${price} by ${tidy(1 - p / 100)}.`, `Shop B: ${price} − ${tidy(flat)}.`],
        solution: [`Shop A: ${price} × ${tidy(1 - p / 100)} = ₹${a}`, `Shop B: ${price} − ${tidy(flat)} = ₹${b}`, best === 'Both the same' ? 'They are the same.' : `${best} is cheaper.`],
      };
    },
  },
  {
    id: 'e102-tf', topicId: T2, level: 2,
    make(r) {
      const p = r.pick([2, 3, 4, 5, 6, 7, 8, 9]), up = r.next() < 0.5, ok = r.next() < 0.5;
      const right = tidy(up ? 1 + p / 100 : 1 - p / 100);
      const wrong = tidy(up ? 1 + p / 10 : 1 - p / 10);
      return {
        type: 'tf', prompt: `To ${up ? 'increase' : 'decrease'} an amount by ${p}%, multiply it by ${ok ? right : wrong}.`, answer: ok,
        hints: [`${up ? '100% + ' : '100% − '}${p}% = ?`, `Careful: ${p}% is 0.0${p}, not 0.${p}.`],
        solution: [`${up ? 100 + p : 100 - p}% = ${right}`, ok ? 'True.' : `${wrong} is wrong — False.`],
      };
    },
  },
  {
    id: 'e102-ar2', topicId: T2, level: 3,
    make(r) {
      const p = r.pick([10, 20, 25, 50]);
      const m = tidy((1 + p / 100) * (1 - p / 100));
      const loss = tidy((1 - m) * 100);
      return arQuestion(r, {
        aTrue: `If a price goes up by ${p}% and then down by ${p}%, it ends up ${loss}% lower than at the start.`,
        aFalse: `If a price goes up by ${p}% and then down by ${p}%, it ends up back at the starting price.`,
        rExplains: `${tidy(1 + p / 100)} × ${tidy(1 - p / 100)} = ${m}`,
        rUnrelated: `A multiplier less than 1 gives a decrease.`,
        rFalse: `${tidy(1 + p / 100)} × ${tidy(1 - p / 100)} = 1`,
        whyATrue: `the overall multiplier is ${m}, which is ${loss}% less than 1`,
        whyAFalse: `the overall multiplier is ${m}, not 1`,
        whyRFalse: `${tidy(1 + p / 100)} × ${tidy(1 - p / 100)} = ${m}`,
        whyUnrelated: 'R does not say what the overall multiplier is',
      });
    },
  },
];
