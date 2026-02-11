import { logger } from "../../services/logger/logger.mts";
import { AppDataSource } from "./config.mts";

(async () => {
  try {
    await AppDataSource.initialize();
    logger.info("Data Source has been initialized!");
  } catch (error) {
    logger.info(`Error during Data Source initialization: ${error}`);
  }
})();
