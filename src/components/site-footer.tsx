import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="print-hidden border-t border-white/10 bg-[#090a0c] text-zinc-300">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-white"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 text-white"
                fill="none"
              >
                <rect
                  x="2"
                  y="2"
                  width="20"
                  height="20"
                  rx="3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeOpacity="0.45"
                />
                <rect
                  x="6.5"
                  y="6.5"
                  width="11"
                  height="11"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <rect x="10.25" y="10.25" width="3.5" height="3.5" fill="currentColor" />
              </svg>
              <span>{SITE.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              {SITE.tagline}. Enterprise AI assurance via Bayora and open-source security
              tooling via Koala.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-5 inline-flex items-center gap-1.5 border-b border-white/25 pb-0.5 text-sm text-zinc-200 transition-colors hover:border-white hover:text-white"
            >
              <span>{SITE.email}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Platform
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/#bayora" className="text-zinc-300 transition-colors hover:text-white">
                    Bayora Enterprise
                  </Link>
                </li>
                <li>
                  <Link href="/#architecture" className="text-zinc-300 transition-colors hover:text-white">
                    Security Architecture
                  </Link>
                </li>
                <li>
                  <Link href="/#evidence" className="text-zinc-300 transition-colors hover:text-white">
                    Assurance Report
                  </Link>
                </li>
                <li>
                  <a
                    href={SITE.githubKoala}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-white"
                  >
                    <span>Koala Open Source</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/#domaiyn" className="text-zinc-300 transition-colors hover:text-white">
                    Overview
                  </Link>
                </li>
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
                    Operations Console
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Governance
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/security" className="text-zinc-300 transition-colors hover:text-white">
                    Security Disclosure
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="text-zinc-300 transition-colors hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-zinc-300 transition-colors hover:text-white">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE.copyright}</p>
          <p className="font-mono tracking-wide text-zinc-500">
            BAYORA / KOALA
          </p>
        </div>
      </div>
    </footer>
  );
}
