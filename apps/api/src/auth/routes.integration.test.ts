import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { Pool } from "pg";
import { createClient } from "redis";
import request from "supertest";
import { createApp } from "../app.js";
import { createAuthRouter } from "./routes.js";
import { AuthRepository } from "./repository.js";
import type { AuthMailer } from "./mailer.js";

const url = process.env.TEST_DATABASE_URL;
if (!url)
  throw new Error("TEST_DATABASE_URL must point to a disposable test database");
const pool = new Pool({ connectionString: url });
let schemaReady = false;
const origin = "http://localhost:3000";
const email = `phase1-${randomUUID()}@example.com`;
const sent: { kind: string; url: string }[] = [];
const mailer: AuthMailer = {
  async sendVerification(_email, link) {
    sent.push({ kind: "verify", url: link });
  },
  async sendReset(_email, link) {
    sent.push({ kind: "reset", url: link });
  },
};
const rateCounts = new Map<string, number>();
const redis = {
  isOpen: true,
  multi() {
    let key = "";
    return {
      incr(value: string) {
        key = value;
        return this;
      },
      expire() {
        return this;
      },
      async exec() {
        const count = (rateCounts.get(key) ?? 0) + 1;
        rateCounts.set(key, count);
        return [count, true];
      },
    };
  },
} as unknown as ReturnType<typeof createClient>;

const repository = new AuthRepository(pool);
const router = createAuthRouter({
  repository,
  mailer,
  redis,
  origin,
  production: false,
});
const app = createApp(
  {
    checkDatabase: async () => {},
    checkRedis: async () => {},
    checkMl: async () => {},
  },
  router,
);
const post = (path: string) =>
  request(app).post(`/api/v1/auth/${path}`).set("Origin", origin);

beforeAll(async () => {
  const sql = await readFile(
    resolve(process.cwd(), "db/migrations/0002_auth.sql"),
    "utf8",
  );
  await pool.query(sql);
  schemaReady = true;
});
beforeEach(() => rateCounts.clear());
afterAll(async () => {
  if (schemaReady)
    await pool.query("DELETE FROM users WHERE email = $1", [email]);
  await pool.end();
});

describe("auth HTTP and PostgreSQL integration", () => {
  it("validates input and rejects cross-origin writes", async () => {
    expect(
      (await post("sign-up").send({ email: "bad", password: "short" })).status,
    ).toBe(400);
    expect(
      (
        await request(app)
          .post("/api/v1/auth/sign-up")
          .set("Origin", "https://evil.example")
          .send({ email, password: "long enough password" })
      ).status,
    ).toBe(403);
  });

  it("registers, verifies once, and signs in with a private cookie", async () => {
    expect(
      (
        await post("sign-up").send({
          email: email.toUpperCase(),
          password: "long enough password",
        })
      ).status,
    ).toBe(202);
    expect(sent.at(-1)?.kind).toBe("verify");
    expect(
      (await post("sign-in").send({ email, password: "long enough password" }))
        .status,
    ).toBe(401);
    const token = new URL(sent.at(-1)!.url).searchParams.get("token");
    expect((await post("verify-email").send({ token })).status).toBe(200);
    expect((await post("verify-email").send({ token })).status).toBe(400);
    expect(
      (await post("sign-in").send({ email, password: "wrong password" }))
        .status,
    ).toBe(401);
    const signedIn = await post("sign-in").send({
      email,
      password: "long enough password",
    });
    expect(signedIn.status).toBe(200);
    const cookie = signedIn.headers["set-cookie"]?.[0];
    expect(cookie).toContain("HttpOnly");
    expect(cookie).toContain("SameSite=Lax");
    expect((await request(app).get("/api/v1/auth/me")).status).toBe(401);
    expect(
      (await request(app).get("/api/v1/auth/me").set("Cookie", cookie)).body
        .user.email,
    ).toBe(email);
    expect((await post("sign-out").set("Cookie", cookie).send({})).status).toBe(
      204,
    );
    expect(
      (await request(app).get("/api/v1/auth/me").set("Cookie", cookie)).status,
    ).toBe(401);
  });

  it("uses generic reset responses and revokes old sessions", async () => {
    const active = await post("sign-in").send({
      email,
      password: "long enough password",
    });
    const cookie = active.headers["set-cookie"]?.[0];
    expect(
      (await post("forgot-password").send({ email: "unknown@example.com" }))
        .status,
    ).toBe(202);
    expect((await post("forgot-password").send({ email })).status).toBe(202);
    const token = new URL(sent.at(-1)!.url).searchParams.get("token");
    expect(
      (
        await post("reset-password").send({
          token,
          password: "a newer long password",
        })
      ).status,
    ).toBe(200);
    expect(
      (
        await post("reset-password").send({
          token,
          password: "another long password",
        })
      ).status,
    ).toBe(400);
    expect(
      (await request(app).get("/api/v1/auth/me").set("Cookie", cookie)).status,
    ).toBe(401);
    expect(
      (await post("sign-in").send({ email, password: "long enough password" }))
        .status,
    ).toBe(401);
    expect(
      (await post("sign-in").send({ email, password: "a newer long password" }))
        .status,
    ).toBe(200);
  });
});
