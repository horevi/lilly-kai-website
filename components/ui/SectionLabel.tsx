interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionLabel({
  children,
  className = "",
  centered = false,
  light = false,
}: SectionLabelProps) {
  return (
    <div
      className={`flex items-center gap-4 ${centered ? "justify-center" : ""} ${className}`}
    >
      <span
        className="block flex-shrink-0"
        style={{
          width: "32px",
          height: "1px",
          background: light ? "rgba(255,255,255,0.5)" : "var(--color-primary)",
        }}
      />
      <span
        className="section-label"
        style={{ color: light ? "rgba(255,255,255,0.7)" : "var(--color-primary)" }}
      >
        {children}
      </span>
      <span
        className="block flex-shrink-0"
        style={{
          width: "32px",
          height: "1px",
          background: light ? "rgba(255,255,255,0.5)" : "var(--color-primary)",
        }}
      />
    </div>
  );
}
