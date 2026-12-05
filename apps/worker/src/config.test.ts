import { describe, expect, it } from "vitest";
import { loadConfig } from "./config.js";

describe("worker environment", () => {
  it("accepts a Redis URL", () => {
    expect(loadConfig({ REDIS_URL: "redis://localhost:6379" }).REDIS_URL).toBe(
      "redis://localhost:6379",
    );
  });

  it("rejects missing Redis URL", () => {
    expect(() => loadConfig({})).toThrow();
  });
});
