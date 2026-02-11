// import { Repository } from "typeorm";
// import {
//   OutboxStatus,
//   type KitchenOutboxEvent,
// } from "../../domain/entities/kitchen-outbox-event.entity.mts";

// export class OutboxRepository {
//   private readonly outboxEntity: Repository<KitchenOutboxEvent>;

//   constructor(outboxEntity: Repository<KitchenOutboxEvent>) {
//     this.outboxEntity = outboxEntity;
//   }

//   async addEvent(
//     eventName: string,
//     payload: Record<string, unknown>,
//   ): Promise<KitchenOutboxEvent> {
//     const event = this.outboxEntity.create({
//       eventName,
//       payload,
//       status: OutboxStatus.PENDING,
//     });

//     return await this.outboxEntity.save(event);
//   }

//   async getPending(limit = 50): Promise<KitchenOutboxEvent[]> {
//     return await this.outboxEntity.find({
//       where: { status: OutboxStatus.PENDING },
//       order: { createdAt: "ASC" },
//       take: limit,
//     });
//   }

//   async markAsPublished(id: string): Promise<void> {
//     await this.outboxEntity.update(id, {
//       status: OutboxStatus.PUBLISHED,
//     });
//   }

//   async markAsFailed(id: string): Promise<void> {
//     await this.outboxEntity.update(id, {
//       status: OutboxStatus.FAILED,
//     });
//   }
// }
