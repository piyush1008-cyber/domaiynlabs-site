import { NextResponse } from "next/server";

/**
 * Optional access gate for /api/admin* and /api/content* mutation routes.
 * On localhost (when ADMIN_ACCESS_TOKEN is unset), operations work directly.
 * If ADMIN_ACCESS_TOKEN is configured, callers must supply header `x-admin-token`.
 */
export function verifyAdminRequest(req: Request): NextResponse | null {
  const expected = process.env.ADMIN_ACCESS_TOKEN?.trim();
  if (!expected) return null;

  const provided = req.headers.get("x-admin-token")?.trim();
  if (provided !== expected) {
    return NextResponse.json(
      { error: "Unauthorized. Valid admin token required." },
      { status: 401 }
    );
  }
  return null;
}
