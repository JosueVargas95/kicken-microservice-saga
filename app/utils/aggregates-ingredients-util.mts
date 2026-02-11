export interface Recipe {
  id: string;
}
export interface Ingredient {
  ingredientId: string;
  name: string;
  quantity: number;
}

export type IngredientsByRecipe = Record<string, Ingredient[]>;

export interface AggregatedIngredient {
  ingredientId: string;
  name: string;
  quantity: number;
}

export function aggregateIngredients(
  recipes: Recipe[],
  ingredientsByRecipe: IngredientsByRecipe,
): AggregatedIngredient[] {
  const totals = new Map<string, AggregatedIngredient>();

  for (const recipe of recipes) {
    const ingredients = ingredientsByRecipe[recipe.id] ?? [];
    for (const ing of ingredients) {
      const existing = totals.get(ing.ingredientId);
      if (existing) {
        existing.quantity += ing.quantity;
      } else {
        totals.set(ing.ingredientId, {
          ingredientId: ing.ingredientId,
          name: ing.name,
          quantity: ing.quantity,
        });
      }
    }
  }

  return Array.from(totals.values());
}
