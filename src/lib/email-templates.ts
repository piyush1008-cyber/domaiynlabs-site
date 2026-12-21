import { stripHeaderCrlf } from "./security-utils";

export interface EmailRecord {
  id: string;
  referenceId: string;
  kind: "owner_alert" | "prospect_confirmation" | "talent_confirmation";
  to: string;
  from: string;
  replyTo?: string;
  subject: string;
  textBody: string;
  htmlBody: string;
  deliveryMode: "outbox_simulated" | "resend_sent" | "resend_failed";
  sentAt: string;
  error?: string;
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function wrapEmailLayout(eyebrow: string, heading: string, contentHtml: string, footerNote: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:32px 16px;background:#f4f4f1;font-family:Arial,Helvetica,sans-serif;color:#111317;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e2dd;border-radius:6px;overflow:hidden;">
    <tr>
      <td style="background:#090a0c;padding:24px 32px;color:#ffffff;">
        <div style="font-size:15px;font-weight:700;letter-spacing:-0.01em;">DomAiynLabs</div>
        <div style="font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#a1a1aa;margin-top:6px;">${escapeHtml(eyebrow)}</div>
      </td>
    </tr>
    <tr>
      <td style="padding:32px;">
        <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#111317;">${escapeHtml(heading)}</h1>
        ${contentHtml}
      </td>
    </tr>
    <tr>
      <td style="padding:18px 32px;background:#f9f9f7;border-top:1px solid #e8e8e3;font-size:12px;color:#6b7280;">
        ${escapeHtml(footerNote)}
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildEnterpriseEmails(input: {
  referenceId: string;
  name: string;
  email: string;
  company: string;
  modelType: string;
  scope: string;
  ownerEmail: string;
  fromEmail: string;
}): { owner: Omit<EmailRecord, "id" | "deliveryMode" | "sentAt">; prospect: Omit<EmailRecord, "id" | "deliveryMode" | "sentAt"> } {
  const safeName = escapeHtml(input.name);
  const safeEmail = escapeHtml(input.email);
  const safeCompany = escapeHtml(input.company);
  const safeModel = escapeHtml(input.modelType);
  const safeScope = escapeHtml(input.scope).replaceAll("\n", "<br/>");
  const safeRef = escapeHtml(input.referenceId);

  const safeOwnerEmail = stripHeaderCrlf(input.ownerEmail);
  const safeFromEmail = stripHeaderCrlf(input.fromEmail);
  const safeReplyTo = stripHeaderCrlf(input.email);
  const safeCompanyHeader = stripHeaderCrlf(input.company);
  const safeRefHeader = stripHeaderCrlf(input.referenceId);

  const owner = {
    referenceId: input.referenceId,
    kind: "owner_alert" as const,
    to: safeOwnerEmail,
    from: safeFromEmail,
    replyTo: safeReplyTo,
    subject: `[${safeRefHeader}] Bayora Briefing Request — ${safeCompanyHeader}`,
    textBody: [
      `New Bayora enterprise briefing request (${input.referenceId})`,
      "",
      `Name: ${input.name}`,
      `Work email: ${input.email}`,
      `Company: ${input.company}`,
      `System type: ${input.modelType}`,
      "",
      "Assessment scope:",
      input.scope,
      "",
      "Reply directly to this email to contact the requester.",
    ].join("\n"),
    htmlBody: wrapEmailLayout(
      "Bayora / Internal Lead Alert",
      `New briefing request from ${input.company}`,
      `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;margin-bottom:20px;">
        <tr><td style="padding:8px 0;color:#6b7280;width:130px;border-bottom:1px solid #ecece7;">Reference</td><td style="padding:8px 0;font-weight:600;border-bottom:1px solid #ecece7;">${safeRef}</td></tr>
        <tr><td style="padding:8px 0;color:#6b7280;border-bottom:1px solid #ecece7;">Requester</td><td style="padding:8px 0;border-bottom:1px solid #ecece7;">${safeName}</td></tr>
        <tr><td style="padding:8px 0;color:#6b7280;border-bottom:1px solid #ecece7;">Work email</td><td style="padding:8px 0;border-bottom:1px solid #ecece7;"><a href="mailto:${safeEmail}" style="color:#111317;">${safeEmail}</a></td></tr>
        <tr><td style="padding:8px 0;color:#6b7280;border-bottom:1px solid #ecece7;">Organization</td><td style="padding:8px 0;border-bottom:1px solid #ecece7;">${safeCompany}</td></tr>
        <tr><td style="padding:8px 0;color:#6b7280;border-bottom:1px solid #ecece7;">System type</td><td style="padding:8px 0;border-bottom:1px solid #ecece7;">${safeModel}</td></tr>
      </table>
      <div style="background:#f4f4f1;border:1px solid #e2e2dd;border-radius:4px;padding:16px;font-size:14px;line-height:1.6;">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#6b7280;margin-bottom:6px;">Assessment Scope</div>
        ${safeScope}
      </div>`,
      "Automated alert generated by DomAiynLabs Operations Console."
    ),
  };

  const prospect = {
    referenceId: input.referenceId,
    kind: "prospect_confirmation" as const,
    to: safeReplyTo,
    from: safeFromEmail,
    replyTo: safeOwnerEmail,
    subject: `Received: Your DomAiynLabs briefing request (${safeRefHeader})`,
    textBody: [
      `Hello ${input.name},`,
      "",
      `Thank you for reaching out regarding ${input.company}. We have logged your Bayora AI assurance briefing request under reference ${input.referenceId}.`,
      "",
      `System type: ${input.modelType}`,
      "Typical response time: within 1 business day (NDA available on request).",
      "",
      "In the meantime, you can explore our open-source security repository at https://github.com/DomAiynLabs/KOALA.",
      "",
      "Regards,",
      "DomAiynLabs Security & Assurance Team",
      input.ownerEmail,
    ].join("\n"),
    htmlBody: wrapEmailLayout(
      "Bayora / Briefing Confirmation",
      "Your request has been received.",
      `<p style="font-size:14px;line-height:1.65;color:#27272a;margin:0 0 16px;">Hello ${safeName},</p>
       <p style="font-size:14px;line-height:1.65;color:#27272a;margin:0 0 20px;">Thank you for contacting DomAiynLabs regarding <strong>${safeCompany}</strong>. Your Bayora enterprise briefing request is queued for review.</p>
       <div style="background:#f4f4f1;border:1px solid #e2e2dd;border-radius:4px;padding:16px;font-size:13px;margin-bottom:20px;">
         <div><strong>Reference ID:</strong> ${safeRef}</div>
         <div style="margin-top:6px;"><strong>System type:</strong> ${safeModel}</div>
         <div style="margin-top:6px;"><strong>Expected response:</strong> Within 1 business day · NDA available</div>
       </div>
       <p style="font-size:14px;line-height:1.65;color:#52525b;margin:0;">While our team reviews your scope, you may inspect our open-source security toolkit at <a href="https://github.com/DomAiynLabs/KOALA" style="color:#111317;">github.com/DomAiynLabs/KOALA</a>.</p>`,
      "DomAiynLabs — Infrastructure for trustworthy AI. Reply to this email to add context."
    ),
  };

  return { owner, prospect };
}

export function buildTalentEmails(input: {
  referenceId: string;
  name: string;
  email: string;
  roleInterest: string;
  portfolio?: string;
  ownerEmail: string;
  fromEmail: string;
}): { owner: Omit<EmailRecord, "id" | "deliveryMode" | "sentAt">; prospect: Omit<EmailRecord, "id" | "deliveryMode" | "sentAt"> } {
  const safeName = escapeHtml(input.name);
  const safeEmail = escapeHtml(input.email);
  const safeDiscipline = escapeHtml(input.roleInterest);
  const safePortfolio = escapeHtml(input.portfolio || "Not provided");
  const safeRef = escapeHtml(input.referenceId);

  const safeOwnerEmail = stripHeaderCrlf(input.ownerEmail);
  const safeFromEmail = stripHeaderCrlf(input.fromEmail);
  const safeReplyTo = stripHeaderCrlf(input.email);
  const safeNameHeader = stripHeaderCrlf(input.name);
  const safeRoleHeader = stripHeaderCrlf(input.roleInterest);
  const safeRefHeader = stripHeaderCrlf(input.referenceId);

  const owner = {
    referenceId: input.referenceId,
    kind: "owner_alert" as const,
    to: safeOwnerEmail,
    from: safeFromEmail,
    replyTo: safeReplyTo,
    subject: `[${safeRefHeader}] Talent Network — ${safeNameHeader} (${safeRoleHeader})`,
    textBody: [
      `New talent network registration (${input.referenceId})`,
      "",
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      `Discipline: ${input.roleInterest}`,
      `Profile / Portfolio: ${input.portfolio || "Not provided"}`,
    ].join("\n"),
    htmlBody: wrapEmailLayout(
      "Careers / Talent Network",
      `New candidate profile: ${input.name}`,
      `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:8px 0;color:#6b7280;width:130px;border-bottom:1px solid #ecece7;">Reference</td><td style="padding:8px 0;font-weight:600;border-bottom:1px solid #ecece7;">${safeRef}</td></tr>
        <tr><td style="padding:8px 0;color:#6b7280;border-bottom:1px solid #ecece7;">Candidate</td><td style="padding:8px 0;border-bottom:1px solid #ecece7;">${safeName}</td></tr>
        <tr><td style="padding:8px 0;color:#6b7280;border-bottom:1px solid #ecece7;">Email</td><td style="padding:8px 0;border-bottom:1px solid #ecece7;"><a href="mailto:${safeEmail}" style="color:#111317;">${safeEmail}</a></td></tr>
        <tr><td style="padding:8px 0;color:#6b7280;border-bottom:1px solid #ecece7;">Discipline</td><td style="padding:8px 0;border-bottom:1px solid #ecece7;">${safeDiscipline}</td></tr>
        <tr><td style="padding:8px 0;color:#6b7280;">Portfolio</td><td style="padding:8px 0;">${safePortfolio}</td></tr>
      </table>`,
      "Automated alert generated by DomAiynLabs Operations Console."
    ),
  };

  const prospect = {
    referenceId: input.referenceId,
    kind: "talent_confirmation" as const,
    to: safeReplyTo,
    from: safeFromEmail,
    replyTo: safeOwnerEmail,
    subject: `Received: DomAiynLabs talent network (${safeRefHeader})`,
    textBody: [
      `Hello ${input.name},`,
      "",
      `Thank you for sharing your profile with DomAiynLabs under ${input.roleInterest} (ref: ${input.referenceId}). We will reach out when a relevant opening aligns with your background.`,
      "",
      "Regards,",
      "DomAiynLabs Team",
    ].join("\n"),
    htmlBody: wrapEmailLayout(
      "Careers / Confirmation",
      "Thank you for registering your interest.",
      `<p style="font-size:14px;line-height:1.65;color:#27272a;margin:0 0 16px;">Hello ${safeName},</p>
       <p style="font-size:14px;line-height:1.65;color:#27272a;margin:0 0 16px;">Your profile for <strong>${safeDiscipline}</strong> has been logged under reference <strong>${safeRef}</strong>. Our team reviews talent submissions continuously as new positions open.</p>`,
      "DomAiynLabs — Infrastructure for trustworthy AI."
    ),
  };

  return { owner, prospect };
}
