import { Pool } from "pg";
import { createClient } from "redis";
import { loadConfig } from "./config.js";

export type Dependencies = {
  pool: Pool;
  redis: ReturnType<typeof createClient>;
  checkDatabase: () => Promise<void>;
  checkRedis: () => Promise<void>;
  checkMl: () => Promise<void>;
  close: () => Promise<void>;
};

export function createDependencies(
  config: ReturnType<typeof loadConfig>,
): Dependencies {
  const pool = new Pool({
    connectionString: config.DATABASE_URL,
    connectionTimeoutMillis: 2000,
  });
  const redis = createClient({
    url: config.REDIS_URL,
    socket: { reconnectStrategy: false, connectTimeout: 2000 },
  });
  redis.on("error", () => {});

  return {
    pool,
    redis,
    async checkDatabase() {
      await pool.query("SELECT 1");
    },
    async checkRedis() {
      if (!redis.isOpen) await redis.connect();
      await redis.ping();
    },
    async checkMl() {
      const response = await fetch(
        new URL("/health/ready", config.ML_SERVICE_URL),
        { signal: AbortSignal.timeout(2000) },
      );
      if (!response.ok) throw new Error("ML service unavailable");
    },
    async close() {
      await Promise.all([
        pool.end(),
        redis.isOpen ? redis.quit() : Promise.resolve(),
      ]);
    },
  };
}
