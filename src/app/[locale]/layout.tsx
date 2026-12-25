import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COMPANY, isLocale, LOCALE_HREFLANG, LOCALES, SITE_URL } from "@/lib/company";
import { getDictionary } from "@/lib/i18n";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  const languages: Record<string, string> = {};
  for (const loc of LOCALES) {
    languages[LOCALE_HREFLANG[loc]] = `${SITE_URL}/${loc}`;
  }
  languages["x-default"] = `${SITE_URL}/pt`;

  return {
    title: {
      default: `${COMPANY.name} — ${dict.footer.tagline}`,
      template: `%s · ${COMPANY.name}`,
    },
    description: dict.hero.headline,
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages,
    },
    openGraph: {
      title: COMPANY.name,
      description: dict.hero.headline,
      url: `${SITE_URL}/${locale}`,
      siteName: COMPANY.name,
      type: "website",
      images: [
        {
          url: `${SITE_URL}/images/properties/hb0726.webp`,
          width: 1280,
          height: 960,
          alt: COMPANY.name,
        },
      ],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: COMPANY.name,
    url: `${SITE_URL}/${locale}`,
    email: COMPANY.email,
    telephone: COMPANY.primaryPhone.display,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${COMPANY.address.office}, ${COMPANY.address.street}`,
      postalCode: "2710-444",
      addressLocality: "Sintra",
      addressCountry: "PT",
    },
    sameAs: COMPANY.socials.map((s) => s.href),
    license: COMPANY.ami,
    areaServed: [
      "Sintra",
      "Cascais",
      "Estoril",
      "Lisbon",
      "Ericeira",
      "Costa do Alentejo",
      "Algarve",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
