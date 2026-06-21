import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/ui/PageHero";
import SectionLabel from "@/components/ui/SectionLabel";
import CTABanner from "@/components/ui/CTABanner";
import LotusDecoration from "@/components/ui/LotusDecoration";

export const metadata: Metadata = {
  title: pageMetadata.retreats.title,
  description: pageMetadata.retreats.description,
  openGraph: pageMetadata.retreats.openGraph,
};

const inclusions = [
  { icon: "🌿", label: "Chinese Medicine Treatments", desc: "Personalised acupuncture, herbal consultations, and cosmetic acupuncture sessions tailored to your unique needs." },
  { icon: "🛁", label: "Thai Herbal Healing Baths", desc: "Daily or weekly ritual baths in warm herb-infused water — one of our most transformative offerings." },
  { icon: "🧘", label: "Meditation & Movement", desc: "Morning practices to ground and centre — from gentle yoga to breathwork and meditation." },
  { icon: "🌺", label: "Women's Beauty Circles", desc: "Sacred gatherings where healing, beauty, and sisterhood meet in an intimate ceremonial space." },
  { icon: "🌱", label: "Nature Walks & Herbal Immersion", desc: "Guided walks through Koh Phangan's jungle to connect with healing plants in their natural environment." },
  { icon: "🍃", label: "Nourishing Plant-Based Meals", desc: "Thoughtfully prepared meals aligned with Chinese Medicine dietary principles and Thai healing traditions." },
  { icon: "💆", label: "Personalised Wellness Consultation", desc: "An in-depth consultation at the start of your retreat to design an experience truly aligned to you." },
  { icon: "✨", label: "Sacred Beauty Rituals", desc: "Ceremonial skin and beauty practices that honour the body as a sacred vessel deserving reverence." },
];

const retreatTypes = [
  {
    name: "Weekend Renewal",
    duration: "2–3 Days",
    tagline: "A quick reset for body and mind",
    description:
      "Perfect for those who have limited time but deeply desire renewal. This intimate short retreat packs the most essential healing experiences into two or three days of pure restoration — leaving you lighter, clearer, and reconnected to yourself.",
    includes: [
      "1 Cosmetic Acupuncture or Full-Body Acupuncture session",
      "1 Thai Herbal Healing Bath",
      "Daily morning practice (yoga or meditation)",
      "1 personalized herbal consultation",
      "Nourishing meals",
    ],
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
    price: "From 12,000 THB",
    accent: "var(--color-primary)",
  },
  {
    name: "Deep Healing Journey",
    duration: "5–7 Days",
    tagline: "A transformative immersion",
    description:
      "Our signature retreat — a comprehensive healing journey that goes deep. Over five to seven days, we work with your body, skin, nervous system, and spirit — layer by layer — through Chinese Medicine, Thai herbal rituals, nourishing food, and sacred beauty practices. Guests leave transformed.",
    includes: [
      "3–5 Chinese Medicine / Cosmetic Acupuncture sessions",
      "Daily Thai Herbal Healing Baths",
      "Women's Beauty Circle ceremony",
      "Herbal medicine protocol",
      "Daily morning practices",
      "Nature walk & herbal immersion",
      "All nourishing meals",
      "Personalised wellness consultation",
    ],
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
    price: "From 35,000 THB",
    accent: "var(--color-secondary-dark)",
    featured: true,
  },
  {
    name: "Custom Private Retreat",
    duration: "Flexible",
    tagline: "Designed entirely around you",
    description:
      "For those who seek the most personalised healing experience possible — a bespoke retreat crafted around your specific health goals, skin concerns, and spiritual needs. We design every element in conversation with you, from arrival to farewell.",
    includes: [
      "Everything in the Deep Healing Journey, plus:",
      "Private one-on-one sessions with both founders",
      "Custom herbal medicine preparation",
      "Personalised skincare protocol to take home",
      "Optional partner or duo booking",
      "Flexible schedule built around you",
    ],
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
    price: "Contact for pricing",
    accent: "var(--color-primary-dark)",
  },
];

export default function RetreatsPage() {
  return (
    <>
      <PageHero
        image="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1600&q=85"
        imageAlt="Healing retreat in Koh Phangan Thailand — meditation and wellness immersion at Lilly Kai"
        label="Healing Journeys"
        title="Our Retreats"
        subtitle="Immersive multi-day retreats for body, skin, and spirit."
        height="70vh"
      />

      {/* Philosophy */}
      <section className="py-24 px-6" style={{ background: "var(--color-dark)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <LotusDecoration size={44} color="var(--color-primary)" className="mx-auto mb-8" />
          <p
            className="font-heading italic"
            style={{
              fontSize: "clamp(20px, 3vw, 32px)",
              fontWeight: 300,
              color: "rgba(253,250,246,0.9)",
              lineHeight: "1.65",
            }}
          >
            Our retreats are not programs. They are journeys — carefully woven experiences that
            combine the best of Chinese Medicine, Thai healing rituals, herbal wisdom, nourishing
            food, movement, and sacred ritual.
          </p>
          <div className="mx-auto mt-8" style={{ width: "60px", height: "1px", background: "var(--color-primary)" }} />
        </div>
      </section>

      {/* What's Included */}
      <section className="py-28 px-6" style={{ background: "#F5EFE6" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <SectionLabel centered className="mb-5">The Experience</SectionLabel>
            <h2 className="font-heading" style={{ fontWeight: 400, color: "var(--color-dark)" }}>
              What Awaits You
            </h2>
            <div className="divider" />
            <p className="mt-4 mx-auto" style={{ fontFamily: "'Jost', sans-serif", fontSize: "16px", color: "var(--color-text-light)", maxWidth: "500px", lineHeight: "1.75" }}>
              Every element of a Lilly Kai retreat is selected with deep care — to nourish, to heal,
              and to create a space where genuine transformation can unfold.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {inclusions.map((item) => (
              <div key={item.label} className="p-7" style={{ background: "var(--color-brand-white)", border: "1px solid var(--color-accent)" }}>
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-heading mb-3" style={{ fontSize: "20px", fontWeight: 400, color: "var(--color-dark)" }}>
                  {item.label}
                </h3>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--color-text-light)", lineHeight: "1.7" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Retreat Types */}
      <section className="py-28 px-6" style={{ background: "var(--color-brand-white)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <SectionLabel centered className="mb-5">Choose Your Journey</SectionLabel>
            <h2 className="font-heading" style={{ fontWeight: 400, color: "var(--color-dark)" }}>
              Retreat Offerings
            </h2>
            <div className="divider" />
          </div>

          <div className="flex flex-col gap-10">
            {retreatTypes.map((retreat, i) => (
              <div
                key={retreat.name}
                className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden"
                style={{
                  border: "1px solid var(--color-accent)",
                  boxShadow: retreat.featured ? "0 8px 40px rgba(44,36,32,0.08)" : "none",
                }}
              >
                <div className={`relative ${i % 2 === 1 ? "lg:order-2" : ""}`} style={{ minHeight: "400px" }}>
                  <Image
                    src={retreat.image}
                    alt={`${retreat.name} healing retreat at Lilly Kai Wellness Center, Koh Phangan Thailand`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    loading="lazy"
                  />
                  {retreat.featured && (
                    <div className="absolute top-5 left-5">
                      <span className="badge-featured">Most Popular</span>
                    </div>
                  )}
                </div>
                <div
                  className={`p-10 lg:p-14 flex flex-col justify-center ${i % 2 === 1 ? "lg:order-1" : ""}`}
                  style={{ background: "var(--color-brand-white)" }}
                >
                  <div className="section-label mb-2" style={{ color: retreat.accent }}>
                    {retreat.duration}
                  </div>
                  <h3 className="font-heading mb-2" style={{ fontSize: "34px", fontWeight: 400, color: "var(--color-dark)" }}>
                    {retreat.name}
                  </h3>
                  <p className="font-heading italic mb-5" style={{ fontSize: "18px", fontWeight: 300, color: "var(--color-text-light)" }}>
                    {retreat.tagline}
                  </p>
                  <div className="mb-6" style={{ width: "48px", height: "1px", background: retreat.accent }} />
                  <p className="mb-6" style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--color-text)", lineHeight: "1.85" }}>
                    {retreat.description}
                  </p>
                  <ul className="mb-8 space-y-2">
                    {retreat.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-3" style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--color-text-light)" }}>
                        <span style={{ color: retreat.accent, flexShrink: 0, marginTop: "2px" }}>✓</span>
                        {inc}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-6">
                    <div>
                      <div className="section-label mb-1" style={{ fontSize: "9px" }}>Investment</div>
                      <div className="font-heading" style={{ fontSize: "24px", color: retreat.accent, fontWeight: 400 }}>
                        {retreat.price}
                      </div>
                    </div>
                    <a
                      href="https://wa.me/message/LILLYKAIPHANGAN"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      Enquire Now
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application CTA */}
      <section className="py-28 px-6" style={{ background: "#F5EFE6" }}>
        <div className="max-w-3xl mx-auto text-center">
          <LotusDecoration size={44} color="var(--color-primary)" className="mx-auto mb-8" />
          <SectionLabel centered className="mb-6">Limited Availability</SectionLabel>
          <h2 className="font-heading mb-6" style={{ fontWeight: 400, color: "var(--color-dark)" }}>
            Retreats Are Intimate by Design
          </h2>
          <p className="mb-10" style={{ fontFamily: "'Jost', sans-serif", fontSize: "17px", color: "var(--color-text)", lineHeight: "1.85" }}>
            We keep our retreats small and intentional — this is not a mass wellness program.
            Each retreat is shaped around the people within it. Inquire to check availability,
            ask your questions, and discover which journey is right for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/message/LILLYKAIPHANGAN"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Enquire via WhatsApp
            </a>
            <Link href="/contact" className="btn-outline-dark">
              Send an Email
            </Link>
          </div>
        </div>
      </section>

      <CTABanner
        title="Your Transformation Awaits"
        subtitle="Come to Koh Phangan. Leave changed. We will be here when you are ready."
        primaryLabel="Enquire About Retreats"
        primaryHref="/contact"
        secondaryLabel="View All Treatments"
        secondaryHref="/treatments"
      />
    </>
  );
}
