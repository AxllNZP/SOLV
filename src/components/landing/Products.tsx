"use client";

import Link from "next/link";
import Arrow from "@/components/Arrow";
import DocuDemo from "@/components/landing/DocuDemo";
import { useLocale } from "@/components/LocaleProvider";
import { useInView } from "@/hooks/useInView";
import { AMAZON_FBA_URL, COMPARINIZADOR_URL } from "@/lib/site";

const delay = (ms: number) => ({ "--step": `${ms}ms` }) as React.CSSProperties;

export default function Products() {
  const { t } = useLocale();
  const { docu, fba, roi, title } = t.tools;
  const ledgerRef = useInView<HTMLDivElement>();
  const chartRef = useInView<HTMLElement>();

  return (
    <section id="productos" aria-labelledby="tools-title" className="container-page scroll-mt-20 pb-20">
      <h2 id="tools-title" className="display mb-8 text-3xl font-bold">
        {title}
      </h2>

      <article className="card grid grid-cols-1 overflow-hidden rounded-lg border border-border bg-surface lg:grid-cols-[5fr_7fr]">
        <div className="p-5 sm:p-8">
          <h3 className="display text-2xl font-bold sm:text-3xl">{docu.name}</h3>
          <p className="mt-3 text-lg leading-snug">{docu.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{docu.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
            <a href={COMPARINIZADOR_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              {docu.cta}
              <Arrow />
            </a>
            <span className="text-sm text-muted">{docu.meta}</span>
          </div>
          <p className="mt-6 border-t border-border pt-4 text-sm leading-relaxed text-muted">{docu.privacy}</p>
        </div>
        <DocuDemo />
      </article>

      <article className="grid gap-8 py-12 md:grid-cols-[5fr_6fr] md:gap-12 md:py-16">
        <div className="md:order-2">
          <h3 className="display text-2xl font-bold">{fba.name}</h3>
          <p className="mt-3 text-lg leading-snug">{fba.tagline}</p>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted">{fba.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
            <a href={AMAZON_FBA_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              {fba.cta}
              <Arrow />
            </a>
            <span className="text-sm text-muted">{fba.meta}</span>
          </div>
        </div>
        <div ref={ledgerRef} className="demo self-center font-mono text-sm md:order-1">
          <p className="mb-2 font-sans text-sm text-muted">{fba.ledgerLabel}</p>
          <ul>
            {fba.ledger.map((item, i) => (
              <li key={item} className="ledger-row grid grid-cols-[1.5rem_1fr] border-b border-border py-2.5" style={delay(i * 280)}>
                <span aria-hidden="true" className="text-muted">{i === 0 ? "" : "−"}</span>
                {item}
              </li>
            ))}
          </ul>
          <p
            className="ledger-row grid grid-cols-[1.5rem_1fr] border-b-2 border-control py-3 font-semibold"
            style={delay(fba.ledger.length * 280)}
          >
            <span aria-hidden="true" className="text-accent2">=</span>
            {fba.result}
          </p>
        </div>
      </article>

      <article className="card-row grid gap-5 border-y border-border py-6 md:grid-cols-[1fr_16rem_auto] md:items-center md:gap-8">
        <div>
          <h3 className="text-lg font-bold">{roi.name}</h3>
          <p className="mt-1 text-sm text-muted">{roi.text}</p>
        </div>
        <figure ref={chartRef} className="demo w-full max-w-64">
          <svg role="img" aria-label={roi.chartLabel} viewBox="0 0 256 80" className="h-auto w-full">
            <path d="M4 76H252" stroke="var(--border)" fill="none" />
            <path d="M4 36H252" stroke="var(--control)" strokeDasharray="4 4" fill="none" />
            <path className="roi-line" pathLength="1" d="M4 76L252 6" stroke="var(--accent-2)" strokeWidth="2" fill="none" />
            <circle className="demo-fade" style={delay(800)} cx="146" cy="36" r="4" fill="var(--foreground)" />
            <text x="4" y="30" className="fill-muted text-[11px]">{roi.setup}</text>
            <text x="154" y="52" className="demo-fade fill-foreground text-[11px]" style={delay(800)}>{roi.payback}</text>
          </svg>
        </figure>
        <Link href="/herramientas/calculadora-roi" className="btn btn-secondary justify-self-start">
          {roi.cta}
          <Arrow />
        </Link>
      </article>
    </section>
  );
}
