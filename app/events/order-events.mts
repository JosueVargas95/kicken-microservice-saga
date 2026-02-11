// import { publishEvent } from "../infrastructure/services/rabbitmq/config.mts";

// export async function emitOrderCreated(order) {
//   await publishEvent("order.created", {
//     id: order.id,
//     items: order.items,
//     userId: order.userId,
//     total: order.total,
//     createdAt: order.createdAt,
//   });
// }

// export async function emitOrderUpdated(order) {
//   await publishEvent("order.updated", {
//     id: order.id,
//     status: order.status,
//     updatedAt: new Date(),
//   });
// }
