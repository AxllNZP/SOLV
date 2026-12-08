"use client";

import Link from "next/link";
import GuideContent from "@/components/guides/GuideContent";
import { useLocale } from "@/components/LocaleProvider";
import RoiCalculator from "@/components/tools/RoiCalculator";
import { ROI_COPY } from "@/data/roi-copy";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { SITE_NAME } from "@/lib/site";

export default function RoiView() {
  const { locale } = useLocale();
  const copy = ROI_COPY[locale];
  useDocumentTitle(`${copy.title} | ${SITE_NAME}`);

  return (
    <main lang={locale} className="container-page pb-20 pt-8 md:pt-12">
      <header className="grid gap-4 md:grid-cols-[3fr_2fr] md:items-end md:gap-12">
        <h1 className="display text-[1.75rem] font-extrabold leading-[1.15] sm:text-4xl">{copy.title}</h1>
        <p className="max-w-md text-sm leading-relaxed text-muted">{copy.description}</p>
      </header>
      <p className="mt-6 border-t border-border pt-4 text-sm leading-relaxed text-muted">
        {copy.intro} {copy.guidesLead}{" "}
        <Link href="/guias" className="link text-accent2">{copy.guidesLink}</Link>.
      </p>
      <div className="mt-6">
        <RoiCalculator />
      </div>
      <div className="mt-16 max-w-[44rem]">
        <GuideContent blocks={copy.methodology} />
      </div>
    </main>
  );
}
