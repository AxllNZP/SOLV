import type { Metadata } from "next";
import ProjectsView from "@/components/ProjectsView";
import { languageAlternates, routePath } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

const title = "Proyectos personales";
const socialTitle = `${title} | ${SITE_NAME}`;
const description =
  "Herramientas, sistemas de gestión, bots y laboratorios de seguridad en IA de un desarrollador independiente en Perú.";
const url = routePath("projects", "es");

export const metadata: Metadata = {
  title: title,
  description,
  alternates: languageAlternates("projects", "es"),
  openGraph: { type: "website", locale: "es_PE", url, siteName: SITE_NAME, title: socialTitle, description, images: [{ url: "/og-image.webp", alt: SITE_NAME }] },
  twitter: { card: "summary_large_image", title: socialTitle, description, images: ["/og-image.webp"] },
};

export default function Proyectos() {
  return <ProjectsView />;
}
