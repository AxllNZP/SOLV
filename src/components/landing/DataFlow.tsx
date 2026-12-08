"use client";

import Link from "next/link";
import { useLocale } from "@/components/LocaleProvider";

export default function DataFlow() {
  const { t } = useLocale();
  const d = t.dataFlow;

  return (
    <section id="datos" className="container-page grid scroll-mt-20 gap-8 pb-24 lg:grid-cols-[2fr_3fr] lg:gap-16">
      <div>
        <h2 className="display text-3xl font-bold">{d.title}</h2>
        <p className="mt-4 max-w-sm leading-relaxed text-muted">{d.intro}</p>
        <Link href="/privacidad" className="link mt-4 inline-block py-2 text-sm">
          {d.policy}
        </Link>
      </div>
      <ul className="border-t border-border">
        {d.rows.map((r) => (
          <li key={r.what} className="grid gap-2 border-b border-border py-4 sm:grid-cols-[1fr_11rem] sm:gap-6">
            <div>
              <h3 className="font-semibold">{r.what}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{r.detail}</p>
            </div>
            <p className={`flex items-center gap-2 self-start text-sm sm:justify-self-end ${r.local ? "text-accent2" : "text-foreground"}`}>
              <span
                aria-hidden="true"
                className={`h-2 w-2 shrink-0 ${r.local ? "rounded-full bg-accent2" : "rotate-45 border border-foreground"}`}
              />
              {r.local ? d.localLabel : d.externalLabel}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
