"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  FileText,
  Lock,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  ShieldAlert,
  Trash2,
  Users,
} from "lucide-react";
import type { AuditEntry } from "@/lib/audit-log";
import type { BlogPost } from "@/lib/blog-data";
import type { CareerRole } from "@/lib/careers-data";
import type { LeadRecord, LeadStatus } from "@/lib/db";
import type { EmailRecord } from "@/lib/email-templates";
import { SelectMenu } from "./select-menu";
import { useSiteModals } from "./site-provider";

interface OverviewResponse {
  summary: {
    totalBriefings: number;
    openBriefings: number;
    totalTalent: number;
    totalEmails: number;
    publishedPosts: number;
    openRoles: number;
    liveEmailEnabled: boolean;
    authConfigured: boolean;
  };
  leads: LeadRecord[];
  emails: EmailRecord[];
  posts: BlogPost[];
  roles: CareerRole[];
  auditEvents: AuditEntry[];
}

type AdminTab = "briefings" | "talent" | "emails" | "blog" | "careers" | "audit";

const STATUS_OPTIONS: LeadStatus[] = [
  "New",
  "Reviewing",
  "Replied",
  "Scheduled",
  "Archived",
];

const DEPT_OPTIONS: CareerRole["department"][] = [
  "Engineering",
  "Research",
  "Product",
  "Design",
  "Operations",
  "Sales",
];

const LOC_OPTIONS: CareerRole["location"][] = ["Remote", "Hybrid", "On-site"];
const TYPE_OPTIONS: CareerRole["type"][] = [
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
];

export function AdminConsole() {
  const { showToast } = useSiteModals();
  const [data, setData] = useState<OverviewResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [authRequired, setAuthRequired] = useState(false);
  const [tokenInput, setTokenInput] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<AdminTab>("briefings");
  const [selectedEmailId, setSelectedEmailId] = useState<string | null>(null);

  // New Blog Post form
  const [postTitle, setPostTitle] = useState("");
  const [postCategory, setPostCategory] = useState<BlogPost["category"]>("Research");
  const [postAuthor, setPostAuthor] = useState("DomAiynLabs Research");
  const [postExcerpt, setPostExcerpt] = useState("");
  const [postBody, setPostBody] = useState("");
  const [savingPost, setSavingPost] = useState(false);

  // New Role form
  const [roleTitle, setRoleTitle] = useState("");
  const [roleDept, setRoleDept] = useState<CareerRole["department"]>("Engineering");
  const [roleLoc, setRoleLoc] = useState<CareerRole["location"]>("Remote");
  const [roleType, setRoleType] = useState<CareerRole["type"]>("Full-time");
  const [roleSummary, setRoleSummary] = useState("");
  const [savingRole, setSavingRole] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/overview", { cache: "no-store" });
      if (res.status === 401) {
        setAuthRequired(true);
        setData(null);
        return;
      }
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `HTTP ${res.status}`);
      }
      setAuthRequired(false);
      const json = (await res.json()) as OverviewResponse;
      setData(json);
      setSelectedEmailId((prev) => prev || json.emails[0]?.id || null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load console data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const updateLeadStatus = async (id: string, status: LeadStatus) => {
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Update failed");
      showToast(`Status updated to ${status}`);
      await loadData();
    } catch {
      showToast("Failed to update status", "info");
    }
  };

  const deleteLead = async (id: string) => {
    try {
      const res = await fetch(`/api/leads/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      showToast("Record deleted");
      await loadData();
    } catch {
      showToast("Failed to delete record", "info");
    }
  };

  const handlePublishPost = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPost(true);
    try {
      const res = await fetch("/api/content/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: postTitle,
          category: postCategory,
          author: postAuthor,
          excerpt: postExcerpt,
          bodyText: postBody,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        showToast(json.error || "Unable to publish article", "info");
      } else {
        setPostTitle("");
        setPostExcerpt("");
        setPostBody("");
        showToast("Article published to /blog");
        await loadData();
      }
    } finally {
      setSavingPost(false);
    }
  };

  const deletePost = async (slug: string) => {
    const res = await fetch(`/api/content/posts?slug=${encodeURIComponent(slug)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showToast("Article removed");
      await loadData();
    }
  };

  const handleCreateRole = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingRole(true);
    try {
      const res = await fetch("/api/content/roles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: roleTitle,
          department: roleDept,
          location: roleLoc,
          type: roleType,
          summary: roleSummary,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        showToast(json.error || "Unable to add position", "info");
      } else {
        setRoleTitle("");
        setRoleSummary("");
        showToast("Open position published to /careers");
        await loadData();
      }
    } finally {
      setSavingRole(false);
    }
  };

  const deleteRole = async (id: string) => {
    const res = await fetch(`/api/content/roles?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showToast("Position removed");
      await loadData();
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setSigningIn(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: tokenInput }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error || "Sign-in failed.");
      } else {
        setTokenInput("");
        setAuthRequired(false);
        showToast("Signed in to Operations Console");
        await loadData();
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await fetch("/api/admin/session", { method: "DELETE" });
    showToast("Signed out");
    await loadData();
  };

  const briefings = data?.leads.filter((l) => l.type === "enterprise_access") ?? [];
  const talent = data?.leads.filter((l) => l.type === "talent_network") ?? [];
  const emails = data?.emails ?? [];
  const auditEvents = data?.auditEvents ?? [];
  const activeEmail = emails.find((e) => e.id === selectedEmailId) ?? emails[0] ?? null;

  if (authRequired) {
    return (
      <div className="mx-auto max-w-md rounded-sm border border-white/12 bg-[#0f0f11] p-8">
        <div className="flex items-center gap-2 text-zinc-400">
          <Lock className="h-4 w-4" />
          <span className="font-mono text-[11px] uppercase tracking-widest">
            Protected Console
          </span>
        </div>
        <h2 className="mt-3 text-2xl font-medium tracking-tight text-white">
          Sign in required
        </h2>
        <p className="mt-2 text-sm text-[#9c9ca5]">
          Enter your configured <code className="font-mono text-zinc-300">ADMIN_ACCESS_TOKEN</code>{" "}
          to establish a signed <code className="font-mono text-zinc-300">HttpOnly</code> session.
        </p>
        <form onSubmit={handleSignIn} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-token-input" className="block text-xs font-medium text-zinc-300">
              Access token
            </label>
            <input
              id="admin-token-input"
              type="password"
              required
              autoComplete="current-password"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              placeholder="Enter admin token"
              className="mt-1.5 h-10 w-full rounded-sm border border-white/15 bg-[#0a0a0b] px-3 text-sm text-white placeholder:text-zinc-500 focus:border-slate-400 focus:outline-none"
            />
          </div>
          {error && <p className="text-xs text-rose-300">{error}</p>}
          <button
            type="submit"
            disabled={signingIn}
            className="w-full cursor-pointer rounded-sm bg-white px-4 py-2.5 text-sm font-medium text-[#0a0a0b] transition-colors hover:bg-zinc-200 disabled:opacity-60"
          >
            {signingIn ? "Verifying..." : "Sign in"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Environment Notice */}
      <div className="flex flex-col justify-between gap-4 rounded-sm border border-white/12 bg-[#0f0f11] px-5 py-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
          <div className="text-xs leading-relaxed text-zinc-400">
            <strong className="text-zinc-200">
              {data?.summary.authConfigured
                ? "Protected Session Active"
                : "Localhost Dev Mode (Open)"}
            </strong>{" "}
            — Store: <code className="font-mono text-zinc-300">data/store.json</code> · Email:{" "}
            <strong className="text-zinc-200">
              {data?.summary.liveEmailEnabled
                ? "Live via Resend API"
                : "Local Outbox Simulator"}
            </strong>
            {!data?.summary.authConfigured && (
              <>
                {" "}· Set <code className="font-mono">ADMIN_ACCESS_TOKEN</code> in{" "}
                <code className="font-mono">.env.local</code> to enforce login.
              </>
            )}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={loadData}
            disabled={loading}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-white/20 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/10 disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
          {data?.summary.authConfigured && (
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-white/20 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/10"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign out</span>
            </button>
          )}
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/12 bg-white/12 lg:grid-cols-5">
        {[
          { label: "Briefings", value: data?.summary.totalBriefings ?? "—", icon: ShieldAlert },
          { label: "Talent Network", value: data?.summary.totalTalent ?? "—", icon: Users },
          { label: "Automated Emails", value: data?.summary.totalEmails ?? "—", icon: Mail },
          { label: "Published Articles", value: data?.summary.publishedPosts ?? "—", icon: FileText },
          { label: "Open Roles", value: data?.summary.openRoles ?? "—", icon: Briefcase },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="bg-[#0f1115] p-5">
              <div className="flex items-center justify-between text-zinc-500">
                <span className="font-mono text-[10px] uppercase tracking-widest">
                  {kpi.label}
                </span>
                <Icon className="h-3.5 w-3.5" />
              </div>
              <p className="mt-2 font-mono text-2xl font-medium tabular-nums text-white">
                {kpi.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Operations Console sections"
        className="flex flex-wrap gap-1.5 border-b border-white/10 pb-3"
      >
        {(
          [
            { id: "briefings", label: `Briefing Requests (${briefings.length})` },
            { id: "talent", label: `Talent Network (${talent.length})` },
            { id: "emails", label: `Email Outbox (${emails.length})` },
            { id: "blog", label: `Blog CMS (${data?.posts.length ?? 0})` },
            { id: "careers", label: `Careers CMS (${data?.roles.length ?? 0})` },
            { id: "audit", label: `Audit Log (${auditEvents.length})` },
          ] as { id: AdminTab; label: string }[]
        ).map((item) => (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`cursor-pointer rounded-md border px-3.5 py-2 text-xs font-medium transition-colors ${
              tab === item.id
                ? "border-white bg-white text-[#090a0c]"
                : "border-white/12 bg-[#0f1115] text-zinc-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="rounded-lg border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-200">
          {error}
        </div>
      )}

      {/* TAB: BRIEFINGS */}
      {tab === "briefings" && (
        <div className="space-y-4">
          {briefings.length === 0 ? (
            <div className="rounded-lg border border-white/12 bg-[#0f1115] p-10 text-center">
              <p className="text-sm font-medium text-white">No briefing requests yet.</p>
              <p className="mt-1.5 text-xs text-zinc-400">
                Submit the &ldquo;Request briefing&rdquo; modal on any page to test end-to-end
                persistence and automated email generation.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/10 rounded-lg border border-white/12 bg-[#0f1115]">
              {briefings.map((lead) => (
                <article key={lead.id} className="p-5 sm:p-6">
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-zinc-400">
                        <span className="rounded border border-white/15 bg-white/5 px-2 py-0.5 text-white">
                          {lead.referenceId}
                        </span>
                        <span>{lead.modelType}</span>
                        <span>·</span>
                        <span>{new Date(lead.createdAt).toLocaleString()}</span>
                      </div>
                      <h3 className="mt-2 text-lg font-semibold text-white">
                        {lead.company} — {lead.name}
                      </h3>
                      <a
                        href={`mailto:${lead.email}`}
                        className="text-xs text-zinc-400 underline underline-offset-2 hover:text-white"
                      >
                        {lead.email}
                      </a>
                      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300">
                        {lead.scope}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <div className="w-36">
                        <SelectMenu
                          value={lead.status}
                          onChange={(val) => updateLeadStatus(lead.id, val as LeadStatus)}
                          options={STATUS_OPTIONS}
                          ariaLabel={`Status for ${lead.referenceId}`}
                          heightClass="h-9"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteLead(lead.id)}
                        aria-label={`Delete ${lead.referenceId}`}
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-white/15 text-zinc-400 transition-colors hover:border-rose-400/50 hover:text-rose-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: TALENT */}
      {tab === "talent" && (
        <div className="space-y-4">
          {talent.length === 0 ? (
            <div className="rounded-lg border border-white/12 bg-[#0f1115] p-10 text-center">
              <p className="text-sm font-medium text-white">No talent profiles submitted yet.</p>
              <p className="mt-1.5 text-xs text-zinc-400">
                Use the talent network form on{" "}
                <Link href="/careers" className="text-white underline underline-offset-2">
                  /careers
                </Link>{" "}
                to test candidate storage and automated replies.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/10 rounded-lg border border-white/12 bg-[#0f1115]">
              {talent.map((lead) => (
                <article key={lead.id} className="p-5 sm:p-6">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-zinc-400">
                        <span className="rounded border border-white/15 bg-white/5 px-2 py-0.5 text-white">
                          {lead.referenceId}
                        </span>
                        <span>{lead.roleInterest}</span>
                        <span>·</span>
                        <span>{new Date(lead.createdAt).toLocaleString()}</span>
                      </div>
                      <h3 className="mt-2 text-base font-semibold text-white">{lead.name}</h3>
                      <p className="text-xs text-zinc-400">
                        {lead.email}
                        {lead.portfolio ? ` · ${lead.portfolio}` : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-36">
                        <SelectMenu
                          value={lead.status}
                          onChange={(val) => updateLeadStatus(lead.id, val as LeadStatus)}
                          options={STATUS_OPTIONS}
                          ariaLabel={`Status for ${lead.referenceId}`}
                          heightClass="h-9"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteLead(lead.id)}
                        aria-label={`Delete ${lead.referenceId}`}
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-white/15 text-zinc-400 transition-colors hover:border-rose-400/50 hover:text-rose-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: EMAIL OUTBOX */}
      {tab === "emails" && (
        <div>
          {emails.length === 0 ? (
            <div className="rounded-lg border border-white/12 bg-[#0f1115] p-10 text-center">
              <p className="text-sm font-medium text-white">Email Outbox is empty.</p>
              <p className="mt-1.5 text-xs text-zinc-400">
                Every form submission automatically generates both an internal Owner Alert
                email and a branded Prospect Confirmation email right here.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="divide-y divide-white/10 rounded-lg border border-white/12 bg-[#0f1115] lg:col-span-5">
                {emails.map((email) => {
                  const active = activeEmail?.id === email.id;
                  return (
                    <button
                      key={email.id}
                      type="button"
                      onClick={() => setSelectedEmailId(email.id)}
                      className={`block w-full cursor-pointer p-4 text-left transition-colors ${
                        active ? "bg-white/[0.07]" : "hover:bg-white/[0.03]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        <span>
                          {email.kind === "owner_alert" ? "Owner Alert" : "Auto-Reply"}
                        </span>
                        <span
                          className={
                            email.deliveryMode === "resend_sent"
                              ? "text-emerald-400"
                              : email.deliveryMode === "resend_failed"
                              ? "text-rose-400"
                              : "text-zinc-400"
                          }
                        >
                          {email.deliveryMode === "resend_sent"
                            ? "Sent"
                            : email.deliveryMode === "resend_failed"
                            ? "Failed"
                            : "Queued"}
                        </span>
                      </div>
                      <p className="mt-1.5 truncate text-sm font-medium text-white">
                        {email.subject}
                      </p>
                      <p className="mt-1 truncate text-xs text-zinc-400">To: {email.to}</p>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-lg border border-white/12 bg-[#0f1115] p-5 lg:col-span-7">
                {activeEmail && (
                  <>
                    <div className="border-b border-white/10 pb-4 text-xs text-zinc-400">
                      <p className="text-sm font-semibold text-white">{activeEmail.subject}</p>
                      <p className="mt-1.5 font-mono">
                        From: {activeEmail.from} · To: {activeEmail.to}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-zinc-500">
                        Ref: {activeEmail.referenceId} ·{" "}
                        {new Date(activeEmail.sentAt).toLocaleString()}
                      </p>
                    </div>
                    <iframe
                      title={activeEmail.subject}
                      srcDoc={activeEmail.htmlBody}
                      sandbox=""
                      className="mt-4 h-[460px] w-full rounded border border-white/10 bg-[#f4f4f1]"
                    />
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB: BLOG CMS */}
      {tab === "blog" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handlePublishPost}
            className="space-y-4 rounded-lg border border-white/12 bg-[#0f1115] p-6 lg:col-span-5"
          >
            <h2 className="text-base font-semibold text-white">Publish new article</h2>
            <div>
              <label htmlFor="cms-post-title" className="block text-xs font-medium text-zinc-300">
                Title
              </label>
              <input
                id="cms-post-title"
                required
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                placeholder="Evaluating indirect prompt injection in RAG"
                className="mt-1.5 h-10 w-full rounded-md border border-white/15 bg-[#090a0c] px-3 text-sm text-white placeholder:text-zinc-500 focus:border-slate-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-zinc-300">Category</label>
                <div className="mt-1.5">
                  <SelectMenu
                    value={postCategory}
                    onChange={(v) => setPostCategory(v as BlogPost["category"])}
                    options={["Research", "Product", "Engineering"]}
                    ariaLabel="Article category"
                    heightClass="h-10"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="cms-post-author" className="block text-xs font-medium text-zinc-300">
                  Author
                </label>
                <input
                  id="cms-post-author"
                  value={postAuthor}
                  onChange={(e) => setPostAuthor(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-md border border-white/15 bg-[#090a0c] px-3 text-sm text-white focus:border-slate-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="cms-post-excerpt" className="block text-xs font-medium text-zinc-300">
                Summary excerpt
              </label>
              <textarea
                id="cms-post-excerpt"
                required
                rows={2}
                value={postExcerpt}
                onChange={(e) => setPostExcerpt(e.target.value)}
                className="mt-1.5 w-full resize-none rounded-md border border-white/15 bg-[#090a0c] p-3 text-sm text-white focus:border-slate-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="cms-post-body" className="block text-xs font-medium text-zinc-300">
                Body (blank line between paragraphs)
              </label>
              <textarea
                id="cms-post-body"
                required
                rows={5}
                value={postBody}
                onChange={(e) => setPostBody(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-white/15 bg-[#090a0c] p-3 text-sm text-white focus:border-slate-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={savingPost}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-md bg-white px-4 py-2.5 text-sm font-medium text-[#090a0c] transition-colors hover:bg-zinc-200 disabled:opacity-60"
            >
              <Plus className="h-4 w-4" />
              <span>{savingPost ? "Publishing..." : "Publish article"}</span>
            </button>
          </form>

          <div className="divide-y divide-white/10 rounded-lg border border-white/12 bg-[#0f1115] lg:col-span-7">
            {(data?.posts ?? []).map((post) => (
              <article
                key={post.slug}
                className="flex items-start justify-between gap-4 p-5"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    {post.category} · {post.date} · {post.readTime}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-1 block text-base font-semibold text-white hover:underline"
                  >
                    {post.title}
                  </Link>
                  <p className="mt-1 text-xs text-zinc-400">{post.excerpt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deletePost(post.slug)}
                  aria-label={`Delete ${post.title}`}
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded border border-white/12 text-zinc-400 transition-colors hover:border-rose-400/50 hover:text-rose-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* TAB: CAREERS CMS */}
      {tab === "careers" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleCreateRole}
            className="space-y-4 rounded-lg border border-white/12 bg-[#0f1115] p-6 lg:col-span-5"
          >
            <h2 className="text-base font-semibold text-white">Add open position</h2>
            <div>
              <label htmlFor="cms-role-title" className="block text-xs font-medium text-zinc-300">
                Role title
              </label>
              <input
                id="cms-role-title"
                required
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                placeholder="Staff AI Security Researcher"
                className="mt-1.5 h-10 w-full rounded-md border border-white/15 bg-[#090a0c] px-3 text-sm text-white placeholder:text-zinc-500 focus:border-slate-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-xs font-medium text-zinc-300">Dept</label>
                <div className="mt-1.5">
                  <SelectMenu
                    value={roleDept}
                    onChange={(v) => setRoleDept(v as CareerRole["department"])}
                    options={DEPT_OPTIONS}
                    ariaLabel="Role department"
                    heightClass="h-10"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-300">Location</label>
                <div className="mt-1.5">
                  <SelectMenu
                    value={roleLoc}
                    onChange={(v) => setRoleLoc(v as CareerRole["location"])}
                    options={LOC_OPTIONS}
                    ariaLabel="Role location"
                    heightClass="h-10"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-300">Type</label>
                <div className="mt-1.5">
                  <SelectMenu
                    value={roleType}
                    onChange={(v) => setRoleType(v as CareerRole["type"])}
                    options={TYPE_OPTIONS}
                    ariaLabel="Role type"
                    heightClass="h-10"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="cms-role-summary" className="block text-xs font-medium text-zinc-300">
                Summary
              </label>
              <textarea
                id="cms-role-summary"
                required
                rows={3}
                value={roleSummary}
                onChange={(e) => setRoleSummary(e.target.value)}
                className="mt-1.5 w-full resize-none rounded-md border border-white/15 bg-[#090a0c] p-3 text-sm text-white focus:border-slate-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={savingRole}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-md bg-white px-4 py-2.5 text-sm font-medium text-[#090a0c] transition-colors hover:bg-zinc-200 disabled:opacity-60"
            >
              <Plus className="h-4 w-4" />
              <span>{savingRole ? "Saving..." : "Publish role"}</span>
            </button>
          </form>

          <div className="rounded-lg border border-white/12 bg-[#0f1115] lg:col-span-7">
            {(data?.roles ?? []).length === 0 ? (
              <div className="p-10 text-center">
                <p className="text-sm font-medium text-white">No active open positions.</p>
                <p className="mt-1.5 text-xs text-zinc-400">
                  Roles published here appear immediately on{" "}
                  <Link href="/careers" className="text-white underline underline-offset-2">
                    /careers
                  </Link>
                  .
                </p>
              </div>
            ) : (
              <div className="divide-y divide-white/10">
                {(data?.roles ?? []).map((role) => (
                  <article
                    key={role.id}
                    className="flex items-start justify-between gap-4 p-5"
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        {role.department} · {role.location} · {role.type}
                      </p>
                      <h3 className="mt-1 text-base font-semibold text-white">
                        {role.title}
                      </h3>
                      <p className="mt-1 text-xs text-zinc-400">{role.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteRole(role.id)}
                      aria-label={`Delete ${role.title}`}
                      className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded border border-white/12 text-zinc-400 transition-colors hover:border-rose-400/50 hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB: SECURITY AUDIT LOG */}
      {tab === "audit" && (
        <div className="overflow-hidden rounded-sm border border-white/12 bg-[#0f0f11]">
          {auditEvents.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-sm font-medium text-white">No security events logged yet.</p>
              <p className="mt-1.5 text-xs text-zinc-400">
                Submissions, rate-limit events, honeypot blocks, sign-ins, and CMS changes are
                recorded in <code className="font-mono">data/audit.log</code> with hashed IPs.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    <th className="px-5 py-3 font-medium">Timestamp</th>
                    <th className="px-4 py-3 font-medium">Event</th>
                    <th className="px-4 py-3 font-medium">Target</th>
                    <th className="px-4 py-3 font-medium">IP Hash</th>
                    <th className="px-5 py-3 font-medium">Detail</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/8 font-mono">
                  {auditEvents.map((ev, i) => (
                    <tr key={`${ev.ts}-${i}`} className="hover:bg-white/[0.02]">
                      <td className="px-5 py-3 text-zinc-400">
                        {new Date(ev.ts).toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-white">{ev.event}</td>
                      <td className="px-4 py-3 text-zinc-300">{ev.target || "—"}</td>
                      <td className="px-4 py-3 text-zinc-500">{ev.ipHash}</td>
                      <td className="px-5 py-3 text-zinc-400">{ev.detail || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
