import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "./password.js";
import { hashToken, newToken } from "./tokens.js";

describe("auth credentials", () => {
  it("uses a salted slow password hash", async () => {
    const first = await hashPassword("a unique long passphrase");
    const second = await hashPassword("a unique long passphrase");
    expect(first).not.toBe(second);
    expect(first).not.toContain("a unique long passphrase");
    expect(await verifyPassword("a unique long passphrase", first)).toBe(true);
    expect(await verifyPassword("wrong passphrase", first)).toBe(false);
  });

  it("stores only hashes of random session and action tokens", () => {
    const first = newToken();
    const second = newToken();
    expect(first.raw).not.toBe(second.raw);
    expect(first.hash).toBe(hashToken(first.raw));
    expect(first.hash).not.toBe(first.raw);
  });
});
