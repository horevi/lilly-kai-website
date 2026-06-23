import type { Metadata } from "next";

const siteUrl = "https://www.lillykaiphangan.com";
const defaultImage = "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
    title: "Lilly Kai Wellness Center | Ancient Wisdom. Modern Wellness. Koh Phangan.",
    description:
      "Where ancient Chinese Medicine meets Thai healing traditions. Experience transformative treatments, herbal baths & wellness retreats on the magical island of Koh Phangan, Thailand.",
    openGraph: {
      title: "Lilly Kai Wellness Center | Healing Sanctuary in Koh Phangan",
      description:
        "A luxury healing sanctuary combining Chinese Medicine & Thai herbal traditions on Koh Phangan, Thailand.",
      images: [{ url: defaultImage, width: 1200, height: 630 }],
    },
  },
  about: {
    title: "Our Story | Lilly Kai Wellness Center",
    description:
      "Meet Ofri Bass and Wan — the two women behind Lilly Kai Wellness Center. Discover how two healing traditions and one shared dream created Koh Phangan's most intentional wellness sanctuary.",
    openGraph: {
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
    title: "Treatments | Chinese Medicine & Thai Healing",
    description:
      "Explore cosmetic acupuncture, holistic facials, Thai herbal baths, acupuncture, and wellness treatments at Lilly Kai Wellness Center in Koh Phangan. From 2,500 THB.",
    openGraph: {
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
    title: "Healing Retreats in Koh Phangan | Lilly Kai",
    description:
      "Immersive multi-day healing retreats in Koh Phangan combining Chinese Medicine, Thai healing rituals, herbal medicine, meditation, and sacred beauty rituals.",
    openGraph: {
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
    title: "Book a Treatment | Lilly Kai Wellness Center",
    description:
      "Book your healing treatment at Lilly Kai Wellness Center in Koh Phangan. Cosmetic acupuncture, herbal baths, Chinese Medicine & more. Confirmation via WhatsApp within 2 hours.",
    openGraph: {
      title: "Book a Treatment | Lilly Kai Wellness Center",
      description:
        "Reserve your treatment at Lilly Kai Wellness Center, Koh Phangan. We confirm via WhatsApp within 2 hours.",
      images: [{ url: defaultImage, width: 1200, height: 630 }],
    },
  },
  shop: {
    title: "Shop | Lilly Kai Skincare & Herbal Products",
    description:
      "Handcrafted herbal skincare, Thai herbal remedies, healing bath kits, and wellness essentials — made in Thailand, coming soon worldwide.",
    openGraph: {
      title: "Shop | Lilly Kai Wellness Center",
      description:
        "Handcrafted herbal skincare & wellness essentials from Koh Phangan, Thailand. Coming soon.",
      images: [{ url: defaultImage, width: 1200, height: 630 }],
    },
  },
  circles: {
    title: "Beauty Circles | Lilly Kai Wellness Center",
    description:
      "Join our intimate Beauty Circles — group skincare rituals, Chinese Medicine wisdom, herbal teas, meditation and meaningful connection. Every Tuesday and Thursday in Koh Phangan.",
    openGraph: {
      title: "Beauty Circles | Lilly Kai Wellness Center",
      description:
        "Intimate women's gatherings combining group treatments, skincare rituals, Chinese Medicine and heartfelt conversations. Koh Phangan, Thailand.",
      images: [{ url: defaultImage, width: 1200, height: 630 }],
    },
  },
  contact: {
    title: "Contact & Find Us | Lilly Kai Wellness Center, Koh Phangan",
    description:
      "Get in touch with Lilly Kai Wellness Center in Koh Phangan, Thailand. Chat on WhatsApp, send an email, or fill in our contact form. We respond within 2 hours.",
    openGraph: {
      title: "Contact | Lilly Kai Wellness Center",
      description:
        "Reach Lilly Kai Wellness Center in Koh Phangan, Thailand. WhatsApp is our fastest channel — we respond within 2 hours.",
      images: [{ url: defaultImage, width: 1200, height: 630 }],
    },
  },
};
