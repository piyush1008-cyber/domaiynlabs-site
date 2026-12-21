import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Security & Responsible Disclosure",
  description: `Security principles and responsible vulnerability disclosure policy for ${SITE.name}.`,
  alternates: { canonical: "/security" },
};

export default function SecurityPage() {
  return (
    <div className="bg-gradient-to-b from-[#042116] to-[#02120c] text-zinc-100">
      <article className="mx-auto max-w-3xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
        <ShieldCheck className="h-3.5 w-3.5" />
        <span>Governance / Security</span>
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white">
        Security &amp; Responsible Disclosure
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-zinc-400">
        Security is foundational to everything built at {SITE.name}. If you believe you have
        identified a vulnerability in our website, Bayora platform, or Koala open-source
        repository, please disclose it responsibly so our team can investigate promptly.
      </p>

      <div className="mt-10 space-y-8 border-t border-white/10 pt-8 text-sm leading-relaxed text-zinc-300">
        <section>
          <h2 className="text-lg font-semibold text-white">Reporting a vulnerability</h2>
          <p className="mt-2 text-zinc-400">
            Email details to{" "}
            <a
              href={`mailto:${SITE.email}?subject=Security%20Disclosure`}
              className="text-white underline underline-offset-2"
            >
              {SITE.email}
            </a>{" "}
            including affected URL/component, reproduction steps, and potential impact. Do not
            access or exfiltrate other users’ data or disrupt availability.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">Assessment data handling</h2>
          <p className="mt-2 text-zinc-400">
            Bayora security assessments execute in isolated environments designed to keep test
            payloads separate from production customer traffic. Formal data processing and
            retention terms are governed by individual enterprise agreements.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">Koala open-source security</h2>
          <p className="mt-2 text-zinc-400">
            For issues in Koala, avoid publishing exploit details in public issues prior to
            coordination. Contact our team directly to arrange private remediation.
          </p>
        </section>
      </div>
      </article>
    </div>
  );
}
