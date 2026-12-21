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
    const onScroll = () => setScrolled(window.scrollY > 24);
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
        scrolled || pathname !== "/"
          ? "border-b border-white/10 bg-[#030304]/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 sm:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-[14.5px] font-semibold tracking-[-0.02em] text-white transition-opacity hover:opacity-80"
          aria-label="DomAiynLabs home"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#c8b07a]"
          />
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

        <button
          type="button"
          onClick={() => openAccessModal()}
          className="hidden cursor-pointer rounded-full bg-white px-4 py-1.5 text-[12.5px] font-medium text-[#050506] transition-colors hover:bg-zinc-200 md:inline-flex"
        >
          Request Shield
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-zinc-200 transition-colors hover:bg-white/10 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#030304]/98 px-6 pb-8 pt-4 backdrop-blur-xl md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-[15px] text-zinc-200"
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
            className="mt-6 w-full cursor-pointer rounded-full bg-white px-4 py-3 text-sm font-medium text-[#050506]"
          >
            Request Shield
          </button>
        </div>
      )}
    </header>
  );
}
