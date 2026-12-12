"use client";

import React from "react";
import { BrandMark } from "@/components/BrandMark";
import type { NovelCatalogItem } from "@/data/catalog";

export function NovelCoverHeader({
  item,
  theme,
  lang,
  size = "default",
}: {
  item: NovelCatalogItem;
  theme: "light" | "dark";
  lang: "en" | "zh";
  size?: "compact" | "default" | "card";
}) {
  const accent = theme === "dark" ? item.accentHex : item.accentLightHex;
  const genre = lang === "zh" ? item.zhGenreLabel : item.genreLabel;
  const title = lang === "zh" ? item.zhTitle : item.title;

  if (item.coverImage) {
    const heightClass =
      size === "compact"
        ? "h-44 sm:h-52"
        : size === "card"
        ? "h-44"
        : "h-48 sm:h-56";

    return (
      <div
        className={`relative w-full overflow-hidden border-b border-line/10 bg-[#141312] ${heightClass}`}
      >
        <img
          src={item.coverImage}
          alt={title}
          width={1376}
          height={768}
          decoding="async"
          loading={size === "compact" ? undefined : "lazy"}
          fetchPriority={size === "compact" ? "high" : undefined}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
        />
        <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-2">
          <span
            className="rounded-md border border-white/15 bg-black/50 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] backdrop-blur-sm"
            style={{ color: item.accentHex }}
          >
            No. {item.index}
          </span>
          <span className="rounded-full border border-white/15 bg-black/45 px-2.5 py-0.5 text-[11px] font-medium text-[#EFECE6] backdrop-blur-sm">
            {genre}
          </span>
        </div>
      </div>
    );
  }

  const fallbackHeight =
    size === "compact"
      ? "h-24 sm:h-28"
      : size === "card"
      ? "h-28"
      : "h-28 sm:h-32";

  const surfaceTint =
    theme === "dark"
      ? `linear-gradient(135deg, ${item.accentHex}30 0%, rgba(28,26,23,0.92) 72%)`
      : `linear-gradient(135deg, ${item.accentLightHex}1F 0%, rgba(253,251,247,0.96) 72%)`;

  return (
    <div
      className={`relative flex w-full items-center justify-between overflow-hidden border-b border-line/10 px-5 ${fallbackHeight}`}
      style={{ background: surfaceTint }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 dark:opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(rgb(var(--rgb-ink-muted) / 0.35) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative z-10 flex flex-col gap-1.5">
        <span
          className="font-mono text-xs font-semibold uppercase tracking-[0.2em]"
          style={{ color: accent }}
        >
          No. {item.index}
        </span>
        <span className="w-fit rounded-full border border-line/15 bg-surface/85 px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
          {genre}
        </span>
      </div>

      <div className="relative z-10 opacity-85 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
        <BrandMark theme={item.theme} size="md" className="h-12 w-12" />
      </div>
    </div>
  );
}
