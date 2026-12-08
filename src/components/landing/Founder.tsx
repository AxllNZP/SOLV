"use client";

import MatrixLayer from "@/components/landing/MatrixLayer";
import { useLocale } from "@/components/LocaleProvider";
import { FOUNDER_GMAIL_URL, GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

export default function Founder() {
  const { t } = useLocale();
  const f = t.founder;
  const links = [
    { href: GITHUB_URL, label: f.github, rel: "me noopener" },
    { href: LINKEDIN_URL, label: f.linkedin, rel: "me noopener" },
    { href: `${FOUNDER_GMAIL_URL}&su=${encodeURIComponent(f.emailSubject)}`, label: f.email, rel: "noopener noreferrer" },
  ];

  return (
    <section id="fundador" className="founder relative isolate scroll-mt-16 overflow-hidden border-y border-border bg-surface">
      <MatrixLayer />
      <div className="container-page grid gap-8 py-16 md:grid-cols-[18rem_1fr] md:items-center md:gap-14 md:py-20">
        <img
          src="/founder.webp"
          alt={f.name}
          width={288}
          height={288}
          loading="lazy"
          className="aspect-square w-48 rounded-lg border border-control object-cover md:w-full"
        />
        <div>
          <h2 className="display max-w-2xl text-3xl font-bold leading-tight md:text-4xl">{f.title}</h2>
          <p className="mt-3 text-sm font-medium text-accent2">{f.role}</p>
          {f.bio.map((paragraph) => (
            <p key={paragraph} className="mt-4 max-w-prose leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}
          <ul className="mt-6 flex flex-wrap gap-3">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} rel={l.rel} target="_blank" className="btn btn-secondary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
