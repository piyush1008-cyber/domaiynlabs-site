import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  REPORT_CHECKLIST,
  VALUE_PILLARS,
} from "@/lib/bayora-data";
import { EXECUTIVE_FAQS } from "@/lib/executive-data";
import { SITE } from "@/lib/site-config";
import { NeuralWaveCanvas } from "@/components/neural-wave-canvas";
import { SecurityLayers } from "@/components/security-layers";
import { KoalaQuickstart } from "@/components/koala-quickstart";
import { FaqAccordion } from "@/components/faq-accordion";
import { ExploreReportButton, RequestBriefingButton } from "@/components/home-cta";

export default function HomePage() {
  return (
    <>
      {/* HERO — Quiet, spacious, institutional authority */}
      <section
        id="domaiyn"
        className="relative overflow-hidden bg-[#0a0a0b]"
      >
        <NeuralWaveCanvas />
        <div className="relative z-10 mx-auto max-w-[1200px] px-6 pb-24 pt-24 sm:px-10 sm:pb-32 sm:pt-36">
          <div className="max-w-3xl">
            <h1 className="text-[clamp(2.75rem,6vw,4.9rem)] font-medium leading-[1.04] tracking-[-0.035em] text-white">
              Infrastructure for trustworthy AI.
            </h1>

            <p className="mt-7 max-w-xl text-[17px] leading-[1.6] text-[#a5a5ae] sm:text-[18px]">
              Independent security testing and verifiable assurance for organizations
              deploying AI systems into production.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <RequestBriefingButton label="Request briefing" variant="primary" />
              <ExploreReportButton label="View sample report" variant="dark" />
            </div>
          </div>

          {/* Quiet inline product directory — zero card boxes */}
          <div className="mt-28 grid gap-8 border-t border-white/12 pt-8 sm:grid-cols-2 sm:gap-16">
            <Link href="#bayora" className="group block max-w-sm">
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-medium text-white">Bayora</span>
                <ArrowUpRight className="h-4 w-4 text-[#7c7c85] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </div>
              <p className="mt-2 text-[14px] leading-relaxed text-[#8d8d96]">
                Enterprise AI assurance, adversarial red-teaming, and review-ready compliance evidence.
              </p>
            </Link>

            <Link href="#koala" className="group block max-w-sm">
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-medium text-white">Koala</span>
                <ArrowUpRight className="h-4 w-4 text-[#7c7c85] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </div>
              <p className="mt-2 text-[14px] leading-relaxed text-[#8d8d96]">
                Open-source AI security tooling for engineers and independent researchers.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* BAYORA — Pure white editorial contrast, zero box soup */}
      <section
        id="bayora"
        className="bg-white py-28 text-[#111112] sm:py-36"
        aria-labelledby="bayora-heading"
      >
        <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#5c5c63]">Bayora</p>
              <h2
                id="bayora-heading"
                className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#111112]"
              >
                Don’t ask if your AI is safe. Prove it.
              </h2>
              <p className="mt-6 max-w-md text-[15.5px] leading-[1.65] text-[#5c5c63]">
                Bayora replaces ad-hoc spot checks with structured adversarial testing,
                verified guardrails, and documentation security teams can stand behind.
              </p>
              <div className="mt-9">
                <RequestBriefingButton
                  label="Schedule an overview"
                  variant="dark"
                  scope="Executive walkthrough of Bayora AI assurance."
                />
              </div>
            </div>

            <div className="divide-y divide-[#111112]/12 border-t border-[#111112]/12 lg:col-span-7 lg:border-t-0">
              {VALUE_PILLARS.map((pillar, idx) => (
                <article
                  key={pillar.number}
                  className={`grid gap-3 py-7 sm:grid-cols-12 sm:items-baseline ${
                    idx === 0 ? "lg:pt-0" : ""
                  }`}
                >
                  <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[#111112] sm:col-span-5">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#5c5c63] sm:col-span-7">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ARCHITECTURE — Dark monochrome chip + calm layer list */}
      <SecurityLayers />

      {/* EVIDENCE — One iconic editorial assurance document on warm stone */}
      <section
        id="evidence"
        className="bg-[#f6f6f4] py-28 text-[#111112] sm:py-36"
        aria-labelledby="evidence-heading"
      >
        <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-[13px] font-medium text-[#5c5c63]">Assurance Report</p>
              <h2
                id="evidence-heading"
                className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#111112]"
              >
                Security, documented for review.
              </h2>
            </div>
            <ExploreReportButton
              label="Open interactive report"
              variant="light"
            />
          </div>

          <article className="mt-14 bg-white p-8 shadow-[0_1px_3px_rgba(0,0,0,0.04),0_20px_50px_rgba(0,0,0,0.05)] sm:p-14">
            <div className="flex flex-col justify-between gap-4 border-b border-[#111112]/12 pb-6 sm:flex-row sm:items-center">
              <span className="text-[13px] font-semibold tracking-[0.22em] text-[#111112]">
                BAYORA
              </span>
              <span className="font-mono text-[11.5px] uppercase tracking-wider text-[#5c5c63]">
                Assessment 001 &middot; Illustrative Report
              </span>
            </div>

            <div className="mt-10 grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h3 className="font-serif text-[44px] leading-[1.04] tracking-[-0.02em] text-[#111112] sm:text-[52px]">
                  AI security assurance report.
                </h3>
                <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-[#5c5c63]">
                  A defined scope, reproducible test suite, and reviewable record for
                  security, legal, and compliance stakeholders.
                </p>

                <dl className="mt-10 space-y-4 border-t border-[#111112]/10 pt-6 text-[13.5px]">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5c5c63]">Model</dt>
                    <dd className="font-medium text-[#111112]">Enterprise AI 4.2.1</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5c5c63]">Scope</dt>
                    <dd className="text-right font-medium text-[#111112]">
                      6 attack vectors &middot; LLM &amp; RAG
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5c5c63]">Tests executed</dt>
                    <dd className="font-mono font-medium tabular-nums text-[#111112]">
                      12,842
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5c5c63]">Status</dt>
                    <dd className="font-medium text-emerald-800">Verified</dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-7 lg:border-l lg:border-[#111112]/10 lg:pl-12">
                <ul className="divide-y divide-[#111112]/10">
                  {REPORT_CHECKLIST.map((row) => (
                    <li
                      key={row.number}
                      className="flex items-center justify-between gap-4 py-4 text-[14.5px]"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[12px] text-zinc-400">
                          {row.number}
                        </span>
                        <span className="font-medium text-[#111112]">{row.label}</span>
                      </span>
                      <span className="text-[13px] text-[#5c5c63]">{row.after}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-8 border-t border-[#111112]/10 pt-5 text-[12.5px] text-[#7c7c85]">
                  Demonstration record only. Open the interactive report above to inspect
                  before/after attack traces, the compliance matrix, or export PDF/JSON.
                </p>
              </div>
            </div>
          </article>

          <p className="mt-8 text-center text-[13px] tracking-wide text-[#5c5c63]">
            Aligned with OWASP LLM Top 10 &middot; NIST AI RMF &middot; EU AI Act &middot; ISO/IEC 42001
          </p>
        </div>
      </section>

      {/* KOALA — Clean pure-white engineering split */}
      <section
        id="koala"
        className="bg-white py-28 text-[#111112] sm:py-36"
        aria-labelledby="koala-heading"
      >
        <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[13px] font-medium text-[#5c5c63]">Open Source</p>
            <h2
              id="koala-heading"
              className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#111112]"
            >
              Koala. Open security tooling for every team.
            </h2>
            <p className="mt-5 max-w-md text-[15.5px] leading-[1.65] text-[#5c5c63]">
              Trustworthy AI should not require an enterprise contract. Koala is available
              on GitHub for developers and researchers evaluating model safety directly.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href={SITE.githubKoala}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#111112] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-zinc-800"
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/blog/introducing-koala-open-source-ai-security"
                className="text-[14px] font-medium text-[#111112] underline decoration-black/25 underline-offset-4 transition-colors hover:decoration-black"
              >
                Read the release note
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <KoalaQuickstart />
          </div>
        </div>
      </section>

      {/* FAQ — Quiet hairline list, zero boxes */}
      <section
        id="faq"
        className="bg-[#f6f6f4] py-24 text-[#111112] sm:py-32"
        aria-labelledby="faq-heading"
      >
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[13px] font-medium text-[#5c5c63]">Questions</p>
            <h2
              id="faq-heading"
              className="mt-3 text-3xl font-medium tracking-[-0.025em] text-[#111112]"
            >
              Common review details.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={EXECUTIVE_FAQS} />
          </div>
        </div>
      </section>

      {/* QUIET CLOSING CTA */}
      <section className="bg-[#0a0a0b] py-24 text-white sm:py-28">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 px-6 sm:px-10 md:flex-row md:items-end">
          <h2 className="max-w-xl text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.03em] text-white">
            Build with Koala. Scale with Bayora.
          </h2>
          <div className="flex flex-wrap gap-3">
            <a
              href={SITE.githubKoala}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-white/10"
            >
              <span>Explore Koala</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <RequestBriefingButton label="Request access" variant="primary" />
          </div>
        </div>
      </section>
    </>
  );
}
