import type { Metadata } from "next";
import AiSecurityLanding from "@/components/ai-security/AiSecurityLanding";
import JsonLd from "@/components/JsonLd";
import { AI_SECURITY_COPY, AI_SECURITY_PATH } from "@/data/ai-security";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const title = AI_SECURITY_COPY.en.meta.title;
const socialTitle = `${title} | ${SITE_NAME}`;
const description =
  "Authorized security assessment for LLM agents connected to APIs, tools and internal data, delivered as a report with findings, evidence and recommendations.";
const url = `${SITE_URL}${AI_SECURITY_PATH}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: AI_SECURITY_PATH },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: AI_SECURITY_PATH,
    siteName: SITE_NAME,
    title: socialTitle,
    description,
    images: [{ url: "/og-image.webp", alt: SITE_NAME }],
  },
  twitter: { card: "summary_large_image", title: socialTitle, description, images: ["/og-image.webp"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${url}#service`,
  name: title,
  serviceType: "AI agent security assessment",
  description,
  url,
  provider: { "@id": `${SITE_URL}/#organization` },
};

export default function AiSecurityPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <AiSecurityLanding />
    </>
  );
}
