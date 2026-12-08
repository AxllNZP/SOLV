"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";

export default function CopyEmailButton({ email }: { email: string }) {
  const { t } = useLocale();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className="btn btn-secondary"
    >
      {copied ? t.contact.copied : t.contact.copy}
    </button>
  );
}
