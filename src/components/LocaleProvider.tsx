"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { routeLocale } from "@/lib/routes";
import { COPY, type Locale, type SiteCopy } from "@/lib/site";

const STORAGE_KEY = "solv-locale";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: SiteCopy;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "en",
  setLocale: () => {},
  t: COPY.en,
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  // En las páginas con dirección por idioma manda la dirección; en el resto, la preferencia guardada.
  const fixed = routeLocale(usePathname());
  const [saved, setSaved] = useState<Locale>("en");
  const locale = fixed ?? saved;

  const setLocale = useCallback((l: Locale) => {
    setSaved(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "es" || stored === "en") queueMicrotask(() => setSaved(stored));
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    if (fixed) queueMicrotask(() => setLocale(fixed));
  }, [fixed, setLocale]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo(() => ({ locale, setLocale, t: COPY[locale] }), [locale, setLocale]);

  return (
    <LocaleContext.Provider value={value}>
      {/* El HTML estático declara "en"; este atributo marca el idioma real desde el primer render. */}
      <div lang={locale} className="contents">
        {children}
      </div>
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}
