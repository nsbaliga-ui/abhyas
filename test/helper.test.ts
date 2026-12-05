import { describe, expect, it } from 'vitest';
import { tidyReply } from '../src/lib/gemini';
import { tutorSystem } from '../src/components/Tutor';
import { optionOrder } from '../src/lib/order';
import { ALL_BANK } from '../src/content';
import type { Question } from '../src/types';

const all: Question[] = ALL_BANK;

describe('Gemini helper', () => {
  it('tidies markdown into our format', () => {
    expect(tidyReply('## Step 1\n* first\n* second\nUse *this*')).toBe('**Step 1**\n- first\n- second\nUse this');
    expect(tidyReply('so \\(3n+2\\) works')).toBe('so $3n+2$ works');
  });

  it('gives Gemini the correct answer, with the same option letter she sees', () => {
    const mcqs = all.filter((q) => q.type === 'mcq');
    expect(mcqs.length).toBeGreaterThan(5);
    for (const q of mcqs.slice(0, 30)) {
      if (q.type !== 'mcq') continue;
      const letter = String.fromCharCode(65 + optionOrder(q).indexOf(q.answer));
      const sys = tutorSystem(q, 'answering', '', []);
      expect(sys).toContain(`Correct answer: ${letter})`);
      expect(sys).toContain('Do NOT tell her the final answer');
    }
  });
});
