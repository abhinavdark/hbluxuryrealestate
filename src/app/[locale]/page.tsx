import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { ConciergeDock } from "@/components/ConciergeDock";
import { CurtainPlate } from "@/components/CurtainPlate";
import { HeroSection } from "@/components/HeroSection";
import { KineticBand } from "@/components/KineticBand";
import { ParallaxLayer } from "@/components/ParallaxLayer";
import { QuickFindBar } from "@/components/QuickFindBar";
import { RegionChapters } from "@/components/RegionChapters";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  formatPrice,
  getAllProperties,
  getAllRegions,
  getFeaturedProperties,
  getRegionCounts,
  toPropertySummary,
} from "@/lib/catalog";
import { buildWhatsAppHref, COMPANY, isLocale } from "@/lib/company";
import { getDictionary } from "@/lib/i18n";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const allProperties = getAllProperties();
  const featured = getFeaturedProperties();
  const heroSlides = featured.slice(0, 3).map((p) => toPropertySummary(p, locale));

  const monographPlates = featured.slice(0, 4);
  const advisoryItems = allProperties
    .filter((p) => p.isOffMarketHighlight)
    .slice(0, 3);

  const regions = getAllRegions();
  const regionCounts = getRegionCounts();
  const regionChapters = regions.map((r) => ({
    id: r.id,
    name: r.name[locale],
    subtitle: r.subtitle[locale],
    description: r.description[locale],
    coverImage: r.coverImage,
    coverAlt: r.coverAlt[locale],
    count: regionCounts.get(r.id) ?? 0,
  }));

  const manifestoImage = allProperties.find((p) => p.id === "hb0782") ?? allProperties[0];

  const ledgerItems = [
    { value: "AMI 18333", label: locale === "pt" ? "Mediação licenciada" : "Licensed brokerage" },
    { value: String(regions.length).padStart(2, "0"), label: locale === "pt" ? "Regiões prime ativas" : "Active prime enclaves" },
    { value: String(allProperties.length).padStart(2, "0"), label: locale === "pt" ? "Residências em destaque" : "Curated residences" },
    { value: "PT · EN · FR · ES", label: locale === "pt" ? "Consultoria multilingue" : "Multilingual advisory" },
  ];

  const quickFindLabels = {
    allRegions: dict.catalogue.allRegions,
    allTypes: dict.catalogue.allTypes,
    region: dict.catalogue.regionFilter,
    type: dict.catalogue.typeFilter,
    cta: dict.hero.ctaPrimary,
    villa: dict.catalogue.categories.villa,
    penthouse: dict.catalogue.categories.penthouse,
    apartment: dict.catalogue.categories.apartment,
    estate: dict.catalogue.categories.estate,
    land: dict.catalogue.categories.land,
    directNote: `${COMPANY.ami} · Sintra`,
  };

  return (
    <div className="min-h-screen bg-chalk text-obsidian">
      {/* 1. Floating Translucent Header + GPU Scroll Progress Hairline */}
      <SiteHeader locale={locale} dict={dict.nav} overlay />

      <main>
        {/* 2. Full-Bleed Layered Hero with Interactive Residence Switcher */}
        <HeroSection
          locale={locale}
          dict={dict}
          featuredSlides={heroSlides}
        />

        {/* High-converting hairline quick-finder bar */}
        <QuickFindBar
          locale={locale}
          regions={regions.map((r) => ({ id: r.id, name: r.name[locale] }))}
          labels={quickFindLabels}
        />

        {/* Quiet factual credentials ledger */}
        <section aria-label="Credentials" className="border-b border-obsidian/12 bg-chalk">
          <div className="mx-auto grid max-w-[1680px] grid-cols-2 divide-x divide-y divide-obsidian/10 sm:grid-cols-4 sm:divide-y-0">
            {ledgerItems.map((item) => (
              <div key={item.label} className="px-5 py-7 sm:px-8 lg:px-10 lg:py-9">
                <p className="font-display text-[clamp(1.45rem,2.4vw,2.1rem)] font-light tabular-nums leading-none tracking-[-0.02em] text-obsidian">
                  {item.value}
                </p>
                <p className="mt-2 text-[0.76rem] text-pewter">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Remarkable Residences — Tactile Travertine + Curtain Reveal Plates */}
        <section className="grain-light bg-travertine py-24 sm:py-28 lg:py-36">
          <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-14">
            <Reveal className="flex flex-col justify-between gap-6 border-b border-obsidian/12 pb-10 lg:flex-row lg:items-end">
              <div className="max-w-[58ch]">
                <h2 className="font-display text-[clamp(2.6rem,5.4vw,4.9rem)] font-light leading-[0.95] tracking-[-0.03em] text-obsidian">
                  {locale === "pt" ? (
                    <>
                      Residências de <em className="italic">referência</em>
                    </>
                  ) : locale === "fr" ? (
                    <>
                      Résidences <em className="italic">remarquables</em>
                    </>
                  ) : locale === "es" ? (
                    <>
                      Residencias <em className="italic">singulares</em>
                    </>
                  ) : (
                    <>
                      Remarkable <em className="italic">residences</em>
                    </>
                  )}
                </h2>
                <p className="mt-5 text-[1rem] leading-relaxed text-pewter">
                  {dict.home.remarkableIntro}
                </p>
              </div>
              <Link
                href={`/${locale}/properties`}
                className="hairline-link shrink-0 self-start pb-1 text-[0.88rem] font-medium text-obsidian lg:self-auto"
              >
                <span>{dict.home.viewAll}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>

            {/* Alternating wide / tall two-up architectural plates with clip-path curtain reveal */}
            <div className="mt-14 space-y-20 lg:space-y-28">
              {/* Row 1: Wide left (7 cols) + Tall right (5 cols) */}
              <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
                {monographPlates[0] && (
                  <article className="group lg:col-span-7">
                    <CurtainPlate>
                      <Link
                        href={`/${locale}/properties/${monographPlates[0].slug}`}
                        className="relative block aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-obsidian/10 bg-obsidian/5"
                      >
                        <Image
                          src={monographPlates[0].image}
                          alt={monographPlates[0].imageAlt[locale]}
                          fill
                          quality={80}
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="plate-zoom object-cover"
                        />
                      </Link>
                    </CurtainPlate>
                    <Reveal className="mt-5 flex flex-wrap items-baseline justify-between gap-4 border-b border-obsidian/12 pb-4">
                      <div>
                        <p className="text-[0.76rem] tabular-nums tracking-[0.02em] text-pewter">
                          01 · {monographPlates[0].locationLabel} · {monographPlates[0].ref}
                          {monographPlates[0].bedrooms > 0 && ` · ${monographPlates[0].bedrooms} ${dict.catalogue.bedsShort}`}
                        </p>
                        <h3 className="mt-1.5 font-display text-[clamp(1.7rem,2.6vw,2.45rem)] font-normal leading-[1.06] tracking-[-0.02em] text-obsidian">
                          <Link href={`/${locale}/properties/${monographPlates[0].slug}`}>
                            {monographPlates[0].title[locale]}
                          </Link>
                        </h3>
                      </div>
                      <div className="text-right">
                        <p className="text-[1rem] font-medium tabular-nums text-obsidian">
                          {formatPrice(
                            monographPlates[0].priceEur,
                            locale,
                            dict.catalogue.priceOnRequest
                          )}
                        </p>
                        <Link
                          href={`/${locale}/properties/${monographPlates[0].slug}`}
                          className="hairline-link mt-1 text-[0.78rem] text-pewter hover:text-obsidian"
                        >
                          <span>{dict.hero.exploreResidence}</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      </div>
                    </Reveal>
                  </article>
                )}

                {monographPlates[1] && (
                  <article className="group lg:col-span-5">
                    <CurtainPlate>
                      <Link
                        href={`/${locale}/properties/${monographPlates[1].slug}`}
                        className="relative block aspect-[4/5] w-full overflow-hidden rounded-[2px] border border-obsidian/10 bg-obsidian/5"
                      >
                        <Image
                          src={monographPlates[1].image}
                          alt={monographPlates[1].imageAlt[locale]}
                          fill
                          quality={80}
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="plate-zoom object-cover"
                        />
                      </Link>
                    </CurtainPlate>
                    <Reveal delayMs={90} className="mt-5 flex flex-wrap items-baseline justify-between gap-4 border-b border-obsidian/12 pb-4">
                      <div>
                        <p className="text-[0.76rem] tabular-nums tracking-[0.02em] text-pewter">
                          02 · {monographPlates[1].locationLabel} · {monographPlates[1].ref}
                          {monographPlates[1].plotAreaSqm && ` · ${monographPlates[1].plotAreaSqm} ${dict.catalogue.sqm}`}
                        </p>
                        <h3 className="mt-1.5 font-display text-[clamp(1.55rem,2.3vw,2.15rem)] font-normal leading-[1.08] tracking-[-0.02em] text-obsidian">
                          <Link href={`/${locale}/properties/${monographPlates[1].slug}`}>
                            {monographPlates[1].title[locale]}
                          </Link>
                        </h3>
                      </div>
                      <div className="text-right">
                        <p className="text-[1rem] font-medium tabular-nums text-obsidian">
                          {formatPrice(
                            monographPlates[1].priceEur,
                            locale,
                            dict.catalogue.priceOnRequest
                          )}
                        </p>
                        <Link
                          href={`/${locale}/properties/${monographPlates[1].slug}`}
                          className="hairline-link mt-1 text-[0.78rem] text-pewter hover:text-obsidian"
                        >
                          <span>{dict.hero.exploreResidence}</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      </div>
                    </Reveal>
                  </article>
                )}
              </div>

              {/* Row 2: Tall left (5 cols) + Wide right (7 cols) */}
              <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                {monographPlates[2] && (
                  <article className="group lg:col-span-5">
                    <CurtainPlate>
                      <Link
                        href={`/${locale}/properties/${monographPlates[2].slug}`}
                        className="relative block aspect-[4/5] w-full overflow-hidden rounded-[2px] border border-obsidian/10 bg-obsidian/5"
                      >
                        <Image
                          src={monographPlates[2].image}
                          alt={monographPlates[2].imageAlt[locale]}
                          fill
                          quality={80}
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="plate-zoom object-cover"
                        />
                      </Link>
                    </CurtainPlate>
                    <Reveal className="mt-5 flex flex-wrap items-baseline justify-between gap-4 border-b border-obsidian/12 pb-4">
                      <div>
                        <p className="text-[0.76rem] tabular-nums tracking-[0.02em] text-pewter">
                          03 · {monographPlates[2].locationLabel} · {monographPlates[2].ref}
                          {monographPlates[2].bedrooms > 0 && ` · ${monographPlates[2].bedrooms} ${dict.catalogue.bedsShort}`}
                        </p>
                        <h3 className="mt-1.5 font-display text-[clamp(1.55rem,2.3vw,2.15rem)] font-normal leading-[1.08] tracking-[-0.02em] text-obsidian">
                          <Link href={`/${locale}/properties/${monographPlates[2].slug}`}>
                            {monographPlates[2].title[locale]}
                          </Link>
                        </h3>
                      </div>
                      <div className="text-right">
                        <p className="text-[1rem] font-medium tabular-nums text-obsidian">
                          {formatPrice(
                            monographPlates[2].priceEur,
                            locale,
                            dict.catalogue.priceOnRequest
                          )}
                        </p>
                        <Link
                          href={`/${locale}/properties/${monographPlates[2].slug}`}
                          className="hairline-link mt-1 text-[0.78rem] text-pewter hover:text-obsidian"
                        >
                          <span>{dict.hero.exploreResidence}</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      </div>
                    </Reveal>
                  </article>
                )}

                {monographPlates[3] && (
                  <article className="group lg:col-span-7">
                    <CurtainPlate>
                      <Link
                        href={`/${locale}/properties/${monographPlates[3].slug}`}
                        className="relative block aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-obsidian/10 bg-obsidian/5"
                      >
                        <Image
                          src={monographPlates[3].image}
                          alt={monographPlates[3].imageAlt[locale]}
                          fill
                          quality={80}
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="plate-zoom object-cover"
                        />
                      </Link>
                    </CurtainPlate>
                    <Reveal delayMs={90} className="mt-5 flex flex-wrap items-baseline justify-between gap-4 border-b border-obsidian/12 pb-4">
                      <div>
                        <p className="text-[0.76rem] tabular-nums tracking-[0.02em] text-pewter">
                          04 · {monographPlates[3].locationLabel} · {monographPlates[3].ref}
                          {monographPlates[3].bedrooms > 0 && ` · ${monographPlates[3].bedrooms} ${dict.catalogue.bedsShort}`}
                        </p>
                        <h3 className="mt-1.5 font-display text-[clamp(1.7rem,2.6vw,2.45rem)] font-normal leading-[1.06] tracking-[-0.02em] text-obsidian">
                          <Link href={`/${locale}/properties/${monographPlates[3].slug}`}>
                            {monographPlates[3].title[locale]}
                          </Link>
                        </h3>
                      </div>
                      <div className="text-right">
                        <p className="text-[1rem] font-medium tabular-nums text-obsidian">
                          {formatPrice(
                            monographPlates[3].priceEur,
                            locale,
                            dict.catalogue.priceOnRequest
                          )}
                        </p>
                        <Link
                          href={`/${locale}/properties/${monographPlates[3].slug}`}
                          className="hairline-link mt-1 text-[0.78rem] text-pewter hover:text-obsidian"
                        >
                          <span>{dict.hero.exploreResidence}</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      </div>
                    </Reveal>
                  </article>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Dark Contrast Manifesto Split — Tactile Obsidian Grain + Parallax */}
        <section className="dark-surface grain-dark grid bg-obsidian text-chalk lg:grid-cols-2">
          <div className="relative min-h-[420px] overflow-hidden lg:min-h-[760px]">
            <ParallaxLayer range={36} className="absolute -inset-10">
              <Image
                src={manifestoImage.image}
                alt={manifestoImage.imageAlt[locale]}
                fill
                quality={80}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </ParallaxLayer>
          </div>

          <div className="flex flex-col justify-center px-6 py-20 sm:px-12 lg:px-16 xl:px-24">
            <Reveal>
              <p className="text-[0.8rem] tabular-nums tracking-[0.05em] text-pewter-dark">
                {COMPANY.amiFull}
              </p>
              <h2 className="mt-5 max-w-[14ch] font-display text-[clamp(2.55rem,4.9vw,4.5rem)] font-light leading-[0.95] tracking-[-0.03em] text-chalk">
                {locale === "pt" ? (
                  <>
                    Uma perspetiva <em className="italic">distinta</em> na mediação prime.
                  </>
                ) : locale === "fr" ? (
                  <>
                    Une approche <em className="italic">singulière</em> du courtage privé.
                  </>
                ) : locale === "es" ? (
                  <>
                    Una perspectiva <em className="italic">distinta</em> en intermediación prime.
                  </>
                ) : (
                  <>
                    A <em className="italic">different</em> perspective on private brokerage.
                  </>
                )}
              </h2>
              <p className="mt-8 max-w-[54ch] text-[1rem] leading-[1.72] text-chalk/86">
                {dict.home.manifestoBody}
              </p>
              <p className="mt-5 max-w-[54ch] text-[0.95rem] leading-[1.72] text-pewter-dark">
                {dict.home.manifestoSecondary}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Link
                  href={`/${locale}/about`}
                  className="btn-tactile inline-flex items-center gap-2 rounded-[1px] bg-chalk px-6 py-3 text-[0.84rem] font-medium text-obsidian hover:bg-travertine"
                >
                  <span>{dict.home.manifestoCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={`/${locale}/services`}
                  className="hairline-link pb-1 text-[0.86rem] text-chalk/85 hover:text-chalk"
                >
                  <span>{dict.nav.services}</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. Interactive Region Chapters */}
        <RegionChapters
          locale={locale}
          dict={dict.home}
          chapters={regionChapters}
        />

        {/* 6. Kinetic Architectural Statement Band */}
        <KineticBand
          line1={dict.home.kineticLine1}
          line2={dict.home.kineticLine2}
        />

        {/* 7. Land, Estates & Dual-Path Off-Market Conversion Band */}
        <section className="grain-light bg-chalk py-24 sm:py-28 lg:py-36">
          <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-14">
            <Reveal className="flex flex-col justify-between gap-6 border-b border-obsidian/12 pb-10 lg:flex-row lg:items-end">
              <div className="max-w-[58ch]">
                <h2 className="font-display text-[clamp(2.4rem,4.8vw,4.2rem)] font-light leading-[0.95] tracking-[-0.03em] text-obsidian">
                  {locale === "pt" ? (
                    <>
                      Terrenos, quintas &amp; <em className="italic">mandatos</em> privados
                    </>
                  ) : locale === "fr" ? (
                    <>
                      Terrains, domaines &amp; <em className="italic">mandats</em> privés
                    </>
                  ) : locale === "es" ? (
                    <>
                      Terrenos, fincas y <em className="italic">mandatos</em> privados
                    </>
                  ) : (
                    <>
                      Land, estates &amp; <em className="italic">private</em> mandates
                    </>
                  )}
                </h2>
                <p className="mt-5 text-[1rem] leading-relaxed text-pewter">
                  {dict.home.advisoryIntro}
                </p>
              </div>
              <Link
                href={`/${locale}/properties?type=land`}
                className="hairline-link shrink-0 self-start pb-1 text-[0.88rem] font-medium text-obsidian lg:self-auto"
              >
                <span>{dict.home.viewAll}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>

            <div className="mt-14 grid gap-10 lg:grid-cols-12">
              {advisoryItems.map((item, idx) => (
                <article
                  key={item.id}
                  className={`group flex flex-col ${idx === 0 ? "lg:col-span-5" : idx === 1 ? "lg:col-span-4" : "lg:col-span-3"}`}
                >
                  <CurtainPlate>
                    <Link
                      href={`/${locale}/properties/${item.slug}`}
                      className="relative block aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-obsidian/10 bg-travertine"
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt[locale]}
                        fill
                        quality={80}
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="plate-zoom object-cover"
                      />
                    </Link>
                  </CurtainPlate>
                  <Reveal delayMs={idx * 70}>
                    <p className="mt-4 text-[0.76rem] tabular-nums text-pewter">
                      {item.category === "land"
                        ? dict.home.advisoryPlotsLabel
                        : dict.home.advisoryEstatesLabel}{" "}
                      · {item.ref}
                      {item.plotAreaSqm && ` · ${item.plotAreaSqm.toLocaleString(locale === "pt" ? "pt-PT" : "en-GB")} ${dict.catalogue.sqm}`}
                    </p>
                    <h3 className="mt-1.5 font-display text-[1.58rem] font-normal leading-[1.12] tracking-[-0.015em] text-obsidian">
                      <Link href={`/${locale}/properties/${item.slug}`}>
                        {item.title[locale]}
                      </Link>
                    </h3>
                    <p className="mt-2 text-[0.9rem] font-medium tabular-nums text-graphite">
                      {formatPrice(item.priceEur, locale, dict.catalogue.priceOnRequest)}
                    </p>
                  </Reveal>
                </article>
              ))}
            </div>

            {/* Dual-path high-converting private desk split (Buyers + Sellers) */}
            <div className="mt-16 grid gap-px border border-obsidian/12 bg-obsidian/12 lg:grid-cols-2">
              <div className="grain-light flex flex-col justify-between bg-travertine p-8 sm:p-12">
                <div>
                  <p className="text-[0.76rem] tracking-[0.04em] text-pewter">
                    {dict.home.advisoryOffMarketLabel}
                  </p>
                  <h3 className="mt-2.5 font-display text-[clamp(1.9rem,3vw,2.7rem)] font-light leading-[1.02] tracking-[-0.025em] text-obsidian">
                    {dict.home.advisoryOffMarketTitle}
                  </h3>
                  <p className="mt-3.5 max-w-[48ch] text-[0.95rem] leading-relaxed text-graphite">
                    {dict.home.advisoryOffMarketBody}
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/${locale}/contact`}
                    className="btn-tactile inline-flex items-center gap-2 rounded-[1px] bg-obsidian px-6 py-3 text-[0.84rem] font-medium text-chalk hover:bg-graphite"
                  >
                    <span>{dict.home.advisoryOffMarketCta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={buildWhatsAppHref("Hello HB Luxury Real Estate, I would like confidential access to your off-market portfolio.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-tactile inline-flex items-center gap-2 rounded-[1px] border border-obsidian/30 px-5 py-3 text-[0.84rem] font-medium text-obsidian hover:border-obsidian"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="dark-surface grain-dark flex flex-col justify-between bg-obsidian p-8 text-chalk sm:p-12">
                <div>
                  <p className="text-[0.76rem] tracking-[0.04em] text-pewter-dark">
                    {dict.nav.sell} · {COMPANY.ami}
                  </p>
                  <h3 className="mt-2.5 font-display text-[clamp(1.9rem,3vw,2.7rem)] font-light leading-[1.02] tracking-[-0.025em] text-chalk">
                    {locale === "pt" ? (
                      <>
                        Avaliação <em className="italic">confidencial</em> do seu imóvel
                      </>
                    ) : (
                      <>
                        Confidential property <em className="italic">valuation</em>
                      </>
                    )}
                  </h3>
                  <p className="mt-3.5 max-w-[48ch] text-[0.95rem] leading-relaxed text-pewter-dark">
                    {dict.pages.sellIntro}
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/${locale}/sell`}
                    className="btn-tactile inline-flex items-center gap-2 rounded-[1px] bg-chalk px-6 py-3 text-[0.84rem] font-medium text-obsidian hover:bg-travertine"
                  >
                    <span>{dict.home.officeSellerCta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={COMPANY.primaryPhone.href}
                    className="text-[0.84rem] tabular-nums text-chalk/80 hover:text-chalk"
                  >
                    {COMPANY.primaryPhone.display}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Private Office & Contact Split */}
        <section className="grain-light border-t border-obsidian/12 bg-travertine py-24 sm:py-28 lg:py-32">
          <div className="mx-auto grid max-w-[1680px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:items-end lg:px-14">
            <Reveal className="lg:col-span-6">
              <h2 className="font-display text-[clamp(2.4rem,4.8vw,4.3rem)] font-light leading-[0.95] tracking-[-0.03em] text-obsidian">
                {locale === "pt" ? (
                  <>
                    Visite o <em className="italic">escritório</em> privado
                  </>
                ) : (
                  <>
                    Visit the <em className="italic">private</em> office
                  </>
                )}
              </h2>
              <p className="mt-5 max-w-[50ch] text-[1rem] leading-relaxed text-graphite">
                {dict.home.officeIntro}
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href={`/${locale}/contact`}
                  className="btn-tactile inline-flex items-center gap-2 rounded-[1px] bg-obsidian px-6 py-3.5 text-[0.86rem] font-medium text-chalk hover:bg-graphite"
                >
                  <span>{dict.home.officeContactCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={COMPANY.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile inline-flex items-center gap-2 rounded-[1px] border border-obsidian px-6 py-3.5 text-[0.86rem] font-medium text-obsidian hover:bg-obsidian hover:text-chalk"
                >
                  <span>Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal delayMs={80} className="grid gap-8 border-t border-obsidian/12 pt-8 sm:grid-cols-2 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <div>
                <p className="text-[0.76rem] text-pewter">{dict.home.officeAddressLabel}</p>
                <p className="mt-2 text-[0.96rem] font-medium text-obsidian">
                  {COMPANY.address.office}
                </p>
                <p className="mt-1 text-[0.9rem] leading-relaxed text-graphite">
                  {COMPANY.address.street}
                  <br />
                  {COMPANY.address.postalCity}, {COMPANY.address.country}
                </p>
              </div>

              <div>
                <p className="text-[0.76rem] text-pewter">{dict.home.officePhoneLabel}</p>
                <div className="mt-2 space-y-1 text-[0.94rem] font-medium tabular-nums text-obsidian">
                  {COMPANY.phones.map((ph) => (
                    <p key={ph.raw}>
                      <a href={ph.href} className="hover:opacity-75">
                        {ph.display}
                      </a>
                    </p>
                  ))}
                </div>
                <p className="mt-3">
                  <a
                    href={buildWhatsAppHref("Hello HB Luxury Real Estate, I would like to arrange a private consultation.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hairline-link text-[0.84rem] font-medium text-obsidian"
                  >
                    <span>{dict.home.whatsappDirect}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </p>
              </div>

              <div>
                <p className="text-[0.76rem] text-pewter">{dict.home.officeEmailLabel}</p>
                <p className="mt-2 break-all text-[0.9rem] font-medium text-obsidian">
                  <a href={`mailto:${COMPANY.email}`} className="hover:opacity-75">
                    {COMPANY.email}
                  </a>
                </p>
              </div>

              <div>
                <p className="text-[0.76rem] text-pewter">{dict.home.officeHoursLabel}</p>
                <p className="mt-2 text-[0.9rem] text-graphite">{COMPANY.hours[locale]}</p>
                <p className="mt-1 text-[0.82rem] tabular-nums text-pewter">{COMPANY.ami}</p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} dict={dict} />

      {/* Quiet scroll-triggered private concierge bar */}
      <ConciergeDock
        locale={locale}
        viewingLabel={dict.nav.bookViewing}
        whatsappLabel="WhatsApp"
      />
    </div>
  );
}
