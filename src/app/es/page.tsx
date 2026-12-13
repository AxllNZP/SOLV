import type { Metadata } from "next";
import HomeView from "@/components/landing/HomeView";
import { languageAlternates, routePath } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

const title = "SOLV QUEST | Automatización y sistemas a medida";
const socialTitle = title;
const description =
  "Desarrollo automatizaciones, sistemas a medida y bots de WhatsApp para negocios pequeños. Marca independiente desde Perú, con herramientas web gratuitas.";
const url = routePath("home", "es");

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: languageAlternates("home", "es"),
  openGraph: { type: "website", locale: "es_PE", url, siteName: SITE_NAME, title: socialTitle, description, images: [{ url: "/og-image.webp", alt: SITE_NAME }] },
  twitter: { card: "summary_large_image", title: socialTitle, description, images: ["/og-image.webp"] },
};

export default function Inicio() {
  return <HomeView />;
}
