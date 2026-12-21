import type { Metadata } from "next";
import { SITE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy practices for ${SITE.name}, covering website inquiries and data minimization.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="bg-gradient-to-b from-[#042116] to-[#02120c] text-zinc-100">
      <article className="mx-auto max-w-3xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
        Governance / Privacy
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white">
        Privacy Policy
      </h1>
      <p className="mt-3 font-mono text-xs text-zinc-500">
        Last updated: December 2026 · Template starter — review with legal counsel before launch.
      </p>

      <div className="mt-10 space-y-8 border-t border-white/10 pt-8 text-sm leading-relaxed text-zinc-300">
        <section>
          <h2 className="text-lg font-semibold text-white">Information you provide</h2>
          <p className="mt-2 text-zinc-400">
            When you submit an enterprise briefing request or join our talent network, we
            collect only the information you actively enter (such as name, work email,
            organization, and inquiry details) solely to respond to your request.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">No unnecessary third-party tracking</h2>
          <p className="mt-2 text-zinc-400">
            This redesigned site does not load invasive ad pixels or auto-track every UI
            button click. If privacy-preserving analytics are added later, configure them to
            comply with applicable consent requirements.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">Contact</h2>
          <p className="mt-2 text-zinc-400">
            For data access or deletion requests, write to{" "}
            <a href={`mailto:${SITE.email}`} className="text-white underline underline-offset-2">
              {SITE.email}
            </a>
            .
          </p>
        </section>
      </div>
      </article>
    </div>
  );
}
