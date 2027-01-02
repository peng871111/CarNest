import Link from "next/link";
import { getServerDict } from "@/lib/i18n-server";

export async function SiteFooter() {
  const { t } = await getServerDict();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-wrap items-center justify-center gap-5 text-sm text-ink/58 md:justify-start">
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
