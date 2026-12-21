import { NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/admin-auth";
import { readStore } from "@/lib/db";

export async function GET(req: Request) {
  const denied = verifyAdminRequest(req);
  if (denied) return denied;

  const store = await readStore();
  const briefings = store.leads.filter((l) => l.type === "enterprise_access");
  const talent = store.leads.filter((l) => l.type === "talent_network");

  return NextResponse.json({
    summary: {
      totalBriefings: briefings.length,
      openBriefings: briefings.filter((l) => l.status !== "Archived").length,
      totalTalent: talent.length,
      totalEmails: store.emails.length,
      publishedPosts: store.posts.length,
      openRoles: store.roles.length,
      liveEmailEnabled: Boolean(process.env.RESEND_API_KEY?.trim()),
    },
    leads: store.leads,
    emails: store.emails,
    posts: store.posts,
    roles: store.roles,
  });
}
