import { describe, expect, it } from 'vitest';
import { checkTyped } from '../src/lib/check';

describe('typed words with dashes', () => {
  const spec = { kind: 'text' as const, accept: ['Southeast', 'south east', 'southeastern'] };
  it.each(['south-east', 'South-East', 'south\u2011east', 'south\u2010east', 'south \u2013 east', 'southeast', 'South East', 'south-east.'])('accepts %s', (s) => {
    expect(checkTyped(spec, s)).toBe(true);
  });
  it('still rejects wrong answers', () => {
    expect(checkTyped(spec, 'south-west')).toBe(false);
    expect(checkTyped(spec, 'east')).toBe(false);
  });
});
