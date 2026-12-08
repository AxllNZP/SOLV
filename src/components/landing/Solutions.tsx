"use client";

import { useLocale } from "@/components/LocaleProvider";

export default function Solutions() {
  const { t } = useLocale();
  const s = t.solutions;

  return (
    <section id="soluciones" className="container-page grid scroll-mt-20 gap-8 pt-20 lg:grid-cols-[2fr_3fr] lg:gap-16">
      <div>
        <h2 className="display text-2xl font-bold">{s.title}</h2>
        <p className="mt-3 max-w-sm leading-relaxed text-muted">{s.intro}</p>
      </div>
      <dl className="space-y-5">
        {s.items.map((item) => (
          <div key={item.title}>
            <dt className="font-semibold">{item.title}</dt>
            <dd className="mt-1 max-w-prose text-sm leading-relaxed text-muted">{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
