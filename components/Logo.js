export default function Logo({ size = "md", className = "" }) {
  const sizes = {
    sm: { hex: 24, text: "text-base" },
    md: { hex: 32, text: "text-xl" },
    lg: { hex: 40, text: "text-2xl" },
  };
  const { hex, text } = sizes[size] || sizes.md;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg width={hex} height={hex} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <polygon
          points="20,2 36,11 36,29 20,38 4,29 4,11"
          stroke="#B45309"
          strokeWidth="2"
          fill="#FFFBEB"
        />
        <circle cx="20" cy="20" r="3.5" fill="#1A1A1A" />
      </svg>
      <span className={`font-sans font-semibold tracking-tight ${text}`}>
        <span className="text-ink">BluBee</span>
        <span className="text-amber">.AI</span>
      </span>
    </div>
  );
}
