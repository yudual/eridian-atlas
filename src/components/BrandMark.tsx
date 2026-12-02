import React from "react";

interface BrandMarkProps {
  theme?: "gold" | "cinnabar";
  size?: "sm" | "md";
  className?: string;
}

export function BrandMark({
  theme = "gold",
  size = "sm",
  className = "",
}: BrandMarkProps) {
  const strokeMain =
    theme === "cinnabar" ? "rgb(var(--rgb-cinnabar))" : "rgb(var(--rgb-gold))";
  const strokeSoft =
    theme === "cinnabar"
      ? "rgb(var(--rgb-cinnabar) / 0.4)"
      : "rgb(var(--rgb-gold) / 0.4)";
  const coreFill =
    theme === "cinnabar" ? "rgb(var(--rgb-cinnabar))" : "rgb(var(--rgb-gold))";
  const dim = size === "md" ? "h-8 w-8" : "h-7 w-7";

  return (
    <svg
      viewBox="0 0 36 36"
      aria-hidden="true"
      className={`${dim} shrink-0 ${className}`}
    >
      <circle
        cx="18"
        cy="18"
        r="15"
        fill="none"
        stroke={strokeSoft}
        strokeWidth="1.1"
      />
      <ellipse
        cx="18"
        cy="18"
        rx="14"
        ry="5.5"
        fill="none"
        stroke={strokeMain}
        strokeWidth="1.2"
        transform="rotate(-32 18 18)"
      />
      <path
        d="M18 6 L19.9 16.1 L30 18 L19.9 19.9 L18 30 L16.1 19.9 L6 18 L16.1 16.1 Z"
        fill="none"
        stroke={strokeMain}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="18" r="2.1" fill={coreFill} />
    </svg>
  );
}
