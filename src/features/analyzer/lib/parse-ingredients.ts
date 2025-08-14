export const DELIMS = /[,\uFF0C、;；/／|｜:：\u00B7\u30FB\u2027\s\u3000]+/u;

export function parseIngredients(input: string): string[] {
  if (!input) return [];
  return input
    .split(DELIMS)
    .map((token) => token.trim())
    .filter((token) => token.length > 0);
}
