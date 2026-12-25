"use client";

import { useEffect, useRef, useState } from "react";

interface CurtainPlateProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Architectural clip-path curtain reveal.
 * Uses pure CSS `animation-timeline: view()` natively when supported (zero JS scroll cost),
 * falling back cleanly to a one-shot IntersectionObserver.
 */
export function CurtainPlate({ children, className = "" }: CurtainPlateProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [useNative, setUseNative] = useState(false);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const supportsViewTimeline =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline", "view()");

    if (supportsViewTimeline) {
      setUseNative(true);
      return;
    }

    setArmed(true);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`overflow-hidden rounded-[2px] ${
        useNative
          ? "curtain-native"
          : `curtain-plate ${armed ? "curtain-armed" : ""} ${visible ? "is-visible" : ""}`
      } ${className}`}
    >
      {children}
    </div>
  );
}
