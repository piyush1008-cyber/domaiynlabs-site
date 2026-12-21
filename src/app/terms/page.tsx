import type { Metadata } from "next";
import { SITE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms governing use of the ${SITE.name} website and illustrative materials.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="bg-gradient-to-b from-[#042116] to-[#02120c] text-zinc-100">
      <article className="mx-auto max-w-3xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
        Governance / Terms
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white">
        Terms of Service
      </h1>
      <p className="mt-3 font-mono text-xs text-zinc-500">
        Last updated: December 2026 · Template starter — review with legal counsel before launch.
      </p>

      <div className="mt-10 space-y-8 border-t border-white/10 pt-8 text-sm leading-relaxed text-zinc-300">
        <section>
          <h2 className="text-lg font-semibold text-white">Illustrative content</h2>
          <p className="mt-2 text-zinc-400">
            Sample assessment reports, attack traces, and downloadable JSON artifacts shown on
            this site are illustrative demonstrations only and do not constitute a live security
            audit, warranty, or regulatory certification.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">Enterprise engagements</h2>
          <p className="mt-2 text-zinc-400">
            Paid Bayora assessments and platform subscriptions are governed by separate
            executed master service agreements and statements of work defining scope,
            authorized targets, and compliance deliverables.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">Open-source licensing</h2>
          <p className="mt-2 text-zinc-400">
            The Koala toolkit is licensed under the terms stated in the{" "}
            <a
              href={SITE.githubKoala}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline underline-offset-2"
            >
              DomAiynLabs/KOALA GitHub repository
            </a>
            .
          </p>
        </section>
      </div>
      </article>
    </div>
  );
}
