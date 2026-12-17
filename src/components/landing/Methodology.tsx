"use client";

import FaqList from "@/components/FaqList";
import { useLocale } from "@/components/LocaleProvider";

export default function Methodology() {
  const { t } = useLocale();

  return (
    <section id="metodologia" className="container-page scroll-mt-20 py-16">
      <h2 className="display text-3xl font-bold">{t.methodology.title}</h2>
      <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {t.methodology.steps.map((s, i) => (
          <li key={s.title} className="border-t border-control pt-3">
            <h3 className="font-semibold">
              <span className="mr-2 tabular-nums text-muted">{i + 1}.</span>
              {s.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-20 grid gap-6 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <h2 className="display text-3xl font-bold">{t.methodology.faqTitle}</h2>
        <FaqList items={t.faq} />
      </div>
    </section>
  );
}
