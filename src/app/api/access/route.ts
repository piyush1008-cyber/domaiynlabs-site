import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { mutateStore, type LeadRecord } from "@/lib/db";
import {
  buildEnterpriseEmails,
  buildTalentEmails,
  type EmailRecord,
} from "@/lib/email-templates";
import { SITE } from "@/lib/site-config";

interface AccessPayload {
  type?: string;
  name?: string;
  email?: string;
  company?: string;
  modelType?: string;
  scope?: string;
  roleInterest?: string;
  portfolio?: string;
  /** Hidden honeypot field — real users never fill this */
  website?: string;
}

async function deliverEmail(
  draft: Omit<EmailRecord, "id" | "deliveryMode" | "sentAt">
): Promise<EmailRecord> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const base: EmailRecord = {
    ...draft,
    id: `eml_${randomUUID().slice(0, 8)}`,
    deliveryMode: "outbox_simulated",
    sentAt: new Date().toISOString(),
  };

  if (!apiKey) return base;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: draft.from,
        to: [draft.to],
        reply_to: draft.replyTo,
        subject: draft.subject,
        text: draft.textBody,
        html: draft.htmlBody,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      return {
        ...base,
        deliveryMode: "resend_failed",
        error: `Resend HTTP ${res.status}: ${errText.slice(0, 180)}`,
      };
    }

    return { ...base, deliveryMode: "resend_sent" };
  } catch (err) {
    return {
      ...base,
      deliveryMode: "resend_failed",
      error: err instanceof Error ? err.message : "Email dispatch failed",
    };
  }
}

export async function POST(req: Request) {
  let body: AccessPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  // Silently accept & discard honeypot bot submissions
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, referenceId: "REQ-IGNORED" }, { status: 201 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const isTalent = body.type === "talent_network";

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json({ error: "Please provide a valid full name." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  const company = (body.company ?? "").trim();
  const modelType = (body.modelType ?? "LLM / RAG application").trim();
  const scope = (body.scope ?? "").trim();
  const roleInterest = (body.roleInterest ?? "AI Security Research").trim();
  const portfolio = (body.portfolio ?? "").trim();

  if (!isTalent) {
    if (company.length < 2 || company.length > 150) {
      return NextResponse.json(
        { error: "Please provide your organization name." },
        { status: 400 }
      );
    }
    if (scope.length < 10 || scope.length > 2000) {
      return NextResponse.json(
        { error: "Please include a short description of your assessment scope." },
        { status: 400 }
      );
    }
  } else if (portfolio && !/^https?:\/\/\S+$/i.test(portfolio)) {
    return NextResponse.json(
      { error: "Portfolio link must start with http:// or https://." },
      { status: 400 }
    );
  }

  const now = new Date().toISOString();
  const prefix = isTalent ? "TAL" : "BAY";
  const referenceId = `${prefix}-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const ownerEmail = process.env.OWNER_EMAIL?.trim() || SITE.email;
  const fromEmail = process.env.FROM_EMAIL?.trim() || `${SITE.name} <${SITE.email}>`;

  const lead: LeadRecord = {
    id: `lead_${randomUUID().slice(0, 8)}`,
    referenceId,
    type: isTalent ? "talent_network" : "enterprise_access",
    name,
    email,
    ...(isTalent
      ? { roleInterest, portfolio: portfolio || undefined }
      : { company, modelType, scope }),
    status: "New",
    notes: "",
    createdAt: now,
    updatedAt: now,
  };

  const drafts = isTalent
    ? buildTalentEmails({
        referenceId,
        name,
        email,
        roleInterest,
        portfolio,
        ownerEmail,
        fromEmail,
      })
    : buildEnterpriseEmails({
        referenceId,
        name,
        email,
        company,
        modelType,
        scope,
        ownerEmail,
        fromEmail,
      });

  const [ownerRecord, prospectRecord] = await Promise.all([
    deliverEmail(drafts.owner),
    deliverEmail(drafts.prospect),
  ]);

  await mutateStore((store) => {
    store.leads.unshift(lead);
    store.emails.unshift(prospectRecord, ownerRecord);
  });

  const emailMode =
    ownerRecord.deliveryMode === "resend_sent" ? "live_resend" : "local_outbox";

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      emailMode,
      message: isTalent
        ? "Thank you for joining the DomAiynLabs talent network."
        : "Your Bayora enterprise briefing request has been received.",
    },
    { status: 201 }
  );
}
