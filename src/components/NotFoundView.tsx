"use client";

import Link from "next/link";
import Arrow from "@/components/Arrow";
import { useLocale } from "@/components/LocaleProvider";
import { NOT_FOUND } from "@/data/ui-copy";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { routePath } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

export default function NotFoundView() {
  const { locale } = useLocale();
  const copy = NOT_FOUND[locale];
  useDocumentTitle(`${copy.title} | ${SITE_NAME}`);

  return (
    <main className="container-page py-20 md:py-28">
      <p className="font-mono text-sm text-muted">HTTP 404</p>
      <h1 className="display mt-3 text-4xl font-extrabold leading-[1.1] sm:text-5xl">{copy.title}</h1>
      <p className="mt-4 max-w-md leading-relaxed text-muted">{copy.text}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={routePath("home", locale)} className="btn btn-primary">
          {copy.home}
          <Arrow />
        </Link>
        <Link href="/guias" className="btn btn-secondary">
          {copy.guides}
        </Link>
      </div>
    </main>
  );
}
