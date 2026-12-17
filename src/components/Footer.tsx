"use client";

import Link from "next/link";
import { useLocale } from "@/components/LocaleProvider";
import { routePath } from "@/lib/routes";
import { AMAZON_FBA_URL, COMPARINIZADOR_URL, CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

const linkClass = "inline-flex min-h-11 items-center text-sm text-muted transition-[color,translate] duration-150 hover:translate-x-0.5 hover:text-foreground hover:underline underline-offset-4 active:text-accent2 motion-reduce:transition-colors motion-reduce:hover:translate-x-0";

export default function Footer() {
  const { locale, t } = useLocale();
  const home = routePath("home", locale);
  const f = t.footer;
  const groups = [
    {
      title: f.toolsTitle,
      links: [
        { href: COMPARINIZADOR_URL, label: t.tools.docu.name },
        { href: AMAZON_FBA_URL, label: "Amazon FBA Calculator" },
        { href: "/herramientas/calculadora-roi", label: f.roi },
      ],
    },
    {
      title: f.servicesTitle,
      links: [
        { href: `${home}#soluciones`, label: f.customWork },
        { href: routePath("aiSecurity", locale), label: f.aiSecurity },
      ],
    },
    {
      title: f.siteTitle,
      links: [
        { href: home, label: f.home },
        { href: routePath("projects", locale), label: f.projects },
        { href: "/guias", label: f.guides },
      ],
    },
    {
      title: f.legalTitle,
      links: [
        { href: "/privacidad", label: f.privacy },
        { href: "/terminos", label: f.terms },
        { href: "/cookies", label: f.cookies },
      ],
    },
  ];

  return (
    <footer className="border-t border-border bg-well">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-4 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <img src="/logo-horizontal.webp" alt="SOLV QUEST" width={160} height={80} loading="lazy" className="h-auto w-36 mix-blend-lighten" />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{f.description}</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="link mt-2 inline-flex min-h-11 items-center text-sm">
            {CONTACT_EMAIL}
          </a>
        </div>
        {groups.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <h2 className="text-sm font-bold">{g.title}</h2>
            <ul className="mt-2">
              {g.links.map((l) => (
                <li key={l.href}>
                  {l.href.startsWith("http") ? (
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="container-page border-t border-border py-5 text-xs text-muted">
        © {SITE_NAME}. {f.rights}
      </p>
    </footer>
  );
}
