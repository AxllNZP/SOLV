"use client";

import Arrow from "@/components/Arrow";
import { useLocale } from "@/components/LocaleProvider";
import { useInView } from "@/hooks/useInView";

export default function Problems() {
  const { t } = useLocale();
  const p = t.problems;
  const ref = useInView<HTMLUListElement>();

  return (
    <section id="soluciones" aria-labelledby="problems-title" className="container-page scroll-mt-20 pb-20">
      <h2 id="problems-title" className="display text-3xl font-bold">
        {p.title}
      </h2>
      <p className="mt-3 max-w-prose leading-relaxed text-muted">{p.intro}</p>
      <ul ref={ref} className="demo mt-8 grid gap-4 sm:grid-cols-2">
        {p.items.map((item, i) => (
          <li
            key={item.problem}
            className="card demo-fade rounded-lg border border-border bg-surface p-5 sm:p-6"
            style={{ "--step": `${i * 120}ms` } as React.CSSProperties}
          >
            <h3 className="text-lg font-bold leading-snug">{item.problem}</h3>
            <p className="mt-4 text-xs font-semibold text-accent2">{p.solutionLabel}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{item.solution}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-prose text-sm text-muted">{p.note}</p>
        <a href="#contacto" className="btn btn-secondary shrink-0">
          {p.cta}
          <Arrow />
        </a>
      </div>
    </section>
  );
}
