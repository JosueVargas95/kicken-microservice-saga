import { DataSource } from "typeorm";
import { env } from "../../../config/config.mts";
import { entities } from "../../../domain/entities/index.mts";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: env.kitchenDB.host,
  port: env.kitchenDB.port,
  username: env.kitchenDB.username,
  password: env.kitchenDB.password,
  database: env.kitchenDB.database,
  synchronize: env.nodeEnv !== "production" ? true : false,
  logging: false,
  entities: entities,
});
