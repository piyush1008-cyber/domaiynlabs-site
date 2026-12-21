import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

export const SESSION_COOKIE_NAME = "domaiyn_admin_session";
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

function getConfiguredToken(): string | null {
  const token = process.env.ADMIN_ACCESS_TOKEN?.trim();
  return token && token.length > 0 ? token : null;
}

export function isAdminAuthConfigured(): boolean {
  return getConfiguredToken() !== null;
}

function getSigningSecret(): string {
  const explicit = process.env.SESSION_SECRET?.trim();
  if (explicit) return explicit;
  const token = getConfiguredToken() ?? "";
  return `domaiynlabs-session:${token}`;
}

export function safeCompareStrings(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf-8");
  const bufB = Buffer.from(b, "utf-8");
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function verifyTokenCandidate(candidate: string): boolean {
  const expected = getConfiguredToken();
  if (!expected) return true;
  return safeCompareStrings(candidate, expected);
}

export function createSessionCookieValue(): string {
  const exp = String(Date.now() + SESSION_TTL_MS);
  const sig = createHmac("sha256", getSigningSecret()).update(exp).digest("hex");
  return `${exp}.${sig}`;
}

export function verifySessionCookieValue(raw: string | undefined): boolean {
  if (!raw) return false;
  const [expStr, sig] = raw.split(".");
  if (!expStr || !sig) return false;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;
  const expectedSig = createHmac("sha256", getSigningSecret())
    .update(expStr)
    .digest("hex");
  return safeCompareStrings(sig, expectedSig);
}

function extractCookie(req: Request, name: string): string | undefined {
  const header = req.headers.get("cookie");
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === name) return decodeURIComponent(rest.join("="));
  }
  return undefined;
}

export function isRequestAuthenticated(req: Request): boolean {
  const expected = getConfiguredToken();
  if (!expected) return true; // Open on localhost when ADMIN_ACCESS_TOKEN is unset

  const headerToken = req.headers.get("x-admin-token")?.trim();
  if (headerToken && safeCompareStrings(headerToken, expected)) return true;

  const cookieValue = extractCookie(req, SESSION_COOKIE_NAME);
  return verifySessionCookieValue(cookieValue);
}

/**
 * Protects /api/admin* and mutating /api/content* routes.
 * Enforces signed HttpOnly session cookie or x-admin-token header
 * whenever ADMIN_ACCESS_TOKEN is configured.
 */
export function verifyAdminRequest(req: Request): NextResponse | null {
  if (isRequestAuthenticated(req)) return null;
  return NextResponse.json(
    { error: "Authentication required. Sign in to the Operations Console." },
    { status: 401 }
  );
}
