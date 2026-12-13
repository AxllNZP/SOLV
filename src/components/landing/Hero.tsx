"use client";

import Link from "next/link";
import Arrow from "@/components/Arrow";
import { useLocale } from "@/components/LocaleProvider";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { routePath } from "@/lib/routes";

export default function Hero() {
  const { locale, t } = useLocale();
  useDocumentTitle(t.meta.homeTitle);

  return (
    <section className="container-page grid gap-6 pb-12 pt-10 md:grid-cols-[3fr_2fr] md:items-end md:gap-12 md:pb-16 md:pt-16">
      <h1 className="display text-[2.25rem] font-extrabold leading-[1.05] sm:text-5xl lg:text-[3.5rem]">{t.hero.title}</h1>
      <div>
        <p className="max-w-md leading-relaxed text-muted">{t.hero.text}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href="#contacto" className="btn btn-primary">
            {t.hero.ctaPrimary}
            <Arrow />
          </a>
          <Link href={routePath("projects", locale)} className="btn btn-secondary">
            {t.hero.ctaSecondary}
          </Link>
        </div>
      </div>
    </section>
  );
}
