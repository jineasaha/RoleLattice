import { describe, expect, it } from "vitest";
import { loadConfig } from "./config.js";

describe("environment validation", () => {
  const valid = {
    DATABASE_URL: "postgresql://localhost/test",
    REDIS_URL: "redis://localhost:6379",
    ML_SERVICE_URL: "http://localhost:8000",
  };
  it("loads valid configuration", () =>
    expect(loadConfig(valid).API_PORT).toBe(4000));
  it("rejects missing database configuration", () =>
    expect(() => loadConfig({ ...valid, DATABASE_URL: undefined })).toThrow());
  it("rejects invalid ports", () =>
    expect(() => loadConfig({ ...valid, API_PORT: "99999" })).toThrow());
});
