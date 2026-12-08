import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { LocaleProvider } from "@/components/LocaleProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IntroSequence from "@/components/landing/IntroSequence";
import { INTRO_SCRIPT } from "@/lib/intro";
import { ADSENSE_CLIENT, CONTACT_EMAIL, FOUNDER_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

const archivo = Archivo({
  variable: "--font-archivo",
  axes: ["wdth"],
  subsets: ["latin"],
  display: "swap",
});

const description =
  "SOLV is an independent developer's workshop: free web tools that run in your browser, without storing your files on servers. Discover DocuCompare.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Free Web Tools`,
    template: `%s | ${SITE_NAME}`,
  },
  description,
  keywords: [
    "SOLV",
    "independent developer",
    "web tools",
    "DocuCompare",
    "web development",
    "digital solutions",
  ],
  alternates: { canonical: "/" },
  icons: { icon: "/logo-icon.webp", shortcut: "/logo-icon.webp", apple: "/logo-icon.webp" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Free Web Tools`,
    description,
    images: [{ url: "/og-image.webp", alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Free Web Tools`,
    description,
    images: ["/og-image.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: "SOLV QUEST",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-icon.webp`, width: 512, height: 512 },
      founder: { "@type": "Person", name: FOUNDER_NAME },
      contactPoint: { "@type": "ContactPoint", email: CONTACT_EMAIL, contactType: "customer service" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} h-full antialiased`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
        />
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
