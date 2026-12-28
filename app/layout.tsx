import type { Metadata } from "next";
import { Cormorant_Garamond, Jost, Open_Sans, Great_Vibes } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import Navigation from "@/components/ui/Navigation";
import Footer from "@/components/ui/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import { defaultMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-opensans",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = defaultMetadata;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isComingSoon = (await headers()).get("x-coming-soon") === "1";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Lilly Kai Wellness Center",
        inLanguage: "en",
        publisher: { "@id": `${siteUrl}/#business` },
      },
      {
        "@type": "HealthAndBeautyBusiness",
        "@id": `${siteUrl}/#business`,
        name: "Lilly Kai Wellness Center",
        alternateName: "Lilly Kai Island",
        description:
          "Wellness center in Koh Phangan, Thailand, offering personalized facials, cosmetic acupuncture, Chinese Medicine, Thai herbal baths, beauty circles and small retreats.",
        url: siteUrl,
        logo: `${siteUrl}/Logo/LK_LOGO_425C.png`,
        telephone: "+66638036384",
        email: "contact@lillykaisland.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Koh Phangan",
          addressRegion: "Surat Thani",
          postalCode: "84280",
          addressCountry: "TH",
        },
        areaServed: { "@type": "Place", name: "Koh Phangan, Thailand" },
        founder: [
          {
            "@type": "Person",
            name: "Ofri Bass",
            jobTitle: "Chinese Medicine Practitioner",
          },
          { "@type": "Person", name: "Waraporn Saengkongsuwan", alternateName: "Wan" },
        ],
        knowsAbout: [
          "Facial treatments",
          "Cosmetic acupuncture",
          "Chinese Medicine",
          "Thai herbal medicine",
          "Skincare",
          "Wellness retreats",
        ],
        priceRange: "2500-6000 THB",
        openingHours: "Mo-Su 09:00-18:00",
        sameAs: [
          "https://www.instagram.com/lilly_kai_island/",
          "https://facebook.com/lillykaiwellness",
        ],
      },
    ],
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} ${openSans.variable} ${greatVibes.variable}`}>
      <head>
        {!isComingSoon && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        )}
      </head>
      <body
        className="min-h-screen flex flex-col"
        style={{ background: "var(--color-white)", color: "var(--color-text)" }}
      >
        {!isComingSoon && <Navigation />}
        <main className="flex-1">{children}</main>
        {!isComingSoon && <Footer />}
        {!isComingSoon && <FloatingWhatsApp />}
      </body>
    </html>
  );
}
