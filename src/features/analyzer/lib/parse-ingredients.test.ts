import { describe, expect, it } from 'vitest';

import { parseIngredients } from './parse-ingredients';

describe('parseIngredients', () => {
  it('splits by mixed delimiters and trims tokens', () => {
    const input = '花生, 大豆；小麥／麩質  蛋\u3000牛奶';
    const tokens = parseIngredients(input);
    expect(tokens).toEqual(['花生', '大豆', '小麥', '麩質', '蛋', '牛奶']);
  });

  it('handles consecutive delimiters and filters empty tokens', () => {
    const input = '花生、、、大豆;;;小麥   麩質';
    const tokens = parseIngredients(input);
    expect(tokens).toEqual(['花生', '大豆', '小麥', '麩質']);
  });

  it('keeps order and supports full-width spaces', () => {
    const input = '  花生\u3000大豆  小麥 ';
    const tokens = parseIngredients(input);
    expect(tokens).toEqual(['花生', '大豆', '小麥']);
  });

  it('returns empty array on empty input', () => {
    expect(parseIngredients('')).toEqual([]);
  });
});
