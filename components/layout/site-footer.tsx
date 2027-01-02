import Link from "next/link";
import { getServerDict } from "@/lib/i18n-server";

export async function SiteFooter() {
  const { t } = await getServerDict();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-8 text-sm sm:grid-cols-2">
          <div>
            <p className="font-semibold text-ink">{t.footerMarketplace}</p>
            <div className="mt-3 flex flex-col gap-2 text-ink/58">
              <Link href="/inventory" className="transition hover:text-bronze">{t.footerBrowse}</Link>
              <Link href="/sold" className="transition hover:text-bronze">{t.footerSold}</Link>
              <Link href="/sell" className="transition hover:text-bronze">{t.footerSell}</Link>
            </div>
          </div>
          <div>
            <p className="font-semibold text-ink">{t.footerHelp}</p>
            <div className="mt-3 flex flex-col gap-2 text-ink/58">
              <Link href="/faq" className="transition hover:text-bronze">{t.footerFaq}</Link>
              <Link href="/contact" className="transition hover:text-bronze">{t.footerContact}</Link>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-sm text-ink/58 md:justify-start">
          <Link href="/terms" className="transition hover:text-bronze">{t.footerTerms}</Link>
          <Link href="/privacy" className="transition hover:text-bronze">{t.footerPrivacy}</Link>
          <Link href="/disclaimer" className="transition hover:text-bronze">{t.footerDisclaimer}</Link>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-ink/50">
          {t.footerNote}
        </p>
        <p className="mt-2 text-sm text-ink/45">© {currentYear} CarNest. {t.footerRights}</p>
      </div>
    </footer>
  );
}
