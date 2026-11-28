import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const title = "Terms of Use";
const description = `Terms for using ${SITE_URL} and ${SITE_NAME} web tools: permitted use, your files, informational estimates and limitation of liability.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/terminos" },
  openGraph: { type: "website", siteName: SITE_NAME, title, description, url: "/terminos", locale: "en_US", images: ["/og-image.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.webp"] },
};

export default function Terminos() {
  return <LegalPage page="terms" />;
}
