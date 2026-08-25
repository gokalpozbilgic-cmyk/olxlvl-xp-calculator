import { NextResponse } from "next/server";
import {
  ACCESS_COOKIE_MAX_AGE,
  ACCESS_COOKIE_NAME,
  accessCodesMatch,
  createAccessSessionToken,
  getConfiguredAccessCode,
} from "@/lib/access";

const ATTEMPT_WINDOW_MS = 60_000;
const MAX_ATTEMPTS_PER_WINDOW = 6;
const attemptsByClient = new Map<string, { count: number; resetAt: number }>();

function getClientKey(request: Request): string {
  return (
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-real-ip") ??
    "local"
  );
}

function isRateLimited(clientKey: string, now: number): boolean {
  const existing = attemptsByClient.get(clientKey);

  if (!existing || existing.resetAt <= now) {
    attemptsByClient.set(clientKey, { count: 1, resetAt: now + ATTEMPT_WINDOW_MS });
    return false;
  }

  existing.count += 1;
  return existing.count > MAX_ATTEMPTS_PER_WINDOW;
}

export async function POST(request: Request) {
  const accessCode = getConfiguredAccessCode();

  if (!accessCode) {
    return NextResponse.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  const clientKey = getClientKey(request);
  const now = Date.now();

  if (isRateLimited(clientKey, now)) {
    return NextResponse.json(
      { error: "Too many attempts. Try again shortly." },
      {
        headers: { "Cache-Control": "no-store", "Retry-After": "60" },
        status: 429,
      },
    );
  }

  let submittedCode = "";
  try {
    const body: unknown = await request.json();
    if (
      typeof body === "object" &&
      body !== null &&
      "code" in body &&
      typeof body.code === "string"
    ) {
      submittedCode = body.code.slice(0, 256);
    }
  } catch {
    // Malformed requests receive the same response as an incorrect code.
  }

  if (!accessCodesMatch(submittedCode, accessCode)) {
    return NextResponse.json(
      { error: "Incorrect access code." },
      { headers: { "Cache-Control": "no-store" }, status: 401 },
    );
  }

  attemptsByClient.delete(clientKey);
  const response = NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } },
  );
  response.cookies.set({
    httpOnly: true,
    maxAge: ACCESS_COOKIE_MAX_AGE,
    name: ACCESS_COOKIE_NAME,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    value: await createAccessSessionToken(accessCode, now),
  });
  return response;
}
