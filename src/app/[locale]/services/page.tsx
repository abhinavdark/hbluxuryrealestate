import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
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
    title: dict.pages.servicesTitle,
    description: dict.pages.servicesIntro,
  };
}

const SERVICES = [
  {
    num: "01",
    title: "Prime Residential Brokerage",
    body: "Dedicated representation for buyers, sellers and tenants across villas, penthouses, urban apartments and historic quintas in Sintra, Cascais, Estoril, Lisbon, Ericeira, Costa do Alentejo and the Algarve.",
  },
  {
    num: "02",
    title: "Property Valuation & Pricing Criteria",
    body: "Comparative market appraisals weighing location, solar orientation, view corridor, typology, construction quality, finishes, outdoor amenities and active demand across prime Portuguese enclaves.",
  },
  {
    num: "03",
    title: "Construction & Remodelling Supervision",
    body: "End-to-end project oversight from planning and contractor alignment through completion, protecting client time and architectural quality across new builds and heritage renovations.",
  },
  {
    num: "04",
    title: "Legal, Tax & Banking Coordination",
    body: "Direct coordination with trusted Portuguese legal counsel, tax advisers and banking specialists throughout acquisition, due diligence, deed execution and structuring.",
  },
  {
    num: "05",
    title: "Residency & Investment Advisory",
    body: "Guidance for international investors navigating Portuguese investment and residency pathways, including structured due diligence on hospitality, vineyard and development assets.",
  },
];

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <div className="min-h-screen bg-chalk text-obsidian">
      <SiteHeader locale={locale} dict={dict.nav} />

      <main className="pt-28 sm:pt-32 lg:pt-36">
        <div className="mx-auto max-w-[1680px] px-5 pb-16 sm:px-8 lg:px-14">
          <h1 className="font-display text-[clamp(2.8rem,6vw,5.2rem)] font-light leading-[0.98] tracking-[-0.025em] text-obsidian">
            {dict.pages.servicesTitle}
          </h1>
          <p className="mt-5 max-w-[60ch] text-[1.02rem] leading-relaxed text-pewter">
            {dict.pages.servicesIntro}
          </p>
        </div>

        <section className="border-t border-hairline bg-travertine">
          <div className="mx-auto max-w-[1680px] divide-y divide-hairline px-5 sm:px-8 lg:px-14">
            {SERVICES.map((service) => (
              <div
                key={service.num}
                className="grid gap-6 py-12 lg:grid-cols-12 lg:items-baseline lg:gap-12 lg:py-16"
              >
                <p className="text-[0.84rem] tabular-nums text-pewter lg:col-span-2">
                  {service.num}
                </p>
                <h2 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-light leading-[1.1] text-obsidian lg:col-span-4">
                  {service.title}
                </h2>
                <p className="max-w-[58ch] text-[0.98rem] leading-[1.72] text-graphite lg:col-span-6">
                  {service.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="dark-surface bg-obsidian py-20 text-chalk sm:py-24">
          <div className="mx-auto flex max-w-[1680px] flex-col items-start justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-14">
            <div className="max-w-[52ch]">
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-light leading-[1.1]">
                {dict.home.officeTitle}
              </h2>
              <p className="mt-3 text-[0.96rem] text-pewter-dark">
                {dict.home.officeIntro}
              </p>
            </div>
            <Link
              href={`/${locale}/contact`}
              className="btn-tactile inline-flex shrink-0 items-center gap-2 rounded-full bg-chalk px-7 py-3.5 text-[0.86rem] font-medium text-obsidian hover:bg-travertine"
            >
              <span>{dict.nav.bookViewing}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} dict={dict} />
    </div>
  );
}
