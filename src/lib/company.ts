import type { Locale } from "./types";

export const SITE_URL = "https://www.hbluxuryrealestate.pt";

export const COMPANY = {
  name: "HB Luxury Real Estate",
  founderLine: "by Heloísa Baleia",
  ami: "AMI 18333",
  amiFull: "HB Luxury Real Estate · AMI 18333",
  email: "heloisa.baleia@hbluxuryrealestate.pt",
  phones: [
    { display: "(+351) 967 094 013", href: "tel:+351967094013", raw: "351967094013" },
    { display: "(+351) 967 952 723", href: "tel:+351967952723", raw: "351967952723" },
  ],
  primaryPhone: { display: "(+351) 967 952 723", href: "tel:+351967952723", raw: "351967952723" },
  whatsappUrl: "https://wa.me/351967952723",
  address: {
    office: "Beloura Office Park",
    street: "Rua do Centro Empresarial, Edifício 2, Escritório 21",
    postalCity: "2710-444 Sintra",
    country: "Portugal",
    formatted: "Beloura Office Park, Rua do Centro Empresarial, Edifício 2, Escritório 21, 2710-444 Sintra, Portugal",
    mapsUrl: "https://www.google.com/maps?q=38.87400440000000,-9.39928600000000",
  },
  hours: {
    en: "By private appointment",
    pt: "Por marcação prévia",
    fr: "Sur rendez-vous privé",
    es: "Con cita previa",
  } satisfies Record<Locale, string>,
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/hb_luxury_real_estate/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/hb-luxury-real-estate/" },
    { label: "Facebook", href: "https://www.facebook.com/HBLuxuryRealEstate/" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UCmFJwhGOHpjScDXOK45yztA" },
  ],
  legalLinks: {
    complaints: "https://www.livroreclamacoes.pt",
    disputeResolution: "https://www.consumidor.gov.pt",
  },
} as const;

export const LOCALES: Locale[] = ["pt", "en", "fr", "es"];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_HREFLANG: Record<Locale, string> = {
  pt: "pt-PT",
  en: "en-GB",
  fr: "fr-FR",
  es: "es-ES",
};

export const LOCALE_LABELS: Record<Locale, string> = {
  pt: "PT",
  en: "EN",
  fr: "FR",
  es: "ES",
};

export function isLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale);
}

export function buildWhatsAppHref(message: string): string {
  return `${COMPANY.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoHref(subject: string, body: string): string {
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
