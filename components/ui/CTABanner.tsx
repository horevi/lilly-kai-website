import Link from "next/link";
import WingsDecoration from "./WingsDecoration";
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
  subtitle = "Book a treatment, join a retreat, or simply reach out. We are here for you.",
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
      <div className="relative z-10 max-w-2xl mx-auto">
        <div className="flex justify-center mb-6">
          <WingsDecoration size={92} color="rgba(244,255,234,0.6)" />
        </div>

        <SectionLabel centered light className="mb-6">
          Koh Phangan · Thailand
        </SectionLabel>

        <h2
          className="font-heading mb-6"
          style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 300, color: "#F4FFEA" }}
        >
          {title}
        </h2>

        <p
          className="mb-10"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "17px",
            color: "rgba(244,255,234,0.75)",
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
