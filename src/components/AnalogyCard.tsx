import React from "react";

interface AnalogyCardProps {
  label?: string;
  headline: string;
  subtext?: string;
  theme?: "lotm" | "ri";
  className?: string;
}

export function AnalogyCard({
  label = "THINK OF IT AS",
  headline,
  subtext,
  theme = "lotm",
  className = "",
}: AnalogyCardProps) {
  const isRi = theme === "ri";

  return (
    <aside
      className={`relative overflow-hidden rounded-sm px-4 py-3.5 backdrop-blur-xl sm:px-5 sm:py-4 ${
        isRi ? "surface-plate-cinnabar" : "surface-plate-gold"
      } ${className}`}
    >
      {/* Left signature vertical accent bar matching the video callout */}
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-[3px] ${
          isRi
            ? "bg-gradient-to-b from-[#F2877E] via-cinnabar to-cinnabar/25"
            : "bg-gradient-to-b from-gold-bright via-gold to-gold/25"
        }`}
      />

      {/* Architectural corner ticks */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-2 top-2 h-2.5 w-2.5 border-r border-t ${
          isRi ? "border-cinnabar/45" : "border-gold/45"
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r ${
          isRi ? "border-cinnabar/45" : "border-gold/45"
        }`}
      />

      {/* Soft diagonal metallic sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-white/[0.03] blur-2xl"
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.22em] ${
            isRi ? "text-[#E96C64]" : "text-gold/85"
          }`}
        >
          {label}
        </span>
        {isRi && (
          <span className="rounded-sm border border-cinnabar/50 bg-cinnabar/15 px-1.5 py-0.5 font-mono text-[9px] tracking-widest text-[#F2877E]">
            蛊
          </span>
        )}
      </div>
      <p className="relative z-10 mt-1.5 font-cormorant text-lg font-semibold leading-tight tracking-wide text-[#F7F3EA] sm:text-2xl">
        {headline}
      </p>
      {subtext && (
        <p className="relative z-10 mt-1.5 text-[12.5px] leading-relaxed text-[#ABA79E] sm:text-[13px]">
          {subtext}
        </p>
      )}
    </aside>
  );
}
