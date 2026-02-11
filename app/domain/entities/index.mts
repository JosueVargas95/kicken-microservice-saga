import { Chef } from "./chef.entity.mts";
import { KitchenJobEntity } from "./kitchen-job.entity.mts";
import { KitchenOutboxEvent } from "./kitchen-outbox-event.entity.mts";
import { RecipeIngredientEntity } from "./recipe-ingredient.entity.mts";
import { RecipeEntity } from "./recipe.entity.mts";

export const entities = [
  Chef,
  KitchenJobEntity,
  KitchenOutboxEvent,
  RecipeIngredientEntity,
  RecipeEntity,
];
