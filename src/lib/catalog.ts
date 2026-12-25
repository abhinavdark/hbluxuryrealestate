import { cache } from "react";
import { PROPERTIES, REGIONS } from "@/data/properties";
import type { Locale, Property, PropertySummary, RegionId, RegionInfo } from "./types";

const propertyBySlug = new Map<string, Property>(PROPERTIES.map((p) => [p.slug, p]));
const regionById = new Map<RegionId, RegionInfo>(REGIONS.map((r) => [r.id, r]));

export const getAllProperties = cache((): Property[] => PROPERTIES);

export const getPropertyBySlug = cache((slug: string): Property | undefined => {
  return propertyBySlug.get(slug);
});

export const getFeaturedProperties = cache((): Property[] => {
  return [...PROPERTIES]
    .filter((p) => typeof p.featuredRank === "number")
    .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));
});

export const getAllRegions = cache((): RegionInfo[] => REGIONS);

export const getRegionById = cache((id: RegionId): RegionInfo | undefined => {
  return regionById.get(id);
});

export const getRegionCounts = cache((): Map<RegionId, number> => {
  const counts = new Map<RegionId, number>();
  for (const r of REGIONS) counts.set(r.id, 0);
  for (const p of PROPERTIES) {
    counts.set(p.region, (counts.get(p.region) ?? 0) + 1);
  }
  return counts;
});

export function toPropertySummary(property: Property, locale: Locale): PropertySummary {
  return {
    id: property.id,
    slug: property.slug,
    ref: property.ref,
    business: property.business,
    category: property.category,
    region: property.region,
    locationLabel: property.locationLabel,
    priceEur: property.priceEur,
    isMonthlyRent: property.isMonthlyRent,
    bedrooms: property.bedrooms,
    bathrooms: property.bathrooms,
    interiorAreaSqm: property.interiorAreaSqm,
    plotAreaSqm: property.plotAreaSqm,
    title: property.title[locale],
    summary: property.summary[locale],
    image: property.image,
    imageAlt: property.imageAlt[locale],
    isNewDevelopment: property.isNewDevelopment,
  };
}

export function getPropertySummaries(locale: Locale): PropertySummary[] {
  return PROPERTIES.map((p) => toPropertySummary(p, locale));
}

export function getRelatedProperties(current: Property, limit = 3): Property[] {
  const sameRegion = PROPERTIES.filter((p) => p.id !== current.id && p.region === current.region);
  const others = PROPERTIES.filter((p) => p.id !== current.id && p.region !== current.region);
  return [...sameRegion, ...others].slice(0, limit);
}

export function formatPrice(
  priceEur: number | null,
  locale: Locale,
  priceOnRequest: string,
  perMonth?: string,
  isMonthlyRent?: boolean
): string {
  if (priceEur === null) return priceOnRequest;
  const intlLocale =
    locale === "pt" ? "pt-PT" : locale === "fr" ? "fr-FR" : locale === "es" ? "es-ES" : "en-GB";
  const formatted = new Intl.NumberFormat(intlLocale, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(priceEur);
  return isMonthlyRent && perMonth ? `${formatted} ${perMonth}` : formatted;
}
