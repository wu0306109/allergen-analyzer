/**
 * Domain entities for allergen analysis
 */

export interface Allergen {
  id: string;
  name: string;
  nameEn?: string; // English name
  aliases: string[]; // Different names for the same allergen (e.g., "大豆" vs "黃豆")
  examples?: string[]; // Usage examples
  category: AllergenCategory;
  severity: AllergenSeverity;
  jurisdictions?: string[]; // Regulatory jurisdictions (TW, EU, US, etc.)
  description?: string;
}

export enum AllergenCategory {
  // Main allergens
  ALLERGEN = 'allergen',
  ALLERGEN_EU = 'allergen_eu', // EU-specific allergens
  
  // Dietary restrictions
  NON_VEGETARIAN = 'non_vegetarian',
  
  // Chemical concerns
  CHEMICAL_CONCERN = 'chemical_concern',
  
  // Legacy categories for backward compatibility
  GLUTEN = 'gluten',
  NUTS = 'nuts',
  DAIRY = 'dairy',
  SOY = 'soy',
  SEAFOOD = 'seafood',
  EGGS = 'eggs',
  PRESERVATIVES = 'preservatives',
  ARTIFICIAL_COLORS = 'artificial_colors',
  OTHER = 'other',
}

export enum AllergenSeverity {
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low',
}

export interface Ingredient {
  name: string;
  originalText: string;
  isAllergen: boolean;
  matchedAllergens: Allergen[];
}

export interface AnalysisResult {
  ingredients: Ingredient[];
  detectedAllergens: Allergen[];
  totalIngredients: number;
  allergenCount: number;
}
