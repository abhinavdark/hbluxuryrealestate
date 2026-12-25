import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PropertyCatalogueClient } from "@/components/PropertyCatalogueClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getAllRegions, getPropertySummaries } from "@/lib/catalog";
import { isLocale } from "@/lib/company";
import { getDictionary } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.catalogue.title,
    description: dict.catalogue.intro,
  };
}

export default async function PropertiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const summaries = getPropertySummaries(locale);
  const regions = getAllRegions().map((r) => ({ id: r.id, name: r.name[locale] }));

  return (
    <div className="min-h-screen bg-chalk text-obsidian">
      <SiteHeader locale={locale} dict={dict.nav} />

      <main className="pt-28 sm:pt-32 lg:pt-36">
        <div className="mx-auto max-w-[1680px] px-5 pb-10 sm:px-8 lg:px-14">
          <h1 className="font-display text-[clamp(2.8rem,6vw,5.2rem)] font-light leading-[0.98] tracking-[-0.025em] text-obsidian">
            {dict.catalogue.title}
          </h1>
          <p className="mt-5 max-w-[60ch] text-[1.02rem] leading-relaxed text-pewter">
            {dict.catalogue.intro}
          </p>
        </div>

        <Suspense
          fallback={
            <div className="mx-auto max-w-[1680px] px-5 py-20 sm:px-8 lg:px-14">
              <div className="h-12 w-full bg-travertine" />
              <div className="mt-10 grid gap-8 md:grid-cols-2">
                <div className="aspect-[16/11] bg-travertine" />
                <div className="aspect-[16/11] bg-travertine" />
              </div>
            </div>
          }
        >
          <PropertyCatalogueClient
            locale={locale}
            dict={dict.catalogue}
            properties={summaries}
            regions={regions}
          />
        </Suspense>
      </main>

      <SiteFooter locale={locale} dict={dict} />
    </div>
  );
}
