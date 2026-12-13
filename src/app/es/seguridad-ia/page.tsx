import type { Metadata } from "next";
import AiSecurityPageView from "@/components/ai-security/AiSecurityPageView";
import { languageAlternates, routePath } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

const title = "Evaluación de seguridad de agentes de IA";
const socialTitle = `${title} | ${SITE_NAME}`;
const description =
  "Evaluación de alcance limitado para chatbots y agentes de IA: prompt injection, jailbreak y fuga de datos, con un informe con evidencias.";
const url = routePath("aiSecurity", "es");

export const metadata: Metadata = {
  title: title,
  description,
  alternates: languageAlternates("aiSecurity", "es"),
  openGraph: { type: "website", locale: "es_PE", url, siteName: SITE_NAME, title: socialTitle, description, images: [{ url: "/og-image.webp", alt: SITE_NAME }] },
  twitter: { card: "summary_large_image", title: socialTitle, description, images: ["/og-image.webp"] },
};

export default function SeguridadIa() {
  return <AiSecurityPageView locale="es" description={description} />;
}
