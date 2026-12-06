import { describe, expect, it, vi } from "vitest";
import { AuthService } from "./service.js";
import type { AuthRepository } from "./repository.js";
import type { AuthMailer } from "./mailer.js";

function setup() {
  const repo = {
    createUser: vi.fn(),
    findByEmail: vi.fn(),
    storeToken: vi.fn(),
    resetPassword: vi.fn(),
  };
  const mailer = {
    sendVerification: vi.fn(),
    sendReset: vi.fn(),
  };
  const service = new AuthService(
    repo as unknown as AuthRepository,
    mailer as unknown as AuthMailer,
    "http://localhost:3000",
  );
  return { repo, mailer, service };
}

describe("AuthService", () => {
  it("does not send a verification email for an existing account", async () => {
    const { repo, mailer, service } = setup();
    repo.createUser.mockResolvedValue(null);
    await service.signUp("existing@example.com", "a long safe password");
    expect(mailer.sendVerification).not.toHaveBeenCalled();
  });

  it("sends a link with an opaque token for a new account", async () => {
    const { repo, mailer, service } = setup();
    repo.createUser.mockResolvedValue({ id: "user-id" });
    await service.signUp("new@example.com", "a long safe password");
    expect(repo.storeToken).toHaveBeenCalledWith(
      expect.any(String),
      "user-id",
      "verify_email",
      30,
    );
    const link = mailer.sendVerification.mock.calls[0]?.[1] as string;
    expect(new URL(link).pathname).toBe("/verify-email");
    expect(new URL(link).searchParams.get("token")).toBeTruthy();
  });

  it("does not send a reset link when the account is absent", async () => {
    const { repo, mailer, service } = setup();
    repo.findByEmail.mockResolvedValue(null);
    await service.requestReset("missing@example.com");
    expect(mailer.sendReset).not.toHaveBeenCalled();
  });
});
