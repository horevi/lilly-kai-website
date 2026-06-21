import Link from "next/link";
import LotusDecoration from "./LotusDecoration";
import SectionLabel from "./SectionLabel";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function CTABanner({
  title = "Begin Your Healing Journey",
  subtitle = "Book a treatment, join a retreat, or simply reach out — we are here for you.",
  primaryLabel = "Book Now",
  primaryHref = "/book",
  secondaryLabel = "WhatsApp Us",
  secondaryHref = "https://wa.me/message/LILLYKAIPHANGAN",
}: CTABannerProps) {
  return (
    <section
      className="py-28 px-6 text-center relative overflow-hidden"
      style={{ background: "var(--color-primary-dark)" }}
    >
      {/* Background lotus decorations */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 opacity-10">
        <LotusDecoration size={160} color="#FDFAF6" />
      </div>
      <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-10">
        <LotusDecoration size={160} color="#FDFAF6" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">
        <div className="flex justify-center mb-6">
          <LotusDecoration size={44} color="rgba(253,250,246,0.5)" />
        </div>

        <SectionLabel centered light className="mb-6">
          Koh Phangan · Thailand
        </SectionLabel>

        <h2
          className="font-heading mb-6"
          style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 300, color: "#FDFAF6" }}
        >
          {title}
        </h2>

        <p
          className="mb-10"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "17px",
            color: "rgba(253,250,246,0.75)",
            lineHeight: "1.8",
          }}
        >
          {subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href={primaryHref} className="btn-primary">
            {primaryLabel}
          </Link>
          <a href={secondaryHref} target="_blank" rel="noopener noreferrer" className="btn-outline">
            {secondaryLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
