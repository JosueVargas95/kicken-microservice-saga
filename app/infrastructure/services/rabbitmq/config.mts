import amqp, { type Channel, type ChannelModel } from "amqplib";
import { logger } from "../logger/logger.mts";
import { env } from "../../../config/config.mts";
import { startKitchenOutboxDispatcher } from "./workers/kitchen-outbox.dispatcher.worker.mts";
import { startOrderCreatedWorker } from "./workers/order-created.worker.mts";
import { startWarehouseInventoryResponseWorker } from "./workers/warehouse-inventory-response.worker.mts";

export class RabbitMQ {
  private static instance: RabbitMQ;
  private connection!: ChannelModel;
  private channel!: Channel;
  private readonly url: string = env.rabbitURL;

  public static getInstance(): RabbitMQ {
    if (!RabbitMQ.instance) {
      RabbitMQ.instance = new RabbitMQ();
    }
    return RabbitMQ.instance;
  }

  public async init(): Promise<Channel> {
    if (this.channel) return this.channel;

    this.connection = await amqp.connect(this.url);
    this.channel = await this.connection.createChannel();

    await this.channel.assertExchange("orders", "topic", { durable: true });

    await this.initWorkers();
    await this.initDispatcher();

    logger.info("RabbitMQ connected and exchange asserted");

    return this.channel;
  }

  public async initWorkers() {
    // await startOrderCreatedConsumer();
    await startOrderCreatedWorker();
    await startWarehouseInventoryResponseWorker();
  }

  public async initDispatcher() {
    await startKitchenOutboxDispatcher();
  }

  public getChannel(): Channel {
    if (!this.channel) throw new Error("RabbitMQ not initialized");
    return this.channel;
  }

  public async publish(routingKey: string, payload: unknown) {
    if (!this.channel) throw new Error("RabbitMQ not initialized");
    this.channel.publish(
      "orders",
      routingKey,
      Buffer.from(JSON.stringify(payload)),
      { persistent: true },
    );
    logger.info({ routingKey, payload }, "published event");
  }
}
