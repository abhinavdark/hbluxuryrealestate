import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { COMPANY, isLocale } from "@/lib/company";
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
    title: dict.pages.privacyTitle,
    description: dict.pages.privacyIntro,
  };
}

export default async function PrivacyPage({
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

      <main className="mx-auto max-w-[920px] px-5 pb-28 pt-28 sm:px-8 sm:pt-36">
        <p className="text-[0.82rem] text-pewter">{COMPANY.amiFull}</p>
        <h1 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.2rem)] font-light leading-[1.02] text-obsidian">
          {dict.pages.privacyTitle}
        </h1>
        <p className="mt-5 text-[1rem] leading-relaxed text-pewter">
          {dict.pages.privacyIntro}
        </p>

        <div className="mt-12 space-y-10 border-t border-hairline pt-10 text-[0.98rem] leading-[1.78] text-graphite">
          <section>
            <h2 className="font-display text-[1.8rem] font-normal text-obsidian">
              Data Controller
            </h2>
            <p className="mt-3 max-w-[68ch]">
              {COMPANY.name} ({COMPANY.ami}), headquartered at {COMPANY.address.formatted}. For enquiries regarding personal data processing, email{" "}
              <a href={`mailto:${COMPANY.email}`} className="underline">
                {COMPANY.email}
              </a>.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.8rem] font-normal text-obsidian">
              Enquiry Handling & GDPR Rights
            </h2>
            <p className="mt-3 max-w-[68ch]">
              This redesigned showcase does not store submitted form fields in an external database or third-party CRM. Enquiry forms open directly in your email client or WhatsApp. Under the GDPR, you have the right to request access, rectification, erasure or restriction of personal data shared directly with {COMPANY.name}.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[1.8rem] font-normal text-obsidian">
              Portuguese Consumer Disclosures
            </h2>
            <p className="mt-3 max-w-[68ch]">
              In accordance with Portuguese law, consumers may consult the Electronic Complaints Book (Livro de Reclamações) and Alternative Dispute Resolution entities below:
            </p>
            <div className="mt-5 flex flex-wrap gap-6 text-[0.9rem] font-medium text-obsidian">
              <a
                href={COMPANY.legalLinks.complaints}
                target="_blank"
                rel="noopener noreferrer"
                className="hairline-link"
              >
                <span>{dict.footer.complaints}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={COMPANY.legalLinks.disputeResolution}
                target="_blank"
                rel="noopener noreferrer"
                className="hairline-link"
              >
                <span>{dict.footer.dispute}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter locale={locale} dict={dict} />
    </div>
  );
}
