import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { pageMetadata } from "@/lib/metadata";
import SectionLabel from "@/components/ui/SectionLabel";
import WingsDecoration from "@/components/ui/WingsDecoration";

export const metadata: Metadata = {
  title: pageMetadata.treatments.title,
  description: pageMetadata.treatments.description,
  openGraph: pageMetadata.treatments.openGraph,
};

const conditions = [
  {
    title: "Anti Aging & Skin Rejuvenation",
    bookingId: "anti-aging-skin",
    tagline: "Restore firmness, elasticity and natural glow.",
    body: "Our anti-aging treatments stimulate collagen production, improve circulation, tone facial muscles and support the skin's natural regenerative processes.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
    imageAlt: "Facial rejuvenation treatment",
    helps: [
      "Fine lines and wrinkles",
      "Loss of firmness",
      "Dull or tired skin",
      "Skin texture and elasticity",
      "Prevention of premature aging",
    ],
    includes:
      "Cosmetic Acupuncture, facial massage, active skincare, LED, radiofrequency and herbal support.",
  },
  {
    title: "Pigmentation & Uneven Skin Tone",
    bookingId: "pigmentation",
    tagline: "A gentle and holistic approach to brighter, more even skin.",
    body: "We focus on reducing visible pigmentation while improving the internal balance that may contribute to discoloration.",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80",
    imageAlt: "Skin brightening and pigmentation treatment",
    helps: [
      "Sun spots",
      "Melasma",
      "Post-inflammatory pigmentation",
      "Uneven skin tone",
    ],
    includes:
      "Active bioactive skincare, Cosmetic Acupuncture, exfoliation, herbal medicine and personalized home care.",
  },
  {
    title: "Acne & Acne Scars",
    bookingId: "acne-scars",
    tagline: "Healing the skin without aggression.",
    body: "We do not believe in traumatizing the skin. Instead, we work to calm inflammation, regulate oil production and support the body's natural healing processes.",
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80",
    imageAlt: "Gentle acne and scar treatment",
    helps: [
      "Active acne",
      "Hormonal acne",
      "Congested skin",
      "Acne scars",
      "Sensitive acne-prone skin",
    ],
    includes:
      "Chinese Medicine, Tongue Diagnosis, Active Skincare, Cosmetic Acupuncture, Herbal Medicine Formulas and Gentle Skin Therapies.",
  },
  {
    title: "Rosacea & Sensitive Skin",
    bookingId: "rosacea-sensitive",
    tagline: "Supporting skin that needs calm, not aggression.",
    body: "Our treatments are designed to reduce inflammation, strengthen the skin barrier and soothe the nervous system.",
    image: "https://images.unsplash.com/photo-1552693673-1bf958298935?w=800&q=80",
    imageAlt: "Calming treatment for rosacea and sensitive skin",
    helps: [
      "Redness and flushing",
      "Sensitive skin",
      "Rosacea",
      "Skin irritation",
      "Reactive skin",
    ],
    includes: "Gentle treatments tailored to restore comfort and resilience.",
  },
];

export default function TreatmentsPage() {
  return (
    <>
      {/* ─── Video Hero ─────────────────────────────────────────── */}
      <section
        className="relative"
        style={{ height: "85vh", minHeight: "520px" }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1552693673-1bf958298935?w=1600&q=80"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="https://videos.pexels.com/video-files/3195537/3195537-hd_1280_720_25fps.mp4"
            type="video/mp4"
          />
        </video>

        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(20,15,10,0.52)" }}
        />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <SectionLabel centered light className="mb-5">
            Koh Phangan, Thailand
          </SectionLabel>
          <h1
            className="font-heading"
            style={{
              fontWeight: 300,
              color: "#F4FFEA",
              fontSize: "clamp(44px, 7vw, 80px)",
              lineHeight: 1.1,
              maxWidth: "700px",
            }}
          >
            Personalized
            <br />
            Treatments
          </h1>
          <p
            className="mt-6"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "clamp(15px, 2vw, 18px)",
              color: "rgba(244,255,234,0.75)",
              maxWidth: "460px",
              lineHeight: "1.85",
              letterSpacing: "0.02em",
            }}
          >
            Healing the skin from within.
            <br />
            Each treatment is uniquely crafted for you.
          </p>
        </div>
      </section>

      {/* ─── Philosophy Intro ───────────────────────────────────── */}
      <section
        className="py-28 px-6"
        style={{ background: "var(--color-brand-white)" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <SectionLabel centered className="mb-6">
            Our Approach
          </SectionLabel>
          <h2
            className="font-heading mb-8"
            style={{
              fontWeight: 300,
              color: "var(--color-dark)",
              fontSize: "clamp(36px, 5vw, 58px)",
              lineHeight: 1.15,
            }}
          >
            Beautiful Skin Begins
            <br />
            with Balance
          </h2>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "17px",
              color: "var(--color-text-light)",
              lineHeight: "1.9",
              marginBottom: "28px",
            }}
          >
            Your body has an incredible ability to heal and restore itself. When
            you are relaxed, balanced, and thriving, your skin naturally reflects
            that vitality.
          </p>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "17px",
              color: "var(--color-text-light)",
              lineHeight: "1.9",
              marginBottom: "28px",
            }}
          >
            At Lilly Kai Wellness Center, we combine Chinese Medicine, tongue
            diagnosis, cosmetic acupuncture, active skincare, Thai herbal wisdom,
            advanced technologies, and therapeutic facial massage to address the
            root cause of your skin concerns, not just the symptoms.
          </p>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "17px",
              color: "var(--color-text-light)",
              lineHeight: "1.9",
            }}
          >
            Every treatment is fully personalized. Your practitioner will assess
            your skin and overall wellbeing, then create a treatment plan tailored
            specifically to your needs using the most suitable combination of
            therapies and techniques.
          </p>

          {/* Pull quote */}
          <div
            className="mt-14 pt-10 pb-2"
            style={{ borderTop: "1px solid var(--color-accent)" }}
          >
            <p
              className="font-heading"
              style={{
                fontWeight: 300,
                fontStyle: "italic",
                fontSize: "clamp(22px, 3vw, 30px)",
                color: "var(--color-dark)",
                lineHeight: "1.5",
              }}
            >
              &ldquo;Healthy skin is a reflection of inner balance.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* ─── Condition Cards ────────────────────────────────────── */}
      <section
        className="py-28 px-6"
        style={{ background: "#F7FBF5" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <SectionLabel centered className="mb-5">
              What We Treat
            </SectionLabel>
            <h2
              className="font-heading"
              style={{
                fontWeight: 300,
                color: "var(--color-dark)",
                fontSize: "clamp(34px, 4.5vw, 52px)",
              }}
            >
              Beauty Through Balance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {conditions.map((c) => (
              <div
                key={c.title}
                className="flex flex-col overflow-hidden"
                style={{
                  background: "white",
                  border: "1px solid var(--color-accent)",
                  borderRadius: "20px",
                }}
              >
                {/* Photo */}
                <div className="relative w-full" style={{ height: "220px" }}>
                  <Image
                    src={c.image}
                    alt={c.imageAlt}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Text */}
                <div className="p-8 flex flex-col flex-1">
                  <h3
                    className="font-heading mb-3"
                    style={{
                      fontSize: "clamp(20px, 2vw, 26px)",
                      fontWeight: 400,
                      color: "var(--color-dark)",
                      lineHeight: 1.2,
                    }}
                  >
                    {c.title}
                  </h3>
                  <p
                    className="font-heading mb-4"
                    style={{
                      fontStyle: "italic",
                      fontSize: "16px",
                      color: "var(--color-primary-dark)",
                      lineHeight: 1.5,
                    }}
                  >
                    {c.tagline}
                  </p>
                  <p
                    className="mb-6"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "14px",
                      color: "var(--color-text-light)",
                      lineHeight: "1.8",
                    }}
                  >
                    {c.body}
                  </p>

                  <div
                    className="pt-5 mt-auto"
                    style={{ borderTop: "1px solid var(--color-accent)" }}
                  >
                    <p
                      className="mb-3"
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "10px",
                        fontWeight: 700,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: "var(--color-primary-dark)",
                      }}
                    >
                      May help with
                    </p>
                    <ul className="mb-5 space-y-1">
                      {c.helps.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2"
                          style={{
                            fontFamily: "'Jost', sans-serif",
                            fontSize: "13px",
                            color: "var(--color-brand-text)",
                            lineHeight: "1.7",
                          }}
                        >
                          <span
                            style={{
                              width: "5px",
                              height: "5px",
                              borderRadius: "50%",
                              background: "var(--color-primary)",
                              flexShrink: 0,
                            }}
                          />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <p
                      className="mb-2"
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "10px",
                        fontWeight: 700,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: "var(--color-primary-dark)",
                      }}
                    >
                      Treatments may include
                    </p>
                    <p
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "13px",
                        color: "var(--color-text-light)",
                        lineHeight: "1.8",
                      }}
                    >
                      {c.includes}
                    </p>

                    <Link
                      href={`/book?id=${c.bookingId}`}
                      className="btn-primary mt-6 w-full justify-center"
                      style={{ fontSize: "12px", padding: "12px 24px" }}
                    >
                      Book This Treatment
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Personalized Philosophy ─────────────────────────────── */}
      <section
        className="py-32 px-6 text-center"
        style={{ background: "#F5F0FA" }}
      >
        <div className="max-w-2xl mx-auto">
          <WingsDecoration size={92} color="var(--color-secondary)" className="mx-auto mb-8" />
          <SectionLabel centered className="mb-6">
            Personalized Facial Treatments
          </SectionLabel>
          <h2
            className="font-heading mb-10"
            style={{
              fontWeight: 300,
              color: "var(--color-dark)",
              fontSize: "clamp(34px, 5vw, 56px)",
              lineHeight: 1.15,
            }}
          >
            No two faces
            <br />
            are the same.
          </h2>
          <div
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "17px",
              color: "var(--color-text-light)",
              lineHeight: "1.95",
            }}
          >
            <p className="mb-5">
              Every treatment begins with listening. Through Tongue Diagnosis and
              Chinese Medicine principles, we create a treatment plan uniquely
              designed for you.
            </p>
            <p
              className="mb-8"
              style={{ color: "var(--color-text-light)", fontSize: "15px" }}
            >
              Our goal is simple.
            </p>
            <div className="space-y-2" style={{ color: "var(--color-dark)" }}>
              {[
                "To help your skin heal.",
                "To restore balance.",
                "To reveal healthy, radiant skin that feels as good as it looks.",
              ].map((line) => (
                <p
                  key={line}
                  className="font-heading"
                  style={{
                    fontWeight: 300,
                    fontStyle: "italic",
                    fontSize: "clamp(18px, 2.5vw, 24px)",
                  }}
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Booking CTA ────────────────────────────────────────── */}
      <section
        className="py-28 px-6"
        style={{ background: "var(--color-brand-white)" }}
      >
        <div className="max-w-xl mx-auto text-center">
          <SectionLabel centered className="mb-5">
            Reserve Your Treatment
          </SectionLabel>
          <h2
            className="font-heading mb-5"
            style={{
              fontWeight: 300,
              color: "var(--color-dark)",
              fontSize: "clamp(32px, 4.5vw, 48px)",
            }}
          >
            Ready to Begin?
          </h2>

          {/* Treatment details pill */}
          <div
            className="inline-flex items-center gap-3 px-6 py-3 mb-10"
            style={{
              border: "1px solid var(--color-accent)",
              borderRadius: "50px",
              background: "#F7FBF5",
            }}
          >
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "13px",
                color: "var(--color-text-light)",
                letterSpacing: "0.05em",
              }}
            >
              Personalized Treatment
            </span>
            <span style={{ color: "var(--color-accent)", fontSize: "12px" }}>·</span>
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "13px",
                color: "var(--color-text-light)",
              }}
            >
              90 min
            </span>
            <span style={{ color: "var(--color-accent)", fontSize: "12px" }}>·</span>
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "13px",
                fontWeight: 600,
                color: "var(--color-dark)",
              }}
            >
              3,000 THB
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* WhatsApp */}
            <a
              href="https://wa.me/66638036384"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 transition-all duration-300 hover:opacity-85"
              style={{
                background: "#25D366",
                fontFamily: "'Jost', sans-serif",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "white",
                borderRadius: "50px",
                width: "100%",
                maxWidth: "260px",
                justifyContent: "center",
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="white"
                width="18"
                height="18"
                style={{ flexShrink: 0 }}
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Book via WhatsApp
            </a>

            {/* Book Now */}
            <Link
              href="/book"
              className="btn-primary flex items-center justify-center"
              style={{
                width: "100%",
                maxWidth: "260px",
                textAlign: "center",
              }}
            >
              Book Now
            </Link>
          </div>

          <p
            className="mt-8"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "13px",
              color: "var(--color-text-light)",
              lineHeight: "1.7",
            }}
          >
            We confirm appointments within 2 hours via WhatsApp.
          </p>
        </div>
      </section>

      {/* ─── FAQ ────────────────────────────────────────────────── */}
      <section
        className="py-20 px-6"
        style={{
          background: "var(--color-brand-white)",
          borderTop: "1px solid var(--color-accent)",
        }}
      >
        <div className="max-w-3xl mx-auto">
          <SectionLabel className="mb-8">Treatment FAQ</SectionLabel>
          <h2
            className="font-heading mb-10"
            style={{ fontWeight: 400, color: "var(--color-dark)", fontSize: "32px" }}
          >
            Common Questions
          </h2>
          {[
            {
              q: "Why is cosmetic acupuncture recommended?",
              a: "Cosmetic acupuncture is recommended because it supports the body's natural ability to repair, regenerate, and age gracefully. By improving circulation, stimulating collagen production, reducing inflammation, and promoting overall balance, it helps enhance skin health from within rather than simply treating surface symptoms.",
              a2: "At Lilly Kai, we offer one of the most comprehensive cosmetic acupuncture experiences on Koh Phangan. Treatments are developed by Ofri Bass, a Chinese Medicine practitioner and cosmetic acupuncture specialist with over 15 years of experience. Together with our skilled team of aestheticians and acupuncturists, we combine cosmetic acupuncture, facial massage, active skincare, and holistic diagnosis to create natural, long lasting results that support both beauty and wellbeing.",
            },
            {
              q: "How many sessions of cosmetic acupuncture do I need?",
              a: "For a special event or immediate glow, one session can deliver noticeable results. For long-term improvements in skin quality, firmness, pigmentation, or acne, we typically recommend a series of 6–10 treatments.",
            },
            {
              q: "What should I expect during my first treatment?",
              a: "Your first visit begins with a consultation and assessment. We evaluate your skin, health history, lifestyle, and goals before creating a treatment tailored specifically to you. Most guests leave feeling deeply relaxed, refreshed, and visibly radiant.",
            },
            {
              q: "Are the treatments suitable for men?",
              a: "Absolutely. Our treatments are designed for all genders and ages. Many male guests visit for stress relief, skin health, facial rejuvenation, pain management, and overall wellness.",
            },
            {
              q: "Do I need cosmetic acupuncture to see results?",
              a: "Not at all. While cosmetic acupuncture is one of our specialties, many guests achieve beautiful results through a combination of facial massage, active skincare, herbal therapies, advanced technologies, and holistic treatments.",
            },
            {
              q: "Can you help with acne, pigmentation, rosacea, and sensitive skin?",
              a: "Yes. We regularly work with a wide range of skin concerns including acne, hormonal breakouts, pigmentation, redness, rosacea, dehydration, premature aging, and loss of elasticity.",
            },
            {
              q: "What makes Lilly Kai different from a regular facial?",
              a: "We look beyond the skin. Every treatment considers the connection between stress, digestion, hormones, circulation, sleep, and skin health, allowing us to create more personalized and lasting results.",
            },
            {
              q: "Is cosmetic acupuncture painful?",
              a: "Most people are surprised by how comfortable it is. The needles used for cosmetic acupuncture are extremely fine, and many guests find the treatment deeply relaxing.",
            },
            {
              q: "Can I have a treatment while on holiday?",
              a: "Yes. Many visitors enjoy a single treatment during their stay and leave with a visible glow. If you're staying longer, we can create a personalized treatment plan for your time on Koh Phangan.",
            },
            {
              q: "How do I know which treatment is right for me?",
              a: "You don't need to. Simply book your appointment and our practitioners will guide you toward the most suitable treatment based on your skin, health, and goals on the day of your visit.",
            },
            {
              q: "Do you combine different therapies in one session?",
              a: "Yes. Depending on your needs, your treatment may include cosmetic acupuncture, traditional acupuncture, facial massage, Thai herbal therapies, active skincare, LED therapy, advanced technologies, and wellness practices.",
            },
            {
              q: "Can treatments help with stress and emotional wellbeing as well as skin health?",
              a: "Absolutely. In Chinese Medicine, beauty and wellbeing are deeply connected. Many guests notice improvements not only in their skin, but also in sleep quality, energy levels, mood, and overall balance.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="mb-8 pb-8"
              style={{ borderBottom: "1px solid var(--color-accent)" }}
            >
              <h3
                className="font-heading mb-3"
                style={{ fontSize: "22px", fontWeight: 400, color: "var(--color-dark)" }}
              >
                {item.q}
              </h3>
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "15px",
                  color: "var(--color-text-light)",
                  lineHeight: "1.8",
                }}
              >
                {item.a}
              </p>
              {"a2" in item && (
                <p
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "15px",
                    color: "var(--color-text-light)",
                    lineHeight: "1.8",
                    marginTop: "12px",
                  }}
                >
                  {item.a2}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
