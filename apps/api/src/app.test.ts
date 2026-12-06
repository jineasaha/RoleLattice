import { describe, expect, it, vi } from "vitest";
import request from "supertest";
import { createApp, serializeResponse } from "./app.js";
import type { Dependencies } from "./dependencies.js";

type HealthDependencies = Pick<
  Dependencies,
  "checkDatabase" | "checkRedis" | "checkMl"
>;

function deps(overrides: Partial<HealthDependencies> = {}): HealthDependencies {
  return {
    checkDatabase: vi.fn().mockResolvedValue(undefined),
    checkRedis: vi.fn().mockResolvedValue(undefined),
    checkMl: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  };
}

it("does not serialize session cookies into response logs", () => {
  const response = {
    statusCode: 200,
    getHeader: () => "rl_session=private-token",
  };
  const result = serializeResponse(response);
  expect(result).toEqual({ statusCode: 200 });
  expect(JSON.stringify(result)).not.toContain("private-token");
});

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
