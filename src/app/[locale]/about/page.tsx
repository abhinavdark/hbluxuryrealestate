import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
    title: dict.pages.aboutTitle,
    description: dict.pages.aboutIntro,
  };
}

export default async function AboutPage({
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
          <p className="text-[0.82rem] text-pewter">{COMPANY.amiFull}</p>
          <h1 className="mt-3 font-display text-[clamp(2.8rem,6vw,5.2rem)] font-light leading-[0.98] tracking-[-0.025em] text-obsidian">
            {dict.pages.aboutTitle}
          </h1>
          <p className="mt-5 max-w-[60ch] text-[1.05rem] leading-relaxed text-pewter">
            {dict.pages.aboutIntro}
          </p>
        </div>

        <section className="relative h-[52vh] min-h-[360px] w-full overflow-hidden bg-obsidian">
          <Image
            src="/images/properties/hb0988.webp"
            alt="Panoramic terrace overlooking Sintra mountains represented by HB Luxury Real Estate"
            fill
            priority
            quality={80}
            sizes="100vw"
            className="object-cover"
          />
        </section>

        <section className="bg-travertine py-20 sm:py-28">
          <div className="mx-auto grid max-w-[1680px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.08] text-obsidian">
                {dict.home.manifestoTitle}
              </h2>
            </div>

            <div className="space-y-6 text-[1.02rem] leading-[1.78] text-graphite lg:col-span-7">
              <p className="max-w-[66ch]">{dict.home.manifestoBody}</p>
              <p className="max-w-[66ch]">{dict.home.manifestoSecondary}</p>
              <p className="max-w-[66ch]">
                We offer a curated range of properties for sale and lease — from urban apartments in historic Lisbon quarters to coastal villas in Cascais, Estoril and Ericeira, private forest retreats in Sintra, Comporta residences and sunlit Algarve homes.
              </p>

              <div className="grid gap-8 border-t border-hairline pt-8 sm:grid-cols-2">
                <div>
                  <p className="text-[0.78rem] text-pewter">License</p>
                  <p className="mt-1 font-display text-[1.5rem] text-obsidian">{COMPANY.ami}</p>
                </div>
                <div>
                  <p className="text-[0.78rem] text-pewter">Headquarters</p>
                  <p className="mt-1 text-[0.95rem] font-medium text-obsidian">
                    {COMPANY.address.office}, Sintra
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href={`/${locale}/contact`}
                  className="btn-tactile inline-flex items-center gap-2 rounded-full bg-obsidian px-7 py-3.5 text-[0.86rem] font-medium text-chalk hover:bg-graphite"
                >
                  <span>{dict.home.officeContactCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} dict={dict} />
    </div>
  );
}
