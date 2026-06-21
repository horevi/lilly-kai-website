"use client";

import { useState } from "react";
import TestimonialCard from "@/components/ui/TestimonialCard";
import SectionLabel from "@/components/ui/SectionLabel";
import LotusDecoration from "@/components/ui/LotusDecoration";

const testimonials = [
  {
    quote:
      "The cosmetic acupuncture with Ofri was unlike anything I've experienced. My skin glowed for weeks after — completely natural, deeply relaxing, and genuinely transformative.",
    name: "Sarah M.",
    location: "London, United Kingdom",
  },
  {
    quote:
      "The herbal bath ceremony was transcendent. I left feeling completely renewed — body, mind, and spirit. Lilly Kai is a true healing sanctuary unlike anything else on the island.",
    name: "Emma K.",
    location: "Amsterdam, Netherlands",
  },
  {
    quote:
      "This is not a spa — it's a genuine healing experience. Ofri's knowledge of Chinese Medicine is profound and her care is deeply felt. I will return every year.",
    name: "Yael A.",
    location: "Tel Aviv, Israel",
  },
];

export default function HomeTestimonials() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1));
  const next = () => setActive((a) => (a === testimonials.length - 1 ? 0 : a + 1));

  return (
    <section
      className="py-28 px-6 overflow-hidden"
      style={{ background: "var(--color-brand-white)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <LotusDecoration
            size={40}
            color="var(--color-primary)"
            className="mx-auto mb-6"
          />
          <SectionLabel centered className="mb-5">
            What Our Guests Say
          </SectionLabel>
          <h2
            className="font-heading"
            style={{ fontWeight: 300, color: "var(--color-dark)" }}
          >
            Stories of Healing
          </h2>
        </div>

        {/* Testimonial */}
        <div
          key={active}
          style={{
            animation: "fadeIn 0.5s ease",
          }}
        >
          <TestimonialCard
            quote={testimonials[active].quote}
            name={testimonials[active].name}
            location={testimonials[active].location}
          />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:opacity-70"
            style={{ border: "1px solid var(--color-accent)", color: "var(--color-primary)" }}
            aria-label="Previous testimonial"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>

          <div className="flex gap-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`testimonial-dot ${i === active ? "active" : ""}`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:opacity-70"
            style={{ border: "1px solid var(--color-accent)", color: "var(--color-primary)" }}
            aria-label="Next testimonial"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
