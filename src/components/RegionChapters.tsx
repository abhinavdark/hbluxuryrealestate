"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { Locale, RegionId } from "@/lib/types";

export interface RegionChapterItem {
  id: RegionId;
  name: string;
  subtitle: string;
  description: string;
  coverImage: string;
  coverAlt: string;
  count: number;
}

interface RegionChaptersProps {
  locale: Locale;
  dict: Dictionary["home"];
  chapters: RegionChapterItem[];
}

export function RegionChapters({ locale, dict, chapters }: RegionChaptersProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = chapters[activeIndex] ?? chapters[0];

  return (
    <section className="grain-light bg-travertine py-24 text-obsidian sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-obsidian/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-[58ch]">
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[0.95] tracking-[-0.03em] text-obsidian">
              {locale === "pt" ? (
                <>
                  Enclaves <em className="italic">prime</em> de Portugal
                </>
              ) : locale === "fr" ? (
                <>
                  Enclaves <em className="italic">prime</em> du Portugal
                </>
              ) : locale === "es" ? (
                <>
                  Enclaves <em className="italic">prime</em> de Portugal
                </>
              ) : (
                <>
                  Portugal&apos;s <em className="italic">prime</em> enclaves
                </>
              )}
            </h2>
            <p className="mt-5 text-[1rem] leading-relaxed text-pewter">
              {dict.regionsIntro}
            </p>
          </div>
          <p className="font-display text-[1.5rem] font-light tabular-nums tracking-[-0.02em] text-obsidian lg:text-[1.8rem]">
            {String(activeIndex + 1).padStart(2, "0")}{" "}
            <span className="text-obsidian/35">—</span>{" "}
            <span className="text-pewter">{String(chapters.length).padStart(2, "0")}</span>
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Interactive chapter index */}
          <div
            role="tablist"
            aria-label={dict.regionsTitle}
            className="divide-y divide-obsidian/12 border-b border-obsidian/12 lg:col-span-5"
          >
            {chapters.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group flex w-full cursor-pointer flex-col py-6 text-left transition-colors duration-300 ${
                    isActive ? "text-obsidian" : "text-pewter hover:text-obsidian"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span className="text-[0.72rem] tabular-nums text-pewter">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-[clamp(1.6rem,2.6vw,2.25rem)] font-normal leading-[1.05] tracking-[-0.02em]">
                        {isActive ? <em className="italic">{chapter.name}</em> : chapter.name}
                      </span>
                    </div>
                    <span className="shrink-0 text-[0.74rem] tabular-nums tracking-[0.02em] text-pewter">
                      {chapter.count} {chapter.count === 1 ? "listing" : "listings"}
                    </span>
                  </div>
                  <p className="mt-2 max-w-[44ch] pl-8 text-[0.88rem] leading-relaxed text-pewter">
                    {chapter.subtitle}
                  </p>
                  <span
                    aria-hidden="true"
                    className={`mt-4 block h-px origin-left bg-obsidian transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Sticky architectural crossfade plate */}
          <div className="lg:sticky lg:top-28 lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-obsidian/10 bg-obsidian/5 sm:aspect-[16/10]">
              {chapters.map((chapter, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <Image
                    key={chapter.id}
                    src={chapter.coverImage}
                    alt={chapter.coverAlt}
                    fill
                    quality={80}
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className={`object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                    }`}
                  />
                );
              })}
              {/* Subtle corner micro-label aligned to architectural frame */}
              <div className="absolute bottom-4 left-4 bg-obsidian/78 px-3 py-1.5 text-[0.72rem] tabular-nums tracking-[0.04em] text-chalk backdrop-blur-sm">
                {String(activeIndex + 1).padStart(2, "0")} — {String(chapters.length).padStart(2, "0")} · {current.name}
              </div>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-5 border-b border-obsidian/12 pb-6 sm:flex-row sm:items-end">
              <p className="max-w-[54ch] text-[0.95rem] leading-relaxed text-graphite">
                {current.description}
              </p>
              <Link
                href={`/${locale}/properties?region=${current.id}`}
                className="btn-tactile inline-flex shrink-0 items-center gap-2 rounded-[1px] bg-obsidian px-5 py-2.5 text-[0.82rem] font-medium text-chalk hover:bg-graphite"
              >
                <span>{dict.viewRegion}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
