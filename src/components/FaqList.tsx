import type { Faq } from "@/data/guide-types";

export default function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="border-t border-border">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-border">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
            {f.q}
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
            >
              <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
          </summary>
          <p className="max-w-prose pb-5 text-sm leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
