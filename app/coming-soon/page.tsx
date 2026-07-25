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
  );
}
