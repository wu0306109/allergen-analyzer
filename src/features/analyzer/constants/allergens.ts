export const defaultAllergens = [
  '花生',
  '大豆',
  '麩質',
  '小麥',
] as const satisfies ReadonlyArray<string>;

export type Allergen = (typeof defaultAllergens)[number] | string;
