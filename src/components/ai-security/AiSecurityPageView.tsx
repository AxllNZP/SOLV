import AiSecurityLanding from "@/components/ai-security/AiSecurityLanding";
import JsonLd from "@/components/JsonLd";
import { AI_SECURITY_COPY } from "@/data/ai-security";
import { routePath } from "@/lib/routes";
import { SITE_URL, type Locale } from "@/lib/site";

export default function AiSecurityPageView({ locale, description }: { locale: Locale; description: string }) {
  const url = `${SITE_URL}${routePath("aiSecurity", locale)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: AI_SECURITY_COPY[locale].meta.title,
    serviceType: "AI agent security assessment",
    description,
    url,
    provider: { "@id": `${SITE_URL}/#person` },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AiSecurityLanding />
    </>
  );
}
