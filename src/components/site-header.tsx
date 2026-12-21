"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE } from "@/lib/site-config";
import { useSiteModals } from "./site-provider";

export function SiteHeader() {
  const pathname = usePathname();
  const { openAccessModal } = useSiteModals();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`print-hidden sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-white/12 bg-[#090a0c]/95 backdrop-blur-md"
          : "border-b border-white/8 bg-[#090a0c]/88 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-white transition-opacity hover:opacity-85"
          aria-label="DomAiynLabs home"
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
          <span>DomAiynLabs</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {SITE.navLinks.map((item) => {
            const isActive =
              !item.href.startsWith("/#") &&
              pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] tracking-wide transition-colors ${
                  isActive
                    ? "font-medium text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center md:flex">
          <button
            type="button"
            onClick={() => openAccessModal()}
            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/20 bg-white px-4 py-2 text-[13px] font-medium text-[#090a0c] transition-colors hover:bg-zinc-200"
          >
            <span>Request briefing</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-white/15 text-zinc-100 transition-colors hover:bg-white/10 md:hidden"
        >
          {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
        </button>
      </div>

      {/* Subtle 1px scroll-progress hairline */}
      <div aria-hidden="true" className="h-px w-full bg-transparent">
        <div
          className="h-full bg-slate-300/65 transition-[width] duration-75 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#090a0c] px-5 pb-6 pt-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/8">
            {SITE.navLinks.map((item) => {
              const isActive =
                !item.href.startsWith("/#") &&
                pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`py-3 text-sm transition-colors ${
                    isActive
                      ? "font-medium text-white"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openAccessModal();
              }}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-md bg-white px-4 py-2.5 text-sm font-medium text-[#090a0c] transition-colors hover:bg-zinc-200"
            >
              <span>Request briefing</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
