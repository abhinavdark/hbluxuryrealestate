"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Expand, X } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";

interface PropertyGalleryProps {
  image: string;
  imageAlt: string;
  title: string;
  locationLabel: string;
  reference: string;
  dict: Dictionary["detail"];
}

export function PropertyGallery({
  image,
  imageAlt,
  title,
  locationLabel,
  reference,
  dict,
}: PropertyGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxOpen]);

  return (
    <>
      <section className="dark-surface relative min-h-[72svh] w-full overflow-hidden bg-obsidian text-chalk">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          fetchPriority="high"
          quality={88}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-obsidian/84 via-obsidian/22 to-obsidian/36"
        />

        <div className="relative z-10 mx-auto flex min-h-[72svh] max-w-[1680px] flex-col justify-end px-5 pb-10 pt-28 sm:px-8 sm:pb-14 lg:px-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[64ch]">
              <p className="text-[0.82rem] tracking-[0.04em] text-chalk/85">
                {locationLabel} · {reference}
              </p>
              <h1 className="mt-2 font-display text-[clamp(2.2rem,5vw,4.4rem)] font-light leading-[1.04] tracking-[-0.02em] text-chalk">
                {title}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="btn-tactile inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-chalk/55 bg-obsidian/35 px-5 py-2.5 text-[0.84rem] font-medium text-chalk backdrop-blur-sm hover:bg-chalk hover:text-obsidian lg:self-auto"
            >
              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dict.openGallery}</span>
              <span className="tabular-nums opacity-80">1 / 1</span>
            </button>
          </div>
        </div>
      </section>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/96 p-4 sm:p-10"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label={dict.closeLightbox}
            className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-chalk/30 text-chalk hover:bg-chalk hover:text-obsidian"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative aspect-[4/3] w-full max-w-[1160px]"
          >
            <Image
              src={image}
              alt={imageAlt}
              fill
              quality={88}
              sizes="(max-width: 1200px) 100vw, 1160px"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
