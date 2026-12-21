import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site-config";
import { ScrollStory } from "@/components/scroll-story";
import { AttackSimulator } from "@/components/attack-simulator";
import { KoalaQuickstart } from "@/components/koala-quickstart";
import { ExploreReportButton, RequestBriefingButton } from "@/components/home-cta";

export default function HomePage() {
  return (
    <>
      {/* ACTS I – III: Apple Studio Porcelain × Rolex Green/Gold Scroll Cinema */}
      <ScrollStory />

      {/* ACT IV: Hands-On Live Attack Simulator */}
      <AttackSimulator />

      {/* ACT V: Twin Flagship Instruments (Rolex Deep Green vs Apple Porcelain) */}
      <section
        id="instruments"
        className="bg-[#f5f5f7] py-28 text-[#1d1d1f] sm:py-36"
        aria-labelledby="instruments-heading"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#006039]">
              Two Instruments · One Standard
            </p>
            <h2
              id="instruments-heading"
              className="mt-3 text-[clamp(2.2rem,4.2vw,3.6rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#1d1d1f]"
            >
              Build with Koala. Scale with Bayora.
            </h2>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            {/* Bayora — Rolex Heritage Deep Forest Green Velvet */}
            <article className="flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-b from-[#005533] to-[#002a19] p-8 text-white shadow-[0_24px_60px_rgba(0,61,36,0.18)] sm:p-10">
              <div>
                <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#e6cf98]">
                  <span>Enterprise Assurance</span>
                  <span>Caliber DL-01</span>
                </div>
                <h3 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-white">
                  Bayora
                </h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-emerald-100/80">
                  Hermetic sandboxes, continuous red-team stress suites, real-time prompt
                  interception, and audit-sealed assurance reports for regulated deployments.
                </p>

                <div className="relative my-8 flex justify-center">
                  <div className="w-full max-w-[260px]">
                    <Image
                      src="/images/bayora-chip.jpg"
                      alt="Bayora enterprise security processor"
                      width={420}
                      height={420}
                      className="chip-die-blend float-gentle h-auto w-full object-contain"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-white/15 pt-6">
                <RequestBriefingButton label="Request enterprise access" variant="gold" />
                <ExploreReportButton label="Sample report & traces" variant="gold-outline" />
              </div>
            </article>

            {/* Koala — Apple Pure Studio White */}
            <article className="flex flex-col justify-between overflow-hidden rounded-3xl border border-black/8 bg-white p-8 text-[#1d1d1f] shadow-[0_20px_50px_rgba(0,0,0,0.05)] sm:p-10">
              <div className="min-w-0">
                <div className="flex items-center justify-between font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#006039]">
                  <span>Open Source Perimeter</span>
                  <span>GitHub</span>
                </div>
                <h3 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#1d1d1f]">
                  Koala
                </h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#6e6e73]">
                  Transparent AI security tooling built so developers and researchers can
                  inspect, sanitize, and defend models from day one—no enterprise gate.
                </p>

                <div className="my-8 min-w-0">
                  <KoalaQuickstart />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-black/8 pt-6">
                <a
                  href={SITE.githubKoala}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#006039] px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#004d2e]"
                >
                  <span>Explore Koala on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href="/blog/introducing-koala-open-source-ai-security"
                  className="text-[13.5px] font-medium text-[#1d1d1f] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#006039] hover:decoration-[#006039]"
                >
                  Architecture note
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ROLEX HERITAGE VELVET CLOSING */}
      <section className="bg-gradient-to-b from-[#004d2e] to-[#002818] py-28 text-center text-white sm:py-36">
        <div className="mx-auto max-w-2xl px-6">
          <p className="font-serif text-2xl italic text-[#e6cf98]">
            Trust is engineered, never assumed.
          </p>
          <h2 className="mt-4 text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-white">
            Every AI needs a shield.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[15.5px] leading-relaxed text-emerald-100/80">
            See how Bayora and Koala protect your models, user data, and brand before your
            next release reaches production.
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
