import type { Metadata } from "next";
import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";
import LotusDecoration from "@/components/ui/LotusDecoration";

export const metadata: Metadata = {
  title: { absolute: "Lilly Kai Wellness Center | Opening Soon in Koh Phangan" },
  description:
    "A new healing sanctuary is coming to Koh Phangan — Chinese medicine, Thai herbal tradition, cosmetic acupuncture, and restorative retreats. Opening soon.",
  openGraph: {
    title: "Lilly Kai Wellness Center | Opening Soon",
    description:
      "A new healing sanctuary is coming to Koh Phangan. Ancient wisdom, modern wellness.",
  },
};

export default function ComingSoonPage() {
  return (
    <>
    <section
      className="relative w-full overflow-hidden flex flex-col items-center justify-center text-center"
      style={{ height: "100svh", minHeight: "640px" }}
    >
      <Image
        src="/images/Shala.png"
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(20,15,10,0.35) 0%, rgba(20,15,10,0.55) 55%, rgba(20,15,10,0.78) 100%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-6 max-w-2xl mx-auto">
        <Image
          src="/Logo/LK_LOGO_WHITE.png"
          alt="Lilly Kai"
          width={110}
          height={110}
          className="mb-8 opacity-95"
          priority
        />

        <SectionLabel centered light className="mb-6">
          Opening Soon · Koh Phangan
        </SectionLabel>

        <h1
          className="mb-6"
          style={{
            fontFamily: "var(--font-opensans), sans-serif",
            fontSize: "clamp(34px, 6vw, 62px)",
            fontWeight: 300,
            color: "#F4FFEA",
            textShadow: "0 2px 30px rgba(0,0,0,0.3)",
            lineHeight: 1.25,
          }}
        >
          A Sanctuary Is Being Born
        </h1>

        <p
          className="mb-10"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "18px",
            fontWeight: 300,
            color: "rgba(244,255,234,0.85)",
            lineHeight: 1.9,
            maxWidth: "560px",
          }}
        >
          A healing sanctuary rooted in Chinese medicine and Thai herbal tradition —
          cosmetic acupuncture, herbal baths, and restorative retreats, arriving soon
          to the island of Koh Phangan.
        </p>

        <LotusDecoration size={40} color="rgba(244,255,234,0.75)" />

        <p
          className="mt-8"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "12px",
            fontWeight: 500,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "rgba(244,255,234,0.55)",
          }}
        >
          Healing With Respect · Beauty With Meaning · Wellness With Heart
        </p>
      </div>
    </section>

    {/* ── About / Founder ── */}
    <section className="py-24 px-6" style={{ background: "var(--color-brand-white)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel centered className="mb-5">About Lilly Kai</SectionLabel>
          <h2 className="font-heading" style={{ fontWeight: 300, fontSize: "clamp(26px, 3.5vw, 42px)", color: "var(--color-dark)" }}>
            A Sanctuary Rooted in Thai Healing Tradition
          </h2>
          <div className="mx-auto mt-4" style={{ width: "60px", height: "1px", background: "var(--color-primary)" }} />
        </div>

        <p
          className="max-w-2xl mx-auto text-center mb-16"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "16px",
            fontWeight: 300,
            color: "var(--color-text)",
            lineHeight: 1.9,
          }}
        >
          Lilly Kai Wellness Center is more than a spa. It is a sanctuary created with
          love, respect, and deep gratitude for Thailand, honouring the healing wisdom
          passed down through generations on this island.
        </p>

        <div
          className="relative overflow-hidden"
          style={{
            borderRadius: "24px",
            backgroundImage: "url('/backgrounds/integrative_skincare_shape.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            minHeight: "560px",
          }}
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2">
            {/* Left: portrait */}
            <div className="relative hidden lg:block">
              <div
                className="absolute"
                style={{
                  top: "48px",
                  bottom: "48px",
                  left: "32px",
                  right: "32px",
                  borderRadius: "20px",
                  overflow: "hidden",
                  zIndex: 1,
                }}
              >
                <Image
                  src="/images/wan.png"
                  alt="Waraporn S., Head of Lilly Kai Wellness Center"
                  fill
                  className="object-cover"
                  sizes="calc(50vw - 128px)"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Mobile portrait */}
            <div className="relative lg:hidden" style={{ height: "360px" }}>
              <Image
                src="/images/wan.png"
                alt="Waraporn S., Head of Lilly Kai Wellness Center"
                fill
                className="object-cover"
                sizes="100vw"
                loading="lazy"
              />
            </div>

            {/* Right: text */}
            <div className="flex flex-col justify-center p-10 lg:p-14">
              <h3
                className="font-heading italic mb-8"
                style={{
                  fontSize: "clamp(28px, 3.5vw, 44px)",
                  fontWeight: 300,
                  color: "var(--color-dark)",
                  lineHeight: "1.2",
                }}
              >
                Waraporn S.<br />Head of Lilly Kai
              </h3>

              <p
                className="font-heading italic mb-6"
                style={{
                  fontSize: "17px",
                  fontWeight: 400,
                  color: "var(--color-primary-dark)",
                  lineHeight: "1.65",
                  borderLeft: "2px solid var(--color-primary)",
                  paddingLeft: "16px",
                }}
              >
                &ldquo;The herbs my grandmother taught me to find in the forest. Those
                same plants now heal our guests. That continuity is sacred to me.&rdquo;
              </p>

              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "15px",
                  color: "var(--color-text)",
                  lineHeight: "1.85",
                }}
              >
                A visionary Thai businesswoman, deeply connected to her culture and
                community. As a child, Wan walked through nature with her grandmother,
                collecting medicinal herbs and learning healing wisdom passed down
                through generations, planting a lifelong love for Thai herbal medicine
                and natural healing. Her vision for Lilly Kai is rooted in deep respect
                for Thai healing traditions and a genuine desire to share them with the
                world, not as a tourist attraction, but as a living practice of care,
                reverence, and transformation. Wan brings the heart of Thailand to
                everything she creates.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <LotusDecoration size={32} color="var(--color-primary)" />
        </div>
      </div>
    </section>
    </>
  );
}
