import { logger } from "../logger/logger.mts";
import { RabbitMQ } from "./config.mts";

(async () => {
  try {
    const rabbit = RabbitMQ.getInstance();
    await rabbit.init();
  } catch (err) {
    logger.error({ err }, "Failed connecting to RabbitMQ on startup");
  }
})();
