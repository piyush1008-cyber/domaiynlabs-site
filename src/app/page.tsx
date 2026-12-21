import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, CheckCircle2, GitBranch, ShieldCheck } from "lucide-react";
import {
  ADOPTION_STEPS,
  FRAMEWORKS,
  REPORT_CHECKLIST,
  VALUE_PILLARS,
} from "@/lib/bayora-data";
import { EXECUTIVE_FAQS, FRAMEWORK_MATRIX } from "@/lib/executive-data";
import { SITE } from "@/lib/site-config";
import { NeuralWaveCanvas } from "@/components/neural-wave-canvas";
import { SecurityLayers } from "@/components/security-layers";
import { KoalaQuickstart } from "@/components/koala-quickstart";
import { FaqAccordion } from "@/components/faq-accordion";
import { ExploreReportButton, RequestBriefingButton } from "@/components/home-cta";

export default function HomePage() {
  return (
    <>
      {/* HERO — Immediate authority, visible H1, navigation, dual CTAs */}
      <section
        id="domaiyn"
        className="relative overflow-hidden border-b border-white/10 bg-[#090a0c]"
      >
        <NeuralWaveCanvas />
        <div className="relative z-10 mx-auto max-w-7xl px-5 pb-24 pt-24 sm:px-8 sm:pb-32 sm:pt-32">
          <div className="max-w-4xl">
            <p className="inline-flex items-center gap-2.5 border border-white/15 bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-200" aria-hidden="true" />
              <span>DomAiynLabs · AI Security &amp; Assurance Infrastructure</span>
            </p>

            <h1 className="mt-7 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-6xl lg:text-[68px]">
              Infrastructure for trustworthy AI.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Before an AI system enters production, security, compliance, and leadership need
              evidence—not assumptions. DomAiynLabs delivers <strong className="font-medium text-white">Bayora</strong> for
              enterprise AI assurance and <strong className="font-medium text-white">Koala</strong> for
              open-source security testing.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <RequestBriefingButton label="Request enterprise briefing" variant="primary" />
              <Link
                href="#evidence"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 bg-transparent px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:bg-white/8"
              >
                <span>View sample assurance report</span>
                <ArrowDownRight className="h-4 w-4 text-zinc-400" />
              </Link>
            </div>
          </div>

          {/* Structured Executive Product Matrix */}
          <div className="mt-20 grid gap-px overflow-hidden rounded-lg border border-white/12 bg-white/12 md:grid-cols-2">
            <Link
              href="#bayora"
              className="group bg-[#0c0e12] p-7 transition-colors hover:bg-[#11141a] sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                  Enterprise Platform
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white">
                Bayora
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
                Isolated red-team sandboxes, guardrail verification, policy scoring, and
                framework-mapped audit evidence for enterprise AI deployments.
              </p>
            </Link>

            <Link
              href="#koala"
              className="group bg-[#0c0e12] p-7 transition-colors hover:bg-[#11141a] sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                  Open Source · GitHub
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white">
                Koala
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
                Open-source AI security tooling built so engineering teams and researchers
                can inspect models for vulnerabilities without enterprise gates.
              </p>
            </Link>
          </div>

          {/* Formal Executive Metrics Strip */}
          <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 lg:grid-cols-4">
            <div className="bg-[#090a0c] px-5 py-4 sm:px-6">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                Defense Layers
              </dt>
              <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-white">
                06
              </dd>
            </div>
            <div className="bg-[#090a0c] px-5 py-4 sm:px-6">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                Illustrative Probes
              </dt>
              <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-white">
                12,842
              </dd>
            </div>
            <div className="bg-[#090a0c] px-5 py-4 sm:px-6">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                Mapped Frameworks
              </dt>
              <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-white">
                04
              </dd>
            </div>
            <div className="bg-[#090a0c] px-5 py-4 sm:px-6">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                Assessment Isolation
              </dt>
              <dd className="mt-1 font-mono text-lg font-medium text-white">
                Sandbox-first
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* BAYORA OVERVIEW */}
      <section
        id="bayora"
        className="bg-[#0b0c10] py-24 sm:py-28"
        aria-labelledby="bayora-heading"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                Flagship Enterprise Platform
              </p>
              <h2
                id="bayora-heading"
                className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl"
              >
                Don’t ask if your AI is safe. Prove it.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Attack it. Measure it. Harden it. Document it. Bayora turns adversarial testing
                into structured, repeatable evidence that satisfies security engineering,
                compliance, and procurement reviews.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <RequestBriefingButton
                  label="Meet your assurance platform"
                  variant="primary"
                  scope="Interested in an executive walkthrough of Bayora."
                />
              </div>
            </div>

            <div className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2 lg:col-span-7">
              {VALUE_PILLARS.map((pillar) => (
                <article key={pillar.number} className="bg-[#0f1115] p-6 sm:p-7">
                  <p className="font-mono text-xs text-zinc-500">{pillar.number}</p>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE 6-LAYER ARCHITECTURE */}
      <SecurityLayers />

      {/* EDITORIAL ASSURANCE REPORT (Light Surface Contrast Chapter) */}
      <section
        id="evidence"
        className="paper-surface border-y border-black/10 py-24 sm:py-32"
        aria-labelledby="evidence-heading"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                02 / Documented Assurance
              </p>
              <h2
                id="evidence-heading"
                className="mt-4 text-3xl font-semibold tracking-tight text-[#111317] sm:text-5xl"
              >
                Security should be more than a claim.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base">
                Every Bayora assessment produces a reviewer-ready record tying adversarial test
                executions, remediation diffs, and residual risks to concrete governance controls.
              </p>
            </div>
            <div className="shrink-0">
              <ExploreReportButton label="Inspect sample report & traces" variant="light" />
            </div>
          </div>

          {/* Complete Institutional Assurance Report Artifact (All fields populated!) */}
          <article className="mt-12 overflow-hidden rounded-lg border border-black/15 bg-[#fbfbfa] shadow-[0_12px_40px_rgba(0,0,0,0.06)]">
            {/* Report Header Bar */}
            <div className="flex flex-col justify-between gap-4 border-b border-black/10 px-6 py-5 sm:flex-row sm:items-center sm:px-10">
              <div className="flex items-center gap-3">
                <span className="font-semibold tracking-[0.22em] text-[#111317]">
                  BAYORA
                </span>
                <span className="h-3.5 w-px bg-black/20" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Assessment / 001
                </span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                <span>AI Assurance by {SITE.name}</span>
                <span className="rounded border border-black/15 bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-700">
                  Illustrative
                </span>
              </div>
            </div>

            {/* Report Body */}
            <div className="grid gap-10 px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-12">
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <h3 className="font-serif text-4xl leading-[1.08] tracking-tight text-[#111317] sm:text-5xl">
                    AI security assurance report.
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                    A defined scope. A rigorous assessment. Reviewable evidence for every
                    deployment decision.
                  </p>

                  {/* Metadata Grid — MODEL, VERSION, and SCOPE all populated */}
                  <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-black/10 pt-6">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                        Model
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#111317]">
                        Enterprise AI
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                        Version
                      </dt>
                      <dd className="mt-1 font-mono text-sm font-medium text-[#111317]">
                        4.2.1
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                        Scope
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#111317]">
                        6 Attack Vectors · LLM, RAG &amp; Policy Boundaries
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Key Metrics Summary */}
                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-black/10 pt-6">
                  <div>
                    <p className="font-mono text-xl font-medium tracking-tight text-[#111317] sm:text-2xl">
                      12,842
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-500">Tests executed</p>
                  </div>
                  <div>
                    <p className="font-mono text-xl font-medium tracking-tight text-[#111317] sm:text-2xl">
                      06
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-500">Attack categories</p>
                  </div>
                  <div>
                    <p className="font-mono text-xl font-medium tracking-tight text-[#111317] sm:text-2xl">
                      0 / 3
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-500">Critical / high open</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 lg:border-l lg:border-black/10 lg:pl-10">
                <div className="flex items-center justify-between border-b border-black/10 pb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  <span>Security Tests</span>
                  <span>Verification State</span>
                </div>

                <ul className="divide-y divide-black/10">
                  {REPORT_CHECKLIST.map((row) => (
                    <li
                      key={row.number}
                      className="flex items-center justify-between gap-4 py-3.5 text-sm"
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs text-zinc-400">{row.number}</span>
                        <span className="font-medium text-[#111317]">{row.label}</span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">{row.after}</span>
                        <span className="sm:hidden">Verified</span>
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-col justify-between gap-4 rounded-md border border-black/12 bg-zinc-100/80 px-5 py-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                      Assessment Status
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#111317]">
                      VERIFIED · Evidence package prepared
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#111317]">
                    <ShieldCheck className="h-4 w-4 text-emerald-700" />
                    <span>Tested · Verified · Assured</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Report Footer Bar */}
            <div className="flex flex-col justify-between gap-2 border-t border-black/10 bg-zinc-100/60 px-6 py-3.5 font-mono text-[11px] text-zinc-500 sm:flex-row sm:items-center sm:px-10">
              <span>Demonstration record only. Not a live assessment or certification.</span>
              <span>{SITE.name} / BAYORA · 01 / 01</span>
            </div>
          </article>

          {/* Framework Alignment Strip */}
          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-black/12 bg-black/12 sm:grid-cols-2 lg:grid-cols-4">
            {FRAMEWORKS.map((fw) => (
              <div key={fw.code} className="bg-[#fbfbfa] p-5">
                <p className="font-mono text-xs font-semibold text-[#111317]">{fw.code}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{fw.note}</p>
              </div>
            ))}
          </div>

          {/* Institutional Control-to-Framework Matrix Table */}
          <div className="mt-8 overflow-hidden rounded-lg border border-black/12 bg-[#fbfbfa]">
            <div className="flex flex-col justify-between gap-2 border-b border-black/10 px-6 py-4 sm:flex-row sm:items-center">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#111317]">
                Control-to-Framework Coverage Matrix (Illustrative)
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                6 Layers × 4 Governance References
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-black/10 bg-zinc-100/70 font-mono text-[10px] uppercase tracking-wider text-zinc-600">
                    <th className="px-6 py-3 font-semibold">Bayora Layer</th>
                    <th className="px-4 py-3 font-semibold">OWASP LLM Top 10</th>
                    <th className="px-4 py-3 font-semibold">NIST AI RMF</th>
                    <th className="px-4 py-3 font-semibold">EU AI Act</th>
                    <th className="px-6 py-3 font-semibold">ISO/IEC 42001</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/8">
                  {FRAMEWORK_MATRIX.map((row) => (
                    <tr key={row.layer} className="hover:bg-zinc-50">
                      <td className="px-6 py-3.5 font-mono font-medium text-[#111317]">
                        {row.layer}
                      </td>
                      <td className="px-4 py-3.5 text-zinc-700">{row.owasp}</td>
                      <td className="px-4 py-3.5 font-mono text-zinc-700">{row.nist}</td>
                      <td className="px-4 py-3.5 text-zinc-700">{row.euAiAct}</td>
                      <td className="px-6 py-3.5 font-mono text-zinc-700">{row.iso42001}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FROM ASSURANCE TO ADOPTION */}
      <section className="border-b border-white/10 bg-[#090a0c] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              03 / From Assurance to Adoption
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Evidence that moves deployment forward.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              When risk is measurable, security, legal, and engineering teams move from
              prolonged review stalls to confident production scale.
            </p>
          </div>

          <ol className="mt-14 grid gap-px overflow-hidden rounded-lg border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-5">
            {ADOPTION_STEPS.map((step) => (
              <li key={step.number} className="bg-[#0f1115] p-6">
                <p className="font-mono text-xs text-zinc-500">{step.number}</p>
                <h3 className="mt-5 text-base font-semibold tracking-tight text-white">
                  {step.label}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* KOALA OPEN SOURCE — Serious Developer Workbench (no mascot/cartoon aesthetic) */}
      <section
        id="koala"
        className="paper-surface border-b border-black/10 py-24 sm:py-28"
        aria-labelledby="koala-heading"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                04 / {SITE.name} Open Source
              </p>
              <h2
                id="koala-heading"
                className="mt-4 text-3xl font-semibold tracking-tight text-[#111317] sm:text-5xl"
              >
                Koala. Open-source AI security for every engineering team.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base">
                Trustworthy AI shouldn’t be limited to large enterprises. Koala provides
                transparent, inspectable security tooling on GitHub so researchers and
                product teams can evaluate model resilience from day one.
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-black/10 pt-6 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    Distribution
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#111317]">Open Source</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    Repository
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#111317]">DomAiynLabs/KOALA</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    Upgrade Path
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#111317]">Bayora Enterprise</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={SITE.githubKoala}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#111317] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
                >
                  <GitBranch className="h-4 w-4" />
                  <span>Explore Koala on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href="/blog/introducing-koala-open-source-ai-security"
                  className="inline-flex items-center gap-1.5 rounded-md border border-black/20 px-4 py-2.5 text-sm font-medium text-[#111317] transition-colors hover:bg-black/5"
                >
                  <span>Read architecture note</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <KoalaQuickstart />
            </div>
          </div>
        </div>
      </section>

      {/* EXECUTIVE FAQ */}
      <section
        id="faq"
        className="border-b border-white/10 bg-[#090a0c] py-24 sm:py-28"
        aria-labelledby="faq-heading"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              05 / Due Diligence
            </p>
            <h2
              id="faq-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Frequently asked by security &amp; review teams.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Key operational details on sandbox isolation, framework alignment, and
              engagement scoping.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={EXECUTIVE_FAQS} />
          </div>
        </div>
      </section>

      {/* FINAL EXECUTIVE CTA */}
      <section className="bg-[#0f1115] py-20 sm:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              Two Products. One Company. {SITE.name}.
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Build with Koala. Scale with Bayora.
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE.githubKoala}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <span>Explore Koala</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <RequestBriefingButton
              label="Request Bayora enterprise access"
              variant="primary"
            />
          </div>
        </div>
      </section>
    </>
  );
}
