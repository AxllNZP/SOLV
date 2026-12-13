"use client";

import Link from "next/link";
import Arrow from "@/components/Arrow";
import { useLocale } from "@/components/LocaleProvider";
import ProjectCard from "@/components/ProjectCard";
import { PROJECTS } from "@/data/projects";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { routePath } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

export default function ProjectsView() {
  const { locale, t } = useLocale();
  const p = t.projects;
  useDocumentTitle(`${p.pageTitle} | ${SITE_NAME}`);

  return (
    <main className="container-page pb-20 pt-10 md:pt-14">
      <h1 className="display text-[2.25rem] font-extrabold leading-[1.05] sm:text-5xl">{p.pageTitle}</h1>
      <p className="mt-4 max-w-prose leading-relaxed text-muted">{p.pageIntro}</p>
      <p className="mt-2 max-w-prose text-sm text-muted">{p.intro}</p>
      <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.filter((project) => !project.hidden).map((project) => (
          <ProjectCard key={project.id} project={project} heading="h2" />
        ))}
      </ul>
      <Link href={`${routePath("home", locale)}#contacto`} className="btn btn-primary mt-10">
        {t.problems.cta}
        <Arrow />
      </Link>
    </main>
  );
}
