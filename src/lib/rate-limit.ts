interface Bucket {
  timestamps: number[];
}

const buckets = new Map<string, Bucket>();
let lastPrune = Date.now();

function pruneExpired(now: number, maxWindowMs: number) {
  if (now - lastPrune < 60_000) return;
  lastPrune = now;
  for (const [key, bucket] of buckets.entries()) {
    const fresh = bucket.timestamps.filter((t) => now - t < maxWindowMs);
    if (fresh.length === 0) buckets.delete(key);
    else bucket.timestamps = fresh;
  }
}

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  return "127.0.0.1";
}

export function checkRateLimit(options: {
  key: string;
  limit: number;
  windowMs: number;
}): { allowed: boolean; retryAfterSec: number; remaining: number } {
  const now = Date.now();
  pruneExpired(now, Math.max(options.windowMs, 15 * 60_000));

  const existing = buckets.get(options.key);
  const timestamps = (existing?.timestamps ?? []).filter(
    (t) => now - t < options.windowMs
  );

  if (timestamps.length >= options.limit) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((options.windowMs - (now - oldest)) / 1000)
    );
    buckets.set(options.key, { timestamps });
    return { allowed: false, retryAfterSec, remaining: 0 };
  }

  timestamps.push(now);
  buckets.set(options.key, { timestamps });
  return {
    allowed: true,
    retryAfterSec: 0,
    remaining: Math.max(0, options.limit - timestamps.length),
  };
}
