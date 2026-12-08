"use client";

import Link from "next/link";
import { useLocale } from "@/components/LocaleProvider";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { LEGAL_COPY, SITE_NAME, type LegalBlock, type LegalPageKey, type LegalSegment } from "@/lib/site";

function SegmentLink({ label, href }: { label: string; href: string }) {
  if (href.startsWith("/")) return <Link href={href}>{label}</Link>;
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    );
  }
  return <a href={href}>{label}</a>;
}

function Segments({ content }: { content: LegalSegment[] }) {
  return (
    <>
      {content.map((seg, i) =>
        typeof seg === "string" ? (
          <span key={i}>{seg}</span>
        ) : (
          <SegmentLink key={i} label={seg.label} href={seg.href} />
        ),
      )}
    </>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (block.type === "h2") return <h2>{block.text}</h2>;
  if (block.type === "p") {
    return (
      <p>
        <Segments content={block.content} />
      </p>
    );
  }
  return (
    <ul>
      {block.items.map((item, i) => (
        <li key={i}>
          {item.lead ? <strong>{item.lead}</strong> : null}
          <Segments content={item.content} />
        </li>
      ))}
    </ul>
  );
}

export default function LegalPage({ page }: { page: LegalPageKey }) {
  const { locale } = useLocale();
  const copy = LEGAL_COPY[locale];
  const doc = copy.pages[page];
  useDocumentTitle(`${doc.title} | ${SITE_NAME}`);

  return (
    <main className="container-page pb-20 pt-10 md:pt-14">
      <h1 className="display text-[2rem] font-extrabold leading-[1.1] sm:text-4xl">{doc.title}</h1>
      <p className="mt-3 text-sm text-muted">
        {copy.updatedLabel}: {copy.updatedDate}
      </p>
      <div className="mt-8 max-w-[44rem] space-y-4 border-t border-border pt-8 leading-7 text-foreground/90 [overflow-wrap:anywhere] [&_a]:text-accent2 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-6 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul]:marker:text-muted">
        {doc.blocks.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </div>
    </main>
  );
}
