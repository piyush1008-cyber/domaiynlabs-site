import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site-config";
import { LuxuryScrollExperience } from "@/components/luxury-scroll-experience";
import { AttackSimulator } from "@/components/attack-simulator";
import { KoalaQuickstart } from "@/components/koala-quickstart";
import { ExploreReportButton, RequestBriefingButton } from "@/components/home-cta";

export default function HomePage() {
  return (
    <>
      {/* CONTINUOUS SCROLL-MORPHING LUXURY WORLD (Ivory → Crimson Noir → Emerald Velvet → Smoked Slate) */}
      <LuxuryScrollExperience />

      {/* INTERACTIVE DEFENSE LAB (Clean Editorial Apple Porcelain Chapter) */}
      <AttackSimulator />

      {/* FULL-BLEED ARCHITECTURAL SPLIT: BAYORA (Emerald Velvet) & KOALA (Warm Silk Ivory) */}
      <section
        id="instruments"
        className="grid lg:grid-cols-2"
        aria-labelledby="instruments-heading"
      >
        <h2 id="instruments-heading" className="sr-only">
          Bayora and Koala
        </h2>

        {/* Bayora — Rolex Heritage Emerald Velvet */}
        <article className="flex flex-col justify-between bg-gradient-to-b from-[#033622] to-[#011a10] px-8 py-24 text-[#f6f5f0] sm:px-14 sm:py-32 lg:px-16">
          <div className="max-w-lg">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#d4b872]">
              Enterprise Assurance
            </p>
            <h3 className="mt-4 font-serif text-[52px] leading-none tracking-[-0.02em] text-white sm:text-[64px]">
              Bayora
            </h3>
            <p className="mt-6 text-[15.5px] leading-[1.7] text-emerald-100/75">
              Isolated sandboxes, continuous red-team stress suites, real-time prompt
              interception, and audit-sealed evidence built for regulated deployments.
            </p>
          </div>

          <div className="my-14 flex justify-center lg:justify-start">
            <div className="w-56 overflow-hidden rounded-full sm:w-64">
              <Image
                src="/images/bayora-chip.jpg"
                alt="Bayora enterprise security processor"
                width={420}
                height={420}
                className="h-[118%] w-[118%] scale-110 object-cover mix-blend-lighten"
                style={{
                  maskImage: "radial-gradient(circle, black 44%, transparent 72%)",
                  WebkitMaskImage: "radial-gradient(circle, black 44%, transparent 72%)",
                }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-white/15 pt-8">
            <RequestBriefingButton label="Request enterprise access" variant="gold" />
            <ExploreReportButton label="Sample report & traces" variant="gold-outline" />
          </div>
        </article>

        {/* Koala — Warm Silk Ivory Gallery */}
        <article className="flex flex-col justify-between bg-[#f7f4ee] px-8 py-24 text-[#161411] sm:px-14 sm:py-32 lg:px-16">
          <div className="min-w-0 max-w-lg">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#006039]">
              Open Source Perimeter
            </p>
            <h3 className="mt-4 font-serif text-[52px] leading-none tracking-[-0.02em] text-[#161411] sm:text-[64px]">
              Koala
            </h3>
            <p className="mt-6 text-[15.5px] leading-[1.7] text-[#57534e]">
              Transparent open-source security tooling so developers and researchers can
              inspect, sanitize, and defend models directly—no enterprise gate.
            </p>

            <div className="my-12 min-w-0">
              <KoalaQuickstart />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 border-t border-black/12 pt-8">
            <a
              href={SITE.githubKoala}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#161411] px-6 py-3 text-[13px] font-medium text-[#f7f4ee] transition-colors hover:bg-[#006039]"
            >
              <span>Explore on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <Link
              href="/blog/introducing-koala-open-source-ai-security"
              className="text-[13.5px] font-medium text-[#161411] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#006039] hover:decoration-[#006039]"
            >
              Architecture note
            </Link>
          </div>
        </article>
      </section>

      {/* QUIET GENEVA CLOSING */}
      <section className="bg-[#0a0c10] py-32 text-center text-[#f6f5f0] sm:py-40">
        <div className="mx-auto max-w-2xl px-6">
          <p className="font-serif text-3xl italic text-[#d4b872]">
            Trust is engineered, never assumed.
          </p>
          <h2 className="mt-5 text-[clamp(2.4rem,5vw,4.25rem)] font-medium leading-[1.04] tracking-[-0.03em] text-white">
            Every AI needs a shield.
          </h2>
          <p className="mx-auto mt-6 max-w-md text-[15.5px] leading-relaxed text-zinc-400">
            Arrange a private walkthrough of Bayora and Koala before your next model
            enters production.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <RequestBriefingButton label="Request private briefing" variant="gold" />
            <ExploreReportButton label="Inspect sample report" variant="gold-outline" />
          </div>
        </div>
      </section>
    </>
  );
}
