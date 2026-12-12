"use client";

import React from "react";
import { type NovelThemeKey, getNovelThemeTokens } from "@/lib/exhibition";

interface AnalogyCardProps {
  label?: string;
  headline: string;
  subtext?: string;
  theme?: "lotm" | "ri" | NovelThemeKey;
  stamp?: string;
  className?: string;
}

export function AnalogyCard({
  label = "THINK OF IT AS",
  headline,
  subtext,
  theme = "lotm",
  stamp,
  className = "",
}: AnalogyCardProps) {
  const resolvedTheme: NovelThemeKey =
    theme === "lotm" ? "gold" : theme === "ri" ? "cinnabar" : theme;
  const tokens = getNovelThemeTokens(resolvedTheme);

  return (
    <aside
      className={`relative overflow-hidden rounded-2xl border bg-surface px-5 py-5 shadow-sm sm:px-6 sm:py-6 ${tokens.borderSoft} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-5 left-0 w-[3px] rounded-r-full ${tokens.bgDot}`}
      />

      <div className="flex items-center justify-between gap-3">
        <span
          className={`text-xs font-semibold uppercase tracking-[0.16em] ${tokens.text}`}
        >
          {label}
        </span>
        {stamp && (
          <span className={`text-xs font-semibold ${tokens.text}`}>
            {stamp}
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
