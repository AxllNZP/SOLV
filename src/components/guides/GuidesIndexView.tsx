"use client";

import Link from "next/link";
import Arrow from "@/components/Arrow";
import { useLocale } from "@/components/LocaleProvider";
import { GUIDES_UI } from "@/data/ui-copy";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { SITE_NAME, type Locale } from "@/lib/site";

type SummaryText = { title: string; description: string; category: string; minutes: number; date: string };
export type GuideSummary = { slug: string } & Record<Locale, SummaryText>;

export default function GuidesIndexView({ guides, roiPath }: { guides: GuideSummary[]; roiPath: string }) {
  const { locale } = useLocale();
  const ui = GUIDES_UI[locale];
  useDocumentTitle(`${ui.title} | ${SITE_NAME}`);

  return (
    <main lang={locale} className="container-page pb-20 pt-10 md:pt-14">
      <header className="grid gap-5 md:grid-cols-[3fr_2fr] md:items-end md:gap-12">
        <h1 className="display text-[1.75rem] font-extrabold leading-[1.1] [overflow-wrap:anywhere] sm:text-4xl lg:text-5xl">{ui.title}</h1>
        <p className="max-w-md leading-relaxed text-muted">{ui.intro}</p>
      </header>

      <ul className="mt-10 border-t border-border md:mt-14">
        {guides.map((g) => (
          <li
            key={g.slug}
            className="group relative grid gap-3 border-b border-border py-6 transition-colors hover:bg-surface has-[a:focus-visible]:bg-surface md:grid-cols-[1fr_13rem] md:gap-10 md:px-3"
          >
            <div>
              <h2 className="text-xl font-bold leading-snug">
                {/* The link covers the whole row, so the full row is the target. */}
                <Link href={`/guias/${g.slug}`} className="after:absolute after:inset-0">
                  {g[locale].title}
                </Link>
              </h2>
              <p className="mt-2 max-w-prose text-sm leading-6 text-muted">{g[locale].description}</p>
            </div>
            <div className="flex items-end justify-between gap-4 text-sm text-muted md:flex-col md:text-right">
              <p>
                <span className="block font-semibold text-foreground">{g[locale].category}</span>
                {g[locale].minutes} {ui.readingTime} · {g[locale].date}
              </p>
              <span
                aria-hidden="true"
                className="text-accent2 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              >
                <Arrow />
              </span>
            </div>
          </li>
        ))}
      </ul>

      <section className="card mt-12 grid gap-5 rounded-lg border border-border bg-surface p-6 md:grid-cols-[1fr_auto] md:items-center md:gap-10 md:p-8">
        <div>
          <h2 className="text-xl font-bold">{ui.roiTitle}</h2>
          <p className="mt-2 max-w-prose text-sm leading-6 text-muted">{ui.roiText}</p>
        </div>
        <Link href={roiPath} className="btn btn-primary justify-self-start">
          {ui.roiButton}
          <Arrow />
        </Link>
      </section>
    </main>
  );
}
