import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { LocaleProvider } from "@/components/LocaleProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IntroSequence from "@/components/landing/IntroSequence";
import { INTRO_SCRIPT } from "@/lib/intro";
import { CONTACT_EMAIL, FOUNDER_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

const archivo = Archivo({
  variable: "--font-archivo",
  axes: ["wdth"],
  subsets: ["latin"],
  display: "swap",
});

const description =
  "I build automations, custom systems and WhatsApp bots for small businesses. Independent brand from Peru.";
const defaultTitle = `${SITE_NAME} | Automation and custom systems`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: defaultTitle, template: `%s | ${SITE_NAME}` },
  description,
  icons: { icon: "/logo-icon.webp", shortcut: "/logo-icon.webp", apple: "/logo-icon.webp" },
  openGraph: { type: "website", locale: "en_US", siteName: SITE_NAME, title: defaultTitle, description, images: [{ url: "/og-image.webp", alt: SITE_NAME }] },
  twitter: { card: "summary_large_image", title: defaultTitle, description, images: ["/og-image.webp"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: FOUNDER_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/founder.webp`,
      email: CONTACT_EMAIL,
      brand: { "@type": "Brand", name: SITE_NAME, logo: `${SITE_URL}/logo-icon.webp` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} h-full antialiased`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <IntroSequence />
        <LocaleProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
