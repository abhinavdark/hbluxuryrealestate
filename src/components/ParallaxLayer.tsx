"use client";

import { useEffect, useRef } from "react";

interface ParallaxLayerProps {
  children: React.ReactNode;
  /** Maximum vertical shift in px (clamped gently for calm luxury depth) */
  range?: number;
  className?: string;
}

export function ParallaxLayer({
  children,
  range = 32,
  className = "",
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.5 + rect.height * 0.5);
      const clamped = Math.max(-1, Math.min(1, progress));
      const y = clamped * range;
      el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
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
  }, [range]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
