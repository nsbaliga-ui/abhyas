import { describe, expect, it } from 'vitest';
import { buildExam } from '../src/pages/Exam';
import { getTopic } from '../src/content';

describe('exam practice (all subjects mixed)', () => {
  it('gives the number asked, from every chosen subject, easy to hard, no notebook questions', () => {
    for (let i = 0; i < 10; i++) {
      const qs = buildExam(['maths', 'science', 'ss', 'english', 'marathi', 'hindi'], 20, []);
      expect(qs.length).toBe(20);
      expect(new Set(qs.map((q) => q.id)).size).toBe(20);
      const subjects = new Set(qs.map((q) => getTopic(q.topicId)!.unit.subject));
      expect(subjects.size).toBe(6);
      expect(qs.some((q) => q.type === 'write')).toBe(false);
      for (let k = 1; k < qs.length; k++) expect(qs[k].level).toBeGreaterThanOrEqual(qs[k - 1].level);
    }
  });
  it('works with one subject', () => {
    const qs = buildExam(['hindi'], 10, []);
    expect(qs.length).toBe(10);
    expect(qs.every((q) => getTopic(q.topicId)!.unit.subject === 'hindi')).toBe(true);
  });
});
