"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search, SlidersHorizontal, X } from "lucide-react";
import { formatPrice } from "@/lib/catalog";
import type { Dictionary } from "@/lib/i18n";
import type { Locale, PropertyCategory, PropertySummary, RegionId } from "@/lib/types";

interface RegionOption {
  id: RegionId;
  name: string;
}

interface PropertyCatalogueClientProps {
  locale: Locale;
  dict: Dictionary["catalogue"];
  properties: PropertySummary[];
  regions: RegionOption[];
}

type SortKey = "featured" | "price-desc" | "price-asc" | "beds-desc";

const CATEGORIES: Array<PropertyCategory | "all"> = [
  "all",
  "villa",
  "penthouse",
  "apartment",
  "estate",
  "land",
];

const PRICE_CEILINGS = [1000000, 1500000, 2500000, 4000000, 7000000];

export function PropertyCatalogueClient({
  locale,
  dict,
  properties,
  regions,
}: PropertyCatalogueClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialRegion = (searchParams.get("region") as RegionId | null) ?? "all";
  const initialCategory = (searchParams.get("type") as PropertyCategory | null) ?? "all";
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [region, setRegion] = useState<string>(initialRegion);
  const [category, setCategory] = useState<PropertyCategory | "all">(
    CATEGORIES.includes(initialCategory) ? initialCategory : "all"
  );
  const [maxPrice, setMaxPrice] = useState<string>("all");
  const [minBeds, setMinBeds] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const [visibleCount, setVisibleCount] = useState(9);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const regionNameMap = useMemo(
    () => new Map<string, string>(regions.map((r) => [r.id, r.name])),
    [regions]
  );

  // Only show tabs for real populated categories (plus "all")
  const activeCategories = useMemo(() => {
    const present = new Set(properties.map((p) => p.category));
    return CATEGORIES.filter((cat) => cat === "all" || present.has(cat));
  }, [properties]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const ceiling = maxPrice === "all" ? null : Number(maxPrice);
    const bedsFloor = minBeds === "all" ? null : Number(minBeds);

    const list = properties.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (region !== "all" && p.region !== region) return false;
      if (ceiling !== null && (p.priceEur === null || p.priceEur > ceiling)) return false;
      if (bedsFloor !== null && p.bedrooms < bedsFloor) return false;
      if (q) {
        const hay = `${p.title} ${p.locationLabel} ${p.ref} ${p.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => (b.priceEur ?? -1) - (a.priceEur ?? -1));
    }
    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => {
        if (a.priceEur === null && b.priceEur === null) return 0;
        if (a.priceEur === null) return 1;
        if (b.priceEur === null) return -1;
        return a.priceEur - b.priceEur;
      });
    }
    if (sortBy === "beds-desc") {
      return [...list].sort((a, b) => b.bedrooms - a.bedrooms);
    }
    return list;
  }, [properties, category, region, maxPrice, minBeds, query, sortBy]);

  const shown = filtered.slice(0, visibleCount);

  const clearAll = () => {
    setQuery("");
    setRegion("all");
    setCategory("all");
    setMaxPrice("all");
    setMinBeds("all");
    setSortBy("featured");
    setVisibleCount(9);
    router.replace(`/${locale}/properties`, { scroll: false });
  };

  const hasActiveFilters =
    query.trim() !== "" ||
    region !== "all" ||
    category !== "all" ||
    maxPrice !== "all" ||
    minBeds !== "all";

  return (
    <div className="mx-auto max-w-[1680px] px-5 pb-24 pt-8 sm:px-8 lg:px-14">
      {/* Category tabs */}
      <div className="flex items-center justify-between gap-4 border-b border-hairline pb-4">
        <div
          role="tablist"
          aria-label={dict.typeFilter}
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          {activeCategories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat);
                  setVisibleCount(9);
                }}
                className={`relative pb-2 text-[0.9rem] transition-colors ${
                  active ? "font-medium text-obsidian" : "text-pewter hover:text-obsidian"
                }`}
              >
                {dict.categories[cat]}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-obsidian"
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-hairline px-4 py-2 text-[0.82rem] font-medium text-obsidian lg:hidden"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{dict.filtersButton}</span>
        </button>
      </div>

      {/* Desktop editorial filter bar */}
      <div className="mt-6 hidden grid-cols-12 gap-4 lg:grid">
        <div className="relative col-span-4">
          <label htmlFor="catalogue-search" className="sr-only">
            {dict.searchPlaceholder}
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-pewter"
            aria-hidden="true"
          />
          <input
            id="catalogue-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(9);
            }}
            placeholder={dict.searchPlaceholder}
            className="w-full border border-hairline bg-chalk py-2.5 pl-10 pr-4 text-[0.88rem] text-obsidian placeholder:text-pewter/80 focus:border-obsidian focus:outline-none"
          />
        </div>

        <div className="col-span-2">
          <label htmlFor="filter-region" className="sr-only">
            {dict.regionFilter}
          </label>
          <select
            id="filter-region"
            value={region}
            onChange={(e) => {
              setRegion(e.target.value);
              setVisibleCount(9);
            }}
            className="w-full border border-hairline bg-chalk px-3 py-2.5 text-[0.88rem] text-obsidian focus:border-obsidian focus:outline-none"
          >
            <option value="all">{dict.allRegions}</option>
            {regions.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        <div className="col-span-2">
          <label htmlFor="filter-price" className="sr-only">
            {dict.priceFilter}
          </label>
          <select
            id="filter-price"
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(e.target.value);
              setVisibleCount(9);
            }}
            className="w-full border border-hairline bg-chalk px-3 py-2.5 text-[0.88rem] text-obsidian focus:border-obsidian focus:outline-none"
          >
            <option value="all">{dict.anyPrice}</option>
            {PRICE_CEILINGS.map((val) => (
              <option key={val} value={val}>
                ≤ €{(val / 1000000).toFixed(val % 1000000 === 0 ? 0 : 1)}M
              </option>
            ))}
          </select>
        </div>

        <div className="col-span-2">
          <label htmlFor="filter-beds" className="sr-only">
            {dict.bedsFilter}
          </label>
          <select
            id="filter-beds"
            value={minBeds}
            onChange={(e) => {
              setMinBeds(e.target.value);
              setVisibleCount(9);
            }}
            className="w-full border border-hairline bg-chalk px-3 py-2.5 text-[0.88rem] text-obsidian focus:border-obsidian focus:outline-none"
          >
            <option value="all">{dict.anyBeds}</option>
            <option value="2">2+ {dict.bedsShort}</option>
            <option value="3">3+ {dict.bedsShort}</option>
            <option value="4">4+ {dict.bedsShort}</option>
            <option value="5">5+ {dict.bedsShort}</option>
          </select>
        </div>

        <div className="col-span-2">
          <label htmlFor="filter-sort" className="sr-only">
            {dict.sortLabel}
          </label>
          <select
            id="filter-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="w-full border border-hairline bg-chalk px-3 py-2.5 text-[0.88rem] text-obsidian focus:border-obsidian focus:outline-none"
          >
            <option value="featured">{dict.sortFeatured}</option>
            <option value="price-desc">{dict.sortPriceDesc}</option>
            <option value="price-asc">{dict.sortPriceAsc}</option>
            <option value="beds-desc">{dict.sortBedsDesc}</option>
          </select>
        </div>
      </div>

      {/* Results count & active chips */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[0.86rem] text-pewter">
          <span className="font-medium tabular-nums text-obsidian">{filtered.length}</span>{" "}
          {dict.resultsCount}
        </p>

        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2">
            {region !== "all" && (
              <button
                type="button"
                onClick={() => setRegion("all")}
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-travertine px-3 py-1 text-[0.78rem] text-obsidian"
              >
                <span>{regionNameMap.get(region) ?? region}</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
            {maxPrice !== "all" && (
              <button
                type="button"
                onClick={() => setMaxPrice("all")}
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-travertine px-3 py-1 text-[0.78rem] text-obsidian"
              >
                <span>≤ €{(Number(maxPrice) / 1000000).toFixed(1)}M</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
            {minBeds !== "all" && (
              <button
                type="button"
                onClick={() => setMinBeds("all")}
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-travertine px-3 py-1 text-[0.78rem] text-obsidian"
              >
                <span>{minBeds}+ {dict.bedsShort}</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={clearAll}
              className="hairline-link ml-2 text-[0.78rem] font-medium text-obsidian"
            >
              {dict.clearFilters}
            </button>
          </div>
        )}
      </div>

      {/* Editorial asymmetric two-column monograph grid */}
      {shown.length === 0 ? (
        <div className="mt-16 border border-hairline bg-travertine px-6 py-20 text-center">
          <h2 className="font-display text-[2rem] font-light text-obsidian">
            {dict.noResultsTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-[48ch] text-[0.95rem] text-pewter">
            {dict.noResultsBody}
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="btn-tactile mt-7 rounded-full bg-obsidian px-6 py-3 text-[0.84rem] font-medium text-chalk"
          >
            {dict.clearFilters}
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:gap-x-12 lg:gap-y-20">
          {shown.map((property) => (
            <article key={property.id} className="group flex flex-col">
              <Link
                href={`/${locale}/properties/${property.slug}`}
                className="relative aspect-[16/11] w-full overflow-hidden rounded-[2px] border border-obsidian/10 bg-travertine"
              >
                <Image
                  src={property.image}
                  alt={property.imageAlt}
                  fill
                  quality={80}
                  sizes="(max-width: 768px) 100vw, 48vw"
                  className="plate-zoom object-cover"
                />
              </Link>

              <div className="mt-5 flex flex-1 flex-col border-b border-hairline pb-6">
                <div className="flex items-baseline justify-between gap-4 text-[0.8rem] text-pewter">
                  <span>{property.locationLabel}</span>
                  <span className="shrink-0 tabular-nums">{property.ref}</span>
                </div>

                <h2 className="mt-2 font-display text-[clamp(1.6rem,2.4vw,2.15rem)] font-normal leading-[1.12] tracking-[-0.01em] text-obsidian">
                  <Link
                    href={`/${locale}/properties/${property.slug}`}
                    className="transition-opacity hover:opacity-75"
                  >
                    {property.title}
                  </Link>
                </h2>

                <p className="mt-2.5 max-w-[54ch] text-[0.92rem] leading-relaxed text-pewter">
                  {property.summary}
                </p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-5 text-[0.86rem]">
                  <span className="font-medium tabular-nums text-obsidian">
                    {formatPrice(
                      property.priceEur,
                      locale,
                      dict.priceOnRequest,
                      dict.perMonth,
                      property.isMonthlyRent
                    )}
                  </span>

                  <div className="flex items-center gap-4 text-pewter tabular-nums">
                    {property.bedrooms > 0 && (
                      <span>
                        {property.bedrooms} {dict.bedsShort}
                      </span>
                    )}
                    {property.bathrooms > 0 && (
                      <span>
                        {property.bathrooms} {dict.bathsShort}
                      </span>
                    )}
                    {property.plotAreaSqm && (
                      <span>
                        {property.plotAreaSqm.toLocaleString(locale === "pt" ? "pt-PT" : "en-GB")} {dict.sqm}
                      </span>
                    )}
                    <Link
                      href={`/${locale}/properties/${property.slug}`}
                      aria-label={property.title}
                      className="text-obsidian transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {visibleCount < filtered.length && (
        <div className="mt-16 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 6)}
            className="btn-tactile rounded-full border border-obsidian px-8 py-3.5 text-[0.86rem] font-medium text-obsidian hover:bg-obsidian hover:text-chalk"
          >
            {dict.loadMore}
          </button>
        </div>
      )}

      {/* Mobile bottom-sheet filter drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={dict.filtersButton}
          className="fixed inset-0 z-50 flex flex-col justify-end bg-obsidian/55 lg:hidden"
        >
          <div className="max-h-[85vh] overflow-y-auto bg-chalk px-6 pb-8 pt-6 text-obsidian">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <h2 className="font-display text-[1.6rem] font-normal">{dict.filtersButton}</h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close"
                className="rounded-full border border-hairline p-2"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="m-search" className="block text-[0.8rem] font-medium text-graphite">
                  {dict.searchPlaceholder}
                </label>
                <input
                  id="m-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="mt-2 w-full border border-hairline bg-chalk px-3.5 py-2.5 text-[0.9rem]"
                />
              </div>

              <div>
                <label htmlFor="m-region" className="block text-[0.8rem] font-medium text-graphite">
                  {dict.regionFilter}
                </label>
                <select
                  id="m-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="mt-2 w-full border border-hairline bg-chalk px-3.5 py-2.5 text-[0.9rem]"
                >
                  <option value="all">{dict.allRegions}</option>
                  {regions.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="m-price" className="block text-[0.8rem] font-medium text-graphite">
                  {dict.priceFilter}
                </label>
                <select
                  id="m-price"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="mt-2 w-full border border-hairline bg-chalk px-3.5 py-2.5 text-[0.9rem]"
                >
                  <option value="all">{dict.anyPrice}</option>
                  {PRICE_CEILINGS.map((val) => (
                    <option key={val} value={val}>
                      ≤ €{(val / 1000000).toFixed(val % 1000000 === 0 ? 0 : 1)}M
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="m-beds" className="block text-[0.8rem] font-medium text-graphite">
                  {dict.bedsFilter}
                </label>
                <select
                  id="m-beds"
                  value={minBeds}
                  onChange={(e) => setMinBeds(e.target.value)}
                  className="mt-2 w-full border border-hairline bg-chalk px-3.5 py-2.5 text-[0.9rem]"
                >
                  <option value="all">{dict.anyBeds}</option>
                  <option value="2">2+ {dict.bedsShort}</option>
                  <option value="3">3+ {dict.bedsShort}</option>
                  <option value="4">4+ {dict.bedsShort}</option>
                  <option value="5">5+ {dict.bedsShort}</option>
                </select>
              </div>

              <div>
                <label htmlFor="m-sort" className="block text-[0.8rem] font-medium text-graphite">
                  {dict.sortLabel}
                </label>
                <select
                  id="m-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  className="mt-2 w-full border border-hairline bg-chalk px-3.5 py-2.5 text-[0.9rem]"
                >
                  <option value="featured">{dict.sortFeatured}</option>
                  <option value="price-desc">{dict.sortPriceDesc}</option>
                  <option value="price-asc">{dict.sortPriceAsc}</option>
                  <option value="beds-desc">{dict.sortBedsDesc}</option>
                </select>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={clearAll}
                className="flex-1 rounded-full border border-hairline py-3 text-[0.86rem] font-medium text-obsidian"
              >
                {dict.clearFilters}
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="flex-1 rounded-full bg-obsidian py-3 text-[0.86rem] font-medium text-chalk"
              >
                {dict.applyFilters} ({filtered.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
