import { describe, expect, it } from "vitest";
import { healthStatusSchema } from "./index.js";

describe("health contract", () => {
  it("accepts a valid service status", () => {
    expect(
      healthStatusSchema.parse({
        service: "api",
        status: "ok",
        timestamp: new Date().toISOString(),
      }).status,
    ).toBe("ok");
  });

  it("rejects unknown status", () => {
    expect(() =>
      healthStatusSchema.parse({
        service: "api",
        status: "failed",
        timestamp: new Date().toISOString(),
      }),
    ).toThrow();
  });
});
