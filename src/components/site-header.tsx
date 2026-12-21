"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useSiteModals } from "./site-provider";

const NAV_ITEMS = [
  { label: "Story", href: "/#story" },
  { label: "Simulator", href: "/#simulator" },
  { label: "Instruments", href: "/#instruments" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const { openAccessModal } = useSiteModals();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      className={`print-hidden fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-black/8 bg-white/88 backdrop-blur-xl"
          : "border-b border-transparent bg-white/75 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 sm:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-[#1d1d1f] transition-opacity hover:opacity-75"
          aria-label="DomAiynLabs home"
        >
          <span
            aria-hidden="true"
            className="flex h-6 w-6 items-center justify-center rounded-full bg-[#006039] text-[10px] font-bold text-[#e6cf98]"
          >
            D
          </span>
          <span>DomAiynLabs</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              !item.href.startsWith("/#") && pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] tracking-tight transition-colors ${
                  isActive
                    ? "font-semibold text-[#006039]"
                    : "text-[#6e6e73] hover:text-[#1d1d1f]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => openAccessModal()}
          className="hidden cursor-pointer rounded-full bg-[#006039] px-4 py-1.5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#004d2e] md:inline-flex"
        >
          Request Shield
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#1d1d1f] transition-colors hover:bg-black/5 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-black/10 bg-white px-6 pb-8 pt-4 shadow-lg md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-black/8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-[15px] text-[#1d1d1f]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openAccessModal();
            }}
            className="mt-6 w-full cursor-pointer rounded-full bg-[#006039] px-4 py-3 text-sm font-medium text-white"
          >
            Request Shield
          </button>
        </div>
      )}
    </header>
  );
}
