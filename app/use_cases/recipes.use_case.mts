import type { KitchenRepository } from "../infrastructure/repositories/kitchen.repository.mts";

export class RecipeUseCase {
  private kitchenRepositoy: KitchenRepository;

  constructor(kitchenRepositoy: KitchenRepository) {
    this.kitchenRepositoy = kitchenRepositoy;
  }

  async pickRecipes(quantity: number) {
    const recipes = await this.kitchenRepositoy.getRandomRecipes(quantity);

    if (!recipes || recipes.length === 0) {
      throw new Error("No recipes available");
    }

    return recipes;
  }
}
