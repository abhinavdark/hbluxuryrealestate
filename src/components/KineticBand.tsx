"use client";

import { useEffect, useRef } from "react";

interface KineticBandProps {
  line1: string;
  line2: string;
}

export function KineticBand({ line1, line2 }: KineticBandProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let rafId = 0;

    const update = () => {
      const container = containerRef.current;
      const t1 = track1Ref.current;
      const t2 = track2Ref.current;
      if (!container || !t1 || !t2) return;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = (vh - rect.top) / (vh + rect.height);
      const clamped = Math.max(0, Math.min(1, progress));
      const shift = (clamped - 0.5) * 90;
      t1.style.transform = `translate3d(${(-shift).toFixed(2)}px, 0, 0)`;
      t2.style.transform = `translate3d(${shift.toFixed(2)}px, 0, 0)`;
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
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="Philosophy"
      className="overflow-hidden border-y border-hairline bg-chalk py-14 sm:py-20 lg:py-24"
    >
      <div
        ref={track1Ref}
        className="whitespace-nowrap font-display text-[clamp(2.4rem,6vw,5.6rem)] font-light leading-[1.06] tracking-[-0.015em] text-obsidian"
        style={{ willChange: "transform" }}
      >
        <span>{line1} </span>
        <span className="text-graphite/45">{line1} </span>
        <span>{line1}</span>
      </div>
      <div
        ref={track2Ref}
        className="mt-2 whitespace-nowrap font-display text-[clamp(2rem,5vw,4.6rem)] font-light italic leading-[1.1] tracking-[-0.01em] text-pewter"
        style={{ willChange: "transform" }}
      >
        <span>{line2} </span>
        <span className="text-pewter/55">{line2} </span>
        <span>{line2}</span>
      </div>
    </section>
  );
}
