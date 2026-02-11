import "express";
import type Pino from "pino";

declare module "express-serve-static-core" {
  interface Request {
    log: Pino.Logger;
  }
}
