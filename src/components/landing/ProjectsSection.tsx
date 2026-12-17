"use client";

import Link from "next/link";
import Arrow from "@/components/Arrow";
import { useLocale } from "@/components/LocaleProvider";
import ProjectCard from "@/components/ProjectCard";
import { PROJECTS } from "@/data/projects";
import { routePath } from "@/lib/routes";

export default function ProjectsSection() {
  const { locale, t } = useLocale();

  return (
    <section id="proyectos" aria-labelledby="projects-title" className="container-page scroll-mt-20 pb-20">
      <h2 id="projects-title" data-reveal="" className="display text-3xl font-bold">
        {t.projects.title}
      </h2>
      <p className="mt-3 max-w-prose leading-relaxed text-muted">{t.projects.intro}</p>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {PROJECTS.filter((p) => p.home).map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </ul>
      <Link href={routePath("projects", locale)} className="btn btn-secondary mt-6">
        {t.projects.all}
        <Arrow />
      </Link>
    </section>
  );
}
