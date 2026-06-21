export interface Treatment {
  id: string;
  category: "skin" | "tcm" | "wellness";
  name: string;
  description: string;
  longDescription?: string;
  price: string;
  duration?: string;
  featured?: boolean;
  image: string;
  benefits?: string[];
}

export const treatments: Treatment[] = [
  // SKIN & FACIAL
  {
    id: "cosmetic-acupuncture",
    category: "skin",
    name: "Cosmetic Acupuncture",
    description:
      "Stimulates natural collagen production, tones facial muscles, and restores skin luminosity without invasive procedures. A deeply relaxing, natural alternative to aesthetic treatments.",
    price: "2,500 THB",
    duration: "75 min",
    image:
      "https://images.unsplash.com/photo-1552693673-1bf958298935?w=800&q=80",
    benefits: [
      "Natural collagen stimulation",
      "Improved skin tone & texture",
      "Facial muscle toning",
      "Inner radiance",
    ],
  },
  {
    id: "holistic-facial",
    category: "skin",
    name: "Holistic Facial",
    description:
      "A deeply nourishing facial treatment combining Chinese herbal preparations with advanced skincare techniques. Tailored to your unique skin needs.",
    price: "2,500 THB",
    duration: "60 min",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
  },
  {
    id: "skin-rehabilitation",
    category: "skin",
    name: "Skin Rehabilitation",
    description:
      "A comprehensive skin healing program for those recovering from skin damage, sensitivity, or the aftermath of aggressive treatments.",
    price: "2,500 THB",
    duration: "75 min",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80",
  },
  {
    id: "anti-aging",
    category: "skin",
    name: "Anti-Aging Treatment",
    description:
      "A multi-modality approach to graceful aging — combining acupuncture, herbal medicine, and specialized techniques to support natural vitality and radiance.",
    price: "3,500 THB",
    duration: "90 min",
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&q=80",
  },
  {
    id: "pigmentation",
    category: "skin",
    name: "Pigmentation Treatment",
    description:
      "A targeted, natural approach to pigmentation concerns — working with the body's own healing intelligence rather than against it.",
    price: "3,500 THB",
    duration: "90 min",
    image:
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80",
  },
  {
    id: "rosacea",
    category: "skin",
    name: "Rosacea Treatment",
    description:
      "A gentle, holistic approach to calming rosacea, reducing redness, and restoring skin balance through Chinese Medicine and herbal therapy.",
    price: "3,500 THB",
    duration: "90 min",
    image:
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800&q=80",
  },
  {
    id: "acne",
    category: "skin",
    name: "Acne Treatment",
    description:
      "A root-cause approach to acne — addressing internal imbalances that manifest on the skin, through acupuncture, herbal medicine, and skincare.",
    price: "3,500 THB",
    duration: "90 min",
    image:
      "https://images.unsplash.com/photo-1583947581924-860bda6a26df?w=800&q=80",
  },
  {
    id: "signature-3hr",
    category: "skin",
    name: "Signature 3-Hour Experience",
    description:
      "Our most comprehensive offering — a three-hour immersive treatment combining face, body, and spirit work. The ultimate healing journey.",
    longDescription:
      "This is the pinnacle of what we do at Lilly Kai. Three hours of uninterrupted healing — beginning with a full Chinese Medicine consultation, flowing through cosmetic acupuncture and body treatment, and completing with a Thai herbal ritual. You will emerge transformed.",
    price: "6,000 THB",
    duration: "180 min",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
    benefits: [
      "Full-face cosmetic acupuncture",
      "Body acupuncture & energy work",
      "Thai herbal ritual",
      "Personalized herbal consultation",
    ],
  },
  {
    id: "herbal-soaking-bath",
    category: "skin",
    name: "Herbal Soaking Bath Treatment",
    description:
      "An immersive ritual bath infused with carefully selected Thai and Chinese herbs — designed to relax the nervous system, support circulation, and deeply nourish the skin.",
    price: "3,500 THB",
    duration: "60 min",
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80",
    benefits: [
      "Nervous system relaxation",
      "Improved circulation",
      "Deep skin nourishment",
      "Inner balance",
    ],
  },
  // TRADITIONAL CHINESE MEDICINE
  {
    id: "full-body-acupuncture",
    category: "tcm",
    name: "Full Body Acupuncture",
    description:
      "A complete acupuncture session addressing the whole body's energy system — balancing meridians, relieving tension, and restoring the natural flow of qi.",
    price: "Contact for pricing",
    duration: "60–90 min",
    image:
      "https://images.unsplash.com/photo-1611695434398-4f4b330623e6?w=800&q=80",
  },
  {
    id: "hormonal-balance",
    category: "tcm",
    name: "Hormonal Balance Program",
    description:
      "A personalized program using acupuncture, herbal medicine, and lifestyle guidance to support hormonal harmony at every stage of a woman's life.",
    price: "Contact for pricing",
    duration: "60–90 min",
    image:
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80",
  },
  {
    id: "stress-nervous-system",
    category: "tcm",
    name: "Stress & Nervous System Support",
    description:
      "A deeply calming treatment designed to regulate the nervous system, reduce stress hormones, and restore a sense of ease and groundedness.",
    price: "Contact for pricing",
    duration: "75 min",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
  },
  {
    id: "womens-health",
    category: "tcm",
    name: "Women's Health",
    description:
      "Specialized Chinese Medicine care for women's health — addressing menstrual irregularities, fertility support, perimenopause, and reproductive wellness.",
    price: "Contact for pricing",
    duration: "60–90 min",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
  },
  // WELLNESS
  {
    id: "thai-herbal-bath",
    category: "wellness",
    name: "Thai Herbal Healing Bath",
    description:
      "A deeply immersive soak in warm water infused with traditional Thai healing herbs and flowers — a ceremony of purification, relaxation, and renewal.",
    longDescription:
      "Drawing on centuries of Thai herbal wisdom, this sacred bath ritual uses hand-selected medicinal plants to create a healing immersion unlike any other. The warm, herb-infused water opens pores, relaxes muscles, and allows the healing properties of the plants to be absorbed deeply. This is not simply a bath — it is a ceremony.",
    price: "3,500 THB",
    duration: "60 min",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
    benefits: [
      "Deep nervous system relaxation",
      "Improved lymphatic circulation",
      "Skin nourishment & hydration",
      "Spiritual cleansing & renewal",
    ],
  },
  {
    id: "herbal-consultation",
    category: "wellness",
    name: "Thai & Chinese Herbal Consultation",
    description:
      "A personalized consultation with our herbal medicine practitioners — crafting a custom herbal protocol tailored to your unique constitution and wellness goals.",
    price: "Contact for pricing",
    duration: "45–60 min",
    image:
      "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800&q=80",
  },
  {
    id: "workshops",
    category: "wellness",
    name: "Seasonal Workshops",
    description:
      "Immersive half-day and full-day workshops exploring Thai herbal medicine, cosmetic acupuncture, skin health, and wholistic wellness. Seasonal schedule available.",
    price: "Contact for pricing",
    duration: "Half or full day",
    image:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=800&q=80",
  },
  {
    id: "beauty-circles",
    category: "wellness",
    name: "Women's Beauty Circles",
    description:
      "Sacred gatherings for women — weaving together ceremony, healing wisdom, beauty rituals, and sisterhood in an intimate, supportive container.",
    price: "Contact for pricing",
    duration: "2–3 hours",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80",
  },
];

export const featuredTreatments = treatments.filter((t) =>
  ["cosmetic-acupuncture", "thai-herbal-bath", "signature-3hr"].includes(t.id)
);
