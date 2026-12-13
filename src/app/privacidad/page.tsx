import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

const title = "Privacy Policy";
const description = `How SOLV QUEST handles visitor data: in-browser tools, the contact form, cookieless analytics and your privacy rights.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacidad" },
  openGraph: { type: "website", siteName: SITE_NAME, title, description, url: "/privacidad", locale: "en_US", images: ["/og-image.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.webp"] },
};

export default function Privacidad() {
  return <LegalPage page="privacy" />;
}
