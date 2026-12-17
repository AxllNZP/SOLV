"use client";

import Link from "next/link";
import Arrow from "@/components/Arrow";
import HeroCanvas from "@/components/landing/HeroCanvas";
import { useLocale } from "@/components/LocaleProvider";
import ScrambleText from "@/components/ScrambleText";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useMagnetic } from "@/hooks/useSpotlight";
import { routePath } from "@/lib/routes";
import { AMAZON_FBA_URL, COMPARINIZADOR_URL } from "@/lib/site";

export default function Hero() {
  const { locale, t } = useLocale();
  useDocumentTitle(t.meta.homeTitle);
  const ctaRef = useMagnetic<HTMLAnchorElement>();
  const tools = [
    { href: COMPARINIZADOR_URL, label: t.tools.docu.name },
    { href: AMAZON_FBA_URL, label: t.hero.fbaShort },
  ];

  return (
    <section className="relative isolate overflow-hidden">
      <HeroCanvas />
      <div className="container-page grid gap-6 py-12 md:min-h-[30rem] md:grid-cols-[3fr_2fr] md:content-center md:items-end md:gap-12 md:py-20">
      <div>
        <p className="mb-4 font-mono text-xs text-accent sm:text-sm">
          <ScrambleText text={t.hero.badge} />
        </p>
        <h1 className="display text-[2.25rem] font-extrabold leading-[1.05] sm:text-5xl lg:text-[3.5rem]">{t.hero.title}</h1>
      </div>
      <div>
        <p className="max-w-md leading-relaxed text-muted">{t.hero.text}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a ref={ctaRef} href="#contacto" className="btn btn-primary">
            {t.hero.ctaPrimary}
            <Arrow />
          </a>
          <Link href={routePath("projects", locale)} className="btn btn-secondary">
            {t.hero.ctaSecondary}
          </Link>
        </div>
        <p className="mt-3 flex flex-wrap items-center gap-x-4 text-sm">
          <span className="text-muted">{t.hero.toolsLabel}</span>
          {tools.map((tool) => (
            <a key={tool.href} href={tool.href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center font-semibold">
              {tool.label}
            </a>
          ))}
        </p>
      </div>
      </div>
    </section>
  );
}
