"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { counterpart, routeLocale, routePath } from "@/lib/routes";
import { SITE_NAME, type Locale } from "@/lib/site";

const LOCALES: Locale[] = ["es", "en"];
const SKIP_LABEL: Record<Locale, string> = { en: "Skip to main content", es: "Saltar al contenido principal" };

type NavKey = "services" | "tools" | "projects" | "aiSecurity" | "contact";

const SECTIONS: Record<string, NavKey | null> = {
  capacidades: "services",
  soluciones: "services",
  productos: "tools",
  "paginas-web": "services",
  datos: "tools",
  proyectos: "projects",
  "seguridad-ia": "aiSecurity",
  fundador: null,
  metodologia: null,
  contacto: "contact",
};

/** Which Home section is currently being read. */
function useActiveSection(enabled: boolean): NavKey | null {
  const [active, setActive] = useState<NavKey | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current: NavKey | null = null;
      for (const [id, key] of Object.entries(SECTIONS)) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = key;
      }
      setActive(atBottom && window.scrollY > 0 ? "contact" : current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [enabled]);

  return enabled ? active : null;
}

export default function Navbar() {
  const { locale, setLocale, t } = useLocale();
  const pathname = usePathname();
  const home = routePath("home", locale);
  const section = useActiveSection(pathname === home);
  // The menu belongs to the route it was opened on, so navigating away closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenOn(null);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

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

  const aiPath = routePath("aiSecurity", locale);
  const onAiSecurity = pathname === aiPath;
  const links: { key: NavKey; href: string }[] = [
    { key: "services", href: `${home}#soluciones` },
    { key: "tools", href: `${home}#productos` },
    { key: "projects", href: routePath("projects", locale) },
    { key: "aiSecurity", href: aiPath },
    { key: "contact", href: onAiSecurity ? `${aiPath}#contact` : `${home}#contacto` },
  ];

  const current = (key: NavKey): "page" | "location" | undefined => {
    if (key === "tools" && pathname.startsWith("/herramientas")) return "location";
    if (key === "projects" && pathname === routePath("projects", locale)) return "page";
    if (key === "aiSecurity" && onAiSecurity) return "page";
    return section === key ? "location" : undefined;
  };

  // Un ancla de la página actual usa <a> nativo: next/link no vuelve a desplazar si la URL ya tiene ese hash.
  const navLink = (l: { key: NavKey; href: string }, className: string, children: ReactNode, onClick?: () => void) => {
    const props = { "aria-current": current(l.key), className, onClick };
    return l.href.startsWith(`${pathname}#`) ? (
      <a href={l.href.slice(pathname.length)} {...props}>
        {children}
      </a>
    ) : (
      <Link href={l.href} {...props}>
        {children}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      {onAiSecurity && (
        <a href="#main-content" className="btn btn-primary sr-only focus:not-sr-only focus:!absolute focus:left-2 focus:top-2 focus:z-10 focus:!px-5 focus:!py-2.5">
          {SKIP_LABEL[locale]}
        </a>
      )}
      <nav aria-label={t.nav.primary} className="container-page flex h-16 items-center gap-3">
        <Link href={home} className="mr-auto flex min-h-11 items-center gap-2 whitespace-nowrap text-lg font-extrabold tracking-wide max-[359px]:text-base">
          <img src="/logo-icon.webp" alt="" width={32} height={32} className="h-8 w-8 shrink-0 mix-blend-lighten max-[359px]:hidden" />
          {SITE_NAME}
        </Link>

        <ul className="hidden h-full items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.key} className="h-full">
              {navLink(
                l,
                "relative flex h-full items-center whitespace-nowrap px-3 text-sm text-muted transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent2 after:transition-transform after:duration-200 hover:text-foreground hover:after:scale-x-100 hover:after:bg-control aria-[current]:hover:after:bg-accent2 active:text-accent2 focus-visible:outline-offset-[-4px] aria-[current]:text-foreground aria-[current]:after:scale-x-100 motion-reduce:after:transition-none",
                t.nav[l.key],
              )}
            </li>
          ))}
        </ul>

        <div role="group" aria-label={t.nav.switchLabel} className="flex shrink-0 rounded-md border border-control p-0.5 text-xs font-bold">
          {LOCALES.map((l) => {
            const className = `flex h-11 min-w-10 cursor-pointer items-center justify-center rounded px-2 transition-[color,background-color,scale] active:scale-95 motion-reduce:active:scale-100 ${
              locale === l ? "bg-foreground text-background" : "text-muted hover:text-foreground"
            }`;
            const other = routeLocale(pathname) ? counterpart(pathname, l) : null;
            return other ? (
              <Link key={l} href={other} lang={l} hrefLang={l} aria-current={locale === l ? "true" : undefined} onClick={() => setLocale(l)} className={className}>
                {l.toUpperCase()}
              </Link>
            ) : (
              <button key={l} type="button" lang={l} onClick={() => setLocale(l)} aria-pressed={locale === l} className={className}>
                {l.toUpperCase()}
              </button>
            );
          })}
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpenOn(open ? null : pathname)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t.nav.close : t.nav.menu}
          className="btn btn-secondary !h-11 !w-11 shrink-0 !p-0 lg:hidden"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5">
            <path d={open ? "M5 5l10 10M15 5L5 15" : "M3 6h14M3 10h14M3 14h14"} stroke="currentColor" strokeWidth="1.6" fill="none" />
          </svg>
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-surface transition-[opacity,translate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] lg:hidden starting:-translate-y-1 starting:opacity-0 motion-reduce:transition-none"
      >
        <ul className="container-page py-2">
          {links.map((l) => (
            <li key={l.key} className="border-b border-border last:border-b-0">
              {navLink(
                l,
                `flex min-h-12 items-center justify-between text-muted transition-colors active:bg-background focus-visible:outline-offset-[-2px] aria-[current]:font-semibold aria-[current]:text-foreground`,
                <>
                  {t.nav[l.key]}
                  {current(l.key) && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent2" />}
                </>,
                () => setOpenOn(null),
              )}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
