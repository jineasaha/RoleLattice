import { randomUUID } from "node:crypto";
import express, { type ErrorRequestHandler } from "express";
import { pinoHttp } from "pino-http";
import type { Dependencies } from "./dependencies.js";

export function createApp(dependencies: Dependencies) {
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

  app.use((_req, res) => {
    res.status(404).json({
      code: "NOT_FOUND",
      message: "Route not found",
      requestId: res.locals.requestId,
    });
  });

  const errorHandler: ErrorRequestHandler = (
    error: Error & { status?: number },
    req,
    res,
    _next,
  ) => {
    req.log.error({ err: error }, "Request failed");
    const invalidBody = error.status === 400;
    res.status(invalidBody ? 400 : 503).json({
      code: invalidBody ? "INVALID_REQUEST" : "SERVICE_UNAVAILABLE",
      message: invalidBody
        ? "Invalid request body"
        : "A required service is unavailable",
      requestId: res.locals.requestId,
    });
  };
  app.use(errorHandler);
  return app;
}
