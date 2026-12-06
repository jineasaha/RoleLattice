import {
  Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import type { createClient } from "redis";
import { z } from "zod";
import type { AuthMailer } from "./mailer.js";
import type { AuthRepository } from "./repository.js";
import { AuthError, AuthService } from "./service.js";

const email = z.string().trim().toLowerCase().email().max(254);
const password = z.string().min(12, "Use at least 12 characters").max(128);
const credentials = z.object({ email, password });
const emailOnly = z.object({ email });
const tokenOnly = z.object({ token: z.string().min(20).max(256) });
const resetBody = z.object({ token: tokenOnly.shape.token, password });

type Options = {
  repository: AuthRepository;
  mailer: AuthMailer;
  redis: ReturnType<typeof createClient>;
  origin: string;
  production: boolean;
};

function body<T>(schema: z.ZodType<T>, req: Request): T {
  const result = schema.safeParse(req.body);
  if (result.success) return result.data;
  const fieldErrors = z.flattenError(result.error).fieldErrors as Record<
    string,
    string[]
  >;
  const error = new AuthError(
    "VALIDATION_ERROR",
    400,
    "Check the highlighted fields",
  ) as AuthError & { fieldErrors?: Record<string, string[]> };
  error.fieldErrors = fieldErrors;
  throw error;
}

function asyncRoute(fn: (req: Request, res: Response) => Promise<void>) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res)).catch(next);
  };
}

function rawCookie(req: Request, name: string): string | undefined {
  return req.headers.cookie
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`))
    ?.slice(name.length + 1);
}

export function createAuthRouter({
  repository,
  mailer,
  redis,
  origin,
  production,
}: Options): Router {
  const router = Router();
  const service = new AuthService(repository, mailer, origin);
  const cookieName = production ? "__Host-rl_session" : "rl_session";
  const cookieBase = `Path=/; HttpOnly; SameSite=Lax${production ? "; Secure" : ""}`;
  router.use((_req, res, next) => {
    res.setHeader("Cache-Control", "no-store");
    next();
  });
  router.use((req, _res, next) => {
    if (req.method !== "GET" && req.get("origin") !== origin)
      return next(
        new AuthError("INVALID_ORIGIN", 403, "Request origin is not allowed"),
      );
    next();
  });

  async function limit(category: string, identifier: string, max: number) {
    if (!redis.isOpen) await redis.connect();
    const key = `auth:${category}:${identifier}`;
    const result = await redis.multi().incr(key).expire(key, 900, "NX").exec();
    if (Number(result?.[0]) > max)
      throw new AuthError(
        "RATE_LIMITED",
        429,
        "Too many attempts. Try again later",
      );
  }

  router.post(
    "/sign-up",
    asyncRoute(async (req, res) => {
      const input = body(credentials, req);
      await limit("signup", input.email, 5);
      await service.signUp(input.email, input.password);
      res.status(202).json({
        message:
          "If the address can be registered, check your email for a verification link",
      });
    }),
  );

  router.post(
    "/resend-verification",
    asyncRoute(async (req, res) => {
      const input = body(emailOnly, req);
      await limit("resend", input.email, 5);
      await service.resendVerification(input.email);
      res.status(202).json({
        message: "If the account needs verification, check your email",
      });
    }),
  );

  router.post(
    "/verify-email",
    asyncRoute(async (req, res) => {
      const input = body(tokenOnly, req);
      await service.verifyEmail(input.token);
      res.json({ message: "Email verified. You can now sign in" });
    }),
  );

  router.post(
    "/sign-in",
    asyncRoute(async (req, res) => {
      const input = body(credentials, req);
      await limit("signin", `${req.ip}:${input.email}`, 5);
      const result = await service.signIn(input.email, input.password);
      res.setHeader(
        "Set-Cookie",
        `${cookieName}=${result.token}; ${cookieBase}; Max-Age=2592000`,
      );
      res.json({ user: result.user, next: "/onboarding" });
    }),
  );

  router.post(
    "/forgot-password",
    asyncRoute(async (req, res) => {
      const input = body(emailOnly, req);
      await limit("reset", input.email, 5);
      await service.requestReset(input.email);
      res.status(202).json({
        message: "If that account exists, check your email for a reset link",
      });
    }),
  );

  router.post(
    "/reset-password",
    asyncRoute(async (req, res) => {
      const input = body(resetBody, req);
      await service.resetPassword(input.token, input.password);
      res.json({ message: "Password changed. Please sign in again" });
    }),
  );

  router.get(
    "/me",
    asyncRoute(async (req, res) => {
      const user = await service.currentUser(rawCookie(req, cookieName));
      if (!user) throw new AuthError("UNAUTHENTICATED", 401, "Please sign in");
      res.json({ user: { id: user.id, email: user.email } });
    }),
  );

  router.post(
    "/sign-out",
    asyncRoute(async (req, res) => {
      await service.signOut(rawCookie(req, cookieName));
      res.setHeader("Set-Cookie", `${cookieName}=; ${cookieBase}; Max-Age=0`);
      res.status(204).end();
    }),
  );

  return router;
}
