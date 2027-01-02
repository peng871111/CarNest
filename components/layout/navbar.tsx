"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { DICTIONARIES, LANGS, LANG_COOKIE, normalizeLang, type Lang } from "@/lib/i18n";
export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { appUser, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const t = DICTIONARIES[lang];
  const navLabel = (href: string, fallback: string) =>
    ({ "/": t.navHome, "/inventory": t.navBrowse, "/sold": t.navSold, "/community": t.navCommunity, "/sell": t.navSell, "/about": t.navAbout, "/how-it-works": t.navHow, "/faq": t.navFaq, "/contact": t.navContact } as Record<string,string>)[href] ?? fallback;
  useEffect(() => {
    const cookie = document.cookie.split("; ").find((row) => row.startsWith(`${LANG_COOKIE}=`))?.split("=")[1];
    setLang(normalizeLang(cookie ?? window.localStorage.getItem(LANG_COOKIE)));
  }, []);
  const switchLang = (next: Lang) => {
    setLang(next);
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    window.localStorage.setItem(LANG_COOKIE, next);
    router.refresh();
  };
  const languageSwitcher = (
    <div className="flex items-center gap-1 text-sm" aria-label="Language">
      {LANGS.map((item) => (
        <button key={item.code} type="button" onClick={() => switchLang(item.code)} aria-pressed={lang === item.code}
          className={cn("rounded-full px-2.5 py-1 transition hover:text-bronze", lang === item.code ? "bg-[#F5F1EA] font-semibold text-bronze" : "text-ink/60")}>
          {item.label}
        </button>
      ))}
    </div>
  );

  const userLabel = appUser ? (appUser.role === "admin" || appUser.role === "super_admin" ? "Admin" : appUser.displayName) : "";
  const isAdminUser = appUser?.role === "admin" || appUser?.role === "super_admin";
  const accountLinks = appUser
    ? isAdminUser
      ? [
          { href: "/admin", label: t.navDashboard },
          { href: "/admin/inspections", label: t.navInspections },
          { href: "/dashboard/settings", label: t.navAccountSettings }
        ]
      : [
          { href: "/seller/vehicles", label: t.navMyVehicles },
          { href: "/dashboard/saved", label: t.navSaved },
          ...(appUser.role === "seller" ? [{ href: "/seller/offers", label: t.navOffersOnMyCars }] : []),
          { href: "/dashboard/offers", label: t.navMyOffers },
          { href: "/dashboard/settings", label: t.navAccountSettings }
        ]
    : [];
  const mobileAccountLinks = appUser
    ? isAdminUser
      ? [
          { href: "/admin", label: t.navDashboard },
          { href: "/admin/vehicles", label: "Vehicles" },
          { href: "/admin/customers", label: "Customers" },
          { href: "/admin/warehouse-intake", label: "Storage Contracts" },
          { href: "/dashboard/settings", label: t.navAccountSettings }
        ]
      : accountLinks
    : [];

  async function handleLogout() {
    await logout();
    setMobileMenuOpen(false);
    router.push("/");
    router.refresh();
  }

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 text-ink shadow-[0_1px_24px_rgba(10,15,20,0.04)] backdrop-blur">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex min-h-[72px] items-center justify-between gap-4 sm:gap-6">
          <Link
            href="/"
            className="shrink-0 text-2xl font-black italic tracking-[0.11em] text-ink transition duration-200 hover:scale-105 hover:opacity-80"
            style={{
              transform: "skewX(8deg) scaleY(0.85)"
            }}
          >
            CARNEST
          </Link>
          <div className="flex items-center gap-3 lg:hidden">
            <Link
              href="/sell"
              className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-medium text-ink transition hover:border-bronze hover:text-bronze"
            >
              {t.navSell}
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((current) => !current)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white text-ink transition hover:border-bronze hover:text-bronze"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                {mobileMenuOpen ? (
                  <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
                ) : (
                  <>
                    <path d="M4 7h16" strokeLinecap="round" />
                    <path d="M4 12h16" strokeLinecap="round" />
                    <path d="M4 17h16" strokeLinecap="round" />
                  </>
                )}
              </svg>
            </button>
          </div>
          <div className="hidden items-center gap-4 lg:flex">
            {languageSwitcher}
            {appUser ? (
              <details className="relative">
                <summary className="list-none rounded-full border border-ink/15 px-4 py-2 text-sm font-medium text-ink transition hover:border-bronze hover:text-bronze [&::-webkit-details-marker]:hidden">
                  {userLabel}
                </summary>
                <div className="absolute right-0 z-[60] mt-2 w-56 overflow-hidden rounded-[22px] border border-ink/5 bg-white shadow-2xl">
                  {accountLinks.map((link, index) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`block px-4 py-3 text-sm text-ink/75 transition hover:bg-[#F8F6F1] hover:text-bronze ${
                        index < accountLinks.length - 1 ? "border-b border-ink/5" : ""
                      }`}
                    >
                      {navLabel(link.href, link.label)}
                    </Link>
                  ))}
                  <button
                    type="button"
                    onClick={() => void handleLogout()}
                    className="block w-full border-t border-ink/5 px-4 py-3 text-left text-sm text-ink/75 transition hover:bg-[#F8F6F1] hover:text-bronze"
                  >{t.navLogout}</button>
                </div>
              </details>
            ) : (
              <Link href="/login" className="rounded-full border border-ink/15 px-4 py-2 text-sm font-medium text-ink transition hover:border-bronze hover:text-bronze">{t.navLogin}</Link>
            )}
          </div>
        </div>

        <div className="flex justify-center border-t border-ink/5 py-2 lg:hidden">
          {languageSwitcher}
        </div>

        <nav className="scrollbar-none hidden gap-5 overflow-x-auto py-3 pr-1 text-sm whitespace-nowrap lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "shrink-0 pb-2 transition hover:text-bronze",
                  active ? "border-b-2 border-bronze text-ink font-medium" : "text-ink/65"
                )}
              >
                {navLabel(link.href, link.label)}
              </Link>
            );
          })}
        </nav>

        {mobileMenuOpen ? (
          <div className="border-t border-ink/5 py-4 lg:hidden">
            <div className="grid gap-2">
              {NAV_LINKS.filter((link) => link.href !== "/sell").map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "rounded-[18px] px-4 py-3 text-sm font-medium transition",
                      active ? "bg-[#F5F1EA] text-bronze" : "bg-[#F8F6F1] text-ink/80 hover:bg-[#F5F1EA] hover:text-bronze"
                    )}
                  >
                    {navLabel(link.href, link.label)}
                  </Link>
                );
              })}
            </div>
            <div className="mt-4 rounded-[22px] border border-ink/5 bg-[#F8F6F1] p-4">
              {appUser ? (
                <>
                  <p className="text-xs uppercase tracking-[0.22em] text-bronze">{userLabel}</p>
                  <div className="mt-3 grid gap-2">
                    {mobileAccountLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="rounded-[16px] px-3 py-2.5 text-sm text-ink/75 transition hover:bg-white hover:text-bronze"
                      >
                        {navLabel(link.href, link.label)}
                      </Link>
                    ))}
                    <button
                      type="button"
                      onClick={() => void handleLogout()}
                      className="rounded-[16px] px-3 py-2.5 text-left text-sm text-ink/75 transition hover:bg-white hover:text-bronze"
                    >{t.navLogout}</button>
                  </div>
                </>
              ) : (
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/login"
                    className="rounded-full border border-ink/15 px-4 py-2 text-sm font-medium text-ink transition hover:border-bronze hover:text-bronze"
                  >{t.navLogin}</Link>
                  <Link
                    href="/login?mode=register"
                    className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-medium text-ink transition hover:border-bronze hover:text-bronze"
                  >{t.navCreate}</Link>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
