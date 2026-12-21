import type { Metadata } from "next";
import { SITE } from "@/lib/site-config";
import { getOpenRoles } from "@/lib/db";
import { CareersBoard } from "@/components/careers-board";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Careers",
  description: `Join ${SITE.name} to build AI assurance infrastructure, adversarial security research, and open-source AI safety systems.`,
  alternates: { canonical: "/careers" },
  openGraph: {
    title: `Careers | ${SITE.name}`,
    description: `Build infrastructure for trustworthy AI with ${SITE.name}.`,
    url: `${SITE.url}/careers`,
  },
};

export default async function CareersPage() {
  const roles = await getOpenRoles();

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
          {SITE.name} / Careers
        </p>
        <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
          Build sovereign infrastructure for trustworthy AI.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          We partner with security researchers, systems engineers, and product builders
          focused on model resilience, adversarial testing, and verifiable AI assurance.
        </p>
      </div>

      <div className="mt-12">
        <CareersBoard roles={roles} />
      </div>
    </section>
  );
}
