"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, ShieldCheck, Table2 } from "lucide-react";
import { ExhibitionSectionHeader } from "@/components/exhibition/ExhibitionSectionHeader";
import { useLanguage } from "@/context/LanguageContext";
import { getNovelTheme } from "@/data/catalog";
import { LORE_GUIDES } from "@/data/guides";
import { type NovelThemeKey, getNovelThemeTokens } from "@/lib/exhibition";

export function getRelatedGuidesForNovel(novelId: string) {
  const dedicated = LORE_GUIDES.filter((g) => g.novelId === novelId);
  const cross = LORE_GUIDES.filter((g) => g.novelId === "cross-work");
  return [...dedicated, ...cross];
}

export function RelatedGuidesSection({
  novelId,
  theme,
}: {
  novelId: string;
  theme: NovelThemeKey;
}) {
  const { lang, t } = useLanguage();
  const guides = getRelatedGuidesForNovel(novelId);
  if (guides.length === 0) return null;

  const tokens = getNovelThemeTokens(theme);

  return (
    <section
      id="related-guides"
      className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ExhibitionSectionHeader
          theme={theme}
          eyebrow={{
            en: "05B · Companion Monographs",
            zh: "05B · 原创深度导读",
          }}
          title={{
            en: "Deep Lore Guides & Tables",
            zh: "搭配本展厅阅读的深度专栏",
          }}
          description={{
            en: "Spoiler-aware reading companions, comparison tables, and close readings linked straight to the exhibits above.",
            zh: "含原著对照表格、防剧透分段解读与展厅直达深链的长文指南，方便初读入坑或考据检索。",
          }}
          rightSlot={
            <Link
              href="/guides"
              className={`inline-flex items-center gap-1.5 rounded-xl border border-line/15 bg-surface px-4 py-2 text-xs font-semibold text-ink-secondary transition ${tokens.borderHover} ${tokens.hoverText}`}
            >
              <span>{t("Browse All Guides", "查看全部导读")}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {guides.map((guide) => {
            const guideTokens = getNovelThemeTokens(getNovelTheme(guide.novelId));
            const tableCount = guide.sections.filter((s) => Boolean(s.table)).length;

            return (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className={`surface-plate group flex h-full flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5 sm:p-6 ${tokens.borderHover}`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${guideTokens.badge}`}
                    >
                      {lang === "zh"
                        ? guide.zhCategoryLabel
                        : guide.enCategoryLabel}
                    </span>
                    <div className="flex items-center gap-2.5 text-xs text-ink-muted">
                      {tableCount > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-line/10 bg-stage px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
                          <Table2 className={`h-3 w-3 ${tokens.text}`} />
                          {t(`${tableCount} Tables`, `${tableCount} 张对照表`)}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {t(
                          `${guide.readingMinutes} min`,
                          `${guide.readingMinutes} 分钟`
                        )}
                      </span>
                    </div>
                  </div>

                  <h3
                    className={`mt-3 font-cinzel text-lg font-bold leading-snug text-ink transition-colors ${tokens.groupHoverText}`}
                  >
                    {lang === "zh" ? guide.zhTitle : guide.enTitle}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
                    {lang === "zh" ? guide.zhSubtitle : guide.enSubtitle}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-line/10 pt-3 text-xs font-semibold text-ink-secondary">
                  <span
                    className={`inline-flex items-center gap-1.5 ${tokens.groupHoverText}`}
                  >
                    <BookOpen className={`h-3.5 w-3.5 ${tokens.text}`} />
                    {t("Read Monograph", "阅读专题正文")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-ink-muted">
                    <ShieldCheck className="h-3 w-3 text-jade" />
                    {lang === "zh" ? guide.zhSpoilerBadge : guide.enSpoilerBadge}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
