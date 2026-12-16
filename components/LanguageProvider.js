"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import { DEFAULT_LANG, LANG_STORAGE_KEY, normalizeLang, translate } from "@/lib/i18n";

const LanguageContext = createContext(null);
const listeners = new Set();

let lang = DEFAULT_LANG;
let loaded = false;

function emit() {
  listeners.forEach((listener) => listener());
}

function readStoredLang() {
  try {
    return normalizeLang(window.localStorage.getItem(LANG_STORAGE_KEY));
  } catch {
    return DEFAULT_LANG;
  }
}

function applyDocumentLang(value) {
  if (typeof document !== "undefined") document.documentElement.lang = value;
}

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  const stored = readStoredLang();
  applyDocumentLang(stored);
  if (stored === lang) return;
  lang = stored;
  emit();
}

function onStorage(event) {
  if (event.key !== LANG_STORAGE_KEY) return;
  const next = normalizeLang(event.newValue);
  loaded = true;
  if (next === lang) return;
  lang = next;
  applyDocumentLang(next);
  emit();
}

function subscribe(listener) {
  listeners.add(listener);
  if (typeof window !== "undefined") {
    queueMicrotask(ensureLoaded);
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  return lang;
}

function getServerSnapshot() {
  return DEFAULT_LANG;
}

export function setLanguage(next) {
  const value = normalizeLang(next);
  lang = value;
  loaded = true;
  applyDocumentLang(value);
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, value);
  } catch {
    // Private mode can block storage. The choice still applies for this visit.
  }
  emit();
}

export function LanguageProvider({ children }) {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const value = useMemo(
    () => ({
      lang: current,
      setLang: setLanguage,
      t: (id, vars) => translate(current, id, vars),
    }),
    [current]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context) return context;
  return {
    lang: DEFAULT_LANG,
    setLang: setLanguage,
    t: (id, vars) => translate(DEFAULT_LANG, id, vars),
  };
}
