"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { LOCALE_LABELS, LOCALES } from "@/lib/company";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

interface SiteHeaderProps {
  locale: Locale;
  dict: Dictionary["nav"];
  /** Overlay mode is used strictly on the full-bleed homepage hero */
  overlay?: boolean;
}

export function SiteHeader({ locale, dict, overlay = false }: SiteHeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.max(0, Math.min(1, y / maxScroll));
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isLightText = overlay && !scrolled && !menuOpen;

  const navLinks = [
    { href: `/${locale}/properties`, label: dict.properties },
    { href: `/${locale}/regions`, label: dict.regions },
    { href: `/${locale}/services`, label: dict.services },
    { href: `/${locale}/about`, label: dict.about },
    { href: `/${locale}/sell`, label: dict.sell },
  ];

  const getLocaleHref = (target: Locale) => {
    if (!pathname) return `/${target}`;
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length > 0 && LOCALES.includes(segments[0] as Locale)) {
      segments[0] = target;
      return `/${segments.join("/")}`;
    }
    return `/${target}`;
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          isLightText
            ? "border-b border-transparent bg-obsidian/22 text-chalk backdrop-blur-[6px]"
            : "border-b border-hairline bg-chalk/96 text-obsidian backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-[1680px] items-center justify-between gap-3 px-4 sm:h-20 sm:px-8 lg:px-14">
          <Link
            href={`/${locale}`}
            aria-label="HB Luxury Real Estate — Home"
            className="shrink-0 focus-visible:outline-offset-4"
          >
            <span className="hidden sm:inline-flex">
              <BrandMark tone={isLightText ? "light" : "dark"} />
            </span>
            <span className="inline-flex sm:hidden">
              <BrandMark tone={isLightText ? "light" : "dark"} compact />
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {navLinks.map((item) => {
              const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[0.84rem] font-normal tracking-[0.02em] transition-opacity hover:opacity-100 ${
                    active ? "opacity-100 font-medium" : "opacity-82"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-1.5 h-px ${
                        isLightText ? "bg-chalk" : "bg-obsidian"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            {/* Compact locale switcher designed never to overflow at 320px */}
            <div
              role="group"
              aria-label="Language switcher"
              className={`flex items-center rounded-full border p-0.5 text-[0.7rem] tracking-[0.04em] ${
                isLightText ? "border-chalk/30 bg-obsidian/20" : "border-hairline bg-travertine/70"
              }`}
            >
              {LOCALES.map((loc) => {
                const active = loc === locale;
                return (
                  <Link
                    key={loc}
                    href={getLocaleHref(loc)}
                    hrefLang={loc}
                    aria-current={active ? "true" : undefined}
                    className={`rounded-full px-1.5 py-1 leading-none transition-colors sm:px-2 ${
                      active
                        ? isLightText
                          ? "bg-chalk text-obsidian font-medium"
                          : "bg-obsidian text-chalk font-medium"
                        : isLightText
                        ? "text-chalk/80 hover:text-chalk"
                        : "text-pewter hover:text-obsidian"
                    }`}
                  >
                    {LOCALE_LABELS[loc]}
                  </Link>
                );
              })}
            </div>

            <Link
              href={`/${locale}/contact`}
              className={`btn-tactile hidden items-center gap-1.5 rounded-full border px-4 py-2 text-[0.8rem] font-medium xl:inline-flex ${
                isLightText
                  ? "border-chalk/55 text-chalk hover:bg-chalk hover:text-obsidian"
                  : "border-obsidian text-obsidian hover:bg-obsidian hover:text-chalk"
              }`}
            >
              <span>{dict.bookViewing}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? dict.close : dict.menu}
              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors lg:hidden ${
                isLightText
                  ? "border-chalk/40 text-chalk hover:bg-chalk/15"
                  : "border-hairline text-obsidian hover:bg-travertine"
              }`}
            >
              {menuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        {/* GPU-composited scroll reading hairline */}
        <span
          ref={progressRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left ${
            isLightText ? "bg-chalk/70" : "bg-obsidian/80"
          }`}
          style={{ transform: "scaleX(0)", willChange: "transform" }}
        />
      </header>

      {/* Mobile full-screen architectural navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-obsidian px-6 pb-10 pt-24 text-chalk lg:hidden"
        >
          <nav className="flex flex-col divide-y divide-white/12">
            {[...navLinks, { href: `/${locale}/contact`, label: dict.contact }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-5 font-display text-[2rem] font-light tracking-[-0.01em] text-chalk transition-opacity hover:opacity-75"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-5 w-5 opacity-60" aria-hidden="true" />
              </Link>
            ))}
          </nav>

          <div className="border-t border-white/12 pt-6">
            <Link
              href={`/${locale}/contact`}
              onClick={() => setMenuOpen(false)}
              className="btn-tactile inline-flex w-full items-center justify-center gap-2 rounded-full bg-chalk px-6 py-3.5 text-[0.9rem] font-medium text-obsidian"
            >
              <span>{dict.bookViewing}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <p className="mt-5 text-center text-[0.78rem] text-pewter-dark">
              Beloura Office Park · Sintra · AMI 18333
            </p>
          </div>
        </div>
      )}
    </>
  );
}
