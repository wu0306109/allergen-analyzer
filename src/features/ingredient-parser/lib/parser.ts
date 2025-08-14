/**
 * Ingredient parsing utilities
 */

export interface ParsedIngredient {
  name: string;
  originalText: string;
}

/**
 * Parse comma or semicolon separated ingredient list
 */
export function parseIngredientList(input: string): ParsedIngredient[] {
  if (!input || typeof input !== 'string') {
    return [];
  }

  // Split by comma, semicolon, or Chinese comma
  const separators = /[,;，；]/;
  const rawIngredients = input.split(separators);

  return rawIngredients
    .map(ingredient => ingredient.trim())
    .filter(ingredient => ingredient.length > 0)
    .map(ingredient => ({
      name: ingredient,
      originalText: ingredient,
    }));
}

/**
 * Normalize ingredient name for better matching
 * Remove common prefixes, suffixes, and formatting
 */
export function normalizeIngredientName(name: string): string {
  if (!name) return '';

  return name
    .trim()
    .toLowerCase()
    // Remove parentheses and their content
    .replace(/\([^)]*\)/g, '')
    // Remove brackets and their content
    .replace(/\[[^\]]*\]/g, '')
    // Remove percentage indicators
    .replace(/\d+%/g, '')
    // Remove common prefixes/suffixes
    .replace(/^(含|添加|使用|採用|天然|人工|食用|純|精製)/, '')
    .replace(/(粉|油|醬|汁|精|液|劑)$/, '')
    .trim();
}
