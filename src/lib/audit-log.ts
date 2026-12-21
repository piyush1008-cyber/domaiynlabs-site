import { createHash } from "node:crypto";
import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";

export type AuditEventType =
  | "access_request_created"
  | "talent_profile_created"
  | "honeypot_blocked"
  | "rate_limit_triggered"
  | "csrf_blocked"
  | "admin_login_ok"
  | "admin_login_failed"
  | "admin_logout"
  | "lead_status_updated"
  | "lead_deleted"
  | "post_published"
  | "post_deleted"
  | "role_published"
  | "role_deleted";

export interface AuditEntry {
  ts: string;
  event: AuditEventType;
  ipHash: string;
  target?: string;
  detail?: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const AUDIT_LOG_PATH = path.join(DATA_DIR, "audit.log");

function hashIp(ip: string): string {
  return createHash("sha256")
    .update(`domaiynlabs:${ip}`)
    .digest("hex")
    .slice(0, 12);
}

export async function logAuditEvent(input: {
  event: AuditEventType;
  ip: string;
  target?: string;
  detail?: string;
}): Promise<void> {
  const entry: AuditEntry = {
    ts: new Date().toISOString(),
    event: input.event,
    ipHash: hashIp(input.ip),
    target: input.target?.slice(0, 120),
    detail: input.detail?.slice(0, 200),
  };

  try {
    await mkdir(DATA_DIR, { recursive: true });
    await appendFile(AUDIT_LOG_PATH, `${JSON.stringify(entry)}\n`, "utf-8");
  } catch {
    // Non-fatal in read-only environments
  }
}

export async function readRecentAuditEvents(limit = 40): Promise<AuditEntry[]> {
  try {
    const raw = await readFile(AUDIT_LOG_PATH, "utf-8");
    const lines = raw.trim().split("\n").filter(Boolean);
    return lines
      .slice(-limit)
      .reverse()
      .map((line) => JSON.parse(line) as AuditEntry);
  } catch {
    return [];
  }
}
