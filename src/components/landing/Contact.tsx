"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import CopyEmailButton from "@/components/CopyEmailButton";
import { useLocale } from "@/components/LocaleProvider";
import { CONTACT_EMAIL, GMAIL_COMPOSE_URL, WEB3FORMS_ACCESS_KEY, WEB3FORMS_URL, type Locale } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06b6d4]";
const fieldClass = `w-full rounded-lg border border-[#64748b] bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-[#06b6d4] ${focusRing}`;
const secondaryClass = `rounded-lg border border-[#64748b] px-5 py-3 text-sm font-semibold transition-colors hover:border-accent ${focusRing}`;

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
    <section id={config?.sectionId ?? "contacto"} className={`scroll-mt-24 pb-24 ${config ? "pt-4 sm:pt-16" : "pt-16"}`}>
      <div className={`rounded-2xl border border-border bg-surface text-center ${config ? "p-3 sm:p-8" : "p-8"}`}>
        {selected && (
          <p className="mb-4 rounded-lg border border-accent2/40 bg-background px-3 py-2 text-sm">
            {config?.service.selectedLabel}: <strong className="block text-accent2">{selected.label}</strong>
          </p>
        )}
        <h2 className={`font-bold ${config ? "text-2xl sm:text-3xl" : "text-3xl"}`}>{config?.title ?? t.contact.title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">{config?.text ?? t.contact.text}</p>
        <p className="mt-6 break-words text-xl font-semibold text-accent2">{CONTACT_EMAIL}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-4 [&>button]:border-[#64748b] [&>button:focus-visible]:outline-2 [&>button:focus-visible]:outline-offset-2 [&>button:focus-visible]:outline-[#06b6d4]">
          <CopyEmailButton email={CONTACT_EMAIL} />
          <a
            href={`${GMAIL_COMPOSE_URL}&su=${encodeURIComponent(config?.gmailSubject ?? t.contact.gmailSubject)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={secondaryClass}
          >
            {t.contact.gmail}
          </a>
        </div>

        <form onSubmit={onSubmit} className="mx-auto mt-10 max-w-xl space-y-4 text-left">
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
          {config && (
            <>
              <p id="contact-warning" className="rounded-lg border border-accent2/40 bg-background px-4 py-3 text-sm text-accent2">
                {config.warning}
              </p>
              <label className="block text-sm font-medium">
                {config.service.label}
                <select
                  name="service_interest"
                  value={config.service.value}
                  onChange={(e) => config.service.onChange(e.target.value)}
                  className={`${fieldClass} mt-1 text-ellipsis max-sm:px-2 max-sm:text-xs`}
                >
                  {config.service.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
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
            className={`w-full rounded-lg bg-[#2563eb] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8] aria-disabled:cursor-wait aria-disabled:bg-[#1d4ed8] ${focusRing}`}
          >
            {status === "sending" ? f.sending : f.submit}
          </button>
          <p className="text-center text-xs text-muted [&_a]:text-accent2 [&_a]:underline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-[#06b6d4]">
            {f.legalBefore}
            <Link href="/privacidad">{f.legalLink}</Link>
            {f.legalAfter}
          </p>
          <p role="status" aria-live="polite" className="min-h-5 text-center text-sm">
            {status === "sending" && <span className="sr-only">{f.sending}</span>}
            {status === "success" && <span className="text-accent2">{config?.success ?? f.success}</span>}
            {status === "error" && <span className="text-red-400">{f.error}</span>}
          </p>
        </form>
      </div>
    </section>
  );
}
