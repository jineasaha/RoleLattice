import { describe, expect, it, vi } from "vitest";
import request from "supertest";
import { createApp } from "./app.js";
import type { Dependencies } from "./dependencies.js";

function deps(overrides: Partial<Dependencies> = {}): Dependencies {
  return {
    checkDatabase: vi.fn().mockResolvedValue(undefined),
    checkRedis: vi.fn().mockResolvedValue(undefined),
    checkMl: vi.fn().mockResolvedValue(undefined),
    close: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  };
}

describe("health endpoints", () => {
  it("returns liveness independently of downstream services", async () => {
    const response = await request(createApp(deps())).get("/health/live");
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ service: "api", status: "ok" });
  });

  it("checks all dependencies for readiness", async () => {
    const dependencies = deps();
    const response = await request(createApp(dependencies)).get(
      "/health/ready",
    );
    expect(response.status).toBe(200);
    expect(dependencies.checkDatabase).toHaveBeenCalledOnce();
    expect(dependencies.checkRedis).toHaveBeenCalledOnce();
    expect(dependencies.checkMl).toHaveBeenCalledOnce();
  });

  it("returns a safe structured error when a dependency fails", async () => {
    const response = await request(
      createApp(
        deps({
          checkDatabase: vi
            .fn()
            .mockRejectedValue(new Error("secret connection detail")),
        }),
      ),
    ).get("/health/ready");
    expect(response.status).toBe(503);
    expect(response.body).toMatchObject({
      code: "SERVICE_UNAVAILABLE",
      message: "A required service is unavailable",
    });
    expect(response.body.requestId).toBeTruthy();
    expect(JSON.stringify(response.body)).not.toContain(
      "secret connection detail",
    );
  });

  it("returns structured 404 for unknown routes", async () => {
    const response = await request(createApp(deps())).get("/missing");
    expect(response.status).toBe(404);
    expect(response.body.code).toBe("NOT_FOUND");
  });

  it("rejects malformed JSON without exposing parser details", async () => {
    const response = await request(createApp(deps()))
      .post("/missing")
      .set("Content-Type", "application/json")
      .send("{bad");
    expect(response.status).toBe(400);
    expect(response.body.code).toBe("INVALID_REQUEST");
    expect(response.body.requestId).toBeTruthy();
  });
});
