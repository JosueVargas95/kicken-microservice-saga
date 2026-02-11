import { RecipeUseCase } from "../../../../use_cases/recipes.use_case.mts";
import {
  aggregateIngredients,
  type Ingredient,
} from "../../../../utils/aggregates-ingredients-util.mts";
import { AppDataSource } from "../../../orm/typeorm/config.mts";
import { KitchenRepository } from "../../../repositories/kitchen.repository.mts";
import { logger } from "../../logger/logger.mts";
import { RabbitMQ } from "../config.mts";

type IngredientWithRecipe = Ingredient & { recipeId: string };

const kitchenRepository = new KitchenRepository(
  AppDataSource.getRepository("KitchenJobEntity"),
  AppDataSource.getRepository("KitchenOutboxEvent"),
  AppDataSource.getRepository("RecipeIngredientEntity"),
  AppDataSource.getRepository("RecipeEntity"),
);

const recipesUseCase = new RecipeUseCase(kitchenRepository);

export async function startOrderCreatedWorker() {
  const rabbit = RabbitMQ.getInstance();
  const channel = rabbit.getChannel();

  await channel.assertQueue("kitchen.order.created", { durable: true });
  await channel.bindQueue("kitchen.order.created", "orders", "order.created");

  channel.consume("kitchen.order.created", async (msg) => {
    if (!msg) return;

    try {
      const { payload } = JSON.parse(msg.content.toString());
      const { orderId, quantity } = payload;

      // console.log({ orderId, quantity });

      if (!orderId || !quantity) {
        logger.warn({ payload }, "Invalid message payload");
        channel.ack(msg);
        return;
      }

      const recipes = await recipesUseCase.pickRecipes(quantity);
      console.log({ recipes });

      const job = await kitchenRepository.createJob(orderId);
      console.log({ job });

      const recipeIds = recipes.map((r) => r.id);
      console.log({ recipeIds });

      const rawIngredients =
        await kitchenRepository.getIngredientsForRecipes(recipeIds);
      console.log({ rawIngredients });

      // const ingredientsList: IngredientWithRecipe[] = rawIngredients.map(
      //   (ing) => ({
      //     recipeId: ing.recipeId,
      //     ingredientId: ing.id,
      //     name: ing.ingredient,
      //     quantity: ing.quantity,
      //   }),
      // );

      // const ingredientsByRecipe: Record<string, Ingredient[]> = {};

      // for (const ing of ingredientsList) {
      //   const arr =
      //     ingredientsByRecipe[ing.recipeId] ??
      //     (ingredientsByRecipe[ing.recipeId] = []);
      //   arr.push({
      //     ingredientId: ing.ingredientId,
      //     name: ing.name,
      //     quantity: ing.quantity,
      //   });
      // }

      // const aggregated = aggregateIngredients(recipes, ingredientsByRecipe);

      // await kitchenRepository.createOutboxEvent("kitchen.inventory.request", {
      //   orderId,
      //   jobId: job.id,
      //   ingredients: aggregated,
      // });

      // logger.info(
      //   { orderId, jobId: job.id },
      //   "📤 kitchen.inventory.request created (outbox)",
      // );
      channel.ack(msg);
    } catch (error) {
      logger.error(error, "Failed processing order.created");
      channel.nack(msg, false, true);
    }
  });

  logger.info("Kitchen worker listening for order.created");
}
