export type Locale = "en" | "pt" | "fr" | "es";

export type BusinessType = "sale" | "rent" | "sale-rent";

export type PropertyCategory =
  | "villa"
  | "penthouse"
  | "apartment"
  | "estate"
  | "land";

export type RegionId =
  | "sintra"
  | "cascais-estoril"
  | "lisbon"
  | "ericeira"
  | "alentejo"
  | "algarve";

export interface LocalizedText {
  en: string;
  pt: string;
  fr: string;
  es: string;
}

export interface Property {
  id: string;
  listingId: number;
  slug: string;
  ref: string;
  business: BusinessType;
  category: PropertyCategory;
  region: RegionId;
  locationLabel: string;
  municipality: string;
  parish: string;
  priceEur: number | null;
  priceLabel?: LocalizedText;
  isMonthlyRent?: boolean;
  bedrooms: number;
  bathrooms: number;
  interiorAreaSqm?: number;
  plotAreaSqm?: number;
  condition?: string;
  title: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  highlights: {
    en: string[];
    pt: string[];
    fr: string[];
    es: string[];
  };
  image: string;
  imageAlt: LocalizedText;
  sourceUrl: string;
  featuredRank?: number;
  isNewDevelopment?: boolean;
  isOffMarketHighlight?: boolean;
}

export interface PropertySummary {
  id: string;
  slug: string;
  ref: string;
  business: BusinessType;
  category: PropertyCategory;
  region: RegionId;
  locationLabel: string;
  priceEur: number | null;
  isMonthlyRent?: boolean;
  bedrooms: number;
  bathrooms: number;
  interiorAreaSqm?: number;
  plotAreaSqm?: number;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  isNewDevelopment?: boolean;
}

export interface RegionInfo {
  id: RegionId;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  coverImage: string;
  coverAlt: LocalizedText;
}
