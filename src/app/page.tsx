import type { Metadata } from "next";
import HomeView from "@/components/landing/HomeView";
import { languageAlternates, routePath } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

const title = "SOLV QUEST | Automation and custom systems";
const socialTitle = title;
const description =
  "I build automations, custom systems and WhatsApp bots for small businesses. Independent brand from Peru, with free web tools you can try today.";
const url = routePath("home", "en");

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: languageAlternates("home", "en"),
  openGraph: { type: "website", locale: "en_US", url, siteName: SITE_NAME, title: socialTitle, description, images: [{ url: "/og-image.webp", alt: SITE_NAME }] },
  twitter: { card: "summary_large_image", title: socialTitle, description, images: ["/og-image.webp"] },
};

export default function Home() {
  return <HomeView />;
}
