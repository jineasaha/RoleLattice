import { hashPassword, verifyPassword } from "./password.js";
import { hashToken, newToken } from "./tokens.js";
import type { AuthMailer } from "./mailer.js";
import type { AuthRepository } from "./repository.js";

export class AuthError extends Error {
  constructor(
    public readonly code: string,
    public readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export class AuthService {
  constructor(
    private readonly repo: AuthRepository,
    private readonly mailer: AuthMailer,
    private readonly origin: string,
  ) {}

  async signUp(email: string, password: string) {
    const user = await this.repo.createUser(
      email,
      await hashPassword(password),
    );
    if (user) await this.sendLink(user.id, email, "verify_email");
  }

  private async sendLink(
    userId: string,
    email: string,
    purpose: "verify_email" | "reset_password",
  ) {
    const token = newToken();
    await this.repo.storeToken(
      token.hash,
      userId,
      purpose,
      purpose === "verify_email" ? 30 : 20,
    );
    const path =
      purpose === "verify_email" ? "/verify-email" : "/reset-password";
    const url = new URL(path, this.origin);
    url.searchParams.set("token", token.raw);
    if (purpose === "verify_email")
      await this.mailer.sendVerification(email, url.toString());
    else await this.mailer.sendReset(email, url.toString());
  }

  async resendVerification(email: string) {
    const user = await this.repo.findByEmail(email);
    if (user && !user.email_verified_at)
      await this.sendLink(user.id, email, "verify_email");
  }

  async verifyEmail(rawToken: string) {
    if (!(await this.repo.verifyEmail(hashToken(rawToken))))
      throw new AuthError(
        "INVALID_TOKEN",
        400,
        "This link is invalid or has expired",
      );
  }

  async signIn(email: string, password: string) {
    const user = await this.repo.findByEmail(email);
    const matches = user
      ? await verifyPassword(password, user.password_hash)
      : (await hashPassword(password), false);
    if (!user || !matches || !user.email_verified_at)
      throw new AuthError(
        "INVALID_CREDENTIALS",
        401,
        "Invalid email or password, or email not verified",
      );
    const token = newToken();
    await this.repo.createSession(token.hash, user.id);
    return { token: token.raw, user: { id: user.id, email: user.email } };
  }

  async requestReset(email: string) {
    const user = await this.repo.findByEmail(email);
    if (user?.email_verified_at)
      await this.sendLink(user.id, email, "reset_password");
  }

  async resetPassword(rawToken: string, password: string) {
    if (
      !(await this.repo.resetPassword(
        hashToken(rawToken),
        await hashPassword(password),
      ))
    )
      throw new AuthError(
        "INVALID_TOKEN",
        400,
        "This link is invalid or has expired",
      );
  }

  async currentUser(rawToken: string | undefined) {
    return rawToken ? this.repo.findSession(hashToken(rawToken)) : null;
  }

  async signOut(rawToken: string | undefined) {
    if (rawToken) await this.repo.deleteSession(hashToken(rawToken));
  }
}
