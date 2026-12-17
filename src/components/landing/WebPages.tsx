"use client";

import Arrow from "@/components/Arrow";
import { useLocale } from "@/components/LocaleProvider";

const DEMO_URL = "https://merident.solv.quest";

export default function WebPages() {
  const { t } = useLocale();
  const w = t.webPages;

  return (
    <section id="paginas-web" aria-labelledby="web-title" className="container-page scroll-mt-20 pb-20">
      <h2 id="web-title" data-reveal="" className="display text-3xl font-bold">
        {w.title}
      </h2>
      <p className="mt-3 max-w-prose leading-relaxed text-muted">{w.intro}</p>
      <p className="mt-4 max-w-prose border-l-2 border-accent2 pl-3 text-sm leading-relaxed">{w.offer}</p>
      <ul className="mt-8 grid gap-4 lg:grid-cols-3">
        {w.plans.map((plan, i) => (
          <li
            key={plan.name}
            data-reveal=""
            className={`spot lift flex flex-col rounded-lg border bg-surface p-5 sm:p-6 ${i === 1 ? "border-accent2" : "border-border"}`}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-bold">{plan.name}</h3>
              {i === 1 && <span className="text-xs font-semibold text-accent2">{w.recommended}</span>}
            </div>
            <p className="mt-3 flex items-baseline gap-3">
              <span className="display text-3xl font-bold">{plan.price}</span>
              <span className="sr-only">{w.regular}</span>
              <s className="text-sm text-muted">{plan.was}</s>
            </p>
            <ul className="mt-4 flex-1 text-sm leading-relaxed text-muted">
              {plan.items.map((item) => (
                <li key={item} className="border-b border-border py-3 last:border-b-0">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 font-mono text-xs text-muted">{plan.upkeep}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-prose text-sm text-muted">{w.note}</p>
      <div className="mt-4 flex flex-col gap-4 sm:flex-row">
        <a href="#contacto" className="btn btn-primary">
          {w.cta}
          <Arrow />
        </a>
        <a href={DEMO_URL} target="_blank" rel="noopener" className="btn btn-secondary">
          {w.demo}
          <Arrow />
        </a>
      </div>
      <p className="mt-3 max-w-prose text-xs leading-relaxed text-muted">{w.demoNote}</p>
    </section>
  );
}
