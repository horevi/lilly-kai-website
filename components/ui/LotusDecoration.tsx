interface LotusDecorationProps {
  className?: string;
  size?: number;
  color?: string;
}

export default function LotusDecoration({
  className = "",
  size = 48,
  color = "currentColor",
}: LotusDecorationProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Center petal */}
      <path
        d="M40 60 C40 60 28 45 28 32 C28 22 34 16 40 16 C46 16 52 22 52 32 C52 45 40 60 40 60Z"
        fill={color}
        opacity="0.9"
      />
      {/* Left petal */}
      <path
        d="M40 60 C40 60 18 52 16 40 C14 30 20 22 28 24 C36 26 40 60 40 60Z"
        fill={color}
        opacity="0.55"
      />
      {/* Right petal */}
      <path
        d="M40 60 C40 60 62 52 64 40 C66 30 60 22 52 24 C44 26 40 60 40 60Z"
        fill={color}
        opacity="0.55"
      />
      {/* Far left petal */}
      <path
        d="M40 60 C40 60 10 56 10 44 C10 34 18 28 26 32 C34 36 40 60 40 60Z"
        fill={color}
        opacity="0.3"
      />
      {/* Far right petal */}
      <path
        d="M40 60 C40 60 70 56 70 44 C70 34 62 28 54 32 C46 36 40 60 40 60Z"
        fill={color}
        opacity="0.3"
      />
      {/* Stem */}
      <path
        d="M40 60 C40 60 40 68 38 72"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}
