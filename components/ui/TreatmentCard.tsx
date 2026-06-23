import Image from "next/image";
import Link from "next/link";
import type { Treatment } from "@/lib/treatments";

interface TreatmentCardProps {
  treatment: Treatment;
  variant?: "default" | "horizontal";
}

export default function TreatmentCard({
  treatment,
  variant = "default",
}: TreatmentCardProps) {
  const categoryLabels = {
    skin: "Skin & Facial",
    tcm: "Chinese Medicine",
    wellness: "Wellness",
  };

  if (variant === "horizontal") {
    return (
      <div
        className="treatment-card flex flex-col md:flex-row overflow-hidden"
        style={{ border: "1px solid var(--color-accent)", background: "var(--color-brand-white)", borderRadius: "20px" }}
      >
        <div className="relative w-full md:w-64 flex-shrink-0" style={{ minHeight: "200px" }}>
          <Image
            src={treatment.image}
            alt={`${treatment.name} at Lilly Kai Wellness Center, Koh Phangan Thailand`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 256px"
            loading="lazy"
          />
        </div>
        <div className="p-8 flex flex-col justify-between">
          <div>
            <div className="section-label mb-2">{categoryLabels[treatment.category]}</div>
            <h3
              className="font-heading mb-3"
              style={{ fontSize: "26px", color: "var(--color-dark)", fontWeight: 400 }}
            >
              {treatment.name}
              {treatment.featured && (
                <span className="badge-featured ml-3 align-middle">Featured</span>
              )}
            </h3>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--color-text-light)", lineHeight: "1.7" }}>
              {treatment.description}
            </p>
          </div>
          <div className="flex items-center justify-between mt-6 pt-6" style={{ borderTop: "1px solid var(--color-accent)" }}>
            <div>
              <div className="section-label mb-1" style={{ fontSize: "10px" }}>Investment</div>
              <div className="font-heading" style={{ fontSize: "24px", color: "var(--color-primary)", fontWeight: 400 }}>
                {treatment.price}
              </div>
            </div>
            <Link href="/book" className="btn-outline-dark">
              Book Now
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="treatment-card group overflow-hidden flex flex-col"
      style={{ border: "1px solid var(--color-accent)", background: "var(--color-brand-white)", borderRadius: "20px" }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: "260px" }}>
        <Image
          src={treatment.image}
          alt={`${treatment.name} at Lilly Kai Wellness Center, Koh Phangan Thailand`}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading="lazy"
        />
        <div className="absolute inset-0 card-img-overlay" />
        <div className="absolute bottom-4 left-4">
          {treatment.featured && (
            <span className="badge-featured">Signature Treatment</span>
          )}
        </div>
        <div className="absolute top-4 right-4">
          <span
            className="section-label px-3 py-1.5 text-white"
            style={{
              background: "rgba(68,88,53,0.6)",
              backdropFilter: "blur(8px)",
              fontSize: "9px",
            }}
          >
            {categoryLabels[treatment.category]}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-7 flex flex-col flex-1">
        <h3
          className="font-heading mb-3"
          style={{ fontSize: "24px", color: "var(--color-dark)", fontWeight: 400, lineHeight: "1.2" }}
        >
          {treatment.name}
        </h3>
        <p
          className="flex-1 mb-5"
          style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--color-text-light)", lineHeight: "1.75" }}
        >
          {treatment.description}
        </p>
        {treatment.duration && (
          <div className="section-label mb-1" style={{ fontSize: "10px" }}>
            {treatment.duration}
          </div>
        )}
        <div
          className="flex items-center justify-between pt-5 mt-auto"
          style={{ borderTop: "1px solid var(--color-accent)" }}
        >
          <div
            className="font-heading"
            style={{ fontSize: "22px", color: "var(--color-primary)", fontWeight: 400 }}
          >
            {treatment.price}
          </div>
          <Link
            href="/book"
            className="btn-outline-dark"
            style={{ padding: "10px 20px", fontSize: "12px" }}
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}
