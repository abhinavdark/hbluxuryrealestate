import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { PropertyGallery } from "@/components/PropertyGallery";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  formatPrice,
  getAllProperties,
  getPropertyBySlug,
  getRelatedProperties,
} from "@/lib/catalog";
import {
  buildMailtoHref,
  buildWhatsAppHref,
  COMPANY,
  isLocale,
  LOCALES,
  SITE_URL,
} from "@/lib/company";
import { getDictionary } from "@/lib/i18n";

export function generateStaticParams() {
  const properties = getAllProperties();
  return LOCALES.flatMap((locale) =>
    properties.map((property) => ({ locale, slug: property.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const property = getPropertyBySlug(slug);
  if (!property) return {};

  return {
    title: `${property.title[locale]} (${property.ref})`,
    description: property.summary[locale],
    openGraph: {
      title: property.title[locale],
      description: property.summary[locale],
      images: [{ url: `${SITE_URL}${property.image}`, width: 1280, height: 960 }],
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const dict = getDictionary(locale);
  const related = getRelatedProperties(property, 3);
  const priceDisplay = formatPrice(
    property.priceEur,
    locale,
    dict.catalogue.priceOnRequest,
    dict.catalogue.perMonth,
    property.isMonthlyRent
  );

  const enquiryMessage = `Hello HB Luxury Real Estate, I would like to request details and arrange a private viewing for ${property.title[locale]} (Ref. ${property.ref}, ${property.locationLabel}).`;
  const whatsappHref = buildWhatsAppHref(enquiryMessage);
  const mailtoHref = buildMailtoHref(
    `Private Enquiry — ${property.ref} · ${property.title[locale]}`,
    enquiryMessage
  );

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: COMPANY.name, item: `${SITE_URL}/${locale}` },
      { "@type": "ListItem", position: 2, name: dict.nav.properties, item: `${SITE_URL}/${locale}/properties` },
      { "@type": "ListItem", position: 3, name: property.title[locale], item: `${SITE_URL}/${locale}/properties/${property.slug}` },
    ],
  };

  const specs = [
    { label: dict.detail.price, value: priceDisplay },
    { label: dict.detail.reference, value: property.ref },
    ...(property.bedrooms > 0 ? [{ label: dict.detail.bedrooms, value: String(property.bedrooms) }] : []),
    ...(property.bathrooms > 0 ? [{ label: dict.detail.bathrooms, value: String(property.bathrooms) }] : []),
    ...(property.plotAreaSqm
      ? [
          {
            label: dict.detail.plotArea,
            value: `${property.plotAreaSqm.toLocaleString(locale === "pt" ? "pt-PT" : "en-GB")} ${dict.catalogue.sqm}`,
          },
        ]
      : []),
    ...(property.condition ? [{ label: dict.detail.condition, value: property.condition }] : []),
  ];

  return (
    <div className="min-h-screen bg-chalk text-obsidian">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SiteHeader locale={locale} dict={dict.nav} overlay />

      <main>
        <PropertyGallery
          image={property.image}
          imageAlt={property.imageAlt[locale]}
          title={property.title[locale]}
          locationLabel={property.locationLabel}
          reference={property.ref}
          dict={dict.detail}
        />

        {/* Breadcrumb return */}
        <div className="border-b border-hairline bg-chalk">
          <div className="mx-auto flex max-w-[1680px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-14">
            <Link
              href={`/${locale}/properties`}
              className="inline-flex items-center gap-2 text-[0.84rem] text-pewter transition-colors hover:text-obsidian"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dict.detail.backToCatalogue}</span>
            </Link>
            <a
              href={property.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hairline-link text-[0.8rem] text-pewter hover:text-obsidian"
            >
              <span>{dict.detail.sourceListing}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Hairline Architectural Spec Grid */}
        <section className="border-b border-hairline bg-travertine">
          <div className="mx-auto grid max-w-[1680px] grid-cols-2 divide-x divide-y divide-hairline sm:grid-cols-3 lg:grid-cols-5 lg:divide-y-0">
            {specs.slice(0, 5).map((spec) => (
              <div key={spec.label} className="px-5 py-6 sm:px-8 lg:py-8">
                <p className="text-[0.76rem] text-pewter">{spec.label}</p>
                <p className="mt-2 font-display text-[clamp(1.35rem,2vw,1.8rem)] font-medium tabular-nums text-obsidian">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Overview + Sticky Private Enquiry Desk */}
        <section className="bg-chalk py-16 sm:py-24 lg:py-28">
          <div className="mx-auto grid max-w-[1680px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-14">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.8rem)] font-light leading-[1.1] text-obsidian">
                {dict.detail.overview}
              </h2>
              <p className="mt-6 max-w-[68ch] text-[1.03rem] leading-[1.78] text-graphite">
                {property.description[locale]}
              </p>

              <div className="mt-12 border-t border-hairline pt-10">
                <h2 className="font-display text-[1.75rem] font-normal text-obsidian">
                  {dict.detail.highlights}
                </h2>
                <ul className="mt-6 grid gap-3.5 sm:grid-cols-2">
                  {property.highlights[locale].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[0.94rem] leading-relaxed text-graphite"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-obsidian" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-12 border-l-2 border-obsidian bg-travertine p-6 sm:p-8">
                <h3 className="text-[0.9rem] font-medium text-obsidian">
                  {dict.detail.locationNoteTitle}
                </h3>
                <p className="mt-2 max-w-[58ch] text-[0.9rem] leading-relaxed text-pewter">
                  {dict.detail.locationNoteBody} ({property.municipality} · {property.parish}).
                </p>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="border border-hairline bg-travertine p-7 sm:p-9 lg:sticky lg:top-28">
                <p className="text-[0.78rem] text-pewter">
                  {COMPANY.amiFull} · {property.ref}
                </p>
                <h2 className="mt-2 font-display text-[2rem] font-light leading-[1.1] text-obsidian">
                  {dict.detail.enquiryTitle}
                </h2>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-pewter">
                  {dict.detail.enquirySubtitle}
                </p>

                <div className="mt-7 space-y-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-tactile inline-flex w-full items-center justify-center gap-2 bg-obsidian px-6 py-3.5 text-[0.86rem] font-medium text-chalk hover:bg-graphite"
                  >
                    <span>{dict.detail.enquireWhatsapp}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={mailtoHref}
                    className="btn-tactile inline-flex w-full items-center justify-center gap-2 border border-obsidian px-6 py-3.5 text-[0.86rem] font-medium text-obsidian hover:bg-obsidian hover:text-chalk"
                  >
                    <span>{dict.detail.enquireEmail}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-7 border-t border-hairline pt-6 text-[0.84rem] text-graphite space-y-1.5">
                  <p className="font-medium text-obsidian">{COMPANY.address.office}, Sintra</p>
                  <p className="tabular-nums">{COMPANY.primaryPhone.display}</p>
                  <p className="break-all text-pewter">{COMPANY.email}</p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Related Residences */}
        <section className="border-t border-hairline bg-travertine py-20 sm:py-24">
          <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-14">
            <div className="flex items-end justify-between gap-4 border-b border-hairline pb-6">
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-light text-obsidian">
                {dict.detail.relatedTitle}
              </h2>
              <Link
                href={`/${locale}/properties`}
                className="hairline-link text-[0.84rem] font-medium text-obsidian"
              >
                <span>{dict.home.viewAll}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {related.map((item) => (
                <article key={item.id} className="group">
                  <Link
                    href={`/${locale}/properties/${item.slug}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden bg-obsidian/5"
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt[locale]}
                      fill
                      quality={72}
                      sizes="(max-width: 768px) 100vw, 32vw"
                      className="plate-zoom object-cover"
                    />
                  </Link>
                  <p className="mt-4 text-[0.78rem] text-pewter">
                    {item.locationLabel} · {item.ref}
                  </p>
                  <h3 className="mt-1 font-display text-[1.45rem] font-normal text-obsidian">
                    <Link href={`/${locale}/properties/${item.slug}`}>
                      {item.title[locale]}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-[0.88rem] font-medium tabular-nums text-graphite">
                    {formatPrice(
                      item.priceEur,
                      locale,
                      dict.catalogue.priceOnRequest,
                      dict.catalogue.perMonth,
                      item.isMonthlyRent
                    )}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} dict={dict} />
    </div>
  );
}
