import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/ui/PageHero";
import SectionLabel from "@/components/ui/SectionLabel";
import CTABanner from "@/components/ui/CTABanner";
import LotusDecoration from "@/components/ui/LotusDecoration";
import FounderCard from "@/components/ui/FounderCard";

export const metadata: Metadata = {
  title: pageMetadata.about.title,
  description: pageMetadata.about.description,
  openGraph: pageMetadata.about.openGraph,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=1600&q=85"
        imageAlt="Lilly Kai Wellness Center healing space with warm golden light, Koh Phangan Thailand"
        label="About Lilly Kai"
        title="Our Story"
        subtitle="Two women. Two traditions. One dream."
        height="75vh"
      />

      {/* ── Mission ── */}
      <section
        className="py-24 px-6"
        style={{ background: "var(--color-dark)" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <LotusDecoration size={44} color="var(--color-primary)" className="mx-auto mb-8" />
          <p
            className="font-heading italic"
            style={{
              fontSize: "clamp(22px, 3vw, 34px)",
              fontWeight: 300,
              color: "rgba(253,250,246,0.9)",
              lineHeight: "1.65",
              letterSpacing: "0.01em",
            }}
          >
            Lilly Kai Wellness Center is more than a clinic. More than a spa. More than a retreat.
            It is a sanctuary created with love, respect, and deep gratitude for Thailand — a bridge
            between cultures where ancient wisdom meets modern wellness.
          </p>
          <div
            className="mx-auto mt-8"
            style={{ width: "60px", height: "1px", background: "var(--color-primary)" }}
          />
        </div>
      </section>

      {/* ── Founders ── */}
      <section className="py-28 px-6" style={{ background: "var(--color-brand-white)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <SectionLabel centered className="mb-5">The Founders</SectionLabel>
            <h2 className="font-heading" style={{ fontWeight: 400, color: "var(--color-dark)" }}>
              The Women Behind Lilly Kai
            </h2>
            <div className="divider" />
          </div>

          <div className="flex flex-col gap-12">
            <FounderCard
              name="Ofri Bass"
              title="Chinese Medicine Practitioner & Co-Founder"
              image="https://images.unsplash.com/photo-1559599101-f09722fb4948?w=900&q=80"
              imageAlt="Ofri Bass, Chinese Medicine Practitioner and co-founder of Lilly Kai Wellness Center Koh Phangan"
              quote="I believe that the skin is a mirror of our inner world. When we heal from within, beauty follows naturally."
              bio="For over 15 years, Ofri has dedicated her life to the intersection of Chinese Medicine, cosmetic acupuncture, and skin healing. Her journey began at age 24 when she suffered from pigmentation and redness following aggressive treatments that weren't right for her skin. That personal experience led her deep into Chinese Medicine, cosmetic acupuncture, medicinal herbs, and the development of a method that treats the body and skin as a whole. Today, Ofri is the founder of multiple clinics, a skincare e-commerce brand, and an academy for Cosmetic Acupuncture and Asian Herbal Medicine — and now, Lilly Kai Wellness Center in Koh Phangan. Her approach is rooted in a simple truth: the body knows how to heal, when we give it the right support."
            />

            <FounderCard
              name="Wan"
              title="Thai Healing Practitioner & Co-Founder"
              image="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&q=80"
              imageAlt="Wan, Thai Healing Practitioner and co-founder of Lilly Kai Wellness Center Koh Phangan"
              quote="The herbs my grandmother taught me to find in the forest — those same plants now heal our guests. That continuity is sacred to me."
              bio="A visionary Thai businesswoman, deeply connected to her culture and community. As a child, Wan walked through nature with her grandmother, collecting medicinal herbs and learning healing wisdom passed down through generations — planting a lifelong love for Thai herbal medicine and natural healing. Her vision for Lilly Kai is rooted in deep respect for Thai healing traditions and a genuine desire to share them with the world — not as a tourist attraction, but as a living practice of care, reverence, and transformation. Wan brings the heart of Thailand to everything she creates."
              reversed
            />
          </div>

          <div
            className="mt-16 py-12 text-center"
            style={{ borderTop: "1px solid var(--color-accent)", borderBottom: "1px solid var(--color-accent)" }}
          >
            <p
              className="font-heading italic"
              style={{
                fontSize: "clamp(22px, 3vw, 32px)",
                fontWeight: 300,
                color: "var(--color-primary-dark)",
                lineHeight: "1.6",
              }}
            >
              &ldquo;Two women. Two traditions. One dream — to create a healing sanctuary in Koh Phangan.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* ── What We've Built ── */}
      <section className="py-28 px-6" style={{ background: "#F5EFE6" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <SectionLabel centered className="mb-5">Our Ecosystem</SectionLabel>
            <h2 className="font-heading" style={{ fontWeight: 400, color: "var(--color-dark)" }}>
              What We&apos;ve Built Together
            </h2>
            <div className="divider" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🏥", title: "Network of Clinics", desc: "Multiple professional Chinese Medicine clinics serving thousands of patients across Israel and Asia." },
              { icon: "🎓", title: "Cosmetic Acupuncture Academy", desc: "Training the next generation of cosmetic acupuncture and Asian herbal medicine practitioners." },
              { icon: "🌿", title: "Lilly Kai Skincare Brand", desc: "A curated line of skincare products rooted in Chinese and Thai herbal medicine traditions." },
              { icon: "🌺", title: "Koh Phangan Wellness Center", desc: "Our most cherished creation — a healing sanctuary where traditions meet and guests transform." },
            ].map((item) => (
              <div
                key={item.title}
                className="p-8 text-center"
                style={{ background: "var(--color-brand-white)", border: "1px solid var(--color-accent)" }}
              >
                <div className="text-4xl mb-5">{item.icon}</div>
                <h3
                  className="font-heading mb-3"
                  style={{ fontSize: "22px", fontWeight: 400, color: "var(--color-dark)" }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "14px",
                    color: "var(--color-text-light)",
                    lineHeight: "1.75",
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Philosophy ── */}
      <section className="py-28 px-6 relative overflow-hidden" style={{ background: "var(--color-dark)" }}>
        <div className="absolute inset-0 opacity-5 flex items-center justify-center pointer-events-none">
          <LotusDecoration size={500} color="var(--color-primary)" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <SectionLabel centered light className="mb-5">Healing Philosophy</SectionLabel>
            <h2 className="font-heading" style={{ fontWeight: 300, color: "#FDFAF6" }}>
              Two Traditions. One Heart.
            </h2>
            <div className="mx-auto mt-4" style={{ width: "60px", height: "1px", background: "var(--color-primary)" }} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
            <div className="p-10" style={{ border: "1px solid rgba(232,213,183,0.15)" }}>
              <h3 className="font-heading mb-4" style={{ fontSize: "28px", fontWeight: 400, color: "var(--color-primary)" }}>
                Chinese Medicine
              </h3>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "rgba(253,250,246,0.65)", lineHeight: "1.85" }}>
                In Chinese Medicine, health is not the absence of disease — it is the presence of vitality, balance, and the free flow of qi (life energy) through the body. When energy stagnates or becomes imbalanced, symptoms arise. Our practitioners work to understand the unique pattern of imbalance in each person, addressing the root cause through acupuncture, herbal medicine, and personalised guidance. The skin, in Chinese Medicine, is directly connected to the organs and the emotions — making it a window into the deeper health of the whole being.
              </p>
            </div>
            <div className="p-10" style={{ border: "1px solid rgba(232,213,183,0.15)" }}>
              <h3 className="font-heading mb-4" style={{ fontSize: "28px", fontWeight: 400, color: "var(--color-secondary)" }}>
                Thai Herbal Wisdom
              </h3>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "rgba(253,250,246,0.65)", lineHeight: "1.85" }}>
                Thai traditional medicine is one of the world&apos;s oldest healing systems — deeply intertwined with Buddhist philosophy, Ayurvedic influences, and a profound knowledge of local plants and herbs. At Lilly Kai, Thai healing is not a service — it is a living practice. Our Thai herbal baths, herbal compresses, and botanical rituals honour the intelligence of the plant kingdom and the generations of healers who preserved this wisdom. Every herb we use is carefully selected for its healing properties, sourced responsibly, and prepared with intention.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-0">
            <div className="philosophy-circle" style={{ color: "var(--color-primary)", borderColor: "rgba(196,168,130,0.4)" }}>Balance</div>
            <div className="hidden sm:block" style={{ width: "40px", height: "1px", background: "rgba(196,168,130,0.3)" }} />
            <div className="philosophy-circle" style={{ color: "var(--color-lotus)", borderColor: "rgba(232,196,196,0.4)" }}>Healing</div>
            <div className="hidden sm:block" style={{ width: "40px", height: "1px", background: "rgba(196,168,130,0.3)" }} />
            <div className="philosophy-circle" style={{ color: "var(--color-secondary)", borderColor: "rgba(122,158,142,0.4)" }}>Beauty</div>
          </div>
        </div>
      </section>

      {/* ── Honouring Thai Culture ── */}
      <section className="py-28 px-6" style={{ background: "var(--color-brand-white)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative" style={{ height: "520px" }}>
              <Image
                src="https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=900&q=80"
                alt="Thai medicinal herbs and botanicals used in traditional healing at Lilly Kai Wellness Center Koh Phangan"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
            </div>
            <div>
              <SectionLabel className="mb-6">Cultural Reverence</SectionLabel>
              <h2 className="font-heading mb-6" style={{ fontWeight: 400, color: "var(--color-dark)", lineHeight: "1.2" }}>
                Honouring Thai Healing Culture
              </h2>
              <div className="divider-left" />
              <p className="mt-6 mb-8" style={{ fontFamily: "'Jost', sans-serif", fontSize: "16px", color: "var(--color-text)", lineHeight: "1.85" }}>
                Lilly Kai exists because of Thailand — because of the herbs that grow in its forests,
                the wisdom carried by its healers, and the spirit of generosity woven into its culture.
                We hold this with deep gratitude and reverence. Everything we do is in service of
                honouring these traditions with integrity, care, and love.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: "🌿", label: "Herbal Medicine" },
                  { icon: "🙏", label: "Massage & Bodywork" },
                  { icon: "🌺", label: "Community & Spirit" },
                ].map((item) => (
                  <div key={item.label} className="py-6 px-3 text-center" style={{ border: "1px solid var(--color-accent)" }}>
                    <div className="text-3xl mb-2">{item.icon}</div>
                    <p className="section-label" style={{ fontSize: "9px" }}>{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Vision ── */}
      <section className="py-28 px-6" style={{ background: "#F5EFE6" }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <SectionLabel centered className="mb-5">The Vision</SectionLabel>
            <h2 className="font-heading" style={{ fontWeight: 400, color: "var(--color-dark)" }}>
              What We Stand For
            </h2>
            <div className="divider" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Our Mission",
                content: "To offer the highest quality of traditional healing in a sanctuary setting — where every guest feels seen, honoured, and deeply cared for. To bridge Eastern healing traditions with the modern world, without losing what makes them sacred.",
              },
              {
                title: "Our Promise",
                content: "We promise to treat every person who walks through our doors as an individual — never with a one-size-fits-all approach. We promise honesty, expertise, and genuine care. We promise to hold the sacred nature of healing with the respect it deserves.",
              },
              {
                title: "Our Invitation",
                content: "Come as you are. Leave as a truer version of yourself. Lilly Kai is an open door — for those seeking healing, beauty, retreat, or simply a moment of stillness in a busy world. You are welcome here.",
              },
            ].map((item) => (
              <div key={item.title} className="p-8" style={{ background: "var(--color-brand-white)", border: "1px solid var(--color-accent)" }}>
                <h3 className="font-heading mb-4" style={{ fontSize: "26px", fontWeight: 400, color: "var(--color-primary-dark)" }}>
                  {item.title}
                </h3>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--color-text)", lineHeight: "1.8" }}>
                  {item.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ for SEO */}
      <section className="py-20 px-6" style={{ background: "var(--color-brand-white)" }}>
        <div className="max-w-3xl mx-auto">
          <SectionLabel className="mb-8">Common Questions</SectionLabel>
          <h2 className="font-heading mb-10" style={{ fontWeight: 400, color: "var(--color-dark)", fontSize: "32px" }}>
            Questions About Lilly Kai
          </h2>
          {[
            {
              q: "What makes Lilly Kai different from other wellness centers on Koh Phangan?",
              a: "Lilly Kai is the only center on Koh Phangan that combines professional Chinese Medicine — including cosmetic acupuncture — with authentic Thai herbal healing traditions. Our practitioners are highly trained specialists, not generalists. Every treatment is designed with deep intentionality and rooted in genuine healing philosophy.",
            },
            {
              q: "What is cosmetic acupuncture and how does it work?",
              a: "Cosmetic acupuncture is a natural, non-invasive approach to skin health and anti-aging that uses fine acupuncture needles to stimulate collagen production, improve circulation, tone facial muscles, and address the internal imbalances that manifest on the skin. Unlike filler or Botox, it works with the body's natural healing intelligence to produce lasting results.",
            },
            {
              q: "How do I book a treatment at Lilly Kai?",
              a: "You can book directly through our website booking page, or reach us instantly via WhatsApp. We confirm all appointments within 2 hours and will guide you through the process personally.",
            },
            {
              q: "Do I need to be experienced with alternative medicine to visit Lilly Kai?",
              a: "Not at all. Many of our guests are experiencing Chinese Medicine or Thai herbal healing for the first time. Our practitioners take the time to explain everything, listen to your needs, and craft an experience that feels completely accessible and deeply nourishing — wherever you are on your wellness journey.",
            },
          ].map((item, i) => (
            <div key={i} className="mb-8 pb-8" style={{ borderBottom: "1px solid var(--color-accent)" }}>
              <h3 className="font-heading mb-3" style={{ fontSize: "22px", fontWeight: 400, color: "var(--color-dark)" }}>
                {item.q}
              </h3>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--color-text-light)", lineHeight: "1.8" }}>
                {item.a}
              </p>
            </div>
          ))}
          <Link href="/book" className="btn-primary">
            Book Your First Treatment
          </Link>
        </div>
      </section>

      <CTABanner
        title="Ready to Begin?"
        subtitle="Your healing journey is waiting. Take the first step."
        primaryLabel="Book a Treatment"
        secondaryLabel="Ask a Question"
        secondaryHref="https://wa.me/message/LILLYKAIPHANGAN"
      />
    </>
  );
}
