"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { SITE_NAME, type Locale } from "@/lib/site";

const LOCALES: Locale[] = ["es", "en"];

type NavKey = "tools" | "about" | "services" | "guides" | "contact";

const SECTIONS: Record<string, NavKey> = {
  productos: "tools",
  datos: "tools",
  fundador: "about",
  soluciones: "services",
  metodologia: "services",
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
  const section = useActiveSection(pathname === "/");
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

  const links: { key: NavKey; href: string }[] = [
    { key: "tools", href: "/#productos" },
    { key: "guides", href: "/guias" },
    { key: "about", href: "/#fundador" },
    { key: "services", href: "/#soluciones" },
    { key: "contact", href: "/#contacto" },
  ];

  const current = (key: NavKey): "page" | "location" | undefined => {
    if (key === "guides" && pathname.startsWith("/guias")) return "page";
    if (key === "tools" && pathname.startsWith("/herramientas")) return "location";
    return section === key ? "location" : undefined;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <nav aria-label={t.nav.primary} className="container-page flex h-16 items-center gap-3">
        <Link href="/" className="mr-auto flex min-h-11 items-center gap-2 text-lg font-extrabold tracking-wide">
          <img src="/logo-icon.webp" alt="" width={32} height={32} className="h-8 w-8 shrink-0" />
          {SITE_NAME}
        </Link>

        <ul className="hidden h-full items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.key} className="h-full">
              <Link
                href={l.href}
                aria-current={current(l.key)}
                className="relative flex h-full items-center px-3 text-sm text-muted transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent2 after:transition-transform after:duration-200 hover:text-foreground hover:after:scale-x-100 hover:after:bg-control aria-[current]:hover:after:bg-accent2 active:text-accent2 focus-visible:outline-offset-[-4px] aria-[current]:text-foreground aria-[current]:after:scale-x-100 motion-reduce:after:transition-none"
              >
                {t.nav[l.key]}
              </Link>
            </li>
          ))}
        </ul>

        <div role="group" aria-label={t.nav.switchLabel} className="flex shrink-0 rounded-md border border-control p-0.5 text-xs font-bold">
          {LOCALES.map((l) => (
            <button
              key={l}
              type="button"
              lang={l}
              onClick={() => setLocale(l)}
              aria-pressed={locale === l}
              className={`h-9 min-w-10 cursor-pointer rounded px-2 transition-[color,background-color,scale] active:scale-95 motion-reduce:active:scale-100 ${
                locale === l ? "bg-foreground text-background" : "text-muted hover:text-foreground"
              }`}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpenOn(open ? null : pathname)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t.nav.close : t.nav.menu}
          className="btn btn-secondary !h-11 !w-11 shrink-0 !p-0 md:hidden"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5">
            <path d={open ? "M5 5l10 10M15 5L5 15" : "M3 6h14M3 10h14M3 14h14"} stroke="currentColor" strokeWidth="1.6" fill="none" />
          </svg>
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-surface transition-[opacity,translate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] md:hidden starting:-translate-y-1 starting:opacity-0 motion-reduce:transition-none"
      >
        <ul className="container-page py-2">
          {links.map((l) => (
            <li key={l.key} className="border-b border-border last:border-b-0">
              <Link
                href={l.href}
                aria-current={current(l.key)}
                onClick={() => setOpenOn(null)}
                className="flex min-h-12 items-center justify-between text-muted transition-colors active:bg-background focus-visible:outline-offset-[-2px] aria-[current]:font-semibold aria-[current]:text-foreground"
              >
                {t.nav[l.key]}
                {current(l.key) && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent2" />}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
