import express, {
  json,
  urlencoded,
  type Request,
  type Response,
} from "express";
import helmet from "helmet";
import "reflect-metadata";
import "./infrastructure/services/rabbitmq/index.mjs";
import "./infrastructure/orm/typeorm/init.mts";

const app = express();

app.use(helmet());
app.use(json());
app.use(urlencoded());

app.use("/", (_: Request, res: Response) => {
  return res.status(200).send({
    message: "I'm alive! - kitchen microservice online!",
  });
});
