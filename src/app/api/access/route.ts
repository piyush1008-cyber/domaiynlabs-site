import { NextResponse } from "next/server";

interface AccessPayload {
  type?: string;
  name?: string;
  email?: string;
  company?: string;
  modelType?: string;
  scope?: string;
  roleInterest?: string;
  portfolio?: string;
}

export async function POST(req: Request) {
  let body: AccessPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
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

  if (!isTalent) {
    const company = (body.company ?? "").trim();
    const scope = (body.scope ?? "").trim();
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
  }

  const prefix = isTalent ? "TAL" : "BAY";
  const referenceId = `${prefix}-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  // Production hook: forward payload to Resend, Slack webhook, or CRM using process.env secrets.
  // Example: if (process.env.RESEND_API_KEY) { await sendNotificationEmail(...) }

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      message: isTalent
        ? "Thank you for joining the DomAiynLabs talent network."
        : "Your Bayora enterprise briefing request has been received.",
    },
    { status: 201 }
  );
}
