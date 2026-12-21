import type { Metadata } from "next";
import { SITE } from "@/lib/site-config";
import { AdminConsole } from "@/components/admin-console";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Operations Console",
  description: `Internal localhost operations console for ${SITE.name}.`,
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="bg-gradient-to-b from-[#042116] to-[#02120c] text-zinc-100">
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#e6cf98]">
            {SITE.name} / Internal
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Operations Console
          </h1>
          <p className="mt-2 text-sm text-emerald-100/75">
            Manage Bayora briefing requests, talent profiles, automated email outbox previews,
            research articles, and career listings from one interface.
          </p>
        </div>

        <div className="mt-10">
          <AdminConsole />
        </div>
      </section>
    </div>
  );
}
