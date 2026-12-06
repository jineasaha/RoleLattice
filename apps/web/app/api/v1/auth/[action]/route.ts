import { NextRequest, NextResponse } from "next/server";

const actions = new Set([
  "sign-up",
  "sign-in",
  "sign-out",
  "verify-email",
  "resend-verification",
  "forgot-password",
  "reset-password",
  "me",
]);

async function forward(request: NextRequest, action: string) {
  if (!actions.has(action))
    return NextResponse.json(
      { code: "NOT_FOUND", message: "Route not found" },
      { status: 404 },
    );
  const base = process.env.API_INTERNAL_URL;
  if (!base)
    return NextResponse.json(
      { code: "CONFIGURATION_ERROR", message: "API is not configured" },
      { status: 503 },
    );
  const headers = new Headers();
  for (const name of ["content-type", "cookie", "origin"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  try {
    const response = await fetch(new URL(`/api/v1/auth/${action}`, base), {
      method: request.method,
      headers,
      body: request.method === "GET" ? undefined : await request.text(),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    const outbound = new NextResponse(response.body, {
      status: response.status,
    });
    const contentType = response.headers.get("content-type");
    if (contentType) outbound.headers.set("content-type", contentType);
    outbound.headers.set("Cache-Control", "no-store");
    for (const cookie of response.headers.getSetCookie())
      outbound.headers.append("set-cookie", cookie);
    return outbound;
  } catch {
    return NextResponse.json(
      {
        code: "SERVICE_UNAVAILABLE",
        message: "The service is temporarily unavailable",
      },
      { status: 503 },
    );
  }
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ action: string }> },
) {
  return forward(request, (await context.params).action);
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ action: string }> },
) {
  return forward(request, (await context.params).action);
}
