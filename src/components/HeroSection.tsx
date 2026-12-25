"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { Locale, PropertySummary } from "@/lib/types";
import { formatPrice } from "@/lib/catalog";
import { buildWhatsAppHref } from "@/lib/company";

interface HeroSectionProps {
  locale: Locale;
  dict: Dictionary;
  /** Up to 3 featured flagship residences for interactive hero switching */
  featuredSlides: PropertySummary[];
}

export function HeroSection({
  locale,
  dict,
  featuredSlides,
}: HeroSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);

  const activeProperty = featuredSlides[activeIdx] ?? featuredSlides[0];
  const peekSlides = featuredSlides
    .map((item, index) => ({ item, index }))
    .filter((entry) => entry.index !== activeIdx)
    .slice(0, 2);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let rafId = 0;

    const update = () => {
      const y = Math.min(window.scrollY, 960);
      if (wordmarkRef.current) {
        wordmarkRef.current.style.transform = `translate3d(0, ${(y * 0.16).toFixed(2)}px, 0)`;
      }
      if (bgLayerRef.current) {
        const scale = 1 + y * 0.000045;
        bgLayerRef.current.style.transform = `translate3d(0, ${(-y * 0.05).toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const waHref = buildWhatsAppHref(
    `Hello HB Luxury Real Estate, I would like to arrange a private viewing for ${activeProperty.title} (Ref. ${activeProperty.ref}).`
  );

  return (
    <section className="dark-surface grain-dark relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-obsidian text-chalk">
      {/* Full-bleed edge-to-edge architectural photography with smooth crossfade */}
      <div
        ref={bgLayerRef}
        className="absolute inset-0 overflow-hidden"
        style={{ willChange: "transform" }}
      >
        {featuredSlides.map((slide, idx) => {
          const isActive = idx === activeIdx;
          return (
            <Image
              key={slide.id}
              src={slide.image}
              alt={slide.imageAlt}
              fill
              priority={idx === 0}
              fetchPriority={idx === 0 ? "high" : "auto"}
              quality={80}
              sizes="100vw"
              className={`object-cover object-center transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                idx === 0 && isActive ? "animate-hero-settle" : ""
              } ${
                isActive ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
              }`}
            />
          );
        })}

        {/* Multi-stop soft gradient scrims for WCAG AAA legibility without boxy backdrops */}
        <div aria-hidden="true" className="hero-scrim-vertical absolute inset-0" />
        <div aria-hidden="true" className="hero-scrim-radial absolute inset-0" />
      </div>

      {/* Monumental layered serif wordmark across the upper architectural horizon */}
      <div
        ref={wordmarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[11svh] z-10 px-4 sm:top-[12.5svh] sm:px-8 lg:top-[11svh] lg:px-14"
        style={{ willChange: "transform" }}
      >
        <p className="animate-mask-rise select-none text-center font-display text-[clamp(3.4rem,15vw,16rem)] font-light leading-[0.84] tracking-[-0.03em] text-chalk/92">
          HB <em className="font-light italic">Luxury</em>
        </p>
      </div>

      {/* Foreground anchor bar: bottom-left positioning + bottom-right interactive Featured Card */}
      <div className="relative z-20 mx-auto w-full max-w-[1680px] px-5 pb-8 pt-48 sm:px-8 sm:pb-12 sm:pt-44 lg:px-14 lg:pb-14 lg:pt-52">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="animate-mask-rise-delayed max-w-[54ch]">
            <h1 className="font-display text-[clamp(1.68rem,3.15vw,2.95rem)] font-normal leading-[1.08] tracking-[-0.025em] text-chalk">
              {dict.hero.headline}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-7 sm:gap-4">
              <Link
                href={`/${locale}/properties`}
                className="btn-tactile inline-flex items-center gap-2 rounded-full bg-chalk px-5 py-2.5 text-[0.84rem] font-medium text-obsidian hover:bg-travertine sm:px-6 sm:py-3 sm:text-[0.86rem]"
              >
                <span>{dict.hero.ctaPrimary}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/${locale}/sell`}
                className="btn-tactile inline-flex items-center gap-2 rounded-full border border-chalk/60 px-5 py-2.5 text-[0.84rem] font-medium text-chalk hover:bg-chalk/14 sm:px-6 sm:py-3 sm:text-[0.86rem]"
              >
                <span>{dict.home.officeSellerCta}</span>
              </Link>
            </div>
          </div>

          {/* Interactive Floating Featured Residence Card */}
          <aside
            aria-label={dict.hero.featuredLabel}
            className="animate-mask-rise-delayed w-full max-w-[392px] shrink-0 rounded-[2px] border border-chalk/22 bg-chalk/96 p-4 text-obsidian backdrop-blur-md sm:p-5 lg:w-[388px]"
          >
            <div className="flex items-start justify-between gap-3 sm:gap-4">
              <div key={activeProperty.id} className="animate-card-swap min-w-0">
                <p className="text-[0.7rem] font-medium tabular-nums tracking-[0.03em] text-pewter">
                  {String(activeIdx + 1).padStart(2, "0")} — {String(featuredSlides.length).padStart(2, "0")} · {activeProperty.ref}
                </p>
                <p className="mt-1 font-display text-[1.28rem] font-medium leading-[1.12] tracking-[-0.015em] text-obsidian sm:text-[1.46rem]">
                  {activeProperty.title}
                </p>
              </div>

              {/* Interactive peek thumbnails swap the active hero residence */}
              <div className="flex shrink-0 -space-x-2 pt-0.5 sm:-space-x-2.5">
                {peekSlides.map(({ item, index }, i) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIdx(index)}
                    aria-label={`Preview ${item.title}`}
                    title={item.title}
                    className={`relative h-10 w-10 cursor-pointer overflow-hidden rounded-[1px] border-2 border-chalk transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:z-20 sm:h-12 sm:w-12 ${
                      i === 0 ? "z-10" : "z-0"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="48px"
                      quality={72}
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-obsidian/12 pt-3 text-[0.8rem]">
              <span className="truncate pr-2 text-pewter">
                {activeProperty.locationLabel}
              </span>
              <span className="shrink-0 font-medium tabular-nums text-obsidian">
                {formatPrice(
                  activeProperty.priceEur,
                  locale,
                  dict.catalogue.priceOnRequest,
                  dict.catalogue.perMonth,
                  activeProperty.isMonthlyRent
                )}
              </span>
            </div>

            {/* Subtle active index hairline selector */}
            <div className="mt-3 flex gap-1.5" role="tablist" aria-label="Featured residences">
              {featuredSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  aria-label={`Show ${slide.title}`}
                  onClick={() => setActiveIdx(idx)}
                  className="group flex-1 py-1.5"
                >
                  <span
                    className={`block h-[1.5px] w-full transition-colors duration-300 ${
                      idx === activeIdx
                        ? "bg-obsidian"
                        : "bg-obsidian/18 group-hover:bg-obsidian/45"
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="mt-2.5 flex items-center gap-2">
              <Link
                href={`/${locale}/properties/${activeProperty.slug}`}
                className="btn-tactile inline-flex flex-1 items-center justify-center gap-2 rounded-[1px] bg-obsidian px-4 py-2.5 text-[0.82rem] font-medium text-chalk hover:bg-graphite sm:py-3"
              >
                <span>{dict.hero.exploreResidence}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp viewing enquiry"
                className="btn-tactile inline-flex h-[40px] w-[42px] shrink-0 items-center justify-center rounded-[1px] border border-obsidian/22 text-obsidian hover:border-obsidian hover:bg-travertine sm:h-[44px]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>

        {/* Quiet vertical scroll cue line on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-8 hidden items-center gap-3 text-[0.72rem] tracking-[0.14em] uppercase text-chalk/70 lg:flex"
        >
          <span className="relative h-7 w-px overflow-hidden bg-chalk/22">
            <span className="scroll-cue-line absolute inset-0 bg-chalk" />
          </span>
          <span>{dict.hero.scrollCue}</span>
        </div>
      </div>
    </section>
  );
}
