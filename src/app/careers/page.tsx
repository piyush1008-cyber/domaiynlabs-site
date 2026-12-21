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
    <div className="bg-gradient-to-b from-[#042116] to-[#02120c] text-zinc-100">
      <section className="mx-auto max-w-[1200px] px-6 pb-24 pt-28 sm:px-10 sm:pt-32">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium text-[#e6cf98]">Careers</p>
          <h1 className="mt-3 text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
            Build infrastructure for trustworthy AI.
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-emerald-100/75">
            We work with security researchers, systems engineers, and product builders
            focused on model resilience and verifiable assurance.
          </p>
        </div>

        <div className="mt-12">
          <CareersBoard roles={roles} />
        </div>
      </section>
    </div>
  );
}
