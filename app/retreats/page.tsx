import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/ui/PageHero";
import SectionLabel from "@/components/ui/SectionLabel";
import LotusDecoration from "@/components/ui/LotusDecoration";

export const metadata: Metadata = {
  title: pageMetadata.retreats.title,
  description: pageMetadata.retreats.description,
  openGraph: pageMetadata.retreats.openGraph,
};

const specialties = [
  "Chinese Medicine",
  "Cosmetic Acupuncture",
  "Thai Herbalism",
  "Skin Wellness",
  "Meditation & Mindfulness",
  "Movement & Breathwork",
  "Herbal Baths & Healing Rituals",
  "Nourishing Food & Connection",
];

const hostOffers = [
  "Beautiful treatment spaces",
  "Personalized wellness experiences",
  "Herbal baths and healing rituals",
  "Facial and body treatments",
  "Customized retreat programs",
  "Assistance with planning and hosting",
];

const signatureIncludes = [
  "Cosmetic Acupuncture",
  "Chinese Medicine consultations",
  "Herbal baths",
  "Group workshops",
  "Beauty Circles",
  "Meditation and movement",
  "Skin wellness rituals",
  "Deep rest and meaningful connection",
];

export default function RetreatsPage() {
  return (
    <>
      <PageHero
        image="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1600&q=85"
        imageAlt="Healing retreat in Koh Phangan Thailand — meditation and wellness immersion at Lilly Kai"
        label="Healing Journeys"
        title="Our Retreats"
        subtitle="Immersive experiences for body, skin, and spirit."
        height="70vh"
      />

      {/* ─── Intro ──────────────────────────────────────────────── */}
      <section className="py-28 px-6" style={{ background: "#F5F0FA" }}>
        <div className="max-w-3xl mx-auto text-center">
          <LotusDecoration size={44} color="var(--color-primary)" className="mx-auto mb-8" />
          <SectionLabel centered className="mb-5">
            Koh Phangan, Thailand
          </SectionLabel>
          <h2
            className="font-heading mb-7"
            style={{
              fontWeight: 300,
              color: "var(--color-dark)",
              fontSize: "clamp(34px, 5vw, 54px)",
              lineHeight: 1.15,
            }}
          >
            Healing journeys in the
            <br />
            heart of Koh Phangan
          </h2>
          <p
            className="mb-10"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "17px",
              color: "var(--color-text-light)",
              lineHeight: "1.9",
            }}
          >
            Whether you are a retreat leader looking for the perfect venue, or
            an individual seeking transformation, Lilly Kai Wellness Center
            welcomes you. We specialize in hosting intimate, meaningful retreats
            that combine:
          </p>

          {/* Specialty tags */}
          <div className="flex flex-wrap justify-center gap-3">
            {specialties.map((s) => (
              <span
                key={s}
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "0.06em",
                  color: "var(--color-primary-dark)",
                  border: "1px solid var(--color-accent)",
                  borderRadius: "50px",
                  padding: "8px 18px",
                  background: "rgba(172,235,163,0.15)",
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Host Your Retreat ─────────────────────────────────── */}
      <section className="py-0" style={{ background: "var(--color-brand-white)" }}>
        <div
          className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden"
          style={{ minHeight: "620px" }}
        >
          {/* Image */}
          <div className="relative" style={{ minHeight: "420px" }}>
            <Image
              src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900&q=80"
              alt="Beautiful treatment space at Lilly Kai Wellness Center for retreat hosting"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div
              className="absolute inset-0"
              style={{ background: "rgba(68,88,53,0.12)" }}
            />
          </div>

          {/* Text */}
          <div
            className="p-12 lg:p-16 flex flex-col justify-center"
            style={{ background: "var(--color-brand-white)" }}
          >
            <SectionLabel className="mb-4">For Retreat Leaders</SectionLabel>
            <h2
              className="font-heading mb-5"
              style={{
                fontWeight: 400,
                color: "var(--color-dark)",
                fontSize: "clamp(28px, 3.5vw, 42px)",
                lineHeight: 1.2,
              }}
            >
              Host Your Retreat
              <br />
              With Us
            </h2>
            <p
              className="mb-4"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "15px",
                color: "var(--color-text-light)",
                lineHeight: "1.85",
              }}
            >
              Are you a wellness professional, therapist, yoga teacher or
              community leader? We would love to collaborate.
            </p>
            <p
              className="mb-7"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "15px",
                color: "var(--color-text-light)",
                lineHeight: "1.85",
              }}
            >
              Together, we can create the perfect retreat experience for your
              community. We offer:
            </p>

            <ul className="mb-8 space-y-3">
              {hostOffers.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "14px",
                    color: "var(--color-brand-text)",
                    lineHeight: "1.6",
                  }}
                >
                  <span
                    style={{
                      color: "var(--color-primary-dark)",
                      fontWeight: 700,
                      flexShrink: 0,
                      marginTop: "1px",
                    }}
                  >
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <p
              className="font-heading italic mb-8"
              style={{
                fontSize: "18px",
                fontWeight: 300,
                color: "var(--color-dark)",
              }}
            >
              Let&apos;s create something meaningful together.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/message/LILLYKAIPHANGAN"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Let&apos;s Talk on WhatsApp
              </a>
              <Link href="/contact" className="btn-outline-dark">
                Send an Enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Monthly Signature Retreat ──────────────────────────── */}
      <section className="py-0" style={{ background: "#F7FBF5" }}>
        <div
          className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden"
          style={{ minHeight: "660px" }}
        >
          {/* Text */}
          <div
            className="p-12 lg:p-16 flex flex-col justify-center lg:order-1"
            style={{ background: "#F7FBF5" }}
          >
            {/* Badge */}
            <div className="mb-5">
              <span
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "var(--color-primary-dark)",
                  background: "var(--color-primary)",
                  borderRadius: "50px",
                  padding: "6px 16px",
                }}
              >
                Monthly · 4 Days
              </span>
            </div>

            <SectionLabel className="mb-4">Signature Experience</SectionLabel>
            <h2
              className="font-heading mb-5"
              style={{
                fontWeight: 400,
                color: "var(--color-dark)",
                fontSize: "clamp(28px, 3.5vw, 42px)",
                lineHeight: 1.2,
              }}
            >
              Monthly Signature
              <br />
              Retreat
            </h2>
            <p
              className="mb-4"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "15px",
                color: "var(--color-text-light)",
                lineHeight: "1.85",
              }}
            >
              Every month we host our own signature retreat. A 4 day immersive
              experience dedicated to healing, beauty and renewal.
            </p>
            <p
              className="mb-6"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                color: "var(--color-dark)",
                letterSpacing: "0.04em",
              }}
            >
              Guests enjoy:
            </p>

            <ul className="mb-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
              {signatureIncludes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "14px",
                    color: "var(--color-brand-text)",
                    lineHeight: "1.6",
                  }}
                >
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "var(--color-primary)",
                      flexShrink: 0,
                      marginTop: "5px",
                    }}
                  />
                  {item}
                </li>
              ))}
            </ul>

            <p
              className="font-heading italic mb-8"
              style={{
                fontSize: "17px",
                fontWeight: 300,
                color: "var(--color-primary-dark)",
              }}
            >
              Open to women from around the world.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/message/LILLYKAIPHANGAN"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Join the Next Retreat
              </a>
              <Link href="/contact" className="btn-outline-dark">
                Learn More
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="relative lg:order-2" style={{ minHeight: "420px" }}>
            <Image
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&q=80"
              alt="Monthly signature healing retreat at Lilly Kai — women's wellness immersion in Koh Phangan"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Subtle overlay for depth */}
            <div
              className="absolute inset-0"
              style={{ background: "rgba(68,88,53,0.08)" }}
            />
          </div>
        </div>
      </section>

      {/* ─── CTA ────────────────────────────────────────────────── */}
      <section
        className="py-28 px-6"
        style={{ background: "#F7FBF5" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <LotusDecoration size={44} color="var(--color-primary)" className="mx-auto mb-8" />
          <SectionLabel centered className="mb-6">
            Limited Availability
          </SectionLabel>
          <h2
            className="font-heading mb-6"
            style={{
              fontWeight: 300,
              color: "var(--color-dark)",
              fontSize: "clamp(32px, 4.5vw, 50px)",
              lineHeight: 1.15,
            }}
          >
            Retreats Are Intimate
            <br />
            by Design
          </h2>
          <p
            className="mb-10"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "17px",
              color: "var(--color-text-light)",
              lineHeight: "1.9",
            }}
          >
            We keep our retreats small and intentional. This is not a mass
            wellness program. Each retreat is shaped around the people within it.
            Inquire to check availability, ask your questions, and discover which
            journey is right for you.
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
    </>
  );
}
