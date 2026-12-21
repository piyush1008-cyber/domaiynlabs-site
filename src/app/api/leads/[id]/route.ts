import { NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/admin-auth";
import { logAuditEvent } from "@/lib/audit-log";
import { mutateStore, type LeadStatus } from "@/lib/db";
import { getClientIp } from "@/lib/rate-limit";
import { readJsonWithLimit, verifySameOrigin } from "@/lib/security-utils";

const VALID_STATUSES: LeadStatus[] = [
  "New",
  "Reviewing",
  "Replied",
  "Scheduled",
  "Archived",
];

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const csrfError = verifySameOrigin(req);
  if (csrfError) return csrfError;

  const denied = verifyAdminRequest(req);
  if (denied) return denied;

  const { id } = await context.params;
  const parsed = await readJsonWithLimit<{ status?: LeadStatus; notes?: string }>(
    req,
    8192
  );
  if (!parsed.ok) return parsed.response;
  const body = parsed.data;

  if (body.status && !VALID_STATUSES.includes(body.status)) {
    return NextResponse.json({ error: "Invalid status value." }, { status: 400 });
  }

  const updated = await mutateStore((store) => {
    const target = store.leads.find((l) => l.id === id);
    if (!target) return null;
    if (body.status) target.status = body.status;
    if (typeof body.notes === "string") target.notes = body.notes.slice(0, 2000);
    target.updatedAt = new Date().toISOString();
    return target;
  });

  if (!updated) {
    return NextResponse.json({ error: "Record not found." }, { status: 404 });
  }

  await logAuditEvent({
    event: "lead_status_updated",
    ip: getClientIp(req),
    target: updated.referenceId,
    detail: `status=${updated.status}`,
  });

  return NextResponse.json({ ok: true, lead: updated });
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const csrfError = verifySameOrigin(req);
  if (csrfError) return csrfError;

  const denied = verifyAdminRequest(req);
  if (denied) return denied;

  const { id } = await context.params;
  const removed = await mutateStore((store) => {
    const idx = store.leads.findIndex((l) => l.id === id);
    if (idx === -1) return null;
    const [lead] = store.leads.splice(idx, 1);
    store.emails = store.emails.filter((e) => e.referenceId !== lead.referenceId);
    return lead;
  });

  if (!removed) {
    return NextResponse.json({ error: "Record not found." }, { status: 404 });
  }

  await logAuditEvent({
    event: "lead_deleted",
    ip: getClientIp(req),
    target: removed.referenceId,
  });

  return NextResponse.json({ ok: true, removedId: id });
}
