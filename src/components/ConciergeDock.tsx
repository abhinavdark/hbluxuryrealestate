"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import { buildWhatsAppHref } from "@/lib/company";
import type { Locale } from "@/lib/types";

interface ConciergeDockProps {
  locale: Locale;
  viewingLabel: string;
  whatsappLabel: string;
}

/**
 * Quiet, high-converting floating private desk dock.
 * Appears only after scrolling past the hero fold, hides near the footer,
 * and can be dismissed with one click.
 */
export function ConciergeDock({
  locale,
  viewingLabel,
  whatsappLabel,
}: ConciergeDockProps) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    let rafId = 0;

    const update = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const vh = window.innerHeight || 1;
      const nearFooter = y + vh > docHeight - 360;
      setVisible(y > vh * 0.72 && !nearFooter);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [dismissed]);

  if (dismissed) return null;

  const waHref = buildWhatsAppHref(
    "Hello HB Luxury Real Estate, I would like to speak with the private desk regarding available residences."
  );

  return (
    <div
      aria-label="Private advisory quick actions"
      className={`fixed bottom-5 right-5 z-40 flex items-center gap-1.5 border border-chalk/16 bg-obsidian/94 p-1.5 text-chalk backdrop-blur-md transition-all duration-500 sm:bottom-7 sm:right-7 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
      style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
    >
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-2 text-[0.78rem] font-medium text-chalk/90 hover:text-chalk"
      >
        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">{whatsappLabel}</span>
      </a>

      <span aria-hidden="true" className="h-4 w-px bg-chalk/18" />

      <Link
        href={`/${locale}/contact`}
        className="btn-tactile inline-flex items-center gap-1.5 bg-chalk px-4 py-2 text-[0.78rem] font-medium text-obsidian hover:bg-travertine"
      >
        <span>{viewingLabel}</span>
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>

      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss quick contact bar"
        className="inline-flex h-7 w-7 items-center justify-center text-chalk/60 transition-colors hover:text-chalk"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
