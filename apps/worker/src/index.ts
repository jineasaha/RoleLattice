import { Redis } from "ioredis";
import pino from "pino";
import { loadConfig } from "./config.js";

const config = loadConfig();
const logger = pino({ name: "worker" });
const connection = new Redis(config.REDIS_URL, { maxRetriesPerRequest: null });

connection.on("ready", () =>
  logger.info("Worker Redis connection ready; no Phase 1 jobs registered"),
);
connection.on("error", (error: Error) =>
  logger.error({ err: error }, "Worker Redis connection failed"),
);

async function shutdown() {
  await connection.quit();
}
process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);
