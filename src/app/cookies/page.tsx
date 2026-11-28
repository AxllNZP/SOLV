import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const title = "Cookie Policy";
const description = `Which cookies may be used on ${SITE_URL}, including Google AdSense advertising cookies, and how to opt out, block or delete them.`;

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
