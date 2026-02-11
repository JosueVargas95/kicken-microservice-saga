import { RecipeIngredientEntity } from "../../../../domain/entities/recipe-ingredient.entity.mts";
import { RecipeEntity } from "../../../../domain/entities/recipe.entity.mts";
import { logger } from "../../../services/logger/logger.mts";
import { AppDataSource } from "../config.mts";

export interface Ingredient {
  name: string;
  qty: number;
}

export interface Recipe {
  name: string;
  ingredients: Ingredient[];
}

export const recipes: Recipe[] = [
  {
    name: "Chicken Rice Bowl",
    ingredients: [
      { name: "chicken", qty: 1 },
      { name: "rice", qty: 1 },
      { name: "onion", qty: 1 },
      { name: "tomato", qty: 1 },
    ],
  },
  {
    name: "Meat & Potato",
    ingredients: [
      { name: "meat", qty: 1 },
      { name: "potato", qty: 2 },
      { name: "onion", qty: 1 },
      { name: "ketchup", qty: 1 },
    ],
  },
  {
    name: "Cheesy Potato",
    ingredients: [
      { name: "potato", qty: 2 },
      { name: "cheese", qty: 2 },
      { name: "onion", qty: 1 },
    ],
  },
  {
    name: "Lemon Chicken",
    ingredients: [
      { name: "chicken", qty: 1 },
      { name: "lemon", qty: 1 },
      { name: "rice", qty: 1 },
    ],
  },
  {
    name: "Tomato Rice",
    ingredients: [
      { name: "rice", qty: 1 },
      { name: "tomato", qty: 2 },
      { name: "lettuce", qty: 1 },
    ],
  },
  {
    name: "Salad Special",
    ingredients: [
      { name: "lettuce", qty: 2 },
      { name: "tomato", qty: 1 },
      { name: "onion", qty: 1 },
      { name: "cheese", qty: 1 },
    ],
  },
];

export const seedRecipes = async () => {
  const recipeRepo = AppDataSource.getRepository(RecipeEntity);
  const ingredientRepo = AppDataSource.getRepository(RecipeIngredientEntity);

  for (const r of recipes) {
    const recipe = recipeRepo.create({ name: r.name });
    const savedRecipe = await recipeRepo.save(recipe);

    const ingredientEntities = r.ingredients.map((ing) =>
      ingredientRepo.create({
        recipe: savedRecipe,
        ingredient: ing.name,
        quantity: ing.qty,
      }),
    );

    await ingredientRepo.save(ingredientEntities);
  }

  logger.info("✅ Recipes seeded successfully");
};

AppDataSource.initialize()
  .then(async () => {
    await seedRecipes();
    process.exit(0);
  })
  .catch((err) => {
    logger.error(err);
    process.exit(1);
  });
