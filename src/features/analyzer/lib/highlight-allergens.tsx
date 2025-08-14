import React, { type ReactNode } from 'react';
import { isValidElement } from 'react';

export function highlightAllergens(
  tokens: ReadonlyArray<string>,
  allergens: ReadonlyArray<string>,
): ReactNode[] {
  const normalizedAllergens = allergens.map((a) => a.toLowerCase());

  return tokens.map((token, index) => {
    const lower = token.toLowerCase();
    const isHit = normalizedAllergens.some((a) => lower.includes(a));
    return (
      <span
        key={`${token}-${index}`}
        className={isHit ? 'allergen' : undefined}
      >
        {token}
      </span>
    );
  });
}

// Small helper to ensure the function stays typed to React nodes across changes
export function isReactNodes(value: unknown): value is ReactNode[] {
  return (
    Array.isArray(value) &&
    value.every((v) => v == null || isValidElement(v) || typeof v === 'string')
  );
}
