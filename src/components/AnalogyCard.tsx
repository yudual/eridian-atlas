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
      className={`relative overflow-hidden rounded-xl border bg-[#0E1016] px-4 py-4 sm:px-5 sm:py-5 ${
        isRi ? "border-cinnabar/25 bg-[#120D0C]" : "border-white/10"
      } ${className}`}
    >
      {/* Clean vertical accent rule */}
      <span
        aria-hidden="true"
        className={`absolute inset-y-4 left-0 w-[2px] rounded-r-full ${
          isRi ? "bg-cinnabar/80" : "bg-gold/75"
        }`}
      />

      <div className="flex items-center justify-between gap-3">
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.2em] ${
            isRi ? "text-[#E47870]" : "text-gold/80"
          }`}
        >
          {label}
        </span>
        {isRi && (
          <span className="font-mono text-[10px] text-cinnabar/80">蛊</span>
        )}
      </div>

      <p className="mt-2 font-cormorant text-lg font-semibold leading-snug text-[#F4F1EA] sm:text-xl">
        {headline}
      </p>
      {subtext && (
        <p className="mt-1.5 text-xs leading-relaxed text-[#9A9EA9] sm:text-[13px]">
          {subtext}
        </p>
      )}
    </aside>
  );
}
