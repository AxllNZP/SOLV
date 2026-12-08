"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { AI_SECURITY_PATH, SITE_NAME, type Locale } from "@/lib/site";

const LOCALES: Locale[] = ["es", "en"];
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06b6d4]";
const SKIP_LABEL: Record<Locale, string> = { en: "Skip to main content", es: "Saltar al contenido principal" };

export default function Navbar() {
  const { locale, setLocale, t } = useLocale();
  const pathname = usePathname();
  const contactHref = pathname === AI_SECURITY_PATH ? `${AI_SECURITY_PATH}#contact` : "/#contacto";
  const links = [
    { href: "/#soluciones", label: t.nav.solutions },
    { href: "/#productos", label: t.nav.products },
    { href: "/#metodologia", label: t.nav.methodology },
    { href: "/guias", label: t.nav.guides },
    { href: AI_SECURITY_PATH, label: t.nav.aiSecurity },
    { href: contactHref, label: t.nav.contact },
  ];

  // Una navegación nativa a #ancla crea una entrada de historial sin el estado del router de Next,
  // y "Atrás" dejaría en pantalla la página anterior. Se copia el estado a la entrada nueva.
  useEffect(() => {
    const keepRouterState = (e: MouseEvent) => {
      if (!(e.target as Element).closest('a[href^="#"]')) return;
      const state = window.history.state;
      window.setTimeout(() => window.history.replaceState(state, "", window.location.href));
    };
    document.addEventListener("click", keepRouterState, true);
    return () => document.removeEventListener("click", keepRouterState, true);
  }, []);

  // Un ancla de la página actual usa <a> nativo: next/link no vuelve a desplazar si la URL ya tiene ese hash.
  const navLink = (href: string, label: string, className: string) =>
    href.startsWith(`${pathname}#`) ? (
      <a href={href.slice(pathname.length)} className={className}>
        {label}
      </a>
    ) : (
      <Link href={href} className={className}>
        {label}
      </Link>
    );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      {pathname === AI_SECURITY_PATH && (
        <a href="#main-content" className={`sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-10 focus:rounded-lg focus:bg-[#2563eb] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white ${focusRing}`}>
          {SKIP_LABEL[locale]}
        </a>
      )}
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-2 gap-y-1 px-3 py-2 sm:px-4 md:gap-4 md:px-6 md:py-4">
        <Link href="/" className={`flex shrink-0 items-center gap-1.5 text-lg font-extrabold tracking-tight sm:gap-2 sm:text-xl ${focusRing}`}>
          <img src="/logo-icon.webp" alt="SOLV" width={32} height={32} className="h-8 w-8 shrink-0" />
          <span className="bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">
            {SITE_NAME}
          </span>
        </Link>
        {/* Por debajo de lg los enlaces pasan a una segunda fila; en móvil solo Guías y AI Security. */}
        <ul className="order-last flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted lg:order-none lg:w-auto">
          {links.map((l) => (
            <li key={l.href} className={l.href === "/guias" || l.href === AI_SECURITY_PATH ? undefined : "hidden md:block"}>
              {navLink(l.href, l.label, `transition-colors hover:text-foreground ${focusRing}`)}
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-end gap-2 md:gap-3">
          <div role="group" aria-label={t.nav.switchLabel} className="flex shrink-0 overflow-hidden rounded-lg border border-[#64748b] text-xs font-semibold">
            {LOCALES.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLocale(l)}
                aria-pressed={locale === l}
                className={`px-2 py-1.5 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 sm:px-2.5 ${
                  locale === l ? "bg-[#2563eb] text-white focus-visible:outline-white" : "text-muted hover:text-foreground focus-visible:outline-[#06b6d4]"
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          {navLink(contactHref, t.nav.cta, `whitespace-nowrap rounded-lg bg-[#2563eb] px-2.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1d4ed8] sm:px-4 sm:text-sm ${focusRing}`)}
        </div>
      </nav>
    </header>
  );
}
