"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import FaqList from "@/components/FaqList";
import GuideContent, { anchorId } from "@/components/guides/GuideContent";
import { useLocale } from "@/components/LocaleProvider";
import type { GuideText } from "@/data/guide-types";
import { AUTHOR_LINE, GUIDES_UI } from "@/data/ui-copy";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { SITE_NAME, type Locale } from "@/lib/site";

interface Props {
  text: Record<Locale, GuideText>;
  meta: Record<Locale, { date: string; minutes: number }>;
  related: { slug: string; title: Record<Locale, string> }[];
}

/** Id of the last section heading scrolled past. `key` is the space-joined list of ids. */
function useActiveHeading(key: string) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = key.split(" ");
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
    };
  }, [key]);

  return active;
}

function Contents({ sections, active }: { sections: string[]; active: string }) {
  return (
    <ol className="list-decimal pl-5 text-sm text-muted marker:tabular-nums">
      {sections.map((s) => (
        <li key={s}>
          <a
            href={`#${anchorId(s)}`}
            aria-current={active === anchorId(s) ? "location" : undefined}
            className="block py-1.5 leading-snug underline-offset-4 transition-colors hover:text-foreground hover:underline aria-[current]:font-semibold aria-[current]:text-accent2"
          >
            {s}
          </a>
        </li>
      ))}
    </ol>
  );
}

export default function GuideArticleView({ text, meta, related }: Props) {
  const { locale } = useLocale();
  const ui = GUIDES_UI[locale];
  const guide = text[locale];
  const sections = [...guide.blocks.flatMap((b) => (b.type === "h2" ? [b.text] : [])), ui.faq];
  const active = useActiveHeading(sections.map(anchorId).join(" "));
  useDocumentTitle(`${guide.title} | ${SITE_NAME}`);

  const crumb = "inline-flex min-h-9 items-center underline-offset-4 transition-colors hover:text-foreground hover:underline";

  return (
    <main lang={locale} className="container-page pb-20 pt-6 md:pt-8">
      <nav aria-label={ui.breadcrumbLabel} className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
        <Link href="/" className={crumb}>{ui.home}</Link>
        <span aria-hidden="true">/</span>
        <Link href="/guias" className={crumb}>{ui.guides}</Link>
        <span aria-hidden="true">/</span>
        <span>{guide.category}</span>
      </nav>

      <header className="mt-6 max-w-3xl">
        <h1 className="display text-[1.75rem] font-extrabold leading-[1.15] [overflow-wrap:anywhere] sm:text-4xl">{guide.title}</h1>
        <p className="mt-4 text-lg leading-8 text-muted">{guide.description}</p>
        <p className="mt-4 text-sm text-muted">
          {ui.by} {AUTHOR_LINE} · {ui.updated} {meta[locale].date} · {meta[locale].minutes} {ui.readingTime}
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-10 border-t border-border pt-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
        <aside className="lg:order-2">
          <details className="rounded-lg border border-border bg-surface lg:hidden">
            <summary className="flex min-h-12 cursor-pointer items-center px-4 font-semibold">{ui.toc}</summary>
            <nav aria-label={ui.tocLabel} className="px-4 pb-3">
              <Contents sections={sections} active={active} />
            </nav>
          </details>
          <nav aria-label={ui.tocLabel} className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] overflow-y-auto p-1 lg:block">
            <p className="mb-2 text-sm font-bold">{ui.toc}</p>
            <Contents sections={sections} active={active} />
          </nav>
        </aside>

        <div className="min-w-0 max-w-[44rem]">
          <article>
            <GuideContent blocks={guide.blocks} />
            <section className="mt-14">
              <h2 id={anchorId(ui.faq)} className="mb-4 scroll-mt-24 text-2xl font-bold">{ui.faq}</h2>
              <FaqList items={guide.faqs} />
            </section>
          </article>

          <section className="mt-14">
            <h2 className="text-lg font-bold">{ui.related}</h2>
            <ul className="mt-3 border-t border-border">
              {related.map((g) => (
                <li key={g.slug} className="border-b border-border">
                  <Link href={`/guias/${g.slug}`} className="flex min-h-12 items-center py-2 text-sm leading-snug transition-colors hover:text-accent2">
                    {g.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
