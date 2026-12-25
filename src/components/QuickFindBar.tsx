"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Locale, RegionId } from "@/lib/types";

interface QuickFindRegion {
  id: RegionId;
  name: string;
}

interface QuickFindBarProps {
  locale: Locale;
  regions: QuickFindRegion[];
  labels: {
    allRegions: string;
    allTypes: string;
    region: string;
    type: string;
    cta: string;
    villa: string;
    penthouse: string;
    apartment: string;
    estate: string;
    land: string;
    directNote: string;
  };
}

/**
 * High-converting architectural hairline quick-finder bar seated cleanly
 * below the full-bleed hero fold.
 */
export function QuickFindBar({ locale, regions, labels }: QuickFindBarProps) {
  const router = useRouter();
  const [region, setRegion] = useState("all");
  const [type, setType] = useState("all");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (region !== "all") params.set("region", region);
    if (type !== "all") params.set("type", type);
    const qs = params.toString();
    router.push(`/${locale}/properties${qs ? `?${qs}` : ""}`);
  };

  return (
    <section
      aria-label="Quick residence search"
      className="border-b border-obsidian/12 bg-chalk"
    >
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-14">
        <form
          onSubmit={handleSearch}
          className="grid gap-0 divide-y divide-obsidian/10 lg:grid-cols-12 lg:items-center lg:divide-x lg:divide-y-0"
        >
          <div className="py-5 lg:col-span-4 lg:pr-8">
            <label
              htmlFor="qf-region"
              className="block text-[0.7rem] font-medium tracking-[0.04em] text-pewter"
            >
              {labels.region}
            </label>
            <select
              id="qf-region"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="mt-1 w-full bg-transparent font-display text-[1.3rem] font-normal text-obsidian focus:outline-none"
            >
              <option value="all">{labels.allRegions}</option>
              {regions.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          <div className="py-5 lg:col-span-4 lg:px-8">
            <label
              htmlFor="qf-type"
              className="block text-[0.7rem] font-medium tracking-[0.04em] text-pewter"
            >
              {labels.type}
            </label>
            <select
              id="qf-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="mt-1 w-full bg-transparent font-display text-[1.3rem] font-normal text-obsidian focus:outline-none"
            >
              <option value="all">{labels.allTypes}</option>
              <option value="villa">{labels.villa}</option>
              <option value="penthouse">{labels.penthouse}</option>
              <option value="apartment">{labels.apartment}</option>
              <option value="estate">{labels.estate}</option>
              <option value="land">{labels.land}</option>
            </select>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 py-5 sm:flex-row sm:items-center lg:col-span-4 lg:pl-8">
            <span className="text-[0.78rem] text-pewter">
              {labels.directNote}
            </span>
            <button
              type="submit"
              className="btn-tactile inline-flex shrink-0 items-center gap-2 bg-obsidian px-6 py-3 text-[0.82rem] font-medium text-chalk hover:bg-graphite"
            >
              <span>{labels.cta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
