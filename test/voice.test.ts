import { describe, expect, it } from 'vitest';
import { spokenNumber, spokenNumbers, firstNumber } from '../src/lib/listen';
import { speakableEn } from '../src/lib/speak';

describe('spoken answers', () => {
  it.each([
    ['42', 42], ['forty two', 42], ['forty-two', 42], ['minus 7', -7], ['-7', -7], ['negative seven', -7],
    ['3.5', 3.5], ['three point five', 3.5], ['3 point 5', 3.5], ['point eight five', 0.85], ['0.85', 0.85],
    ['one hundred and forty four', 144], ['a hundred', 100], ['1,250', 1250], ['the answer is 56', 56],
    ['for', 4], ['twelve', 12], ['zero', 0], ['minus twenty three', -23], ['1.15', 1.15], ['one point one five', 1.15],
  ])('%s → %s', (said, n) => expect(spokenNumber(said)).toBe(n));
  it.each(['hello', '', 'seven and 8', 'banana 4'])('%s is not a number', (said) => expect(spokenNumber(said)).toBeNull());
  it('picks the first reading that is a number', () => expect(firstNumber(['hello', 'fifty six', '56'])).toBe(56));
  it('reads a list of numbers', () => expect(spokenNumbers('5 8 11 and 14')).toEqual([5, 8, 11, 14]));
});

describe('maths read aloud', () => {
  it('turns symbols into words', () => {
    expect(speakableEn('Work out $\\frac{3}{4} \\times 8$')).toBe('Work out 3 over 4 times 8');
    expect(speakableEn('**12²** = 144')).toBe('12 squared equals 144');
    expect(speakableEn('$x^3 - 5 = -2$')).toBe('x cubed minus 5 equals minus 2');
    expect(speakableEn('√81 ÷ 3')).toBe('square root of 81 divided by 3');
    expect(speakableEn('25% of ₹80')).toBe('25 percent of rupees 80');
  });
});

describe('mishearing', () => {
  it.each([
    ['9 times 6 is 54', 54], ['nine times six equals fifty four', 54], ['then', 10], ['sex', 6], ['for tea two', 42], ['the answer is 7', 7],
  ])('%s → %s', (said, n) => expect(spokenNumber(said)).toBe(n));
  it('prefers the guess that is the expected answer', () => {
    expect(firstNumber(['fourteen', 'forty'], 40)).toBe(40);
    expect(firstNumber(['fourteen', 'forty'], 41)).toBe(14);
    expect(firstNumber(['hello'], 3)).toBeNull();
  });
});
