import { describe, expect, it } from 'vitest';
import { getState, recordAttempt, replaceState, defaultState } from '../src/lib/store';
import type { Question } from '../src/types';

const q = (id: string): Question => ({ id, topicId: 'm8-u9-1', level: 1, type: 'tf', prompt: 'p', answer: true, hints: ['h'], solution: ['s'] });
const base = { hints: 0, ms: 1000 };

describe('mistake notebook', () => {
  it('a wrong answer in practice adds it; one right first go in Fix my mistakes clears it, even with hints', () => {
    replaceState(defaultState());
    recordAttempt({ ...base, q: q('a'), firstTry: false, solved: false, wrongOnce: true, mode: 'practice' });
    recordAttempt({ ...base, q: q('b'), firstTry: false, solved: false, wrongOnce: true, mode: 'practice' });
    expect(Object.keys(getState().mistakes).sort()).toEqual(['a', 'b']);

    // right first go with 2 hints → fixed
    recordAttempt({ ...base, hints: 2, q: q('a'), firstTry: false, solved: true, wrongOnce: false, mode: 'mistakes' });
    // wrong then right → stays
    recordAttempt({ ...base, q: q('b'), firstTry: false, solved: true, wrongOnce: true, mode: 'mistakes' });
    expect(Object.keys(getState().mistakes)).toEqual(['b']);
    expect(getState().mastered).toBe(1);

    recordAttempt({ ...base, q: q('b'), firstTry: true, solved: true, wrongOnce: false, mode: 'mistakes' });
    expect(Object.keys(getState().mistakes)).toEqual([]);
    expect(getState().mastered).toBe(2);
  });
});
