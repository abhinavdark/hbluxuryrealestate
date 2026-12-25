import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/EnquiryForm";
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
    title: dict.pages.sellTitle,
    description: dict.pages.sellIntro,
  };
}

const VALUATION_CRITERIA = [
  "Location, floor level, view corridor, solar orientation and accessibility",
  "Typology, spatial flow and interior architectural proportions",
  "Construction quality, structural integrity and building condition",
  "Finishes, joinery, stone specifications and home automation",
  "Active prime buyer demand and comparable regional transactions",
  "Parking capacity, pool, lift access and landscaped grounds",
];

export default async function SellPage({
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
            {dict.pages.sellTitle}
          </h1>
          <p className="mt-5 max-w-[60ch] text-[1.02rem] leading-relaxed text-pewter">
            {dict.pages.sellIntro}
          </p>
        </div>

        <section className="border-t border-hairline bg-travertine py-16 sm:py-24">
          <div className="mx-auto grid max-w-[1680px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-14">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[clamp(1.9rem,3vw,2.6rem)] font-light leading-[1.1] text-obsidian">
                Criteria for evaluating a property
              </h2>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-graphite">
                Every appraisal prepared by HB Luxury Real Estate accounts for the property&apos;s geographical area, nature, condition, area and prevailing market demand.
              </p>
              <ul className="mt-8 divide-y divide-hairline border-y border-hairline">
                {VALUATION_CRITERIA.map((item) => (
                  <li key={item} className="py-4 text-[0.92rem] leading-relaxed text-obsidian">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-hairline bg-chalk p-7 sm:p-10 lg:col-span-7">
              <h2 className="font-display text-[2rem] font-light text-obsidian">
                {dict.home.officeSellerCta}
              </h2>
              <p className="mt-2 text-[0.92rem] text-pewter">
                Share location, typology and desired timeline for a confidential valuation discussion.
              </p>
              <div className="mt-8">
                <EnquiryForm
                  dict={dict.form}
                  defaultSubject="Confidential Property Valuation Request"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} dict={dict} />
    </div>
  );
}
