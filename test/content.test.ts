import { describe, expect, it } from 'vitest';
import { ALL_BANK, ALL_GENERATORS, UNITS, getTopic, lessonFor } from '../src/content';
import { checkTyped, isCorrect, parseNumber, parseNumberList, typedAnswerFor } from '../src/lib/check';
import { sameExpression } from '../src/lib/expr';
import { fromGenerator, buildTest, nextQuestion } from '../src/lib/picker';
import { defaultState } from '../src/lib/store';
import { DRILLS } from '../src/content/drills';
import { makeRng } from '../src/lib/rng';
import type { Question } from '../src/types';

function validate(q: Question) {
  expect(getTopic(q.topicId), `topic of ${q.id}`).toBeTruthy();
  expect(q.hints.length, `hints of ${q.id}`).toBeGreaterThan(0);
  if (q.type !== 'write') expect(q.solution.length, `solution of ${q.id}`).toBeGreaterThan(0);
  expect(JSON.stringify(q)).not.toMatch(/NaN|undefined|Infinity/);
  switch (q.type) {
    case 'mcq':
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
      expect(new Set(q.options).size, `duplicate options in ${q.id}: ${q.options}`).toBe(q.options.length);
      expect(isCorrect(q, q.answer)).toBe(true);
      break;
    case 'tf':
      expect(isCorrect(q, q.answer)).toBe(true);
      expect(isCorrect(q, !q.answer)).toBe(false);
      break;
    case 'ar':
      expect(['A', 'B', 'C', 'D']).toContain(q.answer);
      expect(q.assertion.length).toBeGreaterThan(3);
      expect(q.reason.length).toBeGreaterThan(3);
      break;
    case 'input':
      expect(checkTyped(q.answer, typedAnswerFor(q.answer)), `round trip ${q.id} ${JSON.stringify(q.answer)}`).toBe(true);
      break;
    case 'match': {
      expect(q.pairs.length, q.id).toBeGreaterThanOrEqual(3);
      expect(new Set(q.pairs.map((p) => p[0])).size, `left side of ${q.id}`).toBe(q.pairs.length);
      expect(new Set(q.pairs.map((p) => p[1])).size, `right side of ${q.id}`).toBe(q.pairs.length);
      expect(isCorrect(q, q.pairs.map((_, i) => i).join(',')), q.id).toBe(true);
      break;
    }
    case 'write':
      expect(q.model.length, q.id).toBeGreaterThan(3);
      expect(isCorrect(q, true)).toBe(true);
      break;
  }
  if (q.type === 'mcq' && q.topicId.startsWith('mr')) expect(q.options.length, `options of ${q.id}`).toBeGreaterThanOrEqual(3);
}

describe('answer checking', () => {
  it('reads numbers in many forms', () => {
    expect(parseNumber('45')).toBe(45);
    expect(parseNumber('−3')).toBe(-3);
    expect(parseNumber('₹ 1,250')).toBe(1250);
    expect(parseNumber('5,00,000')).toBe(500000);
    expect(parseNumber('75%')).toBe(75);
    expect(parseNumber('3/4')).toBe(0.75);
    expect(parseNumber('1 1/2')).toBe(1.5);
    expect(parseNumber('54 cm')).toBe(54);
    expect(parseNumber('.5')).toBe(0.5);
    expect(parseNumber('abc')).toBeNull();
  });
  it('reads lists', () => {
    expect(parseNumberList('5, 2, -1, −4')).toEqual([5, 2, -1, -4]);
    expect(parseNumberList('5 8 11 14')).toEqual([5, 8, 11, 14]);
    expect(parseNumberList('5,8,11')).toEqual([5, 8, 11]);
  });
  it('compares expressions by value', () => {
    expect(sameExpression('3n+2', '2 + 3n', 'n')).toBe(true);
    expect(sameExpression('3(n+1)-1', '3n+2', 'n')).toBe(true);
    expect(sameExpression('28-3n', '-3n + 28', 'n')).toBe(true);
    expect(sameExpression('3n+2', '3n-2', 'n')).toBe(false);
    expect(sameExpression('2(x + 3)', '2x+6', 'x')).toBe(true);
    expect(checkTyped({ kind: 'expr', value: '4n-1', variable: 'n' }, 'nth term = 4n − 1')).toBe(true);
    expect(checkTyped({ kind: 'expr', value: '4n-1', variable: 'n' }, '4 × n − 1')).toBe(true);
    expect(checkTyped({ kind: 'expr', value: '4n-1', variable: 'n' }, 'n+3')).toBe(false);
  });
  it('accepts decimals within tolerance', () => {
    expect(checkTyped({ kind: 'number', value: 716.8 }, '716.80')).toBe(true);
    expect(checkTyped({ kind: 'number', value: 0.97 }, '0.7')).toBe(false);
  });
});

describe('question bank', () => {
  it('has unique ids', () => {
    const ids = ALL_BANK.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('every question is well-formed', () => {
    for (const q of ALL_BANK) validate(q);
  });
  it('content units have lessons for every topic', () => {
    for (const id of ['m8-u9', 'm8-u10', 'm8-u11', 'm8-p3', 'skills', 'ss7-c1', 'ss7-c2', 'ss7-c3', 'ss7-c6', 'hi7-c5', 'hi7-c7', 'en7-u4', 'en7-u5', 'mr7-l8', 'mr7-l9', 'mr7-l10', 'mr7-gr']) {
      const u = UNITS.find((x) => x.id === id)!;
      for (const t of u.topics) expect(lessonFor(t.id), t.id).toBeTruthy();
    }
  });
  it('A&R answers are spread out', () => {
    const counts: Record<string, number> = {};
    for (const q of ALL_BANK) if (q.type === 'ar') counts[q.answer] = (counts[q.answer] ?? 0) + 1;
    for (const k of ['A', 'B', 'C', 'D']) expect(counts[k] ?? 0).toBeGreaterThan(2);
  });
});

describe('generators', () => {
  for (const g of ALL_GENERATORS) {
    it(`${g.id} makes valid questions`, () => {
      for (let seed = 1; seed <= 300; seed++) validate(fromGenerator(g, seed));
    });
  }
});

describe('drills', () => {
  for (const d of DRILLS) {
    it(`${d.id} gives finite answers`, () => {
      const r = makeRng(7);
      for (let i = 0; i < 300; i++) {
        const q = d.make(r);
        expect(Number.isFinite(q.answer)).toBe(true);
        expect(checkTyped({ kind: 'number', value: q.answer }, String(q.answer))).toBe(true);
      }
    });
  }
});

describe('picker', () => {
  it('varies the kind of question within one topic', () => {
    for (const topic of ['m8-u9-1', 'm8-u9-2', 'm8-u9-3', 'm8-u9-4', 'm8-u10-1', 'm8-u10-2', 'm8-u11-1', 'm8-u11-2', 'm8-u11-3', 'm8-u11-4', ...UNITS.filter((u) => u.subject === 'ss' || u.subject === 'hindi' || u.subject === 'english').flatMap((u) => u.topics.map((t) => t.id))]) {
      // the picker is random: of 3 sessions of 12, at least one must use 7+ kinds (a single unlucky session is fine)
      let best = 0;
      for (let run = 0; run < 3; run++) {
        const s = defaultState();
        const seen = new Set<string>();
        const recipes: string[] = [];
        for (let i = 0; i < 12; i++) {
          const q = nextQuestion({ topicIds: [topic] }, s, seen)!;
          seen.add(q.id);
          recipes.push(q.id.startsWith('gen:') ? q.id.split(':')[1] : 'bank:' + q.id);
        }
        best = Math.max(best, new Set(recipes).size);
        // never the same recipe twice in a row
        for (let i = 1; i < recipes.length; i++) expect(recipes[i], topic).not.toBe(recipes[i - 1]);
      }
      expect(best, topic).toBeGreaterThanOrEqual(7);
    }
  });
  it('picks practice questions and builds tests', () => {
    const s = defaultState();
    const seen = new Set<string>();
    for (let i = 0; i < 50; i++) {
      const q = nextQuestion({ topicIds: ['m8-u9-1', 'm8-u10-2'] }, s, seen);
      expect(q).toBeTruthy();
      seen.add(q!.id);
    }
    const arq = nextQuestion({ topicIds: ['m8-u9-3', 'skills-ar'], onlyAR: true }, s, new Set());
    expect(arq?.type).toBe('ar');
    const test = buildTest(['m8-u9-1', 'm8-u9-2', 'm8-u9-3', 'm8-u9-4', 'm8-u10-1', 'm8-u10-2'], 20, true, s);
    expect(test.length).toBe(20);
    expect(new Set(test.map((q) => q.id)).size).toBe(20);
    expect(test.filter((q) => q.type === 'ar').length).toBe(4);
  });
});

describe('marathi', () => {
  it('mock tests never include notebook (write) questions', () => {
    const s = defaultState();
    const ids = UNITS.filter((u) => u.subject === 'marathi').flatMap((u) => u.topics.map((t) => t.id));
    for (let i = 0; i < 20; i++) expect(buildTest(ids, 25, false, s).some((q) => q.type === 'write')).toBe(false);
  });
  it('has no English letters in Marathi model answers', () => {
    for (const q of ALL_BANK) if (q.type === 'write' && q.topicId.startsWith('mr')) expect(q.model, q.id).not.toMatch(/[A-Za-z]/);
  });
});
