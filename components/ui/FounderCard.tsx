import Image from "next/image";

interface FounderCardProps {
  name: string;
  title: string;
  bio: string;
  image: string;
  imageAlt: string;
  quote?: string;
  reversed?: boolean;
}

export default function FounderCard({
  name,
  title,
  bio,
  image,
  imageAlt,
  quote,
  reversed = false,
}: FounderCardProps) {
  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden ${reversed ? "lg:flex-row-reverse" : ""}`}
      style={{ border: "1px solid var(--color-accent)", borderRadius: "20px" }}
    >
      <div className={`relative ${reversed ? "lg:order-2" : ""}`} style={{ minHeight: "500px" }}>
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(68,88,53,0.4) 0%, transparent 50%)" }}
        />
      </div>

      <div
        className={`p-10 lg:p-14 flex flex-col justify-center ${reversed ? "lg:order-1" : ""}`}
        style={{ background: "var(--color-brand-white)" }}
      >
        <div className="section-label mb-4">{title}</div>
        <h2
          className="font-heading mb-6"
          style={{ fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 400, color: "var(--color-dark)", lineHeight: "1.15" }}
        >
          {name}
        </h2>

        {quote && (
          <p
            className="font-heading italic mb-6"
            style={{
              fontSize: "21px",
              fontWeight: 300,
              color: "var(--color-primary-dark)",
              lineHeight: "1.55",
              borderLeft: "2px solid var(--color-primary)",
              paddingLeft: "20px",
            }}
          >
            &ldquo;{quote}&rdquo;
          </p>
        )}

        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "15px",
            color: "var(--color-text)",
            lineHeight: "1.85",
          }}
        >
          {bio}
        </p>
      </div>
    </div>
  );
}
