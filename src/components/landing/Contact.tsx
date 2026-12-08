"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import CopyEmailButton from "@/components/CopyEmailButton";
import { useLocale } from "@/components/LocaleProvider";
import { CONTACT_EMAIL, GMAIL_COMPOSE_URL, WEB3FORMS_ACCESS_KEY, WEB3FORMS_URL, type Locale } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";

const fieldClass =
  "w-full rounded-md border border-control bg-well px-4 py-3 text-base font-normal text-foreground placeholder:text-muted focus:border-accent2 sm:text-sm";

/** `required` acepta espacios en blanco; estos mensajes cubren ese caso. */
const BLANK_ERRORS: Record<Locale, { name: string; message: string }> = {
  en: { name: "Enter a name; spaces alone are not enough.", message: "Enter a message; spaces alone are not enough." },
  es: { name: "Escribe un nombre; no basta con espacios.", message: "Escribe un mensaje; no basta con espacios." },
};

/** Personalización opcional; sin ella se muestra el formulario general de la home. */
export interface ContactConfig {
  sectionId: string;
  title: string;
  text: string;
  subject: string;
  gmailSubject: string;
  messageLabel: string;
  messagePlaceholder: string;
  success: string;
  warning: string;
  service: {
    label: string;
    selectedLabel: string;
    options: { value: string; label: string }[];
    value: string;
    onChange: (value: string) => void;
  };
}

export default function Contact({ config }: { config?: ContactConfig }) {
  const { locale, t } = useLocale();
  const f = t.contact.form;
  const [status, setStatus] = useState<Status>("idle");
  const sending = useRef(false);
  const selected = config?.service.options.find((o) => o.value === config.service.value);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck") || sending.current) return;
    for (const field of ["name", "message"] as const) {
      if (String(data.get(field)).trim()) continue;
      const control = form.elements.namedItem(field) as HTMLInputElement | HTMLTextAreaElement;
      control.setCustomValidity(BLANK_ERRORS[locale][field]);
      control.reportValidity();
      setStatus("idle");
      return;
    }
    sending.current = true;
    setStatus("sending");
    try {
      const res = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: config?.subject ?? f.subject,
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          ...(config && { service_interest: data.get("service_interest") }),
          botcheck: "",
        }),
      });
      const json = (await res.json()) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error("submit failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  return (
    <section id={config?.sectionId ?? "contacto"} className="scroll-mt-16 border-t border-border">
      <div className="container-page grid gap-10 py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-20">
        <div>
          <h2 className="display text-3xl font-bold">{config?.title ?? t.contact.title}</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">{config?.text ?? t.contact.text}</p>
          <p className="mt-6 break-all text-lg font-semibold">{CONTACT_EMAIL}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <CopyEmailButton email={CONTACT_EMAIL} />
            <a
              href={`${GMAIL_COMPOSE_URL}&su=${encodeURIComponent(config?.gmailSubject ?? t.contact.gmailSubject)}`}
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
          {config && (
            <>
              <p id="contact-warning" className="border-l-2 border-accent2 pl-3 text-sm leading-relaxed">
                {config.warning}
              </p>
              <label className="block text-sm font-medium">
                {config.service.label}
                <select
                  name="service_interest"
                  value={config.service.value}
                  onChange={(e) => config.service.onChange(e.target.value)}
                  className={`${fieldClass} mt-1`}
                >
                  {config.service.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
              {selected && (
                <p aria-live="polite" className="text-sm text-muted">
                  {config.service.selectedLabel}: <strong className="text-foreground">{selected.label}</strong>
                </p>
              )}
            </>
          )}
          <label className="block text-sm font-medium">
            {f.name}
            <input type="text" name="name" required onInput={(e) => e.currentTarget.setCustomValidity("")} placeholder={f.namePlaceholder} className={`${fieldClass} mt-1`} />
          </label>
          <label className="block text-sm font-medium">
            {f.email}
            <input type="email" name="email" required placeholder={f.emailPlaceholder} className={`${fieldClass} mt-1`} />
          </label>
          <label className="block text-sm font-medium">
            {config?.messageLabel ?? f.message}
            <textarea name="message" required onInput={(e) => e.currentTarget.setCustomValidity("")} rows={4} placeholder={config?.messagePlaceholder ?? f.messagePlaceholder} aria-describedby={config && "contact-warning"} className={`${fieldClass} mt-1`} />
          </label>
          <button
            type="submit"
            // aria-disabled en lugar de disabled: el botón conserva el foco del teclado durante el envío.
            aria-disabled={status === "sending"}
            className="btn btn-primary w-full aria-disabled:cursor-wait aria-disabled:opacity-60"
          >
            {status === "sending" ? f.sending : f.submit}
          </button>
          <p className="text-xs leading-relaxed text-muted [&_a]:text-accent2 [&_a]:underline">
            {f.legalBefore}
            <Link href="/privacidad">{f.legalLink}</Link>
            {f.legalAfter}
          </p>
          <p role="status" aria-live="polite" className="min-h-5 text-sm">
            {status === "sending" && <span className="sr-only">{f.sending}</span>}
            {status === "success" && <span className="text-accent2">{config?.success ?? f.success}</span>}
            {status === "error" && <span className="text-red-400">{f.error}</span>}
          </p>
        </form>
      </div>
    </section>
  );
}
