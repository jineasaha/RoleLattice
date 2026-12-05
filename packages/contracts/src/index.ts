import { z } from "zod";

export const healthStatusSchema = z.object({
  service: z.string(),
  status: z.enum(["ok", "degraded"]),
  timestamp: z.string().datetime(),
});

export const errorResponseSchema = z.object({
  code: z.string(),
  message: z.string(),
  requestId: z.string(),
  fieldErrors: z.record(z.string(), z.array(z.string())).optional(),
});

export type HealthStatus = z.infer<typeof healthStatusSchema>;
export type ErrorResponse = z.infer<typeof errorResponseSchema>;
