import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import WingsDecoration from "@/components/ui/WingsDecoration";
import SectionLabel from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: pageMetadata.circles.title,
  description: pageMetadata.circles.description,
  openGraph: pageMetadata.circles.openGraph,
};

const tuesdayIncludes = [
  "Group facial rituals",
  "Chinese Medicine wisdom",
  "Facial massage techniques",
  "Herbal teas",
  "Meditation and breathwork",
  "Conversations about beauty and wellbeing",
];

const thursdayIncludes = [
  "Group treatments",
  "Herbal rituals",
  "Skin wellness education",
  "Meditation and nervous system regulation",
  "Community and meaningful connection",
];

export default function CirclesPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden flex items-end" style={{ height: "82vh", minHeight: "580px" }}>
        <Image
          src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1600&q=85"
          alt="Beauty Circles — intimate women's gatherings at Lilly Kai Wellness Center"
          fill
          className="object-cover"
          priority
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(44,36,32,0.78) 0%, rgba(44,36,32,0.3) 55%, transparent 100%)" }}
        />
        <div className="relative z-10 w-full text-center px-6 pb-24">
          <SectionLabel centered light className="mb-5">
            Koh Phangan · Thailand
          </SectionLabel>
          <h1
            className="font-heading italic mx-auto"
            style={{ fontWeight: 300, color: "#F4FFEA", lineHeight: "1.05", maxWidth: "700px" }}
          >
            Beauty Circles
          </h1>
          <p
            className="mt-5 mx-auto"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "clamp(17px, 2vw, 22px)",
              color: "rgba(244,255,234,0.78)",
              maxWidth: "480px",
              lineHeight: "1.7",
            }}
          >
            Beauty as a way of living
          </p>
        </div>
      </section>

      {/* ── Intro ── */}
      <section
        className="py-28 px-6 relative overflow-hidden"
        style={{ background: "#EDE8E0" }}
      >
        {/* Paper speckle texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.68' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.13'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "300px 300px",
          }}
        />
        {/* Botanical illustrations */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/backgrounds/botanical_left.svg" alt="" aria-hidden="true"
          className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none select-none hidden md:block"
          style={{ height: "110%", width: "auto", opacity: 0.38 }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/backgrounds/botanical_right.svg" alt="" aria-hidden="true"
          className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none hidden md:block"
          style={{ height: "110%", width: "auto", opacity: 0.38 }}
        />

        <div className="max-w-2xl mx-auto relative z-10 text-center">
          <div className="flex justify-center mb-8">
            <WingsDecoration size={92} color="var(--color-secondary)" />
          </div>
          <SectionLabel centered className="mb-6">Our Philosophy</SectionLabel>
          <h2
            className="font-heading mb-8"
            style={{ fontWeight: 300, color: "var(--color-dark)", lineHeight: "1.15" }}
          >
            An intimate gathering<br />for women
          </h2>
          <p
            className="mb-10"
            style={{ fontFamily: "'Jost', sans-serif", fontSize: "18px", color: "var(--color-text)", lineHeight: "1.9" }}
          >
            Our Beauty Circles are intimate gatherings for women seeking beauty, wellbeing and connection.
            A unique blend of group treatments, skincare rituals, Chinese Medicine and heartfelt conversations.
          </p>
          <div
            className="py-8 px-8 mb-10"
            style={{ borderTop: "1px solid rgba(139,120,90,0.25)", borderBottom: "1px solid rgba(139,120,90,0.25)" }}
          >
            <p
              className="font-heading italic"
              style={{ fontSize: "clamp(22px, 3vw, 30px)", fontWeight: 300, color: "var(--color-primary-dark)", lineHeight: "1.6" }}
            >
              &ldquo;Because beauty is not only<br />what we see in the mirror.&rdquo;
            </p>
          </div>
          <p
            style={{ fontFamily: "'Jost', sans-serif", fontSize: "17px", color: "var(--color-text-light)", lineHeight: "2" }}
          >
            It is how we care for ourselves.
          </p>
        </div>
      </section>

      {/* ── Circle Cards ── */}
      <section className="py-24 px-6" style={{ background: "var(--color-brand-white)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <SectionLabel centered className="mb-5">Our Gatherings</SectionLabel>
            <h2 className="font-heading" style={{ fontWeight: 300, color: "var(--color-dark)" }}>
              Join a Circle
            </h2>
            <div className="divider" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Tuesday Morning */}
            <div
              className="overflow-hidden flex flex-col"
              style={{ borderRadius: "24px", border: "1px solid var(--color-accent)" }}
            >
              <div className="relative flex-shrink-0" style={{ height: "300px" }}>
                <Image
                  src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80"
                  alt="Tuesday Morning Beauty Circle"
                  fill
                  className="object-cover"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(44,36,32,0.65) 0%, rgba(44,36,32,0.1) 60%, transparent 100%)" }}
                />
                <div className="absolute bottom-0 left-0 p-8">
                  <div
                    className="section-label mb-2"
                    style={{ color: "rgba(244,255,234,0.75)", fontSize: "11px" }}
                  >
                    Every Tuesday · 10:00
                  </div>
                  <h3
                    className="font-heading"
                    style={{ fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 400, color: "#F4FFEA" }}
                  >
                    Tuesday Morning Circle
                  </h3>
                </div>
              </div>
              <div className="p-8 lg:p-10 flex flex-col flex-1" style={{ background: "white" }}>
                <p
                  className="font-heading italic mb-5"
                  style={{ fontSize: "18px", fontWeight: 300, color: "var(--color-primary-dark)", lineHeight: "1.5" }}
                >
                  A gentle and nourishing start to the week.
                </p>
                <div className="flex items-center gap-3 mb-6">
                  <span
                    className="inline-flex items-center gap-2 px-4 py-2"
                    style={{
                      background: "#F7FBF5",
                      border: "1px solid var(--color-accent)",
                      borderRadius: "50px",
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "var(--color-primary-dark)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    120 min
                  </span>
                  <span
                    className="inline-flex items-center gap-2 px-4 py-2"
                    style={{
                      background: "#F7FBF5",
                      border: "1px solid var(--color-accent)",
                      borderRadius: "50px",
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "var(--color-primary-dark)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    1,000 THB
                  </span>
                </div>
                <p className="section-label mb-5">Two hours of:</p>
                <ul className="space-y-3 mb-8">
                  {tuesdayIncludes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3"
                      style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--color-text)", lineHeight: "1.6" }}
                    >
                      <span style={{ color: "var(--color-primary)", flexShrink: 0, marginTop: "2px" }}>—</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                  <Link href="/book" className="btn-primary" style={{ flex: 1, textAlign: "center" }}>
                    Book Tuesday Circle
                  </Link>
                  <a
                    href="https://wa.me/message/LILLYKAIPHANGAN"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-dark"
                    style={{ flex: 1, textAlign: "center" }}
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Thursday Evening */}
            <div
              className="overflow-hidden flex flex-col"
              style={{ borderRadius: "24px", border: "1px solid var(--color-accent)" }}
            >
              <div className="relative flex-shrink-0" style={{ height: "300px" }}>
                <Image
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80"
                  alt="Thursday Evening Beauty Circle"
                  fill
                  className="object-cover"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(44,36,32,0.65) 0%, rgba(44,36,32,0.1) 60%, transparent 100%)" }}
                />
                <div className="absolute bottom-0 left-0 p-8">
                  <div
                    className="section-label mb-2"
                    style={{ color: "rgba(244,255,234,0.75)", fontSize: "11px" }}
                  >
                    Every Thursday · 18:00
                  </div>
                  <h3
                    className="font-heading"
                    style={{ fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 400, color: "#F4FFEA" }}
                  >
                    Thursday Evening Circle
                  </h3>
                </div>
              </div>
              <div className="p-8 lg:p-10 flex flex-col flex-1" style={{ background: "white" }}>
                <p
                  className="font-heading italic mb-5"
                  style={{ fontSize: "18px", fontWeight: 300, color: "var(--color-primary-dark)", lineHeight: "1.5" }}
                >
                  A relaxing and inspiring evening circle.
                </p>
                <div className="flex items-center gap-3 mb-6">
                  <span
                    className="inline-flex items-center gap-2 px-4 py-2"
                    style={{
                      background: "#F7FBF5",
                      border: "1px solid var(--color-accent)",
                      borderRadius: "50px",
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "var(--color-primary-dark)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    120 min
                  </span>
                  <span
                    className="inline-flex items-center gap-2 px-4 py-2"
                    style={{
                      background: "#F7FBF5",
                      border: "1px solid var(--color-accent)",
                      borderRadius: "50px",
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "var(--color-primary-dark)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    1,000 THB
                  </span>
                </div>
                <p className="section-label mb-5">Two hours of:</p>
                <ul className="space-y-3 mb-8">
                  {thursdayIncludes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3"
                      style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--color-text)", lineHeight: "1.6" }}
                    >
                      <span style={{ color: "var(--color-primary)", flexShrink: 0, marginTop: "2px" }}>—</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                  <Link href="/book" className="btn-primary" style={{ flex: 1, textAlign: "center" }}>
                    Book Thursday Circle
                  </Link>
                  <a
                    href="https://wa.me/message/LILLYKAIPHANGAN"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-dark"
                    style={{ flex: 1, textAlign: "center" }}
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Closing Philosophy ── */}
      <section className="py-28 px-6" style={{ background: "#F5F0FA" }}>
        <div className="max-w-xl mx-auto text-center">
          <div className="flex justify-center mb-10">
            <WingsDecoration size={92} color="var(--color-secondary)" />
          </div>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "15px",
              color: "var(--color-text-light)",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              marginBottom: "28px",
            }}
          >
            Each Beauty Circle is different.<br />But they all share one intention:
          </p>
          <h2
            className="font-heading italic mb-12"
            style={{
              fontWeight: 300,
              color: "var(--color-dark)",
              lineHeight: "1.3",
              fontSize: "clamp(32px, 4.5vw, 52px)",
            }}
          >
            To help women slow down.
          </h2>
          <div
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "18px",
              color: "var(--color-text-light)",
              lineHeight: "2.4",
            }}
          >
            <p>Reconnect with themselves.</p>
            <p>And discover that true beauty is nurtured from within.</p>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 text-center" style={{ background: "var(--color-brand-white)" }}>
        <div className="max-w-xl mx-auto">
          <SectionLabel centered className="mb-5">Reserve Your Place</SectionLabel>
          <h2
            className="font-heading mb-4"
            style={{ fontWeight: 300, color: "var(--color-dark)", fontSize: "clamp(32px, 4vw, 48px)" }}
          >
            Join the Circle
          </h2>
          <p
            className="mb-10"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "17px",
              color: "var(--color-text-light)",
              lineHeight: "1.85",
            }}
          >
            Spaces are limited to preserve the intimacy of each gathering.<br />
            Book your place or reach out with any questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book" className="btn-primary">
              Book Now
            </Link>
            <a
              href="https://wa.me/message/LILLYKAIPHANGAN"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-dark"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
