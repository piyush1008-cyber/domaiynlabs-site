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
      {/* ACTS I – III: Apple/Rolex Scroll-Scrubbed Precision Story & Exploded Shield */}
      <ScrollStory />

      {/* ACT IV: Hands-On Live Attack Simulator ("Launch Attack" · Shield OFF vs ON) */}
      <AttackSimulator />

      {/* ACT V: Two Flagship Instruments (Macro Craftsmanship Split) */}
      <section
        id="instruments"
        className="bg-[#030304] py-28 text-white sm:py-36"
        aria-labelledby="instruments-heading"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#c8b07a]">
              Two Instruments · One Standard
            </p>
            <h2
              id="instruments-heading"
              className="mt-3 text-[clamp(2.2rem,4.2vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.03em] text-white"
            >
              Build with Koala. Scale with Bayora.
            </h2>
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            {/* Bayora Enterprise Instrument */}
            <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-b from-[#0d0e12] to-[#060708] p-8 sm:p-10">
              <div>
                <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#c8b07a]">
                  <span>Enterprise Assurance</span>
                  <span>Caliber DL-01</span>
                </div>
                <h3 className="mt-3 text-3xl font-medium tracking-[-0.025em] text-white">
                  Bayora
                </h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-zinc-400">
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

              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                <RequestBriefingButton label="Request enterprise access" variant="primary" />
                <ExploreReportButton label="Sample report & traces" variant="dark" />
              </div>
            </article>

            {/* Koala Open-Source Instrument */}
            <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-b from-[#0d0e12] to-[#060708] p-8 sm:p-10">
              <div className="min-w-0">
                <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.2em] text-emerald-400">
                  <span>Open Source Perimeter</span>
                  <span>GitHub</span>
                </div>
                <h3 className="mt-3 text-3xl font-medium tracking-[-0.025em] text-white">
                  Koala
                </h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-zinc-400">
                  Transparent AI security tooling built so developers and researchers can
                  inspect, sanitize, and defend models from day one—no enterprise gate.
                </p>

                <div className="my-8 min-w-0">
                  <KoalaQuickstart />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                <a
                  href={SITE.githubKoala}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-white px-5 py-2.5 text-[14px] font-medium text-[#050506] transition-colors hover:bg-zinc-200"
                >
                  <span>Explore Koala on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href="/blog/introducing-koala-open-source-ai-security"
                  className="text-[13.5px] font-medium text-zinc-300 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                >
                  Architecture note
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* QUIET ROLEX CLOSING */}
      <section className="border-t border-white/10 bg-[#050507] py-28 text-center text-white sm:py-36">
        <div className="mx-auto max-w-2xl px-6">
          <p className="font-serif text-2xl italic text-[#c8b07a]">
            Trust is engineered, never assumed.
          </p>
          <h2 className="mt-4 text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[1.05] tracking-[-0.03em] text-white">
            Every AI needs a shield.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[15.5px] leading-relaxed text-zinc-400">
            See how Bayora and Koala protect your models, user data, and brand before your
            next release reaches production.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <RequestBriefingButton label="Request private briefing" variant="primary" />
            <ExploreReportButton label="Inspect sample report" variant="dark" />
          </div>
        </div>
      </section>
    </>
  );
}
