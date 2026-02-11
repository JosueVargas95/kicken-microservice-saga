// import { KitchenJobEntity } from "../../../../domain/entities/kitchen-job.entity.mts";
// import { KitchenOutboxEvent } from "../../../../domain/entities/kitchen-outbox-event.entity.mts";
// import { RecipeIngredientEntity } from "../../../../domain/entities/recipe-ingredient.entity.mts";
// import { RecipeEntity } from "../../../../domain/entities/recipe.entity.mts";
// import { KitchenUseCase } from "../../../../use_cases/kitchen.use_case.mts";
// import { AppDataSource } from "../../../orm/typeorm/config.mts";
// import { KitchenRepository } from "../../../repositories/kitchen.repository.mts";
// import { logger } from "../../logger/logger.mts";
// import { RabbitMQ } from "../config.mts";

// const kitchenRepository = new KitchenRepository(
//   AppDataSource.getRepository(KitchenJobEntity),
//   AppDataSource.getRepository(KitchenOutboxEvent),
//   AppDataSource.getRepository(RecipeEntity),
//   AppDataSource.getRepository(RecipeIngredientEntity),
// );

// export async function startOrderCreatedConsumer() {
//   const rabbit = RabbitMQ.getInstance();
//   const channel = rabbit.getChannel();

//   await channel.assertQueue("order.created.queue", { durable: true });
//   await channel.bindQueue("order.created.queue", "orders", "order.created");

//   const usecase = new KitchenUseCase(kitchenRepository);

//   channel.consume("order.created.queue", async (msg) => {
//     if (!msg) return;

//     try {
//       const event = JSON.parse(msg.content.toString());
//       const { payload } = event;

//       logger.info({ event }, "[Kitchen] Received order.created");

//       await usecase.handleOrderConfirmed(payload);

//       channel.ack(msg);
//     } catch (err) {
//       logger.error({ err }, "[Kitchen] Error processing order.created");
//       channel.nack(msg, false, true);
//     }
//   });

//   logger.info("Kitchen consumer for order.created READY");
// }
