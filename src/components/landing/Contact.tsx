"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import CopyEmailButton from "@/components/CopyEmailButton";
import { useLocale } from "@/components/LocaleProvider";
import { CONTACT_EMAIL, GMAIL_COMPOSE_URL, WEB3FORMS_ACCESS_KEY, WEB3FORMS_URL } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";

const fieldClass =
  "w-full rounded-md border border-control bg-well px-4 py-3 text-base font-normal text-foreground placeholder:text-muted focus:border-accent2 sm:text-sm";

export default function Contact() {
  const { t } = useLocale();
  const f = t.contact.form;
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;
    setStatus("sending");
    try {
      const res = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: f.subject,
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          botcheck: "",
        }),
      });
      const json = (await res.json()) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error("submit failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contacto" className="scroll-mt-16 border-t border-border">
      <div className="container-page grid gap-10 py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-20">
        <div>
          <h2 className="display text-3xl font-bold">{t.contact.title}</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">{t.contact.text}</p>
          <p className="mt-6 break-all text-lg font-semibold">{CONTACT_EMAIL}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <CopyEmailButton email={CONTACT_EMAIL} />
            <a
              href={`${GMAIL_COMPOSE_URL}&su=${encodeURIComponent(t.contact.gmailSubject)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              {t.contact.gmail}
            </a>
          </div>
        </div>

        <form onSubmit={onSubmit} className="max-w-xl space-y-4">
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
          <label className="block text-sm font-medium">
            {f.name}
            <input type="text" name="name" required placeholder={f.namePlaceholder} className={`${fieldClass} mt-1`} />
          </label>
          <label className="block text-sm font-medium">
            {f.email}
            <input type="email" name="email" required placeholder={f.emailPlaceholder} className={`${fieldClass} mt-1`} />
          </label>
          <label className="block text-sm font-medium">
            {f.message}
            <textarea name="message" required rows={4} placeholder={f.messagePlaceholder} className={`${fieldClass} mt-1`} />
          </label>
          <button
            type="submit"
            disabled={status === "sending"}
            className="btn btn-primary w-full"
          >
            {status === "sending" ? f.sending : f.submit}
          </button>
          <p className="text-xs leading-relaxed text-muted [&_a]:text-accent2 [&_a]:underline">
            {f.legalBefore}
            <Link href="/privacidad">{f.legalLink}</Link>
            {f.legalAfter}
          </p>
          <p role="status" aria-live="polite" className="min-h-5 text-sm">
            {status === "success" && <span className="text-accent2">{f.success}</span>}
            {status === "error" && <span className="text-red-400">{f.error}</span>}
          </p>
        </form>
      </div>
    </section>
  );
}
