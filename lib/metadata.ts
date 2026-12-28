import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";

const defaultImage = "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // "./" resolves to each page's own path
  alternates: { canonical: "./" },
  title: {
    default: "Lilly Kai Wellness Center | Healing Sanctuary in Koh Phangan, Thailand",
    template: "%s | Lilly Kai Wellness Center",
  },
  description:
    "A luxury healing sanctuary on Koh Phangan combining Chinese Medicine and Thai herbal traditions. Cosmetic acupuncture, herbal baths, retreats & more.",
  keywords: [
    "cosmetic acupuncture Koh Phangan",
    "Chinese medicine Thailand",
    "wellness retreat Koh Phangan",
    "holistic healing Koh Phangan",
    "herbal bath Koh Phangan",
    "skin treatment Thailand",
    "healing sanctuary Koh Phangan",
    "Thai herbal medicine",
    "natural anti-aging Thailand",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Lilly Kai Wellness Center",
    images: [{ url: defaultImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: [defaultImage],
  },
};

export const pageMetadata = {
  home: {
    title: { absolute: "Koh Phangan Wellness Center & Facials | Lilly Kai" },
    description:
      "Wellness center in Koh Phangan, Thailand: personalized facials, cosmetic acupuncture, Chinese Medicine, Thai herbal baths and small retreats.",
    openGraph: {
      type: "website" as const,
      siteName: "Lilly Kai Wellness Center",
      url: "/",
      title: "Lilly Kai Wellness Center | Healing Sanctuary in Koh Phangan",
      description:
        "A luxury healing sanctuary combining Chinese Medicine & Thai herbal traditions on Koh Phangan, Thailand.",
      images: [{ url: defaultImage, width: 1200, height: 630 }],
    },
  },
  about: {
    title: { absolute: "Our Story: Ofri Bass & Wan | Lilly Kai Koh Phangan" },
    description:
      "Meet Ofri Bass, Chinese Medicine practitioner, and Wan, who grew up with Thai herbal medicine. The two founders of Lilly Kai in Koh Phangan.",
    openGraph: {
      type: "website" as const,
      siteName: "Lilly Kai Wellness Center",
      url: "/about",
      title: "Our Story | Lilly Kai Wellness Center",
      description:
        "Two women. Two traditions. One dream. The story behind Lilly Kai Wellness Center in Koh Phangan, Thailand.",
      images: [
        {
          url: "https://images.unsplash.com/photo-1536922246289-88c42f957773?w=1200&q=80",
          width: 1200,
          height: 630,
        },
      ],
    },
  },
  treatments: {
    title: { absolute: "Facials & Cosmetic Acupuncture in Koh Phangan" },
    description:
      "Personalized facials in Koh Phangan combining cosmetic acupuncture, active skincare, facial massage and Thai herbs. No two faces are the same.",
    openGraph: {
      type: "website" as const,
      siteName: "Lilly Kai Wellness Center",
      url: "/treatments",
      title: "Treatments | Lilly Kai Wellness Center",
      description:
        "From cosmetic acupuncture to Thai herbal healing baths — every treatment is a journey designed to restore, renew and reconnect.",
      images: [
        {
          url: "https://images.unsplash.com/photo-1552693673-1bf958298935?w=1200&q=80",
          width: 1200,
          height: 630,
        },
      ],
    },
  },
  retreats: {
    title: { absolute: "Wellness Retreats in Koh Phangan | Lilly Kai" },
    description:
      "Small wellness retreats in Koh Phangan with Chinese Medicine, herbal baths, meditation and skin rituals, and a space to host your own retreat.",
    openGraph: {
      type: "website" as const,
      siteName: "Lilly Kai Wellness Center",
      url: "/retreats",
      title: "Healing Retreats | Lilly Kai Wellness Center",
      description:
        "Immersive multi-day retreats for body, skin, and spirit — on the magical island of Koh Phangan, Thailand.",
      images: [
        {
          url: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&q=80",
          width: 1200,
          height: 630,
        },
      ],
    },
  },
  book: {
    title: { absolute: "Book a Facial or Treatment | Lilly Kai Koh Phangan" },
    description:
      "Book a facial, cosmetic acupuncture, herbal bath or Chinese Medicine session at Lilly Kai in Koh Phangan. We confirm by WhatsApp.",
    openGraph: {
      type: "website" as const,
      siteName: "Lilly Kai Wellness Center",
      url: "/book",
      title: "Book a Treatment | Lilly Kai Wellness Center",
      description:
        "Reserve your treatment at Lilly Kai Wellness Center, Koh Phangan. We confirm via WhatsApp within 2 hours.",
      images: [{ url: defaultImage, width: 1200, height: 630 }],
    },
  },
  shop: {
    title: { absolute: "Herbal Skincare Shop | Lilly Kai Koh Phangan" },
    description:
      "Herbal skincare and wellness products from Lilly Kai in Koh Phangan, Thailand. The shop is coming soon.",
    openGraph: {
      type: "website" as const,
      siteName: "Lilly Kai Wellness Center",
      url: "/shop",
      title: "Shop | Lilly Kai Wellness Center",
      description:
        "Handcrafted herbal skincare & wellness essentials from Koh Phangan, Thailand. Coming soon.",
      images: [{ url: defaultImage, width: 1200, height: 630 }],
    },
  },
  circles: {
    title: { absolute: "Beauty Circles for Women in Koh Phangan | Lilly Kai" },
    description:
      "Small beauty circles for women in Koh Phangan: group skincare rituals, facial massage, Chinese Medicine, herbal tea and conversation.",
    openGraph: {
      type: "website" as const,
      siteName: "Lilly Kai Wellness Center",
      url: "/circles",
      title: "Beauty Circles | Lilly Kai Wellness Center",
      description:
        "Intimate women's gatherings combining group treatments, skincare rituals, Chinese Medicine and heartfelt conversations. Koh Phangan, Thailand.",
      images: [{ url: defaultImage, width: 1200, height: 630 }],
    },
  },
  contact: {
    title: { absolute: "Contact Lilly Kai Wellness Center, Koh Phangan" },
    description:
      "Contact Lilly Kai Wellness Center in Koh Phangan, Thailand by WhatsApp, email or the contact form, and see how to reach the island.",
    openGraph: {
      type: "website" as const,
      siteName: "Lilly Kai Wellness Center",
      url: "/contact",
      title: "Contact | Lilly Kai Wellness Center",
      description:
        "Reach Lilly Kai Wellness Center in Koh Phangan, Thailand. WhatsApp is our fastest channel — we respond within 2 hours.",
      images: [{ url: defaultImage, width: 1200, height: 630 }],
    },
  },
};
