"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail, X } from "lucide-react";
import { SITE } from "@/lib/site-config";
import { SelectMenu } from "./select-menu";
import { useSiteModals } from "./site-provider";

interface AccessModalProps {
  open: boolean;
  initialScope?: string;
  onClose: () => void;
}

interface FieldErrors {
  name?: string;
  email?: string;
  company?: string;
  scope?: string;
}

export function AccessModal({ open, initialScope = "", onClose }: AccessModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [modelType, setModelType] = useState("LLM / RAG application");
  const [scope, setScope] = useState(initialScope);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [emailMode, setEmailMode] = useState<"local_outbox" | "live_resend">("local_outbox");
  const [serverError, setServerError] = useState<string | null>(null);
  const { showToast } = useSiteModals();

  useEffect(() => {
    if (open) {
      setScope(initialScope);
      setErrors({});
      setServerError(null);
      setSubmittedRef(null);
    }
  }, [open, initialScope]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const validate = () => {
    const next: FieldErrors = {};
    if (name.trim().length < 2) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid work email address.";
    }
    if (company.trim().length < 2) next.company = "Please enter your organization name.";
    if (scope.trim().length < 10) {
      next.scope = "Share a brief note on your model or security priorities (10+ characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent(
    `Bayora Enterprise Access — ${company.trim() || "New Inquiry"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nWork email: ${email}\nCompany: ${company}\nSystem type: ${modelType}\n\nAssessment priorities:\n${scope}`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "enterprise_access",
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          modelType,
          scope: scope.trim(),
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || "Unable to submit request. Please try again.");
      } else {
        setSubmittedRef(data.referenceId || "BAY-REQ");
        setEmailMode(data.emailMode === "live_resend" ? "live_resend" : "local_outbox");
        showToast(`Briefing request logged (${data.referenceId})`);
      }
    } catch {
      setServerError("Network error while sending request. You can also email us directly below.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="access-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-lg border border-white/15 bg-[#0f1115] p-6 text-zinc-100 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-white/10 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {submittedRef ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
              Request received · {submittedRef}
            </p>
            <h2
              id="access-modal-title"
              className="mt-2 text-2xl font-semibold tracking-tight text-white"
            >
              We’ll follow up shortly.
            </h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              Thank you, {name}. Your request for <strong className="text-zinc-200">{company}</strong>{" "}
              is saved and automated emails have been{" "}
              {emailMode === "live_resend"
                ? "dispatched via Resend."
                : "queued in the local Email Outbox."}
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              {emailMode === "local_outbox" ? (
                <Link
                  href="/admin"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-white/20 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/10"
                >
                  <Mail className="h-4 w-4" />
                  <span>Inspect in Console</span>
                </Link>
              ) : (
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-white/20 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/10"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send copy via email</span>
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex cursor-pointer items-center justify-center rounded-md bg-white px-5 py-2.5 text-sm font-medium text-[#090a0c] transition-colors hover:bg-zinc-200"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              Bayora / Enterprise Briefing
            </p>
            <h2
              id="access-modal-title"
              className="mt-2 text-2xl font-semibold tracking-tight text-white"
            >
              Start with evidence.
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              Tell us about the AI system you’re deploying and the assurance you need.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="access-website">Website</label>
                <input
                  id="access-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="access-name" className="block text-xs font-medium text-zinc-300">
                    Your name
                  </label>
                  <input
                    id="access-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Full name"
                    aria-invalid={Boolean(errors.name)}
                    className={`mt-1.5 w-full rounded-xl border bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-violet-400 focus:outline-none ${
                      errors.name ? "border-rose-400/70" : "border-white/15"
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-300">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="access-email" className="block text-xs font-medium text-zinc-300">
                    Work email
                  </label>
                  <input
                    id="access-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-1.5 w-full rounded-xl border bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-violet-400 focus:outline-none ${
                      errors.email ? "border-rose-400/70" : "border-white/15"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-300">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="access-company" className="block text-xs font-medium text-zinc-300">
                    Company
                  </label>
                  <input
                    id="access-company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => {
                      setCompany(e.target.value);
                      if (errors.company) setErrors((p) => ({ ...p, company: undefined }));
                    }}
                    placeholder="Organization name"
                    aria-invalid={Boolean(errors.company)}
                    className={`mt-1.5 w-full rounded-xl border bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-violet-400 focus:outline-none ${
                      errors.company ? "border-rose-400/70" : "border-white/15"
                    }`}
                  />
                  {errors.company && (
                    <p className="mt-1 text-xs text-rose-300">{errors.company}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="access-system" className="block text-xs font-medium text-zinc-300">
                    System type
                  </label>
                  <div className="mt-1.5">
                    <SelectMenu
                      id="access-system"
                      value={modelType}
                      onChange={setModelType}
                      ariaLabel="System type"
                      heightClass="h-[42px]"
                      options={[
                        "LLM / RAG application",
                        "Autonomous AI agent",
                        "Fine-tuned foundation model",
                        "Multimodal AI system",
                      ]}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="access-scope" className="block text-xs font-medium text-zinc-300">
                  What are you looking to assess?
                </label>
                <textarea
                  id="access-scope"
                  rows={3}
                  value={scope}
                  onChange={(e) => {
                    setScope(e.target.value);
                    if (errors.scope) setErrors((p) => ({ ...p, scope: undefined }));
                  }}
                  placeholder="Your model, use case, timeline, and compliance priorities"
                  aria-invalid={Boolean(errors.scope)}
                  className={`mt-1.5 w-full resize-none rounded-xl border bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-violet-400 focus:outline-none ${
                    errors.scope ? "border-rose-400/70" : "border-white/15"
                  }`}
                />
                {errors.scope && (
                  <p className="mt-1 text-xs text-rose-300">{errors.scope}</p>
                )}
              </div>

              {serverError && (
                <p className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-200">
                  {serverError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#090a0c] transition-colors hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{submitting ? "Submitting request..." : "Request enterprise access"}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <p className="text-center text-xs text-zinc-400">
                Response within 1 business day · NDA available · Prefer email?{" "}
                <a
                  href={mailtoHref}
                  className="text-zinc-200 underline underline-offset-2 hover:text-violet-300"
                >
                  {SITE.email}
                </a>
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
