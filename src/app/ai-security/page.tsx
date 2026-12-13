import type { Metadata } from "next";
import AiSecurityPageView from "@/components/ai-security/AiSecurityPageView";
import { languageAlternates, routePath } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

const title = "AI Agent Security Assessment";
const socialTitle = `${title} | ${SITE_NAME}`;
const description =
  "Limited-scope security assessment for chatbots and AI agents: prompt injection, jailbreaks and data leaks, delivered as a report with evidence.";
const url = routePath("aiSecurity", "en");

export const metadata: Metadata = {
  title: title,
  description,
  alternates: languageAlternates("aiSecurity", "en"),
  openGraph: { type: "website", locale: "en_US", url, siteName: SITE_NAME, title: socialTitle, description, images: [{ url: "/og-image.webp", alt: SITE_NAME }] },
  twitter: { card: "summary_large_image", title: socialTitle, description, images: ["/og-image.webp"] },
};

export default function AiSecurityPage() {
  return <AiSecurityPageView locale="en" description={description} />;
}
