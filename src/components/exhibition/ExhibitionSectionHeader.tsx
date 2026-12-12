"use client";

import React from "react";
import { Reveal } from "@/components/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import {
  type BilingualText,
  type NovelThemeKey,
  getNovelThemeTokens,
} from "@/lib/exhibition";

interface ExhibitionSectionHeaderProps {
  eyebrow: BilingualText;
  title: BilingualText;
  description?: BilingualText;
  theme: NovelThemeKey;
  rightSlot?: React.ReactNode;
  align?: "left" | "center";
  headingAs?: "h1" | "h2";
  reveal?: boolean;
}

export function ExhibitionSectionHeader({
  eyebrow,
  title,
  description,
  theme,
  rightSlot,
  align = "left",
  headingAs = "h2",
  reveal = true,
}: ExhibitionSectionHeaderProps) {
  const { lang } = useLanguage();
  const tokens = getNovelThemeTokens(theme);

  const headingClasses =
    headingAs === "h1"
      ? "mt-2 font-cinzel text-3xl font-bold tracking-wide text-ink sm:text-4xl lg:text-[2.65rem]"
      : "mt-2 font-cinzel text-2xl font-bold tracking-wide text-ink sm:text-4xl";

  const titleNode =
    headingAs === "h1" ? (
      <h1 className={headingClasses}>{lang === "zh" ? title.zh : title.en}</h1>
    ) : (
      <h2 className={headingClasses}>{lang === "zh" ? title.zh : title.en}</h2>
    );

  const inner =
    align === "center" ? (
      <div className="text-center">
        <span
          className={`text-xs font-semibold uppercase tracking-[0.2em] ${tokens.text}`}
        >
          {lang === "zh" ? eyebrow.zh : eyebrow.en}
        </span>
        {titleNode}
        {description && (
          <p className="mx-auto mt-2.5 max-w-2xl text-[15px] leading-relaxed text-ink-secondary sm:text-base">
            {lang === "zh" ? description.zh : description.en}
          </p>
        )}
        {rightSlot && <div className="mt-4 flex justify-center">{rightSlot}</div>}
      </div>
    ) : (
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <span
            className={`text-xs font-semibold uppercase tracking-[0.2em] ${tokens.text}`}
          >
            {lang === "zh" ? eyebrow.zh : eyebrow.en}
          </span>
          {titleNode}
          {description && (
            <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary sm:text-base">
              {lang === "zh" ? description.zh : description.en}
            </p>
          )}
        </div>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
    );

  if (!reveal) return inner;
  return <Reveal>{inner}</Reveal>;
}
