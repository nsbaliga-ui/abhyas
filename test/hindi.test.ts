import { describe, expect, it } from 'vitest';
import { checkTyped, tfLabel } from '../src/lib/check';
import { ALL_BANK, generatorsFor, UNITS } from '../src/content';
import { fromGenerator } from '../src/lib/picker';

describe('Hindi', () => {
  it('accepts typed Hindi with small spelling differences', () => {
    const spec = { kind: 'text' as const, accept: ['नब्ज'] };
    expect(checkTyped(spec, 'नब्ज')).toBe(true);
    expect(checkTyped(spec, 'नब्ज़')).toBe(true); // nukta
    expect(checkTyped({ kind: 'text', accept: ['माँ'] }, 'मां')).toBe(true); // chandrabindu
    expect(checkTyped({ kind: 'text', accept: ['खीर'] }, 'खीर।')).toBe(true); // full stop
    expect(checkTyped({ kind: 'text', accept: ['खीर'] }, 'आम')).toBe(false);
  });
  it('labels true/false in Hindi', () => {
    expect(tfLabel({ topicId: 'hi7-c5-1' }, true)).toBe('सही (True)');
    expect(tfLabel({ topicId: 'hi7-c5-1' }, false)).toBe('गलत (False)');
  });
  it('right answers are not usually the longest choice', () => {
    const topics = UNITS.filter((u) => u.subject === 'hindi').flatMap((u) => u.topics.map((t) => t.id));
    const mcqs = [...ALL_BANK.filter((q) => topics.includes(q.topicId)), ...topics.flatMap((t) => generatorsFor(t).flatMap((g) => [1, 2, 3, 4, 5].map((s) => fromGenerator(g, s))))]
      .filter((q) => q.type === 'mcq') as Extract<(typeof ALL_BANK)[number], { type: 'mcq' }>[];
    const longest = mcqs.filter((q) => q.options.every((o, i) => i === q.answer || o.length < q.options[q.answer].length));
    expect(longest.length / mcqs.length).toBeLessThan(0.4);
  });
});
