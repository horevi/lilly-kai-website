import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import SectionLabel from "@/components/ui/SectionLabel";
import LotusDecoration from "@/components/ui/LotusDecoration";
import ShopEmailCapture from "@/components/sections/ShopEmailCapture";

export const metadata: Metadata = {
  title: pageMetadata.shop.title,
  description: pageMetadata.shop.description,
  openGraph: pageMetadata.shop.openGraph,
};

const upcomingProducts = [
  {
    icon: "🌸",
    name: "Lilly Kai Skincare Collection",
    desc: "Face oils, herbal serums, and botanical treatments — formulated with Chinese and Thai medicinal plants.",
  },
  {
    icon: "🌿",
    name: "Thai & Chinese Herbal Remedies",
    desc: "Handcrafted herbal formulas for sleep, stress, immunity, hormonal balance, and skin health.",
  },
  {
    icon: "🛁",
    name: "Herbal Bath Kits",
    desc: "Bring the Lilly Kai healing bath ritual home. Sustainably sourced Thai herbs, packaged with care.",
  },
  {
    icon: "🎁",
    name: "Wellness Gift Sets",
    desc: "Curated collections for gifting — combining skincare, herbal remedies, and healing rituals.",
  },
];

export default function ShopPage() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center py-28 px-6"
      style={{ background: "var(--color-brand-white)" }}
    >
      {/* Top decoration */}
      <div className="pt-16">
        <LotusDecoration size={56} color="var(--color-primary)" className="mx-auto mb-8 opacity-60" />
      </div>

      <SectionLabel centered className="mb-6">
        Coming Soon
      </SectionLabel>

      <h1
        className="font-heading text-center mb-6 max-w-2xl"
        style={{ fontWeight: 300, color: "var(--color-dark)", lineHeight: "1.1" }}
      >
        The Lilly Kai Shop
      </h1>

      <div className="divider mb-8" />

      <p
        className="text-center mb-4 max-w-xl"
        style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: "18px",
          color: "var(--color-text)",
          lineHeight: "1.85",
        }}
      >
        Handcrafted herbal skincare, healing products, and wellness essentials —
        made in Thailand, delivered worldwide.
      </p>

      <p
        className="text-center mb-16 max-w-lg"
        style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: "15px",
          color: "var(--color-text-light)",
          lineHeight: "1.75",
        }}
      >
        Currently available in our Koh Phangan center. International shipping coming soon.
        Enter your email below to be the first to know.
      </p>

      {/* Upcoming products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl w-full mb-16">
        {upcomingProducts.map((p) => (
          <div
            key={p.name}
            className="p-7 text-center"
            style={{ border: "1px solid var(--color-accent)", background: "#F5EFE6" }}
          >
            <div className="text-4xl mb-4">{p.icon}</div>
            <h3
              className="font-heading mb-3"
              style={{ fontSize: "20px", fontWeight: 400, color: "var(--color-dark)" }}
            >
              {p.name}
            </h3>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "13px",
                color: "var(--color-text-light)",
                lineHeight: "1.7",
              }}
            >
              {p.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Email capture */}
      <div className="w-full max-w-md">
        <p className="section-label text-center mb-4">Be first to know when we launch</p>
        <ShopEmailCapture />
      </div>

      {/* Lotus decoration bottom */}
      <div className="mt-24 opacity-10">
        <LotusDecoration size={120} color="var(--color-primary)" />
      </div>
    </div>
  );
}
