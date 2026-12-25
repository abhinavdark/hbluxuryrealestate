import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { COMPANY } from "@/lib/company";
import type { Dictionary } from "@/lib/i18n";
import { getAllRegions } from "@/lib/catalog";
import type { Locale } from "@/lib/types";

interface SiteFooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function SiteFooter({ locale, dict }: SiteFooterProps) {
  const regions = getAllRegions();
  const year = new Date().getFullYear();

  return (
    <footer className="dark-surface grain-dark bg-obsidian text-chalk">
      <div className="mx-auto max-w-[1680px] px-5 pb-12 pt-20 sm:px-8 lg:px-14 lg:pt-28">
        <div className="grid gap-14 border-b border-white/14 pb-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link href={`/${locale}`} aria-label={COMPANY.name}>
              <BrandMark tone="light" />
            </Link>
            <p className="mt-6 max-w-[34ch] text-[0.95rem] leading-relaxed text-pewter-dark">
              {dict.footer.tagline}
            </p>
            <p className="mt-4 text-[0.82rem] tracking-[0.04em] text-chalk/80">
              {COMPANY.amiFull}
            </p>
            <div className="mt-7 flex flex-wrap gap-5 text-[0.82rem] text-pewter-dark">
              {COMPANY.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hairline-link transition-colors hover:text-chalk"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="text-[0.8rem] font-medium text-chalk/90">
                {dict.footer.navigation}
              </h2>
              <ul className="mt-5 space-y-3 text-[0.88rem] text-pewter-dark">
                <li>
                  <Link href={`/${locale}/properties`} className="transition-colors hover:text-chalk">
                    {dict.nav.properties}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/regions`} className="transition-colors hover:text-chalk">
                    {dict.nav.regions}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/services`} className="transition-colors hover:text-chalk">
                    {dict.nav.services}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/about`} className="transition-colors hover:text-chalk">
                    {dict.nav.about}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/sell`} className="transition-colors hover:text-chalk">
                    {dict.nav.sell}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/contact`} className="transition-colors hover:text-chalk">
                    {dict.nav.contact}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-[0.8rem] font-medium text-chalk/90">
                {dict.footer.regions}
              </h2>
              <ul className="mt-5 space-y-3 text-[0.88rem] text-pewter-dark">
                {regions.map((region) => (
                  <li key={region.id}>
                    <Link
                      href={`/${locale}/properties?region=${region.id}`}
                      className="transition-colors hover:text-chalk"
                    >
                      {region.name[locale]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-[0.8rem] font-medium text-chalk/90">
                {dict.footer.office}
              </h2>
              <address className="mt-5 space-y-2.5 text-[0.88rem] not-italic leading-relaxed text-pewter-dark">
                <p className="text-chalk/90">{COMPANY.address.office}</p>
                <p>{COMPANY.address.street}</p>
                <p>
                  {COMPANY.address.postalCity}, {COMPANY.address.country}
                </p>
                <div className="pt-2 space-y-1.5">
                  {COMPANY.phones.map((ph) => (
                    <p key={ph.raw}>
                      <a href={ph.href} className="tabular-nums transition-colors hover:text-chalk">
                        {ph.display}
                      </a>
                    </p>
                  ))}
                </div>
                <p className="pt-1">
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="break-all transition-colors hover:text-chalk"
                  >
                    {COMPANY.email}
                  </a>
                </p>
                <p className="pt-1 text-[0.82rem]">{COMPANY.hours[locale]}</p>
              </address>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-8 text-[0.78rem] text-pewter-dark sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {COMPANY.name}. {dict.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href={`/${locale}/privacy`} className="transition-colors hover:text-chalk">
              {dict.footer.privacy}
            </Link>
            <a
              href={COMPANY.legalLinks.complaints}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-chalk"
            >
              <span>{dict.footer.complaints}</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={COMPANY.legalLinks.disputeResolution}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-chalk"
            >
              <span>{dict.footer.dispute}</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
