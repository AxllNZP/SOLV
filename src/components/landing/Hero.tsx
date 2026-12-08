"use client";

import { useLocale } from "@/components/LocaleProvider";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function Hero() {
  const { t } = useLocale();
  useDocumentTitle(t.meta.homeTitle);

  return (
    <section className="container-page grid gap-5 pb-8 pt-10 md:grid-cols-[3fr_2fr] md:items-end md:gap-12 md:pb-10 md:pt-14">
      <h1 className="display text-[2.25rem] font-extrabold leading-[1.05] sm:text-5xl lg:text-[3.5rem]">{t.hero.title}</h1>
      <p className="max-w-md leading-relaxed text-muted">{t.hero.text}</p>
    </section>
  );
}
