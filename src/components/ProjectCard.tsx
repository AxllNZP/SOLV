"use client";

import Arrow from "@/components/Arrow";
import { useLocale } from "@/components/LocaleProvider";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project, heading: Heading = "h3" }: { project: Project; heading?: "h2" | "h3" }) {
  const { locale, t } = useLocale();

  return (
    <li data-reveal="" className="spot lift flex flex-col rounded-lg border border-border bg-surface p-5 sm:p-6">
      {/* En la página de proyectos el título ya dice que son personales. */}
      {Heading === "h3" && <p className="mb-2 text-xs font-semibold text-accent2">{t.projects.badge}</p>}
      <Heading className="text-lg font-bold leading-snug">{project.name[locale]}</Heading>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.text[locale]}</p>
      <ul className="mb-5 mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li key={tag} className="rounded border border-border px-2 py-1 font-mono text-xs text-muted">
            {tag}
          </li>
        ))}
      </ul>
      {project.url && (
        <a href={project.url} target="_blank" rel="noopener noreferrer" className={`btn mt-auto self-start ${project.cta ? "btn-primary" : "btn-secondary"}`}>
          {project.cta?.[locale] ?? (project.link === "product" ? t.projects.product : t.projects.code)}
          {!project.cta && <span className="sr-only">: {project.name[locale]}</span>}
          <Arrow />
        </a>
      )}
    </li>
  );
}
