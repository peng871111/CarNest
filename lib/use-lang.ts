"use client";

import { useSyncExternalStore } from "react";
import { getDict, normalizeLang, LANG_COOKIE, type Dict, type Lang } from "@/lib/i18n";

// Single source of truth for client-side language.
// Previously each component read the cookie once on mount, so switching
// language (cookie + router.refresh) updated server-rendered parts but
// left already-mounted client components (offer panel, finance calculator)
// stuck in the previous language. Now every useLang() subscriber is
// notified the moment setLang() is called, no refresh or remount needed.

let currentLang: Lang = "en";
let initialised = false;
const listeners = new Set<() => void>();

function readStoredLang(): Lang {
  const match = document.cookie.match(new RegExp(`(?:^|; )${LANG_COOKIE}=([^;]*)`));
  return normalizeLang(match ? decodeURIComponent(match[1]) : window.localStorage.getItem(LANG_COOKIE));
}

function notify() {
  listeners.forEach((listener) => listener());
}

function ensureInitialised() {
  if (initialised || typeof window === "undefined") return;
  initialised = true;
  currentLang = readStoredLang();
  // Keep tabs in sync when language changes in another tab.
  window.addEventListener("storage", (event) => {
    if (event.key !== LANG_COOKIE) return;
    const next = normalizeLang(event.newValue);
    if (next !== currentLang) {
      currentLang = next;
      notify();
    }
  });
}

export function setLang(next: Lang) {
  ensureInitialised();
  document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
  try {
    window.localStorage.setItem(LANG_COOKIE, next);
  } catch {
    // localStorage may be unavailable (private mode); cookie still works.
  }
  if (next !== currentLang) {
    currentLang = next;
    notify();
  }
}

function subscribe(listener: () => void) {
  ensureInitialised();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Lang {
  ensureInitialised();
  return currentLang;
}

function getServerSnapshot(): Lang {
  return "en";
}

export function useLang(): { lang: Lang; t: Dict; setLang: (next: Lang) => void } {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { lang, t: getDict(lang), setLang };
}
