import { z } from "zod";

const schema = z.object({ REDIS_URL: z.string().url() });

export function loadConfig(env: NodeJS.ProcessEnv = process.env) {
  return schema.parse(env);
}
