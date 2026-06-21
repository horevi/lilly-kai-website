interface TestimonialCardProps {
  quote: string;
  name: string;
  location: string;
  stars?: number;
}

export default function TestimonialCard({
  quote,
  name,
  location,
  stars = 5,
}: TestimonialCardProps) {
  return (
    <div className="px-4 py-2">
      <div
        className="p-10 text-center max-w-2xl mx-auto"
        style={{ borderTop: "1px solid var(--color-accent)", borderBottom: "1px solid var(--color-accent)" }}
      >
        {/* Stars */}
        <div className="flex justify-center gap-1 mb-6">
          {Array.from({ length: stars }).map((_, i) => (
            <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="var(--color-primary)">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          ))}
        </div>

        {/* Quote mark */}
        <div
          className="font-heading mb-4"
          style={{ fontSize: "64px", lineHeight: "0.8", color: "var(--color-primary)", opacity: 0.4 }}
        >
          &ldquo;
        </div>

        <p
          className="font-heading italic mb-8"
          style={{
            fontSize: "clamp(20px, 2.5vw, 26px)",
            fontWeight: 300,
            color: "var(--color-dark)",
            lineHeight: "1.6",
          }}
        >
          {quote}
        </p>

        <div>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "14px",
              fontWeight: 500,
              color: "var(--color-dark)",
              letterSpacing: "0.05em",
            }}
          >
            {name}
          </p>
          <p
            className="section-label mt-1"
            style={{ fontSize: "10px", color: "var(--color-text-light)" }}
          >
            {location}
          </p>
        </div>
      </div>
    </div>
  );
}
