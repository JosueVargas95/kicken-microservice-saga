/* eslint-disable prettier/prettier */
import pino from "pino";
import { env } from "../../../config/config.mts";

export const logger = pino({
  level: env.logger.level ?? "info",
  transport:
    env.nodeEnv !== "production" ?
      {
        target: "pino-pretty",
        options: {
          colorize: true,
          translateTime: "SYS:yyyy-mm-dd HH:MM:ss",
          ignore: "pid,hostname",
        },
      }
    : undefined,
});
