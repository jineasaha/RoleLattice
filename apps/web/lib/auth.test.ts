import { describe, expect, it } from "vitest";
import { safeNext } from "./auth";

describe("return path", () => {
  it("keeps safe internal routes", () =>
    expect(safeNext("/onboarding")).toBe("/onboarding"));
  it.each([
    "https://evil.example",
    "//evil.example",
    "/\\evil.example",
    "javascript:alert(1)",
  ])("rejects unsafe route %s", (value) => {
    expect(safeNext(value)).toBe("/onboarding");
  });
});
