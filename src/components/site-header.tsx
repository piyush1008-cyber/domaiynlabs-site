"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE } from "@/lib/site-config";
import { useSiteModals } from "./site-provider";

export function SiteHeader() {
  const pathname = usePathname();
  const { openAccessModal } = useSiteModals();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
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
      className={`print-hidden sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-white/10 bg-[#0a0a0b]/96 backdrop-blur-md"
          : "border-b border-transparent bg-[#0a0a0b]"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-6 sm:px-10">
        <Link
          href="/"
          className="text-[15px] font-semibold tracking-[-0.02em] text-white transition-opacity hover:opacity-80"
          aria-label="DomAiynLabs home"
        >
          DomAiynLabs
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {SITE.navLinks.map((item) => {
            const isActive =
              !item.href.startsWith("/#") && pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13.5px] transition-colors ${
                  isActive
                    ? "font-medium text-white"
                    : "text-[#9c9ca5] hover:text-white"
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
          className="hidden cursor-pointer rounded-sm bg-white px-4 py-2 text-[13px] font-medium text-[#0a0a0b] transition-colors hover:bg-zinc-200 md:inline-flex"
        >
          Contact
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm text-zinc-200 transition-colors hover:bg-white/10 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0a0a0b] px-6 pb-8 pt-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/8">
            {SITE.navLinks.map((item) => {
              const isActive =
                !item.href.startsWith("/#") && pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`py-3.5 text-[15px] ${
                    isActive ? "font-medium text-white" : "text-zinc-300"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openAccessModal();
            }}
            className="mt-6 w-full cursor-pointer rounded-sm bg-white px-4 py-3 text-sm font-medium text-[#0a0a0b]"
          >
            Contact
          </button>
        </div>
      )}
    </header>
  );
}
