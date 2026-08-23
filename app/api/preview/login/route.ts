import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createPreviewSession, isComingSoonEnabled, PREVIEW_COOKIE_NAME, PREVIEW_SESSION_SECONDS } from "@/lib/preview-auth";

export const runtime = "nodejs";

const attempts = new Map<string, { count: number; resetAt: number }>();
const ATTEMPT_WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

function redirectWithError(request: NextRequest, error: string) {
  return NextResponse.redirect(new URL(`/acces-prive?erreur=${error}`, request.url), 303);
}

function passwordsMatch(value: string, expected: string) {
  const left = Buffer.from(value);
  const right = Buffer.from(expected);
  return left.length === right.length && timingSafeEqual(left, right);
}

export async function POST(request: NextRequest) {
  if (!isComingSoonEnabled()) return NextResponse.redirect(new URL("/", request.url), 303);

  const expectedPassword = process.env.SITE_PREVIEW_PASSWORD;
  const sessionSecret = process.env.SITE_PREVIEW_SESSION_SECRET;
  if (!expectedPassword || !sessionSecret) return redirectWithError(request, "configuration");

  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const clientKey = forwardedFor || request.headers.get("x-real-ip") || "unknown";
  const now = Date.now();
  const current = attempts.get(clientKey);
  const attempt = !current || current.resetAt <= now ? { count: 0, resetAt: now + ATTEMPT_WINDOW_MS } : current;
  if (attempt.count >= MAX_ATTEMPTS) return redirectWithError(request, "limite");

  const formData = await request.formData();
  const password = String(formData.get("password") || "");
  if (!password) return redirectWithError(request, "vide");

  if (!passwordsMatch(password, expectedPassword)) {
    attempt.count += 1;
    attempts.set(clientKey, attempt);
    return redirectWithError(request, "incorrect");
  }

  attempts.delete(clientKey);
  const response = NextResponse.redirect(new URL("/", request.url), 303);
  response.cookies.set(PREVIEW_COOKIE_NAME, await createPreviewSession(sessionSecret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: PREVIEW_SESSION_SECONDS,
  });
  return response;
}
