import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import SectionLabel from "@/components/ui/SectionLabel";
import CTABanner from "@/components/ui/CTABanner";
import WingsDecoration from "@/components/ui/WingsDecoration";
import ArticleCard from "@/components/ui/ArticleCard";
import { articles } from "@/lib/articles";
import HomeTestimonials from "@/components/sections/HomeTestimonials";

export const metadata: Metadata = {
  title: pageMetadata.home.title,
  description: pageMetadata.home.description,
  openGraph: pageMetadata.home.openGraph,
};

export default function HomePage() {
  return (
    <>
      {/* ── Section 1: Hero ── */}
      <section className="relative w-full overflow-hidden" style={{ height: "100svh", minHeight: "600px" }}>
        <Image
          src="/images/Bath.png"
          alt="Luxury wellness sanctuary with warm candlelit spa setting, Koh Phangan Thailand"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />

        <div className="absolute inset-0 flex flex-col items-center justify-end text-center pb-20 md:pb-28 px-6">
          <SectionLabel centered light className="mb-6">
            Koh Phangan · Thailand
          </SectionLabel>

          <h1
            className="mb-6"
            style={{
              fontFamily: "var(--font-opensans), sans-serif",
              fontSize: "clamp(32px, 5vw, 58px)",
              fontWeight: 300,
              color: "#F4FFEA",
              maxWidth: "800px",
              textShadow: "0 2px 30px rgba(0,0,0,0.25)",
              lineHeight: "1.2",
            }}
          >
            Where Ancient Wisdom<br />
            Meets Modern Wellness
          </h1>

          <p
            className="mb-10 max-w-xl"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "18px",
              fontWeight: 300,
              color: "rgba(244,255,234,0.82)",
              lineHeight: "1.8",
            }}
          >
            A healing sanctuary for skin, body and soul, blending Acupressure, Chinese Medicine, Thai Herbalism and Bioactive Skincare on the magical island of Koh Phangan.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/book" className="btn-primary">
              Book a Treatment
            </Link>
            <Link href="/about" className="btn-outline">
              Discover Our Story
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div
            className="section-label bounce-slow"
            style={{ color: "rgba(244,255,234,0.5)", fontSize: "9px" }}
          >
            Scroll
          </div>
          <svg
            className="bounce-slow"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(244,255,234,0.5)"
            strokeWidth="1.5"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      {/* ── Section 3: The Vision ── */}
      <section
        className="py-28 px-6 relative overflow-hidden"
        style={{ background: "#EDE8E0" }}
      >
        {/* Paper speckle texture overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.68' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.13'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "300px 300px",
          }}
        />
        {/* Left botanical illustration */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/backgrounds/botanical_left.svg"
          alt=""
          aria-hidden="true"
          className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none select-none hidden md:block"
          style={{ height: "110%", width: "auto", opacity: 0.38 }}
        />
        {/* Right botanical illustration */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/backgrounds/botanical_right.svg"
          alt=""
          aria-hidden="true"
          className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none hidden md:block"
          style={{ height: "110%", width: "auto", opacity: 0.38 }}
        />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <SectionLabel centered className="mb-5">
              Our Philosophy
            </SectionLabel>
            <h2
              className="font-heading mx-auto"
              style={{ fontWeight: 400, maxWidth: "540px", color: "var(--color-dark)" }}
            >
              Come as you are
            </h2>
            <p
              className="mx-auto mt-4"
              style={{ fontFamily: "'Jost', sans-serif", fontSize: "18px", color: "var(--color-text-light)", lineHeight: "1.7" }}
            >
              Heal, rejuvenate and transform from within
            </p>
            <div className="divider" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "More Than a Clinic",
                desc: "Professional treatments rooted in Chinese Medicine and Thai healing, delivered with genuine care and expertise that honours the whole person: body, skin, and spirit.",
              },
              {
                title: "More Than a Spa",
                desc: "Every experience is intentional, designed to restore balance, honour the body, and nourish the spirit through ancient wisdom and modern understanding.",
              },
              {
                title: "More Than a Retreat",
                desc: "Guests leave lighter, healthier, and deeply reconnected to themselves and to nature, carrying the gifts of healing long after they return home.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-10 text-center"
                style={{ background: "rgba(255,255,255,0.82)", border: "1px solid var(--color-accent)", borderRadius: "20px", backdropFilter: "blur(4px)" }}
              >
                <h3
                  className="font-heading mb-4"
                  style={{ fontSize: "26px", fontWeight: 400, color: "var(--color-dark)" }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "15px",
                    color: "var(--color-text-light)",
                    lineHeight: "1.8",
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 4: Featured Treatments ── */}
      <section
        className="py-28 px-6"
        style={{ background: "#F2E7FF" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <SectionLabel centered className="mb-5">
              Signature Treatments
            </SectionLabel>
            <h2
              className="font-heading"
              style={{ fontWeight: 400, color: "var(--color-dark)" }}
            >
              The Art of Rejuvenation
            </h2>
            <div className="divider" />
            <p
              className="mt-4 mx-auto"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "16px",
                color: "var(--color-text-light)",
                maxWidth: "480px",
                lineHeight: "1.75",
              }}
            >
              Each treatment is a carefully designed journey, not simply a service,
              but a wholistic experience for body, skin, and spirit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Personalized Treatments",
                desc: "Holistic healing experiences combining Chinese Medicine, Acupressure, Thai Herbalism, bioactive skincare and advanced technologies, tailored to your unique needs.",
                duration: "90 min",
                from: null,
                price: "3,000 THB",
                href: "/treatments",
                image: "https://images.unsplash.com/photo-1552693673-1bf958298935?w=800&q=80",
                overlay: true,
              },
              {
                title: "Retreats",
                desc: "Immersive journeys of healing and transformation, blending ancient wisdom, skin wellness, movement and meaningful connection in the heart of Koh Phangan.",
                duration: "3–7 days",
                from: "From",
                price: "30,000 THB",
                href: "/retreats",
                image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
                overlay: true,
              },
              {
                title: "Beauty Circles",
                desc: "Intimate gatherings for women seeking beauty, wellbeing and connection through skincare rituals, Chinese Medicine, herbal wisdom and shared experiences.",
                duration: "120 min",
                from: null,
                price: "1,000 THB",
                href: "/circles",
                image: "/images/Beauty Circle.png",
                overlay: false,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col overflow-hidden"
                style={{ background: "var(--color-brand-white)", border: "1px solid var(--color-accent)", borderRadius: "20px" }}
              >
                <div className="relative overflow-hidden" style={{ height: "240px" }}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    loading="lazy"
                  />
                  {item.overlay && <div className="absolute inset-0 card-img-overlay" />}
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <h3
                    className="font-heading mb-3"
                    style={{ fontSize: "24px", fontWeight: 400, color: "var(--color-dark)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="flex-1 mb-5"
                    style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--color-text-light)", lineHeight: "1.8" }}
                  >
                    {item.desc}
                  </p>
                  <div className="flex items-center justify-between pt-5 mt-auto" style={{ borderTop: "1px solid var(--color-accent)" }}>
                    <div>
                      <div className="section-label mb-1" style={{ fontSize: "10px" }}>{item.duration}</div>
                      <div className="flex items-baseline gap-1">
                        {item.from && (
                          <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", color: "var(--color-primary)" }}>
                            {item.from}
                          </span>
                        )}
                        <span className="font-heading" style={{ fontSize: "20px", color: "var(--color-primary)", fontWeight: 400 }}>
                          {item.price}
                        </span>
                      </div>
                    </div>
                    <Link href={item.href} className="btn-outline-dark" style={{ padding: "10px 20px", fontSize: "12px" }}>
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 5: The Founders ── */}
      <section
        className="py-28 px-6"
        style={{ background: "var(--color-brand-white)" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative" style={{ height: "560px" }}>
              <div className="absolute inset-0 overflow-hidden" style={{ borderRadius: "20px" }}>
                <Image
                  src="/images/Treatment Room.png"
                  alt="Ofri Bass, co-founder of Lilly Kai Wellness Center giving a treatment in Koh Phangan Thailand"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                />
              </div>
              <div
                className="absolute -bottom-6 -right-6 p-8 hidden lg:block"
                style={{
                  background: "var(--color-primary)",
                  maxWidth: "260px",
                  borderRadius: "20px",
                }}
              >
                <p
                  className="font-heading italic"
                  style={{ fontSize: "18px", color: "var(--color-dark)", lineHeight: "1.5" }}
                >
                  &ldquo;Two women. Two traditions. One dream.&rdquo;
                </p>
              </div>
            </div>

            {/* Text */}
            <div>
              <SectionLabel className="mb-6">Our Founders</SectionLabel>
              <h2
                className="font-heading mb-6"
                style={{ fontWeight: 400, color: "var(--color-dark)", lineHeight: "1.2" }}
              >
                A Shared Vision
              </h2>
              <div className="divider-left" />
              <p
                className="mt-6 mb-6"
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "16px",
                  color: "var(--color-text)",
                  lineHeight: "1.85",
                }}
              >
                Lilly Kai was born from the meeting of two women, two traditions, and one
                shared dream: to create a healing sanctuary where Chinese Medicine and Thai
                herbal wisdom could live together in harmony, on the magical island of Koh Phangan.
              </p>
              <p
                className="mb-8"
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "16px",
                  color: "var(--color-text-light)",
                  lineHeight: "1.85",
                }}
              >
                <strong style={{ color: "var(--color-dark)", fontWeight: 500 }}>Ofri Bass</strong>, a Chinese Medicine practitioner and skin specialist with over 15 years of clinical experience.{" "}
                <strong style={{ color: "var(--color-dark)", fontWeight: 500 }}>Wan</strong>, a visionary Thai healer whose knowledge of traditional Thai herbal medicine was passed down through generations.
              </p>
              <Link href="/about" className="btn-outline-dark">
                Meet Our Founders →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 6: Philosophy ── */}
      <section
        className="py-28 px-6 relative overflow-hidden"
        style={{ background: "#F5F0FA" }}
      >
        <div className="absolute inset-0 opacity-5 flex items-center justify-center pointer-events-none">
          <WingsDecoration size={600} color="var(--color-secondary)" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <SectionLabel centered className="mb-5">
              Our Healing Philosophy
            </SectionLabel>
            <h2
              className="font-heading mx-auto"
              style={{ fontWeight: 300, color: "var(--color-dark)", maxWidth: "600px" }}
            >
              Chinese Medicine &amp; Thai Herbal Wisdom
            </h2>
            <div
              className="mx-auto mt-4"
              style={{ width: "60px", height: "1px", background: "var(--color-primary)" }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            <div
              className="p-10"
              style={{ background: "white", border: "1px solid var(--color-accent)", borderRadius: "20px" }}
            >
              <h3
                className="font-heading mb-5"
                style={{ fontSize: "30px", fontWeight: 400, color: "var(--color-primary-dark)" }}
              >
                Chinese Medicine Philosophy
              </h3>
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "15px",
                  color: "var(--color-text-light)",
                  lineHeight: "1.85",
                }}
              >
                Health is balance. When energy flows freely through the meridians, the body
                heals naturally. Chinese Medicine treats the root cause, not just the symptoms,
                understanding that every physical manifestation reflects an inner imbalance
                seeking resolution. Through acupressure, herbal medicine, and lifestyle wisdom,
                we support the body&apos;s own intelligence to restore harmony.
              </p>
            </div>

            <div
              className="p-10"
              style={{ background: "white", border: "1px solid var(--color-accent)", borderRadius: "20px" }}
            >
              <h3
                className="font-heading mb-5"
                style={{ fontSize: "30px", fontWeight: 400, color: "var(--color-secondary-dark)" }}
              >
                Thai &amp; Chinese Herbal Medicine
              </h3>
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "15px",
                  color: "var(--color-text-light)",
                  lineHeight: "1.85",
                }}
              >
                Two ancient traditions. One shared philosophy: plants as medicine, nature as
                healer. Thai herbal medicine has been practiced for over 2,000 years, with wisdom
                passed from healer to student through the generations. Combined with Chinese herbal
                protocols, our herbal offerings address the whole body, from skin to hormones to
                the nervous system.
              </p>
            </div>
          </div>

          {/* Philosophy Trinity */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-0">
            <div className="philosophy-circle" style={{ color: "var(--color-primary-dark)", borderColor: "var(--color-primary)" }}>
              Balance
            </div>
            <div className="hidden sm:block" style={{ width: "40px", height: "1px", background: "var(--color-accent)" }} />
            <div className="philosophy-circle" style={{ color: "#A06060", borderColor: "rgba(255,180,180,0.7)" }}>
              Healing
            </div>
            <div className="hidden sm:block" style={{ width: "40px", height: "1px", background: "var(--color-accent)" }} />
            <div className="philosophy-circle" style={{ color: "var(--color-secondary-dark)", borderColor: "var(--color-secondary)" }}>
              Beauty
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 7: Koh Phangan ── */}
      <section className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
        <div className="relative" style={{ minHeight: "500px" }}>
          <Image
            src="https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1000&q=80"
            alt="Koh Phangan tropical jungle and beach, Thailand — home of Lilly Kai Wellness Center"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            loading="lazy"
          />
        </div>
        <div
          className="flex flex-col justify-center p-12 lg:p-20"
          style={{ background: "var(--color-brand-white)" }}
        >
          <SectionLabel className="mb-6">The Setting</SectionLabel>
          <h2
            className="font-heading mb-6"
            style={{ fontWeight: 400, color: "var(--color-dark)", lineHeight: "1.2" }}
          >
            Koh Phangan<br />
            Island of Healing
          </h2>
          <div className="divider-left" />
          <p
            className="mt-6 mb-10"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "16px",
              color: "var(--color-text)",
              lineHeight: "1.85",
            }}
          >
            Known for its ancient temples, waterfall jungles, and a growing community of healers
            and seekers from around the world, Koh Phangan is more than a beautiful island. It is
            a place of genuine transformation. The energy here is palpable. It is here that Lilly Kai
            found its home.
          </p>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Nature" },
              { label: "Community" },
              { label: "Spirit" },
            ].map((item) => (
              <div
                key={item.label}
                className="py-6 px-4 text-center"
                style={{ border: "1px solid var(--color-accent)", borderRadius: "20px" }}
              >
                <p className="section-label" style={{ fontSize: "10px" }}>
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 8: Testimonials ── */}
      <HomeTestimonials />

      {/* ── Journal ── */}
      <section className="py-24 px-6" style={{ background: "#F7FBF5" }}>
        <div className="max-w-6xl mx-auto">
          <SectionLabel centered className="mb-5">Journal</SectionLabel>
          <h2 className="font-heading mb-12 text-center" style={{ fontWeight: 400, color: "var(--color-dark)" }}>
            Notes from the Island
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-14">
            {articles.slice(0, 3).map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link href="/journal" className="btn-outline-dark">Read the Journal</Link>
          </div>
        </div>
      </section>

      {/* ── Section 9: Instagram ── */}
      <section className="py-28 px-6" style={{ background: "#F2E7FF" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <SectionLabel centered className="mb-5">
              Follow Our Journey
            </SectionLabel>
            <h3
              className="font-heading"
              style={{ fontWeight: 400, color: "var(--color-dark)", fontSize: "36px" }}
            >
              @lilly_kai_island
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-10">
            {[
              "/images/Sauna.png",
              "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500&q=80",
              "/images/Shala.png",
              "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=500&q=80",
              "/images/Treatment1.png",
              "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&q=80",
            ].map((src, i) => (
              <div
                key={i}
                className="relative overflow-hidden group cursor-pointer"
                style={{ aspectRatio: "1/1" }}
              >
                <Image
                  src={src}
                  alt={`Lilly Kai Wellness Center Koh Phangan — healing and wellness ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="https://www.instagram.com/lilly_kai_island/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-dark"
            >
              Follow on Instagram
            </a>
          </div>
        </div>
      </section>

      {/* ── Section 10: CTA ── */}
      <CTABanner />
    </>
  );
}
