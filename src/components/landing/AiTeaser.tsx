"use client";

import Link from "next/link";
import Arrow from "@/components/Arrow";
import { useLocale } from "@/components/LocaleProvider";
import { routePath } from "@/lib/routes";

export default function AiTeaser() {
  const { locale, t } = useLocale();
  const a = t.aiTeaser;

  return (
    <section id="seguridad-ia" aria-labelledby="ai-title" className="container-page scroll-mt-20 pb-20">
      <div data-reveal="" className="spot grid gap-8 rounded-lg border border-border bg-well p-6 sm:p-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
        <div>
          <h2 id="ai-title" className="display text-3xl font-bold">
            {a.title}
          </h2>
          <p className="mt-4 max-w-prose leading-relaxed text-muted">{a.text}</p>
          <p className="mt-4 max-w-prose border-l-2 border-accent2 pl-3 text-sm leading-relaxed">{a.scope}</p>
          <Link href={routePath("aiSecurity", locale)} className="btn btn-primary mt-6">
            {a.cta}
            <Arrow />
          </Link>
        </div>
        <ul className="self-center font-mono text-sm">
          {a.checks.map((check) => (
            <li key={check} className="flex items-center gap-3 border-b border-border py-4 last:border-b-0">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 rotate-45 border border-accent2" />
              {check}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
