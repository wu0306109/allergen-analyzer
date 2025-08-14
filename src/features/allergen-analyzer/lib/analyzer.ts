import { Allergen, Ingredient, AnalysisResult } from '@/entities/allergen';
import { getAllergenDatabase } from '@/shared/lib';
import { parseIngredientList, normalizeIngredientName } from '@/features/ingredient-parser';

/**
 * Analyze ingredients for potential allergens
 */
export function analyzeIngredients(ingredientText: string): AnalysisResult {
  const parsedIngredients = parseIngredientList(ingredientText);
  const allergenDatabase = getAllergenDatabase();
  
  const ingredients: Ingredient[] = parsedIngredients.map(parsed => {
    const matchedAllergens = findMatchingAllergens(parsed.name, allergenDatabase);
    
    return {
      name: parsed.name,
      originalText: parsed.originalText,
      isAllergen: matchedAllergens.length > 0,
      matchedAllergens,
    };
  });

  const detectedAllergens = getUniqueAllergens(
    ingredients.flatMap(ingredient => ingredient.matchedAllergens)
  );

  return {
    ingredients,
    detectedAllergens,
    totalIngredients: ingredients.length,
    allergenCount: detectedAllergens.length,
  };
}

/**
 * Find allergens that match a given ingredient name
 */
function findMatchingAllergens(ingredientName: string, allergens: Allergen[]): Allergen[] {
  const normalizedIngredient = normalizeIngredientName(ingredientName);
  const matchedAllergens: Allergen[] = [];

  for (const allergen of allergens) {
    // Check exact name match
    if (allergen.name === ingredientName || allergen.name === normalizedIngredient) {
      matchedAllergens.push(allergen);
      continue;
    }

    // Check aliases
    const isAliasMatch = allergen.aliases.some(alias => {
      const normalizedAlias = normalizeIngredientName(alias);
      
      // Exact match
      if (alias === ingredientName || normalizedAlias === normalizedIngredient) {
        return true;
      }
      
      // Partial match for longer ingredient names
      if (ingredientName.includes(alias) || normalizedIngredient.includes(normalizedAlias)) {
        return true;
      }
      
      // Reverse partial match for compound allergen names
      if (alias.includes(ingredientName) || normalizedAlias.includes(normalizedIngredient)) {
        return true;
      }
      
      return false;
    });

    if (isAliasMatch) {
      matchedAllergens.push(allergen);
    }
  }

  return matchedAllergens;
}

/**
 * Remove duplicate allergens based on ID
 */
function getUniqueAllergens(allergens: Allergen[]): Allergen[] {
  const seen = new Set<string>();
  return allergens.filter(allergen => {
    if (seen.has(allergen.id)) {
      return false;
    }
    seen.add(allergen.id);
    return true;
  });
}
