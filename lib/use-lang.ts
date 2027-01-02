"use client";

import { useEffect, useState } from "react";
import { getDict, normalizeLang, LANG_COOKIE, type Dict, type Lang } from "@/lib/i18n";

// Client components read the same carnest-lang cookie the server uses.
// Initial render is English (matches SSR), then syncs after mount: no hydration mismatch.
export function useLang(): { lang: Lang; t: Dict } {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    const match = document.cookie.match(new RegExp(`(?:^|; )${LANG_COOKIE}=([^;]*)`));
    setLang(normalizeLang(match ? decodeURIComponent(match[1]) : window.localStorage.getItem(LANG_COOKIE)));
  }, []);
  return { lang, t: getDict(lang) };
}
