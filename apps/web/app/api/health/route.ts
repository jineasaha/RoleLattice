import { NextResponse } from "next/server";

export async function GET() {
  const base = process.env.API_INTERNAL_URL;
  if (!base)
    return NextResponse.json(
      { code: "CONFIGURATION_ERROR", message: "API URL is not configured" },
      { status: 503 },
    );
  try {
    const response = await fetch(new URL("/health/ready", base), {
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) throw new Error("API unavailable");
    return NextResponse.json({
      service: "web",
      status: "ok",
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      {
        service: "web",
        status: "degraded",
        timestamp: new Date().toISOString(),
      },
      { status: 503 },
    );
  }
}
