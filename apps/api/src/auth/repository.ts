import type { Pool, PoolClient } from "pg";

export type UserRecord = {
  id: string;
  email: string;
  password_hash: string;
  email_verified_at: Date | null;
};

export class AuthRepository {
  constructor(private readonly pool: Pool) {}

  async findByEmail(email: string): Promise<UserRecord | null> {
    const result = await this.pool.query<UserRecord>(
      "SELECT id, email, password_hash, email_verified_at FROM users WHERE email = $1",
      [email],
    );
    return result.rows[0] ?? null;
  }

  async createUser(
    email: string,
    passwordHash: string,
  ): Promise<UserRecord | null> {
    const result = await this.pool.query<UserRecord>(
      "INSERT INTO users (email, password_hash) VALUES ($1, $2) ON CONFLICT (email) DO NOTHING RETURNING id, email, password_hash, email_verified_at",
      [email, passwordHash],
    );
    return result.rows[0] ?? null;
  }

  async storeToken(
    hash: string,
    userId: string,
    purpose: "verify_email" | "reset_password",
    minutes: number,
  ) {
    await this.pool.query(
      "INSERT INTO auth_tokens (token_hash, user_id, purpose, expires_at) VALUES ($1, $2, $3, now() + ($4 * interval '1 minute'))",
      [hash, userId, purpose, minutes],
    );
  }

  private async consume(
    hash: string,
    purpose: string,
    action: (client: PoolClient, userId: string) => Promise<void>,
  ): Promise<boolean> {
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      const result = await client.query<{ user_id: string }>(
        "UPDATE auth_tokens SET used_at = now() WHERE token_hash = $1 AND purpose = $2 AND used_at IS NULL AND expires_at > now() RETURNING user_id",
        [hash, purpose],
      );
      if (!result.rows[0]) {
        await client.query("ROLLBACK");
        return false;
      }
      await action(client, result.rows[0].user_id);
      await client.query("COMMIT");
      return true;
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  verifyEmail(hash: string) {
    return this.consume(hash, "verify_email", async (client, userId) => {
      await client.query(
        "UPDATE users SET email_verified_at = COALESCE(email_verified_at, now()), updated_at = now() WHERE id = $1",
        [userId],
      );
    });
  }

  resetPassword(hash: string, passwordHash: string) {
    return this.consume(hash, "reset_password", async (client, userId) => {
      await client.query(
        "UPDATE users SET password_hash = $1, updated_at = now() WHERE id = $2",
        [passwordHash, userId],
      );
      await client.query("DELETE FROM sessions WHERE user_id = $1", [userId]);
      await client.query(
        "DELETE FROM auth_tokens WHERE user_id = $1 AND purpose = 'reset_password'",
        [userId],
      );
    });
  }

  async createSession(hash: string, userId: string) {
    await this.pool.query(
      "INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, now() + interval '30 days')",
      [hash, userId],
    );
  }

  async findSession(
    hash: string,
  ): Promise<Pick<UserRecord, "id" | "email" | "email_verified_at"> | null> {
    const result = await this.pool.query<
      Pick<UserRecord, "id" | "email" | "email_verified_at">
    >(
      "SELECT u.id, u.email, u.email_verified_at FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = $1 AND s.expires_at > now()",
      [hash],
    );
    return result.rows[0] ?? null;
  }

  async deleteSession(hash: string) {
    await this.pool.query("DELETE FROM sessions WHERE token_hash = $1", [hash]);
  }
}
