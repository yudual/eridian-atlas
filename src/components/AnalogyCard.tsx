"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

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
  const { t } = useLanguage();
  const isRi = theme === "ri";

  return (
    <aside
      className={`relative overflow-hidden rounded-2xl border bg-surface px-5 py-5 shadow-sm sm:px-6 sm:py-6 ${
        isRi ? "border-cinnabar/25" : "border-line/12"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-5 left-0 w-[3px] rounded-r-full ${
          isRi ? "bg-cinnabar" : "bg-gold"
        }`}
      />

      <div className="flex items-center justify-between gap-3">
        <span
          className={`text-xs font-semibold uppercase tracking-[0.16em] ${
            isRi ? "text-cinnabar" : "text-gold"
          }`}
        >
          {label}
        </span>
        {isRi && (
          <span className="text-xs font-semibold text-cinnabar/80">
            {t("GU", "蛊")}
          </span>
        )}
      </div>

      <p className="mt-2.5 font-cormorant text-xl font-semibold leading-snug text-ink sm:text-[22px]">
        {headline}
      </p>
      {subtext && (
        <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
          {subtext}
        </p>
      )}
    </aside>
  );
}
