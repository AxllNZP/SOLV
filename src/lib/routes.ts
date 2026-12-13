import type { Locale } from "./site";

/** Páginas con una dirección propia por idioma. El resto comparte dirección y usa el selector. */
export const ROUTES = {
  home: { en: "/", es: "/es" },
  projects: { en: "/projects", es: "/es/proyectos" },
  aiSecurity: { en: "/ai-security", es: "/es/seguridad-ia" },
} as const;

export type RouteKey = keyof typeof ROUTES;

const ENTRIES = Object.values(ROUTES);

export function routePath(key: RouteKey, locale: Locale): string {
  return ROUTES[key][locale];
}

/** Idioma fijado por la dirección, o null si la página no tiene una por idioma. */
export function routeLocale(pathname: string): Locale | null {
  for (const r of ENTRIES) {
    if (r.en === pathname) return "en";
    if (r.es === pathname) return "es";
  }
  return null;
}

export function counterpart(pathname: string, to: Locale): string | null {
  return ENTRIES.find((r) => r.en === pathname || r.es === pathname)?.[to] ?? null;
}

/** `alternates` de metadatos para una página con dos idiomas. */
export function languageAlternates(key: RouteKey, locale: Locale) {
  const r = ROUTES[key];
  return { canonical: r[locale], languages: { en: r.en, es: r.es, "x-default": r.en } };
}
