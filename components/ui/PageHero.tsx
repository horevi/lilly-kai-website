import Image from "next/image";
import SectionLabel from "./SectionLabel";

interface PageHeroProps {
  image: string;
  imageAlt: string;
  label?: string;
  title: string;
  subtitle?: string;
  height?: string;
  overlay?: string;
  titleSize?: string;
}

export default function PageHero({
  image,
  imageAlt,
  label,
  title,
  subtitle,
  height = "70vh",
  overlay = "rgba(68,88,53,0.5)",
  titleSize,
}: PageHeroProps) {
  return (
    <section
      className="relative flex items-end justify-center text-center overflow-hidden"
      style={{ height }}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to bottom, rgba(68,88,53,0.1) 0%, ${overlay} 100%)`,
        }}
      />
      <div className="relative z-10 max-w-3xl mx-auto px-6 pb-20 pt-32">
        {label && (
          <SectionLabel centered light className="mb-5">
            {label}
          </SectionLabel>
        )}
        <h1
          className="font-heading mb-5"
          style={{
            fontWeight: 300,
            fontSize: titleSize,
            textWrap: "balance",
            color: "#F4FFEA",
            textShadow: "0 2px 20px rgba(0,0,0,0.3)",
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "18px",
              color: "rgba(244,255,234,0.8)",
              lineHeight: "1.8",
              fontWeight: 300,
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
