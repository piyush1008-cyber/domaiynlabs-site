import { NextResponse } from "next/server";
import {
  SESSION_COOKIE_NAME,
  createSessionCookieValue,
  isAdminAuthConfigured,
  isRequestAuthenticated,
  verifyTokenCandidate,
} from "@/lib/admin-auth";
import { logAuditEvent } from "@/lib/audit-log";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { readJsonWithLimit, verifySameOrigin } from "@/lib/security-utils";

export async function GET(req: Request) {
  return NextResponse.json({
    authConfigured: isAdminAuthConfigured(),
    authenticated: isRequestAuthenticated(req),
  });
}

export async function POST(req: Request) {
  const csrfError = verifySameOrigin(req);
  if (csrfError) return csrfError;

  const ip = getClientIp(req);
  const rate = checkRateLimit({
    key: `admin_login:${ip}`,
    limit: 8,
    windowMs: 15 * 60_000,
  });
  if (!rate.allowed) {
    await logAuditEvent({
      event: "rate_limit_triggered",
      ip,
      target: "admin_login",
    });
    return NextResponse.json(
      { error: "Too many sign-in attempts. Please wait before trying again." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  if (!isAdminAuthConfigured()) {
    return NextResponse.json({ ok: true, authConfigured: false });
  }

  const parsed = await readJsonWithLimit<{ token?: string }>(req, 4096);
  if (!parsed.ok) return parsed.response;

  const token = (parsed.data.token ?? "").trim();
  if (!token || !verifyTokenCandidate(token)) {
    await logAuditEvent({ event: "admin_login_failed", ip });
    return NextResponse.json({ error: "Invalid access token." }, { status: 401 });
  }

  await logAuditEvent({ event: "admin_login_ok", ip });

  const isHttps =
    req.url.startsWith("https://") ||
    req.headers.get("x-forwarded-proto") === "https";

  const res = NextResponse.json({ ok: true, authConfigured: true });
  res.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: createSessionCookieValue(),
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: 12 * 60 * 60,
  });
  return res;
}

export async function DELETE(req: Request) {
  const csrfError = verifySameOrigin(req);
  if (csrfError) return csrfError;

  await logAuditEvent({ event: "admin_logout", ip: getClientIp(req) });

  const res = NextResponse.json({ ok: true });
  res.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
