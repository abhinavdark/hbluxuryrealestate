import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getAllRegions, getRegionCounts } from "@/lib/catalog";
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
    title: dict.pages.regionsTitle,
    description: dict.pages.regionsIntro,
  };
}

export default async function RegionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const regions = getAllRegions();
  const counts = getRegionCounts();

  return (
    <div className="min-h-screen bg-chalk text-obsidian">
      <SiteHeader locale={locale} dict={dict.nav} />

      <main className="pt-28 sm:pt-32 lg:pt-36">
        <div className="mx-auto max-w-[1680px] px-5 pb-16 sm:px-8 lg:px-14">
          <h1 className="font-display text-[clamp(2.8rem,6vw,5.2rem)] font-light leading-[0.98] tracking-[-0.025em] text-obsidian">
            {dict.pages.regionsTitle}
          </h1>
          <p className="mt-5 max-w-[60ch] text-[1.02rem] leading-relaxed text-pewter">
            {dict.pages.regionsIntro}
          </p>
        </div>

        <div className="divide-y divide-hairline border-t border-hairline">
          {regions.map((region, idx) => {
            const count = counts.get(region.id) ?? 0;
            const reverse = idx % 2 === 1;
            return (
              <section key={region.id} className={reverse ? "bg-travertine" : "bg-chalk"}>
                <div className="mx-auto grid max-w-[1680px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-14 lg:py-24">
                  <div className={`lg:col-span-7 ${reverse ? "lg:order-2" : ""}`}>
                    <Link
                      href={`/${locale}/properties?region=${region.id}`}
                      className="group relative block aspect-[16/10] w-full overflow-hidden bg-obsidian/5"
                    >
                      <Image
                        src={region.coverImage}
                        alt={region.coverAlt[locale]}
                        fill
                        quality={80}
                        sizes="(max-width: 1024px) 100vw, 56vw"
                        className="plate-zoom object-cover"
                      />
                    </Link>
                  </div>

                  <div className={`lg:col-span-5 ${reverse ? "lg:order-1" : ""}`}>
                    <p className="text-[0.8rem] tabular-nums text-pewter">
                      {count} {count === 1 ? "residence" : "residences"}
                    </p>
                    <h2 className="mt-2 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-[1.05] text-obsidian">
                      {region.name[locale]}
                    </h2>
                    <p className="mt-4 max-w-[46ch] text-[0.98rem] leading-relaxed text-graphite">
                      {region.description[locale]}
                    </p>
                    <Link
                      href={`/${locale}/properties?region=${region.id}`}
                      className="hairline-link mt-8 pb-1 text-[0.88rem] font-medium text-obsidian"
                    >
                      <span>{dict.home.viewRegion}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </main>

      <SiteFooter locale={locale} dict={dict} />
    </div>
  );
}
