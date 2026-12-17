"use client";

import Link from "next/link";
import Arrow from "@/components/Arrow";
import DocuDemo from "@/components/landing/DocuDemo";
import { useLocale } from "@/components/LocaleProvider";
import { useInView } from "@/hooks/useInView";
import { AMAZON_FBA_URL, COMPARINIZADOR_URL } from "@/lib/site";

const delay = (ms: number) => ({ "--step": `${ms}ms` }) as React.CSSProperties;

/** Cifras que muestra la calculadora publicada con sus valores iniciales (temporada alta). */
const FBA_EXAMPLE = { lines: ["$29.99", "$4.50", "$4.77", "$10.50"], result: "$10.22" };

export default function Products() {
  const { t } = useLocale();
  const { docu, fba, roi, title } = t.tools;
  const ledgerRef = useInView<HTMLDivElement>();
  const chartRef = useInView<HTMLElement>();

  return (
    <section id="productos" aria-labelledby="tools-title" className="container-page scroll-mt-20 pb-20">
      <h2 id="tools-title" data-reveal="" className="display mb-8 text-3xl font-bold">
        {title}
      </h2>

      <div className="grid gap-4 lg:grid-cols-12">
      <article data-reveal="" className="spot lift grid grid-cols-1 overflow-hidden rounded-lg border border-border bg-surface lg:col-span-12 lg:grid-cols-[5fr_7fr] lg:grid-rows-[auto_1fr]">
        <div className="p-5 pb-0 sm:p-8 sm:pb-0 lg:col-start-1">
          <h3 className="display text-2xl font-bold">{docu.name}</h3>
          <p className="mt-3 text-lg leading-snug">{docu.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{docu.description}</p>
          <div className="my-6 flex flex-wrap items-center gap-x-4 gap-y-3">
            <a href={COMPARINIZADOR_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              {docu.cta}
              <Arrow />
            </a>
            <span className="text-sm text-muted">{docu.meta}</span>
          </div>
        </div>
        {/* En móvil la demo va junto al botón; la nota de privacidad, debajo. */}
        <div className="grid min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <DocuDemo />
        </div>
        <div className="px-5 pb-5 sm:px-8 sm:pb-8 lg:col-start-1">
          <p className="pt-4 text-sm leading-relaxed text-muted lg:border-t lg:border-border">{docu.privacy}</p>
        </div>
      </article>

      <article data-reveal="" className="spot lift grid grid-cols-1 overflow-hidden rounded-lg border border-border bg-surface lg:col-span-8 lg:grid-cols-2">
        <div className="p-5 sm:p-8 lg:order-2">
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
        <div ref={ledgerRef} className="demo flex min-w-0 flex-col justify-center border-t border-border bg-well p-5 font-mono text-sm sm:p-6 lg:order-1 lg:border-r lg:border-t-0">
          <p className="mb-2 font-sans text-sm text-muted">{fba.ledgerLabel}</p>
          <ul>
            {fba.ledger.map((item, i) => (
              <li key={item} className="ledger-row grid grid-cols-[1.5rem_1fr_auto] gap-x-2 border-b border-border py-2.5" style={delay(i * 280)}>
                <span aria-hidden="true" className="text-muted">{i === 0 ? "" : "−"}</span>
                {item}
                <span className="tabular-nums">{FBA_EXAMPLE.lines[i]}</span>
              </li>
            ))}
          </ul>
          <p
            className="ledger-row grid grid-cols-[1.5rem_1fr_auto] gap-x-2 border-b-2 border-control py-3 font-semibold"
            style={delay(fba.ledger.length * 280)}
          >
            <span aria-hidden="true" className="text-accent2">=</span>
            {fba.result}
            <span className="tabular-nums">{FBA_EXAMPLE.result}</span>
          </p>
          <p className="mt-3 font-sans text-xs leading-relaxed text-muted">{fba.exampleNote}</p>
        </div>
      </article>

      <article data-reveal="" className="spot lift flex flex-col justify-between gap-6 rounded-lg border border-border bg-surface p-5 sm:p-8 lg:col-span-4">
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
        <Link href="/herramientas/calculadora-roi" className="btn btn-secondary self-start">
          {roi.cta}
          <Arrow />
        </Link>
      </article>
      </div>
    </section>
  );
}
