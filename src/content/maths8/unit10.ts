import type { Card, Generator, LessonBlock, Question } from '../../types';
import { ar, AR_HINTS, inTopic, mcq, num, tf } from '../helpers';
import { tidy } from '../../lib/rng';

// ======================= LESSONS =======================

export const lessons: Record<string, LessonBlock[]> = {
  'm8-u10-1': [
    { type: 'text', text: '**Percent** means "out of 100". $35\\% = \\frac{35}{100} = 0.35$' },
    { type: 'text', text: 'Quick ways to find a percentage of an amount:\n- $50\\%$ → divide by 2\n- $25\\%$ → divide by 4\n- $10\\%$ → divide by 10\n- $5\\%$ → half of 10%\n- $1\\%$ → divide by 100\n- Build others from these: $35\\% = 30\\% + 5\\%$' },
    { type: 'example', title: 'Example 1 (finding a percentage)', problem: 'Find 35% of 260.', steps: ['10% of 260 = 26', '30% = 3 × 26 = 78', '5% = half of 26 = 13', '35% = 78 + 13 = 91'] },
    { type: 'text', text: '**Percentage increase** — find the percentage, then **add** it on.\n**Percentage decrease** — find the percentage, then **subtract** it.' },
    { type: 'example', title: 'Example 2 (increase)', problem: 'A bag costs ₹800. The price goes up by 15%. Find the new price.', steps: ['10% of 800 = 80, 5% = 40', '15% = 80 + 40 = 120', 'New price = 800 + 120 = ₹920'] },
    { type: 'example', title: 'Example 3 (decrease)', problem: 'A jacket costs ₹1250. In a sale it is 20% off. Find the sale price.', steps: ['10% of 1250 = 125', '20% = 250', 'Sale price = 1250 − 250 = ₹1000'] },
    { type: 'text', text: '**Writing one amount as a percentage of another:** divide, then multiply by 100.\n- 18 out of 24 → $\\frac{18}{24} \\times 100 = 75\\%$' },
    { type: 'example', title: 'Example 4 (percentage change) — challenge', problem: 'A price goes up from ₹40 to ₹50. What is the percentage increase?', steps: ['Increase = 50 − 40 = ₹10', 'Compare with the ORIGINAL price: $\\frac{10}{40} \\times 100 = 25\\%$', 'Answer: 25% increase'] },
    { type: 'mistake', text: '"20% off" means you **pay 80%**, not 20%.' },
    { type: 'mistake', text: 'An increase of 10% followed by a decrease of 10% does **NOT** take you back to the start!\n- ₹100 → +10% → ₹110 → −10% (of 110 = 11) → ₹99' },
  ],
  'm8-u10-2': [
    { type: 'text', text: 'A **multiplier** lets you do a percentage change in **one step**.\n- Increase by $p\\%$ → multiply by $\\frac{100 + p}{100}$\n- Decrease by $p\\%$ → multiply by $\\frac{100 - p}{100}$' },
    { type: 'text', text: 'Examples of multipliers:\n- Increase 15% → 115% → **× 1.15**\n- Decrease 15% → 85% → **× 0.85**\n- Increase 5% → **× 1.05**\n- Decrease 25% → **× 0.75**\n- Decrease 3% → 97% → **× 0.97**\n- Increase 100% → **× 2** (doubles!)' },
    { type: 'example', title: 'Example 1', problem: 'Increase 640 by 12% using a multiplier.', steps: ['100% + 12% = 112% → multiplier 1.12', '640 × 1.12 = 716.8'] },
    { type: 'example', title: 'Example 2', problem: 'Decrease ₹2400 by 35% using a multiplier.', steps: ['100% − 35% = 65% → multiplier 0.65', '2400 × 0.65 = ₹1560'] },
    { type: 'text', text: 'Reading a multiplier:\n- **More than 1** → increase. $1.08$ means +8%, $1.3$ means +30%.\n- **Less than 1** → decrease. $0.92$ means −8%, $0.6$ means −40%.' },
    { type: 'example', title: 'Example 3 (two changes) — challenge', problem: 'A price goes up by 10% and then down by 10%. What is the overall change?', steps: ['Multipliers: 1.1 and 0.9', 'Overall: 1.1 × 0.9 = 0.99', '0.99 means a 1% DECREASE overall.'] },
    { type: 'mistake', text: 'A 3% decrease is **× 0.97**, NOT × 0.7. (× 0.7 is a 30% decrease.)' },
    { type: 'tip', text: 'Check your answer makes sense: after an increase the answer must be **bigger**; after a decrease it must be **smaller**.' },
  ],
};

// ======================= QUESTIONS =======================

const q101 = inTopic('m8-u10-1', [
  num('q1', 1, 'Find 10% of ₹450.', 45,
    ['10% means divide by 10.', '450 ÷ 10 = ?'],
    ['450 ÷ 10 = 45', 'Answer: ₹45'], { prefix: '₹' }),
  num('q2', 1, 'Find 25% of 360 g.', 90,
    ['25% is one quarter.', 'Divide by 4.'],
    ['360 ÷ 4 = 90 g'], { suffix: 'g' }),
  num('q3', 1, 'Find 15% of ₹200.', 30,
    ['15% = 10% + 5%.', '10% of 200 = 20, 5% = 10.'],
    ['10% = 20', '5% = 10', '15% = 20 + 10 = ₹30'], { prefix: '₹' }),
  num('q4', 1, 'Write 18 out of 24 as a percentage.', 75,
    ['Divide 18 by 24, then multiply by 100.', '18/24 simplifies to 3/4.'],
    ['18 ÷ 24 = 0.75', '0.75 × 100 = 75%'], { suffix: '%' }),
  tf('q5', 1, 'Increasing ₹300 by 50% gives ₹450.', true,
    ['50% of 300 = half of 300.', 'Add it on to 300.'],
    ['50% of 300 = 150', '300 + 150 = 450 → True.']),
  num('q6', 2, 'A bag costs ₹800. The price increases by 15%. What is the new price?', 920,
    ['Find 15% of 800 first: 10% = 80, 5% = 40.', '15% = 120. It is an INCREASE, so add.'],
    ['15% of 800 = 80 + 40 = 120', '800 + 120 = ₹920'], { prefix: '₹' }),
  num('q7', 2, 'A jacket costs ₹1250. In a sale it is 20% off. What is the sale price?', 1000,
    ['Find 20% of 1250: 10% = 125.', '20% = 250. "Off" means subtract.'],
    ['20% of 1250 = 250', '1250 − 250 = ₹1000'], { prefix: '₹' }),
  num('q8', 2, 'A school has 640 students. Next year the number increases by 5%. How many students will there be?', 672,
    ['10% of 640 = 64, so 5% = ?', '5% = 32. Add it on.'],
    ['5% of 640 = 32', '640 + 32 = 672 students'], { suffix: 'students' }),
  num('q9', 2, 'A plant was 40 cm tall. It grew by 35%. What is its new height?', 54,
    ['35% of 40 = 30% + 5%.', '10% = 4, so 30% = 12 and 5% = 2.'],
    ['35% of 40 = 12 + 2 = 14', '40 + 14 = 54 cm'], { suffix: 'cm' }),
  num('q10', 2, 'Decrease 72 kg by 25%.', 54,
    ['25% = one quarter: 72 ÷ 4.', '72 ÷ 4 = 18. Now subtract.'],
    ['25% of 72 = 18', '72 − 18 = 54 kg'], { suffix: 'kg' }),
  mcq('q11', 2, 'A phone cover costs ₹600 and is 30% off. How much money do you **save**?', ['₹180', '₹420', '₹30', '₹570'], 0,
    ['The saving is the 30% part.', '10% of 600 = 60.'],
    ['30% of 600 = 3 × 60 = ₹180', 'You save ₹180 (and pay ₹420).']),
  num('q12', 2, 'Find 35% of 260.', 91,
    ['10% of 260 = 26.', '30% = 78, and 5% = 13.'],
    ['30% = 78', '5% = 13', '35% = 78 + 13 = 91']),
  num('q13', 3, 'The price of a book goes up from ₹40 to ₹50. What is the percentage increase?', 25,
    ['Find the increase first: 50 − 40.', 'Divide the increase by the ORIGINAL price (40), then × 100.'],
    ['Increase = ₹10', '10 ÷ 40 = 0.25', '0.25 × 100 = 25%'], { suffix: '%' }),
  num('q14', 3, 'A scooter\'s value falls from ₹80,000 to ₹64,000. What is the percentage decrease?', 20,
    ['Decrease = 80,000 − 64,000.', 'Divide the decrease by the ORIGINAL value, then × 100.'],
    ['Decrease = ₹16,000', '16,000 ÷ 80,000 = 0.2', '0.2 × 100 = 20%'], { suffix: '%' }),
  tf('q15', 3, 'If a price increases by 10% and then decreases by 10%, it goes back to the original price.', false,
    ['Try it with ₹100.', '₹100 + 10% = ₹110. Now take 10% of 110 off.'],
    ['₹100 → +10% → ₹110', '10% of 110 = 11 → ₹110 − ₹11 = ₹99', '₹99 is not ₹100 → False.']),
  mcq('q16', 3, 'Asha scored 36 out of 48 in one test and 42 out of 60 in another. In which test did she do better?', ['First test', 'Second test', 'Both the same'], 0,
    ['Change both scores into percentages.', '36 ÷ 48 × 100 and 42 ÷ 60 × 100.'],
    ['First: 36 ÷ 48 = 0.75 → 75%', 'Second: 42 ÷ 60 = 0.7 → 70%', '75% > 70%, so the first test.'], { fixedOrder: true }),
  ar('q17', 1, '50% of 90 is 45.', 'To find 50% of a number, divide it by 5.', 'C',
    [AR_HINTS.checkA, AR_HINTS.checkR + ' Is 50% the same as dividing by 5?'],
    ['A: 50% = half, 90 ÷ 2 = 45 → TRUE.', 'R: 50% means divide by 2, not 5 → FALSE.', 'A true, R false → (C)']),
  ar('q18', 2, 'A 20% decrease on ₹500 gives ₹400.', '20% of ₹500 is ₹100.', 'A',
    [AR_HINTS.checkA, AR_HINTS.checkR, AR_HINTS.explain],
    ['R: 10% = 50, so 20% = 100 → TRUE.', 'A: 500 − 100 = 400 → TRUE.', 'We get ₹400 by taking away the ₹100 from R. R explains A → (A)']),
  ar('q19', 3, 'A price that goes up from ₹80 to ₹100 has increased by 20%.', 'Percentage increase = increase ÷ original amount × 100.', 'D',
    [AR_HINTS.checkR, AR_HINTS.checkA + ' Use the formula from R.'],
    ['R: this is the correct formula → TRUE.', 'A: increase = 20, 20 ÷ 80 × 100 = 25%, not 20% → FALSE.', 'A false, R true → (D)']),
  ar('q20', 2, '30% of ₹70 is the same as 70% of ₹30.', 'When you multiply numbers, the order does not change the answer.', 'A',
    [AR_HINTS.checkA + ' Work out both.', AR_HINTS.checkR, AR_HINTS.explain],
    ['A: 30% of 70 = 21 and 70% of 30 = 21 → TRUE.', 'R: e.g. 3 × 7 = 7 × 3 → TRUE.', '30% of 70 = 30 × 70 ÷ 100 and 70% of 30 = 70 × 30 ÷ 100 — same numbers multiplied. R explains A → (A)']),
]);

const q102 = inTopic('m8-u10-2', [
  mcq('q1', 1, 'What is the multiplier for an **increase** of 20%?', ['1.2', '0.2', '0.8', '20'], 0,
    ['Increase: 100% + 20% = ?', '120% as a decimal.'],
    ['100% + 20% = 120%', '120% = 1.2']),
  mcq('q2', 1, 'What is the multiplier for a **decrease** of 15%?', ['0.85', '1.15', '0.15', '0.75'], 0,
    ['Decrease: 100% − 15% = ?', '85% as a decimal.'],
    ['100% − 15% = 85%', '85% = 0.85']),
  num('q3', 1, 'Write the multiplier for an increase of 7%.', 1.07,
    ['100% + 7% = 107%.', 'Write 107% as a decimal (divide by 100).'],
    ['107% = 1.07']),
  num('q4', 1, 'Write the multiplier for a decrease of 40%.', 0.6,
    ['100% − 40% = 60%.', 'Write 60% as a decimal.'],
    ['60% = 0.6']),
  tf('q5', 1, 'Multiplying by 1.25 increases an amount by 25%.', true,
    ['1.25 = 125%.', '125% − 100% = ?'],
    ['1.25 = 125% = 100% + 25% → True.']),
  num('q6', 2, 'Use a multiplier to increase 640 by 12%.', 716.8,
    ['Multiplier = 1.12.', '640 × 1.12 = ?'],
    ['Multiplier = 1.12', '640 × 1.12 = 716.8']),
  num('q7', 2, 'Use a multiplier to decrease ₹2400 by 35%.', 1560,
    ['100% − 35% = 65% → multiplier 0.65.', '2400 × 0.65 = ?'],
    ['Multiplier = 0.65', '2400 × 0.65 = ₹1560'], { prefix: '₹' }),
  num('q8', 2, 'Write the multiplier for a decrease of 3%.', 0.97,
    ['100% − 3% = 97%.', 'Careful — it is NOT 0.7.'],
    ['97% = 0.97']),
  mcq('q9', 2, 'A price is multiplied by 1.08. What does this mean?', ['An increase of 8%', 'An increase of 108%', 'A decrease of 8%', 'An increase of 0.08%'], 0,
    ['1.08 = 108%.', 'Is it more or less than 100%? By how much?'],
    ['1.08 = 108% = 100% + 8%', 'An increase of 8%']),
  mcq('q10', 2, 'Multiplying by 0.7 means…', ['A decrease of 30%', 'A decrease of 70%', 'An increase of 70%', 'A decrease of 7%'], 0,
    ['0.7 = 70%.', '100% − 70% = ?'],
    ['0.7 = 70%', '100% − 70% = 30% → a decrease of 30%']),
  num('q11', 2, 'A laptop costs ₹45,000. Its price rises by 8%. Use a multiplier to find the new price.', 48600,
    ['Multiplier = 1.08.', '45,000 × 1.08 = ?'],
    ['45,000 × 1.08 = ₹48,600'], { prefix: '₹' }),
  num('q12', 2, 'A multiplier of 0.92 is used. What is the percentage **decrease**?', 8,
    ['0.92 = 92%.', '100% − 92% = ?'],
    ['0.92 = 92%', '100% − 92% = 8% decrease'], { suffix: '%' }),
  num('q13', 3, '₹5000 is put in a bank. It grows by 10% each year. How much is there after 2 years?', 6050,
    ['Multiplier for each year = 1.1.', 'Do it twice: 5000 × 1.1 × 1.1.'],
    ['After 1 year: 5000 × 1.1 = 5500', 'After 2 years: 5500 × 1.1 = ₹6050'], { prefix: '₹' }),
  mcq('q14', 3, 'A price increases by 10% and then decreases by 10%. What is the overall multiplier?', ['0.99', '1', '1.01', '0.9'], 0,
    ['Multipliers: 1.1 and 0.9.', 'Multiply them: 1.1 × 0.9.'],
    ['1.1 × 0.9 = 0.99', 'That is a 1% decrease overall.']),
  num('q15', 3, 'A town has 12,000 people. The population decreases by 5% each year. What is the population after 2 years?', 10830,
    ['Multiplier = 0.95 each year.', '12,000 × 0.95 × 0.95'],
    ['After 1 year: 12,000 × 0.95 = 11,400', 'After 2 years: 11,400 × 0.95 = 10,830'], { suffix: 'people' }),
  tf('q16', 3, 'Increasing an amount by 50% and then decreasing the answer by 50% gives the original amount.', false,
    ['Use multipliers: 1.5 and 0.5.', '1.5 × 0.5 = ?'],
    ['1.5 × 0.5 = 0.75', 'You end with 75% of the original → False.', 'e.g. 100 → 150 → 75']),
  ar('q17', 2, 'To decrease an amount by 25%, multiply it by 0.75.', '100% − 25% = 75%, and 75% = 0.75.', 'A',
    [AR_HINTS.checkA, AR_HINTS.checkR, AR_HINTS.explain],
    ['A: TRUE.', 'R: TRUE.', 'R shows exactly where 0.75 comes from. R explains A → (A)']),
  ar('q18', 3, 'To decrease an amount by 3%, multiply it by 0.7.', 'A multiplier less than 1 gives a decrease.', 'D',
    [AR_HINTS.checkA + ' What is 100% − 3%?', AR_HINTS.checkR],
    ['A: 100% − 3% = 97% → multiplier 0.97, not 0.7 → FALSE.', 'R: TRUE.', 'A false, R true → (D)']),
  ar('q19', 3, 'An increase of 20% followed by another increase of 20% is an overall increase of 44%.', '1.2 × 1.2 = 1.44', 'A',
    [AR_HINTS.checkR, AR_HINTS.checkA + ' What does 1.44 mean as a percentage change?', AR_HINTS.explain],
    ['R: 1.2 × 1.2 = 1.44 → TRUE.', 'A: 1.44 = 144% = +44% → TRUE.', 'Multiplying the two multipliers is how we get 44%. R explains A → (A)']),
  ar('q20', 2, 'Multiplying by 1.5 increases an amount by 50%.', 'Any multiplier greater than 1 gives an increase.', 'B',
    [AR_HINTS.checkA, AR_HINTS.checkR, AR_HINTS.explain + ' Does R tell you it is 50%?'],
    ['A: 1.5 = 150% = +50% → TRUE.', 'R: TRUE.', 'But R only says it is an increase — it does not explain why it is 50%. → (B)']),
]);

export const questions: Question[] = [...q101, ...q102];

// ======================= GENERATORS =======================

const P = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 75];
const ctx = [
  { item: 'a school bag', unit: '₹' },
  { item: 'a cricket bat', unit: '₹' },
  { item: 'a pair of shoes', unit: '₹' },
  { item: 'a bicycle', unit: '₹' },
  { item: 'a box of books', unit: '₹' },
];
const pctSteps = (p: number, base: number) => {
  const ten = base / 10;
  if (p === 50) return [`50% = half of ${base} = ${tidy(base / 2)}`];
  if (p === 25) return [`25% = ${base} ÷ 4 = ${tidy(base / 4)}`];
  if (p === 75) return [`25% = ${tidy(base / 4)}`, `75% = 3 × ${tidy(base / 4)} = ${tidy((3 * base) / 4)}`];
  const tens = Math.floor(p / 10);
  const five = p % 10 === 5;
  const out = [`10% of ${base} = ${tidy(ten)}`];
  if (tens > 1) out.push(`${tens * 10}% = ${tens} × ${tidy(ten)} = ${tidy(tens * ten)}`);
  if (five) out.push(`5% = half of 10% = ${tidy(ten / 2)}`);
  if (tens >= 1 && five) out.push(`${p}% = ${tidy(tens * ten)} + ${tidy(ten / 2)} = ${tidy((p * base) / 100)}`);
  return out;
};

export const generators: Generator[] = [
  {
    id: 'g101-of', topicId: 'm8-u10-1', level: 1,
    make(r) {
      const p = r.pick(P);
      const base = 20 * r.int(2, 40);
      const v = tidy((p * base) / 100);
      return {
        type: 'input', prompt: `Find ${p}% of ${base}.`, answer: { kind: 'number', value: v },
        hints: ['Start with 10% (divide by 10) or 50% / 25% if they help.', pctSteps(p, base)[0]],
        solution: pctSteps(p, base),
      };
    },
  },
  {
    id: 'g101-outof', topicId: 'm8-u10-1', level: 1,
    make(r) {
      const total = r.pick([20, 25, 40, 50, 80]);
      const pct = r.pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90].filter((p) => Number.isInteger((p * total) / 100)));
      const part = (pct * total) / 100;
      return {
        type: 'input', prompt: `Write ${part} out of ${total} as a percentage.`, suffix: '%', answer: { kind: 'number', value: pct },
        hints: [`Divide ${part} by ${total}.`, 'Then multiply by 100.'],
        solution: [`${part} ÷ ${total} = ${tidy(part / total)}`, `${tidy(part / total)} × 100 = ${pct}%`],
      };
    },
  },
  {
    id: 'g101-change', topicId: 'm8-u10-1', level: 2,
    make(r) {
      const up = r.next() < 0.5;
      const p = r.pick(P.filter((x) => x < 60));
      const base = 20 * r.int(5, 100);
      const c = r.pick(ctx);
      const amt = tidy((p * base) / 100);
      const v = up ? base + amt : base - amt;
      return {
        type: 'input',
        prompt: up ? `${c.item[0].toUpperCase() + c.item.slice(1)} costs ₹${base}. The price increases by ${p}%. What is the new price?` : `${c.item[0].toUpperCase() + c.item.slice(1)} costs ₹${base}. In a sale it is ${p}% off. What is the sale price?`,
        prefix: '₹', answer: { kind: 'number', value: tidy(v) },
        hints: [`Find ${p}% of ${base} first.`, up ? 'It is an increase, so ADD it on.' : '"Off" means SUBTRACT it.'],
        solution: [...pctSteps(p, base), `${base} ${up ? '+' : '−'} ${amt} = ₹${tidy(v)}`],
      };
    },
  },
  {
    id: 'g101-pctchange', topicId: 'm8-u10-1', level: 3,
    make(r) {
      const up = r.next() < 0.5;
      const p = r.pick([5, 10, 20, 25, 30, 40, 50]);
      const old = 20 * r.int(2, 30);
      const nw = up ? old + (p * old) / 100 : old - (p * old) / 100;
      const ch = Math.abs(nw - old);
      return {
        type: 'input', prompt: `A price changes from ₹${old} to ₹${tidy(nw)}. What is the percentage ${up ? 'increase' : 'decrease'}?`, suffix: '%',
        answer: { kind: 'number', value: p },
        hints: [`Find the change: ${up ? `${tidy(nw)} − ${old}` : `${old} − ${tidy(nw)}`}.`, `Divide the change by the ORIGINAL price (${old}), then × 100.`],
        solution: [`Change = ₹${tidy(ch)}`, `${tidy(ch)} ÷ ${old} = ${tidy(ch / old)}`, `× 100 = ${p}%`],
      };
    },
  },
  {
    id: 'g102-mult', topicId: 'm8-u10-2', level: 1,
    make(r) {
      const up = r.next() < 0.5;
      const p = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 35, 40, 45, 60]);
      const m = tidy(up ? 1 + p / 100 : 1 - p / 100);
      return {
        type: 'input', prompt: `Write the multiplier for ${up ? 'an increase' : 'a decrease'} of ${p}%.`, answer: { kind: 'number', value: m },
        hints: [`${up ? '100% + ' : '100% − '}${p}% = ${up ? 100 + p : 100 - p}%`, 'Write that percentage as a decimal (÷ 100).'],
        solution: [`${up ? 100 + p : 100 - p}% = ${m}`],
      };
    },
  },
  {
    id: 'g102-apply', topicId: 'm8-u10-2', level: 2,
    make(r) {
      const up = r.next() < 0.5;
      const p = r.pick([4, 5, 6, 8, 12, 15, 18, 22, 35, 45]);
      const base = r.pick([150, 240, 360, 480, 640, 750, 1200, 2400, 3500]);
      const m = tidy(up ? 1 + p / 100 : 1 - p / 100);
      const v = tidy(base * m, 2);
      return {
        type: 'input', prompt: `Use a multiplier to ${up ? 'increase' : 'decrease'} ${base} by ${p}%.`, answer: { kind: 'number', value: v, tolerance: 0.005 },
        hints: [`Multiplier = ${m}.`, `${base} × ${m} = ?`],
        solution: [`Multiplier = ${up ? 100 + p : 100 - p}% = ${m}`, `${base} × ${m} = ${v}`],
      };
    },
  },
  {
    id: 'g102-read', topicId: 'm8-u10-2', level: 2,
    make(r) {
      const m = r.pick([1.05, 1.08, 1.12, 1.15, 1.2, 1.3, 1.45, 0.95, 0.92, 0.88, 0.85, 0.8, 0.7, 0.65, 0.6, 0.97, 1.03]);
      const up = m > 1;
      const p = Math.round(Math.abs(m - 1) * 100);
      const q = 100 - p;
      const options = [
        `${up ? 'An increase' : 'A decrease'} of ${p}%`,
        `${up ? 'A decrease' : 'An increase'} of ${p}%`,
        `${up ? 'An increase' : 'A decrease'} of ${up ? 100 + p : q}%`,
        `${up ? 'An increase' : 'A decrease'} of ${p * 10 > 100 ? p / 10 : p * 10}%`,
      ];
      return {
        type: 'mcq', prompt: `An amount is multiplied by ${m}. What does this mean?`, options, answer: 0,
        hints: [`${m} = ${Math.round(m * 100)}%.`, `Is that more or less than 100%? By how much?`],
        solution: [`${m} = ${Math.round(m * 100)}%`, `${Math.round(m * 100)}% is ${p}% ${up ? 'more' : 'less'} than 100% → ${up ? 'an increase' : 'a decrease'} of ${p}%`],
      };
    },
  },
  {
    id: 'g102-repeat', topicId: 'm8-u10-2', level: 3,
    make(r) {
      const p = r.pick([5, 10, 20]);
      const up = r.next() < 0.6;
      const base = r.pick([1000, 2000, 4000, 5000, 8000, 10000]);
      const m = tidy(up ? 1 + p / 100 : 1 - p / 100);
      const y1 = tidy(base * m, 2);
      const y2 = tidy(y1 * m, 2);
      return {
        type: 'input', prompt: up ? `₹${base} is saved in a bank. It grows by ${p}% each year. How much is there after 2 years?` : `A machine is worth ₹${base}. Its value falls by ${p}% each year. What is it worth after 2 years?`,
        prefix: '₹', answer: { kind: 'number', value: y2, tolerance: 0.005 },
        hints: [`Multiplier for one year = ${m}.`, `Use it twice: ${base} × ${m} × ${m}.`],
        solution: [`After 1 year: ${base} × ${m} = ${y1}`, `After 2 years: ${y1} × ${m} = ₹${y2}`],
      };
    },
  },
  {
    id: 'g102-ar', topicId: 'm8-u10-2', level: 2,
    make(r) {
      const up = r.next() < 0.5;
      const p = r.pick([3, 4, 6, 7, 15, 25, 35, 45]);
      const m = tidy(up ? 1 + p / 100 : 1 - p / 100);
      const wrongM = up ? tidy(1 + p / 10) : tidy(1 - p / 10 > 0 ? 1 - p / 10 : 1 - p / 1000);
      const kind = r.pick(['A', 'B', 'C', 'D'] as const);
      const word = up ? 'increase' : 'decrease';
      const A = `To ${word} an amount by ${p}%, multiply it by ${kind === 'D' ? wrongM : m}.`;
      const R = kind === 'A' ? `100% ${up ? '+' : '−'} ${p}% = ${up ? 100 + p : 100 - p}%, and ${up ? 100 + p : 100 - p}% = ${m}.`
        : kind === 'B' ? `A multiplier ${up ? 'greater' : 'less'} than 1 gives ${up ? 'an increase' : 'a decrease'}.`
        : kind === 'C' ? `A multiplier ${up ? 'less' : 'greater'} than 1 gives ${up ? 'an increase' : 'a decrease'}.`
        : `A multiplier ${up ? 'greater' : 'less'} than 1 gives ${up ? 'an increase' : 'a decrease'}.`;
      const why = {
        A: ['A is TRUE.', 'R is TRUE.', 'R shows exactly where the multiplier comes from → (A)'],
        B: ['A is TRUE.', 'R is TRUE.', `R only tells us it is ${up ? 'an increase' : 'a decrease'} — not why the number is ${m}. → (B)`],
        C: ['A is TRUE.', `R is FALSE — a multiplier ${up ? 'greater' : 'less'} than 1 gives ${up ? 'an increase' : 'a decrease'}.`, 'A true, R false → (C)'],
        D: [`A is FALSE — the multiplier is ${m}.`, 'R is TRUE.', 'A false, R true → (D)'],
      }[kind];
      return {
        type: 'ar', prompt: '', assertion: A, reason: R, answer: kind,
        hints: [AR_HINTS.checkA + ` What is 100% ${up ? '+' : '−'} ${p}%?`, AR_HINTS.checkR, AR_HINTS.explain],
        solution: [`Correct multiplier: 100% ${up ? '+' : '−'} ${p}% = ${up ? 100 + p : 100 - p}% = ${m}`, ...why],
      };
    },
  },
];

// ======================= REVISION CARDS =======================

export const cards: Card[] = [
  { front: 'Percent', back: 'Out of 100.\n- $35\\% = \\frac{35}{100} = 0.35$' },
  { front: 'Quick percentages', back: '- 50% → ÷ 2\n- 25% → ÷ 4\n- 10% → ÷ 10\n- 5% → half of 10%\n- 1% → ÷ 100' },
  { front: 'Percentage increase', back: 'Find the % and ADD it on.\n- Or multiply by $1 + \\frac{p}{100}$' },
  { front: 'Percentage decrease', back: 'Find the % and SUBTRACT it.\n- Or multiply by $1 - \\frac{p}{100}$' },
  { front: 'Multipliers', back: '- +15% → × 1.15\n- −15% → × 0.85\n- +5% → × 1.05\n- −3% → × 0.97 (not 0.7!)' },
  { front: 'Reading a multiplier', back: '- More than 1 → increase\n- Less than 1 → decrease\n- Equal to 1 → no change' },
  { front: 'Percentage change', back: '$\\frac{\\text{change}}{\\text{original}} \\times 100\\%$' },
  { front: 'One amount as a % of another', back: '$\\frac{\\text{part}}{\\text{whole}} \\times 100\\%$' },
  { front: 'Two changes in a row', back: 'Multiply the multipliers.\n- +10% then −10% → 1.1 × 0.9 = 0.99 → 1% decrease' },
];
