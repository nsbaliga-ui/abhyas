import { describe, expect, it } from 'vitest';
import { ALL_BANK, ALL_GENERATORS } from '../src/content';
import { GEN_EXPLAIN, explainFor, answerShape } from '../src/content/explain';
import { similarExample } from '../src/components/HelpPanel';
import { fromGenerator } from '../src/lib/picker';
import { answerText } from '../src/lib/check';

describe('"What is this question asking?"', () => {
  it('every question recipe has its own explanation', () => {
    const missing = ALL_GENERATORS.map((g) => g.id).filter((id) => !GEN_EXPLAIN[id]);
    expect(missing).toEqual([]);
    const unused = Object.keys(GEN_EXPLAIN).filter((id) => !ALL_GENERATORS.some((g) => g.id === id));
    expect(unused).toEqual([]);
  });

  it('every question gets an explanation, an answer shape and a solved example', () => {
    const qs = [...ALL_BANK, ...ALL_GENERATORS.map((g) => fromGenerator(g, 12345))];
    for (const q of qs) {
      const e = explainFor(q);
      expect(e.given.length, q.id).toBeGreaterThan(5);
      expect(e.find.length, q.id).toBeGreaterThan(5);
      expect(answerShape(q).length).toBeGreaterThan(5);
      if (q.type === 'write') continue; // compared with a model answer instead
      const ex = similarExample(q, []);
      expect(ex, q.id).not.toBeNull();
      expect(ex!.id, q.id).not.toBe(q.id);
      expect(ex!.solution.length, q.id).toBeGreaterThan(0);
    }
  });

  it('examples for generated questions use different numbers', () => {
    for (const g of ALL_GENERATORS) {
      const q = fromGenerator(g, 777);
      const ex = similarExample(q, [])!;
      expect(ex.id.startsWith(`gen:${g.id}:`)).toBe(true);
      if (g.id !== 'e92-special' && g.id !== 'ep3-regular' && !/-ar\d*$|-label$/.test(g.id) && q.type !== 'tf' && !(q.type === 'mcq' && q.fixedOrder)) expect(answerText(ex), g.id).not.toBe(answerText(q));
    }
  });
});
