import type { ConsumeMessage } from "amqplib";
import { RabbitMQ } from "../config.mts";
import { logger } from "../../logger/logger.mts";
import { AppDataSource } from "../../../orm/typeorm/config.mts";
import {
  KitchenJobEntity,
  KitchenStatus,
} from "../../../../domain/entities/kitchen-job.entity.mts";
import { KitchenOutboxEvent } from "../../../../domain/entities/kitchen-outbox-event.entity.mts";
import { RecipeEntity } from "../../../../domain/entities/recipe.entity.mts";
import { RecipeIngredientEntity } from "../../../../domain/entities/recipe-ingredient.entity.mts";
import { KitchenRepository } from "../../../repositories/kitchen.repository.mts";

interface IReservationItem {
  ingredientId: number;
  reserved: number;
}

interface IMissingIngredient {
  ingredientId: number;
  required: number;
  available: number;
}

interface IWarehouseInventoryReservedPayload {
  orderId: string;
  jobId: number;
  status?: "APPROVED" | "REJECTED";
  reservations?: IReservationItem[];
  missingIngredients?: IMissingIngredient[];
}

const kitchenRepository = new KitchenRepository(
  AppDataSource.getRepository(KitchenJobEntity),
  AppDataSource.getRepository(KitchenOutboxEvent),
  AppDataSource.getRepository(RecipeEntity),
  AppDataSource.getRepository(RecipeIngredientEntity),
);

export async function startWarehouseInventoryResponseWorker(): Promise<void> {
  const rabbit = RabbitMQ.getInstance();
  const channel = rabbit.getChannel();

  await channel.assertQueue("kitchen.warehouse.inventory.reserved", {
    durable: true,
  });
  await channel.bindQueue(
    "kitchen.warehouse.inventory.reserved",
    "orders",
    "warehouse.inventory.reserved",
  );

  channel.consume(
    "kitchen.warehouse.inventory.reserved",
    async (msg: ConsumeMessage | null) => {
      if (!msg) return;

      try {
        const { payload } = JSON.parse(msg.content.toString()) as {
          payload: IWarehouseInventoryReservedPayload;
        };

        if (
          !payload ||
          !payload.orderId ||
          typeof payload.jobId === "undefined"
        ) {
          logger.warn(
            { raw: msg.content.toString() },
            "Invalid warehouse.inventory.reserved payload",
          );
          channel.ack(msg);
          return;
        }

        const { orderId, jobId, status, reservations, missingIngredients } =
          payload;

        // If warehouse explicitly says REJECTED or there are missingIngredients -> FAIL the job
        const hasMissing =
          Array.isArray(missingIngredients) && missingIngredients.length > 0;
        const rejected = status === "REJECTED" || hasMissing;

        if (rejected) {
          const reason =
            hasMissing ?
              `missing:${missingIngredients
                .map((m) => `${m.ingredientId}:${m.available}/${m.required}`)
                .join(",")}`
            : "warehouse_rejected";

          await kitchenRepository.updateStatus(
            String(jobId),
            KitchenStatus.FAILED,
            reason,
          );

          await kitchenRepository.createOutboxEvent("kitchen.order.failed", {
            orderId,
            jobId,
            reason,
            missingIngredients: missingIngredients ?? [],
          });

          logger.info(
            { orderId, jobId, reason },
            "Kitchen job marked FAILED due to missing ingredients",
          );
          channel.ack(msg);
          return;
        }

        // Otherwise all good -> start cooking
        await kitchenRepository.updateStatus(
          String(jobId),
          KitchenStatus.COOKING,
        );

        // Simulate cooking: delay proportional to number of reserved ingredient groups (min 1)
        const units = Math.max(1, (reservations && reservations.length) || 1);
        const msPerUnit = 700; // ~0.7s per ingredient group (tweak as needed)
        const totalMs = units * msPerUnit;

        logger.info(
          { orderId, jobId, reservations },
          `Starting cooking simulation for ~${totalMs}ms`,
        );
        await new Promise((res) => setTimeout(res, totalMs));

        // Mark completed
        await kitchenRepository.updateStatus(
          String(jobId),
          KitchenStatus.COMPLETED,
        );

        // Emit completed event via outbox (durable)
        await kitchenRepository.createOutboxEvent("kitchen.order.completed", {
          orderId,
          jobId,
          status: "COMPLETED",
          reserved: reservations ?? [],
        });

        logger.info(
          { orderId, jobId },
          "Kitchen job COMPLETED and outbox event created",
        );
        channel.ack(msg);
      } catch (err) {
        logger.error({ err }, "Failed processing warehouse.inventory.reserved");
        channel.nack(msg, false, true);
      }
    },
    { noAck: false },
  );

  logger.info("Kitchen worker listening for warehouse.inventory.reserved");
}
