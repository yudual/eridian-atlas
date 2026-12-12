"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Library } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getNextLiveNovel, getNovelById } from "@/data/catalog";
import { getNovelThemeTokens } from "@/lib/exhibition";

interface NextExhibitionBannerProps {
  target?: string;
  currentId?: string;
}

export function NextExhibitionBanner({
  target,
  currentId,
}: NextExhibitionBannerProps) {
  const { lang, t } = useLanguage();
  const novel = target
    ? getNovelById(target)
    : currentId
    ? getNextLiveNovel(currentId)
    : undefined;
  if (!novel || !novel.href) return null;

  const tokens = getNovelThemeTokens(novel.theme);

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`rounded-2xl p-6 transition-all duration-300 sm:p-8 ${tokens.plate}`}
        >
          <Link
            href={novel.href}
            className="group flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center sm:gap-8"
          >
            <div>
              <span
                className={`text-xs font-semibold uppercase tracking-[0.18em] ${tokens.text}`}
              >
                {t("Next Exhibition", "继续探索下一展厅")} ·{" "}
                {lang === "zh" ? novel.zhGenreLabel : novel.genreLabel}
              </span>
              <h3 className="mt-2 font-cinzel text-2xl font-bold text-ink sm:text-3xl">
                {lang === "zh" ? novel.zhTitle : novel.title}
              </h3>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
                {lang === "zh" ? novel.zhSummary : novel.summary}
              </p>
            </div>

            <div
              className={`inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition sm:w-auto ${tokens.btn}`}
            >
              <span>{t("Enter Exhibit", "进入展厅")}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line/10 pt-4 text-xs text-ink-muted">
            <span>
              {t(
                "Looking for another universe?",
                "想切换浏览更多世界观展厅？"
              )}
            </span>
            <Link
              href="/exhibitions"
              className={`inline-flex items-center gap-1.5 font-semibold text-ink-secondary transition ${tokens.hoverText}`}
            >
              <Library className={`h-3.5 w-3.5 ${tokens.text}`} />
              <span>{t("Browse Full Directory", "浏览全站展厅目录")}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
