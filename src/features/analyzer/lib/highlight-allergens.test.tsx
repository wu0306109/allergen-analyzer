import { describe, expect, it } from 'vitest';

import { highlightAllergens, isReactNodes } from './highlight-allergens';

describe('highlightAllergens', () => {
  it('wraps hits in span.allergen and preserves non-hits', () => {
    const nodes = highlightAllergens(
      ['花生粉', '砂糖', '大豆卵磷脂'],
      ['花生', '大豆'],
    );
    expect(isReactNodes(nodes)).toBe(true);
    const html = nodes.map((n) =>
      typeof n === 'string'
        ? n
        : (n &&
            typeof n === 'object' &&
            'props' in n &&
            (n as { props?: { className?: string } }).props?.className) ||
          '',
    );
    expect(html).toEqual(['allergen', '', 'allergen']);
  });
});
