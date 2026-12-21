import Link from "next/link";
import { SITE } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="print-hidden border-t border-white/10 bg-[#0a0a0b] text-zinc-300">
      <div className="mx-auto max-w-[1200px] px-6 py-16 sm:px-10 sm:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="text-[15px] font-semibold tracking-[-0.02em] text-white"
            >
              {SITE.name}
            </Link>
            <p className="mt-3 max-w-xs text-[13.5px] leading-relaxed text-[#9c9ca5]">
              {SITE.tagline}. Enterprise AI assurance and open-source security software.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-5 inline-block text-[13.5px] text-zinc-200 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              {SITE.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-[12px] font-medium text-[#9c9ca5]">Products</h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                <li>
                  <Link href="/#story" className="text-zinc-300 transition-colors hover:text-white">
                    Shield Story
                  </Link>
                </li>
                <li>
                  <Link href="/#simulator" className="text-zinc-300 transition-colors hover:text-white">
                    Attack Simulator
                  </Link>
                </li>
                <li>
                  <Link href="/#instruments" className="text-zinc-300 transition-colors hover:text-white">
                    Bayora &amp; Koala
                  </Link>
                </li>
                <li>
                  <a
                    href={SITE.githubKoala}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-300 transition-colors hover:text-white"
                  >
                    Koala (GitHub)
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-medium text-[#9c9ca5]">Company</h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                <li>
                  <Link href="/blog" className="text-zinc-300 transition-colors hover:text-white">
                    Research &amp; Blog
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="text-zinc-300 transition-colors hover:text-white">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/admin" className="text-zinc-400 transition-colors hover:text-white">
                    Console
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-medium text-[#9c9ca5]">Governance</h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                <li>
                  <Link href="/security" className="text-zinc-300 transition-colors hover:text-white">
                    Security
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="text-zinc-300 transition-colors hover:text-white">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-zinc-300 transition-colors hover:text-white">
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-[12px] text-[#7c7c85] sm:flex-row">
          <p>{SITE.copyright}</p>
          <p>Build with Koala. Scale with Bayora.</p>
        </div>
      </div>
    </footer>
  );
}
