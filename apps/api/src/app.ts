import { randomUUID } from "node:crypto";
import express, { type ErrorRequestHandler, type Router } from "express";
import { pinoHttp } from "pino-http";
import type { Dependencies } from "./dependencies.js";

export function serializeResponse(res: { statusCode: number }) {
  return { statusCode: res.statusCode };
}

export function createApp(
  dependencies: Pick<Dependencies, "checkDatabase" | "checkRedis" | "checkMl">,
  authRouter?: Router,
) {
  const app = express();
  app.disable("x-powered-by");
  app.use(
    pinoHttp({
      genReqId: () => randomUUID(),
      serializers: {
        req: (req) => ({
          id: req.id,
          method: req.method,
          path: req.url?.split("?")[0],
        }),
        res: serializeResponse,
        err: (error) => ({ name: error.name }),
      },
    }),
  );
  app.use((req, res, next) => {
    res.locals.requestId = String(req.id);
    next();
  });
  app.use(express.json({ limit: "64kb" }));

  app.get("/health/live", (_req, res) => {
    res.json({
      service: "api",
      status: "ok",
      timestamp: new Date().toISOString(),
    });
  });

  app.get("/health/ready", async (_req, res, next) => {
    try {
      await Promise.all([
        dependencies.checkDatabase(),
        dependencies.checkRedis(),
        dependencies.checkMl(),
      ]);
      res.json({
        service: "api",
        status: "ok",
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      next(error);
    }
  });

  if (authRouter) app.use("/api/v1/auth", authRouter);

  app.use((_req, res) => {
    res.status(404).json({
      code: "NOT_FOUND",
      message: "Route not found",
      requestId: res.locals.requestId,
    });
  });

  const errorHandler: ErrorRequestHandler = (
    error: Error & {
      status?: number;
      code?: string;
      fieldErrors?: Record<string, string[]>;
    },
    req,
    res,
    _next,
  ) => {
    req.log.error({ err: error }, "Request failed");
    const status =
      error.status && [400, 401, 403, 404, 429].includes(error.status)
        ? error.status
        : 503;
    const invalidBody = status === 400 && !error.code;
    res.status(status).json({
      code:
        error.code ?? (invalidBody ? "INVALID_REQUEST" : "SERVICE_UNAVAILABLE"),
      message: error.code
        ? error.message
        : invalidBody
          ? "Invalid request body"
          : "A required service is unavailable",
      requestId: res.locals.requestId,
      ...(error.fieldErrors ? { fieldErrors: error.fieldErrors } : {}),
    });
  };
  app.use(errorHandler);
  return app;
}
