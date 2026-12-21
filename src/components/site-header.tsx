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
  const [darkNav, setDarkNav] = useState(pathname !== "/");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (pathname === "/") {
        // Switch header automatically to dark luxury glass while inside Crimson/Emerald/Slate scroll worlds!
        const storyEl = document.getElementById("story");
        if (storyEl) {
          const maxScroll = Math.max(1, storyEl.offsetHeight - window.innerHeight);
          const p = (y - storyEl.offsetTop) / maxScroll;
          setDarkNav(p > 0.16 && p < 1.02);
        } else {
          setDarkNav(false);
        }
      } else {
        // All subpages use dark heritage emerald backgrounds
        setDarkNav(true);
      }
    };
    const onThemeEvent = (e: Event) => {
      const ce = e as CustomEvent<{ dark?: boolean }>;
      if (pathname === "/" && typeof ce.detail?.dark === "boolean") {
        setDarkNav(ce.detail.dark);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("domaiyn-theme", onThemeEvent as EventListener);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("domaiyn-theme", onThemeEvent as EventListener);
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
      className={`print-hidden fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        darkNav
          ? scrolled
            ? "border-b border-white/10 bg-[#05120c]/75 text-white backdrop-blur-xl"
            : "border-b border-white/8 bg-black/25 text-white backdrop-blur-md"
          : scrolled
          ? "border-b border-black/8 bg-[#f7f4ee]/92 text-[#161411] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent text-[#161411]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-6 sm:px-12">
        <Link
          href="/"
          className={`inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] transition-colors hover:opacity-75 ${
            darkNav ? "text-white" : "text-[#161411]"
          }`}
          aria-label="DomAiynLabs home"
        >
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full transition-colors ${
              darkNav ? "bg-[#d4b872]" : "bg-[#006039]"
            }`}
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
                className={`text-[13px] tracking-tight transition-colors ${
                  darkNav
                    ? isActive
                      ? "font-medium text-white"
                      : "text-white/65 hover:text-white"
                    : isActive
                    ? "font-semibold text-[#006039]"
                    : "text-[#57534e] hover:text-[#161411]"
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
          className={`hidden cursor-pointer rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-colors md:inline-flex ${
            darkNav
              ? "bg-[#d4b872] text-[#0a0c10] hover:bg-[#e6cf98]"
              : "bg-[#161411] text-[#f7f4ee] hover:bg-[#006039]"
          }`}
        >
          Request Shield
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors md:hidden ${
            darkNav
              ? "text-white hover:bg-white/10"
              : "text-[#161411] hover:bg-black/5"
          }`}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div
          className={`border-t px-6 pb-8 pt-4 shadow-xl backdrop-blur-xl md:hidden ${
            darkNav
              ? "border-white/10 bg-[#041a11]/95 text-[#f6f5f0]"
              : "border-black/10 bg-[#f7f4ee]/98 text-[#161411]"
          }`}
        >
          <nav
            aria-label="Mobile navigation"
            className={`flex flex-col divide-y ${
              darkNav ? "divide-white/10" : "divide-black/8"
            }`}
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`py-3.5 text-[15px] transition-colors ${
                  darkNav ? "text-[#f6f5f0] hover:text-[#d4b872]" : "text-[#161411] hover:text-[#006039]"
                }`}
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
            className={`mt-6 w-full cursor-pointer rounded-full px-4 py-3 text-sm font-medium transition-colors ${
              darkNav
                ? "bg-[#d4b872] text-[#0a0c10] hover:bg-[#e6cf98]"
                : "bg-[#161411] text-[#f7f4ee] hover:bg-[#006039]"
            }`}
          >
            Request Shield
          </button>
        </div>
      )}
    </header>
  );
}
