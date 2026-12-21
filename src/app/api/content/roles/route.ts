import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/admin-auth";
import { mutateStore, readStore } from "@/lib/db";
import type { CareerRole } from "@/lib/careers-data";

export async function GET() {
  const store = await readStore();
  return NextResponse.json({ roles: store.roles });
}

export async function POST(req: Request) {
  const denied = verifyAdminRequest(req);
  if (denied) return denied;

  let body: Partial<CareerRole>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const title = (body.title ?? "").trim();
  const summary = (body.summary ?? "").trim();
  if (title.length < 3) {
    return NextResponse.json({ error: "Role title is required." }, { status: 400 });
  }
  if (summary.length < 10) {
    return NextResponse.json({ error: "Short role summary is required." }, { status: 400 });
  }

  const role: CareerRole = {
    id: `role_${randomUUID().slice(0, 8)}`,
    title,
    department: body.department ?? "Engineering",
    location: body.location ?? "Remote",
    type: body.type ?? "Full-time",
    summary,
  };

  await mutateStore((store) => {
    store.roles.unshift(role);
  });

  return NextResponse.json({ ok: true, role }, { status: 201 });
}

export async function DELETE(req: Request) {
  const denied = verifyAdminRequest(req);
  if (denied) return denied;

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id query parameter." }, { status: 400 });
  }

  const deleted = await mutateStore((store) => {
    const before = store.roles.length;
    store.roles = store.roles.filter((r) => r.id !== id);
    return store.roles.length < before;
  });

  if (!deleted) {
    return NextResponse.json({ error: "Role not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true, id });
}
