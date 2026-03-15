"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  localeNames,
  localeToIntl,
  messages,
  supportedLocales,
  type Locale,
  type LocaleMessages,
} from "@/lib/i18n/messages";

const STORAGE_KEY = "goalix-locale";

interface LocaleContextValue {
  locale: Locale;
  intlLocale: string;
  labels: LocaleMessages;
  setLocale: (locale: Locale) => void;
  supportedLocales: readonly Locale[];
  localeNames: Record<Locale, string>;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function resolveInitialLocale(): Locale {
  if (typeof window === "undefined") {
    return "pt";
  }

  const stored = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
  if (stored && supportedLocales.includes(stored)) {
    return stored;
  }

  const language = window.navigator.language.toLowerCase();
  if (language.startsWith("es")) {
    return "es";
  }

  if (language.startsWith("en")) {
    return "en";
  }

  return "pt";
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("pt");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const initialLocale = resolveInitialLocale();
    setLocale(initialLocale);
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, locale);
    document.documentElement.lang = localeToIntl[locale];
  }, [isReady, locale]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      intlLocale: localeToIntl[locale],
      labels: messages[locale],
      setLocale,
      supportedLocales,
      localeNames,
    }),
    [locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const value = useContext(LocaleContext);

  if (!value) {
    throw new Error("useLocale must be used within LocaleProvider");
  }

  return value;
}
