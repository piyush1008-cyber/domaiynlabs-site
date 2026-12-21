import Link from "next/link";
import { SITE } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="print-hidden border-t border-black/10 bg-[#efeae0] text-[#161411]">
      <div className="mx-auto max-w-[1320px] px-6 py-16 sm:px-12 sm:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-[#161411]"
            >
              <span
                aria-hidden="true"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-[#006039] text-[10px] font-bold text-[#e6cf98]"
              >
                D
              </span>
              <span>{SITE.name}</span>
            </Link>
            <p className="mt-3 max-w-xs text-[13.5px] leading-relaxed text-[#57534e]">
              {SITE.tagline}. Enterprise AI assurance via Bayora and open-source security
              tooling via Koala.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-5 inline-block text-[13.5px] font-medium text-[#006039] underline decoration-[#006039]/30 underline-offset-4 transition-colors hover:decoration-[#006039]"
            >
              {SITE.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-[12px] font-semibold text-[#161411]">Products</h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                <li>
                  <Link href="/#story" className="text-[#57534e] transition-colors hover:text-[#161411]">
                    Shield Story
                  </Link>
                </li>
                <li>
                  <Link href="/#simulator" className="text-[#57534e] transition-colors hover:text-[#161411]">
                    Attack Simulator
                  </Link>
                </li>
                <li>
                  <Link href="/#instruments" className="text-[#57534e] transition-colors hover:text-[#161411]">
                    Bayora &amp; Koala
                  </Link>
                </li>
                <li>
                  <a
                    href={SITE.githubKoala}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#57534e] transition-colors hover:text-[#161411]"
                  >
                    Koala (GitHub)
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold text-[#161411]">Company</h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                <li>
                  <Link href="/blog" className="text-[#57534e] transition-colors hover:text-[#161411]">
                    Research &amp; Blog
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="text-[#57534e] transition-colors hover:text-[#161411]">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/admin" className="text-[#57534e] transition-colors hover:text-[#161411]">
                    Console
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold text-[#161411]">Governance</h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                <li>
                  <Link href="/security" className="text-[#57534e] transition-colors hover:text-[#161411]">
                    Security
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="text-[#57534e] transition-colors hover:text-[#161411]">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-[#57534e] transition-colors hover:text-[#161411]">
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-2 border-t border-black/10 pt-6 text-[12px] text-[#57534e] sm:flex-row">
          <p>{SITE.copyright}</p>
          <p className="font-medium text-[#006039]">Build with Koala. Scale with Bayora.</p>
        </div>
      </div>
    </footer>
  );
}
