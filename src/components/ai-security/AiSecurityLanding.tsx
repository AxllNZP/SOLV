"use client";

import { useState } from "react";
import Contact from "@/components/landing/Contact";
import { useLocale } from "@/components/LocaleProvider";
import { AI_SECURITY_COPY, PACKAGE_PRICES, SERVICE_VALUES, type ServiceId } from "@/data/ai-security";

const sectionClass = "scroll-mt-20 border-t border-border py-16";
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06b6d4]";
const primaryCta = `text-balance rounded-lg bg-[#2563eb] px-3 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8] sm:px-6 ${focusRing}`;

function Heading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl font-bold">{title}</h2>
      {intro && <p className="mt-3 text-muted">{intro}</p>}
    </div>
  );
}

export default function AiSecurityLanding() {
  const { locale } = useLocale();
  const c = AI_SECURITY_COPY[locale];
  const [service, setService] = useState<string>(SERVICE_VALUES.custom);
  const serviceIds: ServiceId[] = ["express", "sprint", "custom"];

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl scroll-mt-24 px-3 focus:outline-none sm:px-6">
      <section className="py-20">
        <p className="text-sm font-semibold text-accent2">{c.hero.badge}</p>
        <h1 className="mt-4 max-w-4xl break-words text-[2rem] font-extrabold leading-tight tracking-tight min-[375px]:text-4xl md:text-5xl">{c.hero.title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">{c.hero.text}</p>
        <p className="mt-3 max-w-2xl text-sm text-muted">{c.hero.audience}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#contact" className={primaryCta}>
            {c.hero.ctaPrimary}
          </a>
          <a href="#packages" className={`rounded-lg border border-[#64748b] px-6 py-3 text-center text-sm font-semibold transition-colors hover:border-accent ${focusRing}`}>
            {c.hero.ctaSecondary}
          </a>
        </div>
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {c.hero.points.map((p) => (
            <li key={p.title} className="border-l-2 border-accent pl-4">
              <p className="font-semibold">{p.title}</p>
              <p className="mt-1 text-sm text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
        <div role="note" className="mt-12 rounded-2xl border border-accent2/40 bg-surface p-6">
          <p className="font-semibold text-accent2">{c.authorization.title}</p>
          <p className="mt-2 text-sm text-muted">{c.authorization.text}</p>
        </div>
      </section>

      <section className={sectionClass}>
        <Heading title={c.frameworks.title} intro={c.frameworks.intro} />
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {c.frameworks.items.map((f) => (
            <div key={f.url}>
              <h3 className="text-lg font-semibold">{f.name}</h3>
              <p className="mt-2 text-sm text-muted">{f.scope}</p>
              <ul lang="en" className="mt-4 divide-y divide-border border-y border-border text-sm">
                {f.risks.map((r) => (
                  <li key={r} className="py-2">
                    {r}
                  </li>
                ))}
              </ul>
              <a href={f.url} target="_blank" rel="noopener noreferrer" className={`mt-3 inline-block text-sm text-accent2 hover:underline ${focusRing}`}>
                {c.frameworks.linkLabel}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className={sectionClass}>
        <Heading title={c.methodology.title} intro={c.methodology.intro} />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {c.methodology.categories.map((cat) => (
            <div key={cat.title} className="rounded-2xl border border-border bg-surface p-6">
              <p className="text-xs font-semibold text-accent2">{cat.refs}</p>
              <h3 className="mt-2 font-semibold">{cat.title}</h3>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-muted">
                {cat.cases.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className={sectionClass}>
        <Heading title={c.guardrails.title} intro={c.guardrails.intro} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {c.guardrails.controls.map((g) => (
            <div key={g.title} className="border-t-2 border-accent2 pt-4">
              <h3 className="font-semibold">{g.title}</h3>
              <p className="mt-2 text-sm text-muted">{g.text}</p>
            </div>
          ))}
        </div>
        <h3 className="mt-10 font-semibold">{c.guardrails.limitsTitle}</h3>
        <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 text-sm text-muted">
          {c.guardrails.limits.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </section>

      <section id="packages" className={sectionClass}>
        <Heading title={c.packages.title} intro={c.packages.intro} />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {c.packages.items.map((p) => (
            <article key={p.id} className="flex flex-col rounded-2xl border border-border bg-surface p-5 sm:p-8">
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="mt-1 text-sm text-muted">{p.summary}</p>
              <p className="mt-6 text-4xl font-extrabold">
                ${PACKAGE_PRICES[p.id]} <span className="text-base font-semibold text-muted">{c.packages.priceNote}</span>
              </p>
              <ul className="mt-6 flex-1 list-disc space-y-2 pl-5 text-sm marker:text-accent2">
                {p.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted">{p.delivery}</p>
              <a href="#contact" onClick={() => setService(SERVICE_VALUES[p.id])} className={`mt-6 ${primaryCta}`}>
                {p.cta}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className={sectionClass}>
        <Heading title={c.process.title} />
        <ol className="mt-10 grid gap-6 md:grid-cols-5">
          {c.process.steps.map((s, i) => (
            <li key={s.title}>
              <span className="text-2xl font-extrabold text-accent">{i + 1}</span>
              <h3 className="mt-2 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={sectionClass}>
        <Heading title={c.faq.title} />
        <div className="mt-8 max-w-3xl divide-y divide-border border-y border-border">
          {c.faq.items.map((f) => (
            <details key={f.q} className="py-4">
              <summary className={`cursor-pointer font-semibold ${focusRing}`}>{f.q}</summary>
              <p className="mt-3 text-sm text-muted">{f.a}</p>
            </details>
          ))}
        </div>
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
            options: serviceIds.map((id) => ({
              value: SERVICE_VALUES[id],
              label: id === "custom" ? c.contact.customLabel : SERVICE_VALUES[id],
            })),
            value: service,
            onChange: setService,
          },
        }}
      />
    </main>
  );
}
