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
  const strokeMain = theme === "cinnabar" ? "#C83E37" : "#E8C476";
  const strokeSoft =
    theme === "cinnabar" ? "rgba(200, 62, 55, 0.45)" : "rgba(232, 196, 118, 0.42)";
  const coreFill = theme === "cinnabar" ? "#F2877E" : "#F6DDA0";
  const dim = size === "md" ? "h-8 w-8" : "h-7 w-7";

  return (
    <svg
      viewBox="0 0 36 36"
      aria-hidden="true"
      className={`${dim} shrink-0 ${className}`}
    >
      {/* Outer hairline astrolabe ring */}
      <circle
        cx="18"
        cy="18"
        r="15"
        fill="none"
        stroke={strokeSoft}
        strokeWidth="1"
      />
      {/* Tilted orbital meridian */}
      <ellipse
        cx="18"
        cy="18"
        rx="14"
        ry="5.5"
        fill="none"
        stroke={strokeMain}
        strokeWidth="1.1"
        transform="rotate(-32 18 18)"
      />
      {/* Crisp 4-point compass star */}
      <path
        d="M18 6 L19.9 16.1 L30 18 L19.9 19.9 L18 30 L16.1 19.9 L6 18 L16.1 16.1 Z"
        fill="none"
        stroke={strokeMain}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      {/* Central star bead */}
      <circle cx="18" cy="18" r="2" fill={coreFill} />
    </svg>
  );
}
