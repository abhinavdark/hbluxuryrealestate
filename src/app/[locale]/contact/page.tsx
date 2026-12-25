import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildWhatsAppHref, COMPANY, isLocale } from "@/lib/company";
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
    title: dict.pages.contactTitle,
    description: dict.pages.contactIntro,
  };
}

export default async function ContactPage({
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
            {dict.pages.contactTitle}
          </h1>
          <p className="mt-5 max-w-[60ch] text-[1.02rem] leading-relaxed text-pewter">
            {dict.pages.contactIntro}
          </p>
        </div>

        <section className="border-t border-hairline bg-travertine py-16 sm:py-24">
          <div className="mx-auto grid max-w-[1680px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-14">
            <div className="space-y-9 lg:col-span-5">
              <div>
                <p className="text-[0.78rem] text-pewter">{dict.home.officeAddressLabel}</p>
                <p className="mt-2 font-display text-[1.6rem] text-obsidian">
                  {COMPANY.address.office}
                </p>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-graphite">
                  {COMPANY.address.street}
                  <br />
                  {COMPANY.address.postalCity}, {COMPANY.address.country}
                </p>
                <a
                  href={COMPANY.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hairline-link mt-3 text-[0.84rem] font-medium text-obsidian"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="border-t border-hairline pt-7">
                <p className="text-[0.78rem] text-pewter">{dict.home.officePhoneLabel}</p>
                <div className="mt-2 space-y-1.5 text-[1rem] font-medium tabular-nums text-obsidian">
                  {COMPANY.phones.map((ph) => (
                    <p key={ph.raw}>
                      <a href={ph.href} className="hover:opacity-75">
                        {ph.display}
                      </a>
                    </p>
                  ))}
                </div>
                <a
                  href={buildWhatsAppHref("Hello HB Luxury Real Estate, I would like to speak with an advisor.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hairline-link mt-3 text-[0.84rem] font-medium text-obsidian"
                >
                  <span>{dict.home.whatsappDirect}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="border-t border-hairline pt-7">
                <p className="text-[0.78rem] text-pewter">{dict.home.officeEmailLabel}</p>
                <p className="mt-2 break-all text-[0.95rem] font-medium text-obsidian">
                  <a href={`mailto:${COMPANY.email}`} className="hover:opacity-75">
                    {COMPANY.email}
                  </a>
                </p>
                <p className="mt-5 text-[0.78rem] text-pewter">{dict.home.officeHoursLabel}</p>
                <p className="mt-1 text-[0.92rem] text-graphite">{COMPANY.hours[locale]}</p>
                <p className="mt-1 text-[0.82rem] text-pewter">{COMPANY.amiFull}</p>
              </div>
            </div>

            <div className="border border-hairline bg-chalk p-7 sm:p-10 lg:col-span-7">
              <h2 className="font-display text-[2rem] font-light text-obsidian">
                {dict.detail.enquiryTitle}
              </h2>
              <p className="mt-2 text-[0.92rem] text-pewter">
                {dict.detail.enquirySubtitle}
              </p>
              <div className="mt-8">
                <EnquiryForm dict={dict.form} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} dict={dict} />
    </div>
  );
}
