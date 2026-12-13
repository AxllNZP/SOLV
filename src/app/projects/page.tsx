import type { Metadata } from "next";
import ProjectsView from "@/components/ProjectsView";
import { languageAlternates, routePath } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

const title = "Personal projects";
const socialTitle = `${title} | ${SITE_NAME}`;
const description =
  "Tools, management systems, bots and AI security labs built by an independent developer in Peru.";
const url = routePath("projects", "en");

export const metadata: Metadata = {
  title: title,
  description,
  alternates: languageAlternates("projects", "en"),
  openGraph: { type: "website", locale: "en_US", url, siteName: SITE_NAME, title: socialTitle, description, images: [{ url: "/og-image.webp", alt: SITE_NAME }] },
  twitter: { card: "summary_large_image", title: socialTitle, description, images: ["/og-image.webp"] },
};

export default function Projects() {
  return <ProjectsView />;
}
