"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { treatments } from "@/lib/treatments";
import TreatmentCard from "@/components/ui/TreatmentCard";
import SectionLabel from "@/components/ui/SectionLabel";

type Tab = "all" | "skin" | "tcm" | "wellness";

const tabs: { key: Tab; label: string }[] = [
  { key: "all", label: "All Treatments" },
  { key: "skin", label: "Skin & Facial" },
  { key: "tcm", label: "Chinese Medicine" },
  { key: "wellness", label: "Wellness" },
];

export default function TreatmentsFilter() {
  const [active, setActive] = useState<Tab>("all");

  const filtered = active === "all" ? treatments : treatments.filter((t) => t.category === active);

  return (
    <>
      {/* Sticky filter tabs */}
      <div
        className="sticky top-20 z-30 px-6 py-4"
        style={{
          background: "rgba(253,250,246,0.96)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid var(--color-accent)",
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 md:gap-6 justify-center">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActive(tab.key)}
              className="transition-all duration-300 pb-1"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: active === tab.key ? "var(--color-primary)" : "var(--color-text-light)",
                background: "none",
                border: "none",
                borderBottom: active === tab.key ? "2px solid var(--color-primary)" : "2px solid transparent",
                cursor: "pointer",
                paddingBottom: "4px",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Treatment grid */}
      <section className="py-20 px-6" style={{ background: "var(--color-brand-white)" }}>
        <div className="max-w-6xl mx-auto">
          {active === "all" ? (
            <>
              {/* Skin & Facial */}
              <div className="mb-20">
                <div className="flex items-center gap-6 mb-10">
                  <SectionLabel>Skin & Facial</SectionLabel>
                  <div className="flex-1" style={{ height: "1px", background: "var(--color-accent)" }} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {treatments.filter((t) => t.category === "skin").map((t) => (
                    <TreatmentCard key={t.id} treatment={t} />
                  ))}
                </div>
              </div>

              {/* TCM */}
              <div className="mb-20">
                <div className="flex items-center gap-6 mb-10">
                  <SectionLabel>Chinese Medicine</SectionLabel>
                  <div className="flex-1" style={{ height: "1px", background: "var(--color-accent)" }} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {treatments.filter((t) => t.category === "tcm").map((t) => (
                    <TreatmentCard key={t.id} treatment={t} />
                  ))}
                </div>
              </div>

              {/* Wellness */}
              <div>
                <div className="flex items-center gap-6 mb-10">
                  <SectionLabel>Wellness</SectionLabel>
                  <div className="flex-1" style={{ height: "1px", background: "var(--color-accent)" }} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {treatments.filter((t) => t.category === "wellness").map((t) => (
                    <TreatmentCard key={t.id} treatment={t} />
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((t) => (
                <TreatmentCard key={t.id} treatment={t} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured: Thai Herbal Healing Bath */}
      <section className="py-28 px-6" style={{ background: "#F5EFE6" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden" style={{ border: "1px solid var(--color-accent)" }}>
            <div className="relative" style={{ minHeight: "480px" }}>
              <Image
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900&q=80"
                alt="Thai Herbal Healing Bath ceremony at Lilly Kai Wellness Center, Koh Phangan Thailand"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to right, transparent 50%, rgba(245,239,230,0.2))" }}
              />
            </div>
            <div className="p-12 lg:p-16 flex flex-col justify-center" style={{ background: "var(--color-brand-white)" }}>
              <SectionLabel className="mb-5">Signature Ritual</SectionLabel>
              <h2 className="font-heading mb-5" style={{ fontWeight: 400, color: "var(--color-dark)", fontSize: "clamp(28px, 3.5vw, 40px)" }}>
                Thai Herbal Healing Bath
              </h2>
              <p
                className="font-heading italic mb-6"
                style={{ fontSize: "20px", fontWeight: 300, color: "var(--color-primary-dark)" }}
              >
                &ldquo;A ceremony of purification, relaxation, and renewal.&rdquo;
              </p>
              <p className="mb-8" style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--color-text)", lineHeight: "1.85" }}>
                Drawing on centuries of Thai herbal wisdom, this sacred bath ritual uses hand-selected
                medicinal plants to create a healing immersion unlike any other. The warm, herb-infused
                water opens pores, relaxes muscles, and allows the healing properties of the plants to
                be absorbed deeply. This is not simply a bath — it is a ceremony.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: "🧠", label: "Nervous System Relaxation" },
                  { icon: "💧", label: "Improved Circulation" },
                  { icon: "✨", label: "Deep Skin Nourishment" },
                  { icon: "🌸", label: "Inner Balance & Renewal" },
                ].map((b) => (
                  <div key={b.label} className="flex items-start gap-3">
                    <span className="text-xl flex-shrink-0">{b.icon}</span>
                    <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--color-text-light)", lineHeight: "1.5" }}>
                      {b.label}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-6">
                <div>
                  <div className="section-label mb-1" style={{ fontSize: "10px" }}>From</div>
                  <div className="font-heading" style={{ fontSize: "28px", color: "var(--color-primary)", fontWeight: 400 }}>
                    3,500 THB
                  </div>
                </div>
                <Link href="/book" className="btn-primary">
                  Book This Ritual
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ for SEO */}
      <section className="py-20 px-6" style={{ background: "var(--color-brand-white)" }}>
        <div className="max-w-3xl mx-auto">
          <SectionLabel className="mb-8">Treatment FAQ</SectionLabel>
          <h2 className="font-heading mb-10" style={{ fontWeight: 400, color: "var(--color-dark)", fontSize: "32px" }}>
            Common Questions
          </h2>
          {[
            {
              q: "What is the best cosmetic acupuncture treatment in Koh Phangan?",
              a: "Lilly Kai offers the most comprehensive cosmetic acupuncture on Koh Phangan, performed by Ofri Bass — a specialist with over 15 years of experience. Our signature Cosmetic Acupuncture treatment naturally stimulates collagen, tones facial muscles, and restores inner radiance — from 2,500 THB.",
            },
            {
              q: "How many sessions of cosmetic acupuncture do I need?",
              a: "For acute concerns or a single occasion, one session delivers noticeable results. For lasting transformation — particularly for anti-aging, pigmentation, or acne — a course of 6–10 sessions is recommended. Our practitioners will advise you personally based on your skin and health goals.",
            },
            {
              q: "What should I expect during my first treatment?",
              a: "Your first visit begins with a comprehensive consultation — we want to understand your health history, skin concerns, and wellness goals. Your treatment is then tailored specifically to you. Most guests feel deeply relaxed during and after their session, with a natural glow that builds over subsequent visits.",
            },
            {
              q: "Are the treatments suitable for men?",
              a: "Absolutely. Chinese Medicine and Thai herbal healing are for everyone. Many of our male guests visit for stress support, full-body acupuncture, skin health, and the herbal healing bath. All treatments are available to all genders.",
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
        </div>
      </section>
    </>
  );
}
