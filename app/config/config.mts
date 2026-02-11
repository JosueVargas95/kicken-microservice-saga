import { config } from "dotenv";

config();

interface IEnv {
  nodeEnv: string;
  port: number;
  kitchenDB: {
    database: string;
    username: string;
    host: string;
    port: number;
    password: string;
  };
  logger: {
    level: string;
  };
  rabbitURL: string;
}

export const env: Readonly<IEnv> = {
  nodeEnv: String(process.env.NODE_ENV),
  port: Number(process.env.PORT),
  kitchenDB: {
    database: String(process.env.POSTGREST_DATABASE),
    username: String(process.env.POSTGREST_USERNAME),
    host: String(process.env.POSTGREST_HOST),
    port: Number(process.env.POSTGREST_PORT),
    password: String(process.env.POSTGREST_PASSWORD),
  },
  logger: {
    level: String(process.env.LOGGER_LEVEL),
  },
  rabbitURL: String(process.env.RABBITMQ_URL),
};
