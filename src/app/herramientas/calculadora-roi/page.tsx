import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RoiView from "@/components/tools/RoiView";
import { ROI_PATH } from "@/data/guides";
import { META_DESCRIPTIONS } from "@/data/meta-descriptions";
import { ROI_COPY } from "@/data/roi-copy";
import { SITE_URL } from "@/lib/site";

const { title } = ROI_COPY.en;
const description = META_DESCRIPTIONS["calculadora-roi"];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: ROI_PATH },
  openGraph: { title, description, url: ROI_PATH, locale: "en_US", images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function CalculadoraRoiPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: title,
          description,
          url: `${SITE_URL}${ROI_PATH}`,
          inLanguage: ["es", "en"],
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          publisher: { "@id": `${SITE_URL}/#person` },
        }}
      />
      <RoiView />
    </>
  );
}
