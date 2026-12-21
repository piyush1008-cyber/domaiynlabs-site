import { NextResponse } from "next/server";

/**
 * Strips CR, LF, and NUL characters to prevent SMTP/MIME header injection.
 */
export function stripHeaderCrlf(value: string): string {
  return value.replace(/[\r\n\0]+/g, " ").trim();
}

/**
 * CSRF protection: when an Origin header is supplied on a mutating request,
 * verify that its host matches the request Host header.
 */
export function verifySameOrigin(req: Request): NextResponse | null {
  const origin = req.headers.get("origin");
  if (!origin) return null; // Non-browser curl/server calls

  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (!host) return null;

  try {
    const originHost = new URL(origin).host;
    if (originHost !== host) {
      return NextResponse.json(
        { error: "Cross-origin request rejected." },
        { status: 403 }
      );
    }
  } catch {
    return NextResponse.json({ error: "Invalid Origin header." }, { status: 403 });
  }
  return null;
}

/**
 * Reads and parses a JSON body while enforcing a strict byte-size ceiling.
 */
export async function readJsonWithLimit<T>(
  req: Request,
  maxBytes = 16 * 1024
): Promise<{ ok: true; data: T } | { ok: false; response: NextResponse }> {
  const contentLength = Number(req.headers.get("content-length") || "0");
  if (contentLength > maxBytes) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Request payload too large." },
        { status: 413 }
      ),
    };
  }

  let text = "";
  try {
    text = await req.text();
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Unable to read request body." },
        { status: 400 }
      ),
    };
  }

  if (Buffer.byteLength(text, "utf-8") > maxBytes) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Request payload too large." },
        { status: 413 }
      ),
    };
  }

  try {
    return { ok: true, data: JSON.parse(text) as T };
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Invalid JSON payload." },
        { status: 400 }
      ),
    };
  }
}
