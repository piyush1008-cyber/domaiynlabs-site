"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  Search,
} from "lucide-react";
import {
  DEPARTMENTS,
  JOB_TYPES,
  LOCATIONS,
  OPEN_ROLES,
} from "@/lib/careers-data";
import { SITE } from "@/lib/site-config";

export function CareersBoard() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState<string>("All Departments");
  const [location, setLocation] = useState<string>("All Locations");
  const [jobType, setJobType] = useState<string>("All Types");

  // Talent network form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roleInterest, setRoleInterest] = useState("AI Security Research");
  const [portfolio, setPortfolio] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const filteredRoles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OPEN_ROLES.filter((role) => {
      if (department !== "All Departments" && role.department !== department) return false;
      if (location !== "All Locations" && role.location !== location) return false;
      if (jobType !== "All Types" && role.type !== jobType) return false;
      if (!q) return true;
      return (
        role.title.toLowerCase().includes(q) ||
        role.department.toLowerCase().includes(q) ||
        role.location.toLowerCase().includes(q) ||
        role.summary.toLowerCase().includes(q)
      );
    });
  }, [query, department, location, jobType]);

  const handleTalentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (name.trim().length < 2) {
      setFormError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "talent_network",
          name: name.trim(),
          email: email.trim(),
          roleInterest,
          portfolio: portfolio.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || "Unable to submit right now.");
      } else {
        setSubmittedRef(data.referenceId || "TAL-OK");
      }
    } catch {
      setFormError("Network error. Please email us directly below.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-10">
      {/* Filter Bar — Strictly aligned icons, clean-select (zero double arrows!) */}
      <div className="rounded-lg border border-white/12 bg-[#0f1115] p-4 sm:p-5">
        <div className="grid gap-3 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search roles, departments, locations..."
              aria-label="Search open positions"
              className="h-11 w-full rounded-md border border-white/15 bg-[#090a0c] pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-slate-400 focus:outline-none"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
            <div className="relative">
              <Building2
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
              />
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                aria-label="Department"
                className="clean-select h-11 w-full cursor-pointer rounded-md border border-white/15 bg-[#090a0c] pl-10 pr-9 text-sm text-zinc-100 transition-colors focus:border-slate-400 focus:outline-none"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
              />
            </div>

            <div className="relative">
              <MapPin
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
              />
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                aria-label="Location"
                className="clean-select h-11 w-full cursor-pointer rounded-md border border-white/15 bg-[#090a0c] pl-10 pr-9 text-sm text-zinc-100 transition-colors focus:border-slate-400 focus:outline-none"
              >
                {LOCATIONS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
              />
            </div>

            <div className="relative">
              <Clock
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
              />
              <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
                aria-label="Job Type"
                className="clean-select h-11 w-full cursor-pointer rounded-md border border-white/15 bg-[#090a0c] pl-10 pr-9 text-sm text-zinc-100 transition-colors focus:border-slate-400 focus:outline-none"
              >
                {JOB_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
              />
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-xs text-zinc-400">
          <span className="font-mono">
            {filteredRoles.length}{" "}
            {filteredRoles.length === 1 ? "open position" : "open positions"}
          </span>
          {(query ||
            department !== "All Departments" ||
            location !== "All Locations" ||
            jobType !== "All Types") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setDepartment("All Departments");
                setLocation("All Locations");
                setJobType("All Types");
              }}
              className="cursor-pointer text-zinc-300 underline underline-offset-2 hover:text-white"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Role List or Clean Empty State (Zero stuck skeletons!) */}
      {filteredRoles.length > 0 ? (
        <div className="divide-y divide-white/10 rounded-lg border border-white/12 bg-[#0f1115]">
          {filteredRoles.map((role) => (
            <article
              key={role.id}
              className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center"
            >
              <div>
                <h2 className="text-lg font-semibold text-white">{role.title}</h2>
                <p className="mt-1 text-sm text-zinc-400">{role.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px] text-zinc-400">
                  <span className="rounded border border-white/10 px-2 py-0.5">
                    {role.department}
                  </span>
                  <span className="rounded border border-white/10 px-2 py-0.5">
                    {role.location}
                  </span>
                  <span className="rounded border border-white/10 px-2 py-0.5">
                    {role.type}
                  </span>
                </div>
              </div>
              <a
                href={`mailto:${SITE.email}?subject=${encodeURIComponent(
                  `Application — ${role.title}`
                )}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-white px-4 py-2 text-sm font-medium text-[#090a0c] transition-colors hover:bg-zinc-200"
              >
                <span>Apply</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-white/12 bg-[#0f1115] p-8 sm:p-10">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              No active listings
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white">
              We are always interested in meeting exceptional engineers and researchers.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
              There are no published openings matching your current view. Leave your details
              below to join our talent network for future roles in AI security, red-teaming,
              and systems engineering.
            </p>
          </div>

          {submittedRef ? (
            <div className="mt-8 flex items-center gap-3 rounded-md border border-emerald-400/25 bg-emerald-500/10 p-4 text-sm text-emerald-200">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              <span>
                Registered ({submittedRef}). We’ll reach out when a relevant role opens.
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleTalentSubmit}
              noValidate
              className="mt-8 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2"
            >
              <div>
                <label htmlFor="talent-name" className="block text-xs font-medium text-zinc-300">
                  Full name
                </label>
                <input
                  id="talent-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 h-10 w-full rounded-md border border-white/15 bg-[#090a0c] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-slate-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="talent-email" className="block text-xs font-medium text-zinc-300">
                  Email address
                </label>
                <input
                  id="talent-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="mt-1.5 h-10 w-full rounded-md border border-white/15 bg-[#090a0c] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-slate-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="talent-area" className="block text-xs font-medium text-zinc-300">
                  Primary discipline
                </label>
                <div className="relative mt-1.5">
                  <select
                    id="talent-area"
                    value={roleInterest}
                    onChange={(e) => setRoleInterest(e.target.value)}
                    className="clean-select h-10 w-full cursor-pointer rounded-md border border-white/15 bg-[#090a0c] px-3.5 pr-9 text-sm text-white focus:border-slate-400 focus:outline-none"
                  >
                    <option value="AI Security Research">AI Security Research</option>
                    <option value="Platform & Systems Engineering">
                      Platform &amp; Systems Engineering
                    </option>
                    <option value="Applied ML / Evaluations">Applied ML / Evaluations</option>
                    <option value="Product & Design">Product &amp; Design</option>
                    <option value="Enterprise Security Advisory">
                      Enterprise Security Advisory
                    </option>
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="talent-link" className="block text-xs font-medium text-zinc-300">
                  GitHub, LinkedIn, or portfolio <span className="text-zinc-500">(optional)</span>
                </label>
                <input
                  id="talent-link"
                  type="url"
                  value={portfolio}
                  onChange={(e) => setPortfolio(e.target.value)}
                  placeholder="https://github.com/..."
                  className="mt-1.5 h-10 w-full rounded-md border border-white/15 bg-[#090a0c] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-slate-400 focus:outline-none"
                />
              </div>

              {formError && (
                <p className="text-xs text-rose-300 sm:col-span-2">{formError}</p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1 sm:col-span-2">
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-white"
                >
                  <span>Or write directly to {SITE.email}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-white px-5 py-2.5 text-sm font-medium text-[#090a0c] transition-colors hover:bg-zinc-200 disabled:opacity-60"
                >
                  <span>{submitting ? "Submitting..." : "Join talent network"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
