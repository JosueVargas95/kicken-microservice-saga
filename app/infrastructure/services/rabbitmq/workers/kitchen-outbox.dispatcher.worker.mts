import { RabbitMQ } from "../config.mts";
import { logger } from "../../logger/logger.mts";
import { AppDataSource } from "../../../orm/typeorm/config.mts";
import { KitchenRepository } from "../../../repositories/kitchen.repository.mts";
import { INTERVAL_MS } from "../../../../config/consts.mts";

const kitchenRepository = new KitchenRepository(
  AppDataSource.getRepository("KitchenJobEntity"),
  AppDataSource.getRepository("KitchenOutboxEvent"),
  AppDataSource.getRepository("RecipeIngredientEntity"),
  AppDataSource.getRepository("RecipeEntity"),
);

export async function startKitchenOutboxDispatcher() {
  const rabbit = RabbitMQ.getInstance();
  const channel = rabbit.getChannel();

  logger.info("Kitchen Outbox Dispatcher started");

  setInterval(async () => {
    try {
      const events = await kitchenRepository.getPendingOutboxEvents(1);
      console.log({ events });

      if (events.length === 0) return;

      for (const event of events) {
        console.log({ event });

        try {
          channel.publish(
            "orders",
            event.type,
            Buffer.from(JSON.stringify({ payload: event.payload })),
          );

          await kitchenRepository.markOutboxEventSent(event.id);

          logger.info(
            { eventId: event.id, type: event.type },
            "📤 Outbox event published to RabbitMQ",
          );
        } catch (err) {
          logger.error(err, "❌ Failed to publish outbox event");
        }
      }
    } catch (err) {
      logger.error(err, "❌ Outbox dispatcher cycle failed");
    }
  }, INTERVAL_MS);
}
