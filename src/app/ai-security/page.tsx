import type { Metadata } from "next";
import AiSecurityLanding from "@/components/ai-security/AiSecurityLanding";
import JsonLd from "@/components/JsonLd";
import { AI_SECURITY_COPY, AI_SECURITY_PATH, PACKAGE_PRICES } from "@/data/ai-security";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const title = "AI Agent Security Audit & Guardrails Sprint";
const socialTitle = `${title} | ${SITE_NAME}`;
const description =
  "Authorized adversarial audits for LLM agents connected to APIs, tools and internal data, plus deterministic guardrails in Python or TypeScript. From $250 USD.";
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
  name: "AI Agent Security Audit & Deterministic Guardrails Sprint",
  serviceType: "AI agent security audit",
  description,
  url,
  provider: { "@id": `${SITE_URL}/#organization` },
  offers: AI_SECURITY_COPY.en.packages.items.map((p) => ({
    "@type": "Offer",
    name: p.name,
    description: p.summary,
    price: PACKAGE_PRICES[p.id],
    priceCurrency: "USD",
    url,
  })),
};

export default function AiSecurityPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <AiSecurityLanding />
    </>
  );
}
