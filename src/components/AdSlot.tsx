import React from "react";

interface AdSlotProps {
  slotLabel?: string;
  variant?: "banner" | "editorial";
  className?: string;
}

export function AdSlot({
  slotLabel = "Editorial sponsorship space reserved between exhibitions",
  variant = "editorial",
  className = "",
}: AdSlotProps) {
  return (
    <div className={`mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 ${className}`}>
      <div
        className={`surface-plate relative flex flex-col items-center justify-center overflow-hidden rounded-xl px-4 text-center ${
          variant === "banner" ? "min-h-[104px]" : "min-h-[118px]"
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-white/10" />
          <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#7A7E92]">
            CURATED PARTNER
          </span>
          <span className="h-px w-8 bg-white/10" />
        </div>
        <p className="mt-2 text-xs text-[#8D92A6]">{slotLabel}</p>
      </div>
    </div>
  );
}
