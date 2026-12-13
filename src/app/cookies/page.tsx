import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

const title = "Cookies and storage";
const description = `What solv.quest stores in your browser and how to delete it.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cookies" },
  openGraph: { type: "website", siteName: SITE_NAME, title, description, url: "/cookies", locale: "en_US", images: ["/og-image.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.webp"] },
};

export default function Cookies() {
  return <LegalPage page="cookies" />;
}
