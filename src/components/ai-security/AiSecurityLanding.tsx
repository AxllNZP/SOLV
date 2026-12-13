"use client";

import { useState } from "react";
import Arrow from "@/components/Arrow";
import FaqList from "@/components/FaqList";
import Contact from "@/components/landing/Contact";
import { useLocale } from "@/components/LocaleProvider";
import { AI_SECURITY_COPY, SERVICE_VALUES, type ServiceId } from "@/data/ai-security";
import { PROJECTS } from "@/data/projects";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { SITE_NAME, type Locale } from "@/lib/site";

const EVIDENCE: Record<Locale, { title: string; text: string; risks: string; cases: string }> = {
  en: {
    title: "Practice you can check",
    text: "These are my own labs, run against test systems, not work done for clients.",
    risks: "See the risks",
    cases: "See the test scenarios",
  },
  es: {
    title: "Práctica que puedes revisar",
    text: "Son laboratorios propios, hechos sobre sistemas de prueba; no son trabajos para clientes.",
    risks: "Ver los riesgos",
    cases: "Ver los escenarios de prueba",
  },
};

const splitClass = "container-page grid scroll-mt-20 gap-8 pt-20 lg:grid-cols-[2fr_3fr] lg:gap-16";

function Heading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div>
      <h2 className="display text-2xl font-bold">{title}</h2>
      {intro && <p className="mt-3 max-w-prose leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export default function AiSecurityLanding() {
  const { locale } = useLocale();
  const c = AI_SECURITY_COPY[locale];
  useDocumentTitle(`${c.meta.title} | ${SITE_NAME}`);
  const [service, setService] = useState<string>(SERVICE_VALUES.assessment);
  const serviceIds: ServiceId[] = ["assessment", "custom"];

  return (
    <main id="main-content" tabIndex={-1} className="scroll-mt-20 focus:outline-none">
      <section className="container-page pt-10 md:pt-14">
        <p className="text-sm font-semibold text-accent2">{c.hero.badge}</p>
        <div className="mt-3 grid gap-5 md:grid-cols-[3fr_2fr] md:items-end md:gap-12">
          <h1 className="display text-[2.25rem] font-extrabold leading-[1.05] sm:text-5xl lg:text-[3.5rem]">{c.hero.title}</h1>
          <div>
            <p className="max-w-md leading-relaxed text-muted">{c.hero.text}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{c.hero.audience}</p>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#contact" onClick={() => setService(SERVICE_VALUES.assessment)} className="btn btn-primary">
            {c.hero.ctaPrimary}
            <Arrow />
          </a>
          <a href="#scope" className="btn btn-secondary">
            {c.hero.ctaSecondary}
          </a>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {c.hero.points.map((p) => (
            <li key={p.title} className="border-t border-control pt-3">
              <p className="font-semibold">{p.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
        <div role="note" className="mt-10 rounded-md border border-border bg-surface p-5">
          <p className="font-semibold">{c.authorization.title}</p>
          <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">{c.authorization.text}</p>
        </div>
      </section>

      <section id="scope" className={splitClass}>
        <Heading title={c.report.title} intro={c.report.intro} />
        <div>
          <dl className="space-y-5">
            {c.report.items.map((item) => (
              <div key={item.title}>
                <dt className="font-semibold">{item.title}</dt>
                <dd className="mt-1 max-w-prose text-sm leading-relaxed text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-8 border-t border-border pt-5 font-semibold">{c.report.excludedTitle}</h3>
          <ul className="mt-3 max-w-prose list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
            {c.report.excluded.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page pt-20">
        <Heading title={c.frameworks.title} intro={c.frameworks.intro} />
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          {c.frameworks.items.map((f) => (
            <div key={f.url}>
              <h3 className="font-semibold">{f.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.scope}</p>
              <details className="mt-4 border-y border-border">
                <summary className="flex min-h-11 cursor-pointer items-center text-sm font-semibold">{EVIDENCE[locale].risks} ({f.risks.length})</summary>
                <ul lang="en" className="divide-y divide-border border-t border-border text-sm">
                  {f.risks.map((r) => (
                    <li key={r} className="py-2">
                      {r}
                    </li>
                  ))}
                </ul>
              </details>
              <a href={f.url} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-flex min-h-11 items-center text-sm text-accent2">
                {c.frameworks.linkLabel}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page pt-20">
        <Heading title={c.methodology.title} intro={c.methodology.intro} />
        <details className="mt-6">
          <summary className="btn btn-secondary cursor-pointer">{EVIDENCE[locale].cases}</summary>
          <div className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {c.methodology.categories.map((cat) => (
            <div key={cat.title} className="border-t border-control pt-3">
              <p className="text-xs font-semibold text-accent2">{cat.refs}</p>
              <h3 className="mt-1 font-semibold">{cat.title}</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted">
                {cat.cases.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>
          ))}
          </div>
        </details>
      </section>

      <section className="container-page pt-20">
        <div className="card rounded-lg border border-border bg-surface p-5 sm:p-8">
          <h2 className="display text-2xl font-bold">{EVIDENCE[locale].title}</h2>
          <p className="mt-3 max-w-prose leading-relaxed text-muted">{EVIDENCE[locale].text}</p>
          <ul className="mt-5 flex flex-wrap gap-3">
            {PROJECTS.filter((p) => p.id === "agent-lab" || p.id === "red-team-lab").map((p) => (
              <li key={p.id}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  {p.name[locale]}
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page pt-20">
        <h2 className="text-lg font-bold">{c.process.title}</h2>
        <ol className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.process.steps.map((s, i) => (
            <li key={s.title} className="border-t border-control pt-3">
              <h3 className="font-semibold">
                <span className="mr-2 tabular-nums text-muted">{i + 1}.</span>
                {s.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${splitClass} pb-16`}>
        <h2 className="display text-2xl font-bold">{c.faq.title}</h2>
        <FaqList items={c.faq.items} />
      </section>

      <Contact
        config={{
          sectionId: "contact",
          title: c.contact.title,
          text: c.contact.text,
          subject: c.contact.subject,
          gmailSubject: c.contact.gmailSubject,
          messageLabel: c.contact.messageLabel,
          messagePlaceholder: c.contact.messagePlaceholder,
          success: c.contact.success,
          warning: c.contact.warning,
          service: {
            label: c.contact.serviceLabel,
            selectedLabel: c.contact.selectedLabel,
            options: serviceIds.map((id) => ({ value: SERVICE_VALUES[id], label: c.contact.services[id] })),
            value: service,
            onChange: setService,
          },
        }}
      />
    </main>
  );
}
