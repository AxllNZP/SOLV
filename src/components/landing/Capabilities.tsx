"use client";

import Link from "next/link";
import Arrow from "@/components/Arrow";
import { useLocale } from "@/components/LocaleProvider";
import { routePath } from "@/lib/routes";

export default function Capabilities() {
  const { locale, t } = useLocale();
  const c = t.capabilities;
  const hrefs = [routePath("aiSecurity", locale), "#paginas-web", "#productos"];

  return (
    <section id="capacidades" aria-labelledby="capabilities-title" className="container-page scroll-mt-20 pb-20 pt-4">
      <h2 id="capabilities-title" data-reveal="" className="display text-3xl font-bold">
        {c.title}
      </h2>
      <ul className="mt-8 grid gap-4 lg:grid-cols-[7fr_5fr]">
        {c.items.map((item, i) => (
          <li
            key={item.title}
            data-reveal=""
            className={`spot lift flex flex-col rounded-lg border border-border bg-surface p-5 sm:p-7 ${i === 0 ? "lg:row-span-2" : ""}`}
          >
            <h3 className={`display font-bold ${i === 0 ? "text-2xl" : "text-xl"}`}>{item.title}</h3>
            <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted">{item.text}</p>
            {i === 0 && (
              <ul className="my-6 font-mono text-sm lg:my-auto">
                {c.systemParts.map((part) => (
                  <li key={part} className="flex gap-3 border-b border-border py-3 last:border-b-0">
                    <span aria-hidden="true" className="text-accent">
                      &gt;
                    </span>
                    {part}
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-auto pt-4">
              {hrefs[i].startsWith("#") ? (
                <a href={hrefs[i]} className="link inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
                  {item.cta}
                  <Arrow />
                </a>
              ) : (
                <Link href={hrefs[i]} className="link inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
                  {item.cta}
                  <Arrow />
                </Link>
              )}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
