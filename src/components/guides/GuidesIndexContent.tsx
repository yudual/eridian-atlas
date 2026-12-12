"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Clock,
  Search,
  ShieldCheck,
  Sparkles,
  Table2,
  X,
} from "lucide-react";
import { LORE_GUIDES, type GuideTopic } from "@/data/guides";
import { getLiveNovels, getNovelTheme } from "@/data/catalog";
import { getNovelThemeTokens } from "@/lib/exhibition";
import { useLanguage } from "@/context/LanguageContext";

type NovelFilter = "all" | string;
type TopicFilter = "all" | GuideTopic;

export function GuidesIndexContent() {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState("");
  const [novelFilter, setNovelFilter] = useState<NovelFilter>("all");
  const [topicFilter, setTopicFilter] = useState<TopicFilter>("all");

  const liveNovels = useMemo(() => getLiveNovels(), []);

  const topics: { value: TopicFilter; en: string; zh: string }[] = [
    { value: "all", en: "All Topics", zh: "全部主题" },
    { value: "reading-guide", en: "Reading Guide", zh: "入坑伴侣" },
    { value: "power-system", en: "Power Systems", zh: "体系深挖" },
    { value: "comparison", en: "Cross-Work Comparison", zh: "跨作对比" },
    { value: "glossary-culture", en: "Glossary & Culture", zh: "术语与文化" },
  ];

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LORE_GUIDES.filter((g) => {
      if (novelFilter !== "all" && g.novelId !== novelFilter) return false;
      if (topicFilter !== "all" && g.topic !== topicFilter) return false;
      if (!q) return true;
      const haystack = [
        g.enTitle,
        g.zhTitle,
        g.enSubtitle,
        g.zhSubtitle,
        g.enCategoryLabel,
        g.zhCategoryLabel,
        ...g.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, novelFilter, topicFilter]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-20">
      <div className="max-w-3xl">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          {t("MERIDIAN Editorial Monographs", "MERIDIAN 原创深度导读专栏")}
        </span>
        <h1 className="mt-3 font-cinzel text-3xl font-bold text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-tight">
          {t("Lore Guides & Deep Analyses", "世界观深度导读与体系精解")}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
          {t(
            "In-depth bilingual monographs complete with canon reference tables, close-reading quotes, collapsible spoiler-gated deep dives, and direct links into our interactive diagrams.",
            "含原著对照表格、关键台词精读、可选剧透折叠深挖与展厅直达深链的中英双语专题长文——兼顾新读者防剧透入坑与老书友考据查阅。"
          )}
        </p>
      </div>

      {/* Scalable Search & Multi-Facet Filter Bar */}
      <div className="surface-plate mt-8 space-y-3.5 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 items-center gap-2.5 rounded-xl border border-line/15 bg-stage/70 px-3.5 py-2.5 focus-within:border-gold focus-within:bg-surface">
            <Search className="h-4 w-4 shrink-0 text-ink-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(
                "Search guides by keyword (e.g. Acting Method, Dao Marks, currency)...",
                "搜索专题关键词（如 扮演法、道痕、鲁恩货币、尊者）..."
              )}
              className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={t("Clear search", "清空搜索")}
                className="text-ink-muted hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {topics.map((tp) => (
              <button
                key={tp.value}
                type="button"
                onClick={() => setTopicFilter(tp.value)}
                className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                  topicFilter === tp.value
                    ? "border border-gold/45 bg-gold/12 text-ink"
                    : "border border-line/10 bg-surface text-ink-muted hover:text-ink"
                }`}
              >
                {lang === "zh" ? tp.zh : tp.en}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Work Filter */}
        <div className="flex flex-wrap items-center gap-2 border-t border-line/10 pt-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            {t("Work:", "所属作品：")}
          </span>
          <button
            type="button"
            onClick={() => setNovelFilter("all")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              novelFilter === "all"
                ? "border border-gold/45 bg-gold/12 text-ink"
                : "border border-line/10 bg-stage/60 text-ink-muted hover:text-ink"
            }`}
          >
            {t("All Works", "全部作品")}
          </button>
          {liveNovels.map((novel) => (
            <button
              key={novel.id}
              type="button"
              onClick={() => setNovelFilter(novel.id)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                novelFilter === novel.id
                  ? "border border-gold/45 bg-gold/12 text-ink"
                  : "border border-line/10 bg-stage/60 text-ink-muted hover:text-ink"
              }`}
            >
              {lang === "zh" ? novel.zhTitle : novel.title}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setNovelFilter("cross-work")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              novelFilter === "cross-work"
                ? "border border-gold/45 bg-gold/12 text-ink"
                : "border border-line/10 bg-stage/60 text-ink-muted hover:text-ink"
            }`}
          >
            {t("Cross-Work", "跨作对比")}
          </button>
        </div>
      </div>

      {/* Guides Grid */}
      {items.length === 0 ? (
        <div className="surface-plate mt-8 rounded-2xl p-10 text-center text-sm text-ink-muted">
          {t("No matching guides found.", "暂无匹配的导读文章。")}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((guide) => {
            const guideTokens = getNovelThemeTokens(getNovelTheme(guide.novelId));
            const tableCount = guide.sections.filter((s) => Boolean(s.table)).length;

            return (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="surface-plate group flex flex-col justify-between overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:border-gold/45"
              >
                <div>
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-line/10 bg-stage">
                    <img
                      src={guide.coverImage}
                      alt={lang === "zh" ? guide.zhCoverAlt : guide.enCoverAlt}
                      className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 pb-0 sm:p-7 sm:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-0.5 text-xs font-semibold ${guideTokens.badge}`}
                      >
                        {lang === "zh"
                          ? guide.zhCategoryLabel
                          : guide.enCategoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                        <Clock className="h-3.5 w-3.5" />
                        {t(
                          `${guide.readingMinutes} min read`,
                          `约 ${guide.readingMinutes} 分钟精读`
                        )}
                      </span>
                    </div>

                    <h2 className="mt-4 font-cinzel text-xl font-bold leading-snug text-ink transition-colors group-hover:text-gold sm:text-[1.35rem]">
                      {lang === "zh" ? guide.zhTitle : guide.enTitle}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {lang === "zh" ? guide.zhSubtitle : guide.enSubtitle}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-medium text-ink-secondary">
                      {tableCount > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-line/10 bg-stage px-2.5 py-1">
                          <Table2 className="h-3 w-3 text-gold" />
                          {t(`${tableCount} Tables`, `${tableCount} 张对照表`)}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 rounded-md border border-line/10 bg-stage px-2.5 py-1">
                        <ShieldCheck className="h-3 w-3 text-jade" />
                        {lang === "zh" ? guide.zhSpoilerBadge : guide.enSpoilerBadge}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-line/10 px-6 py-4 text-sm font-semibold text-ink sm:px-7">
                  <span className="inline-flex items-center gap-2 transition-colors group-hover:text-gold">
                    <BookOpen className="h-4 w-4 text-gold" />
                    {t("Read Full Monograph", "阅读全文专题")}
                  </span>
                  <ArrowRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-gold" />
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Interactive Tool Callouts */}
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <Link
          href="/quiz/lotm-pathway"
          className="surface-plate-gold flex flex-col justify-between gap-4 rounded-2xl p-5 transition hover:border-gold sm:p-6"
        >
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                {t("LOTM Interactive Test", "诡秘途径测试")}
              </div>
              <div className="mt-1 font-cinzel text-base font-bold text-ink sm:text-lg">
                {t(
                  "Discover Your Beyonder Pathway Quiz",
                  "测测哪条序列 9 魔药最契合你"
                )}
              </div>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-gold sm:text-sm">
            <span>{t("Take LOTM Quiz", "立即测试")}</span>
            <ArrowRight className="h-4 w-4" />
          </span>
        </Link>

        <Link
          href="/quiz/dao-bizarre"
          className="surface-plate flex flex-col justify-between gap-4 rounded-2xl p-5 transition hover:border-talisman/50 sm:p-6"
        >
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-talisman" />
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-talisman">
                {t("Da Nuo Fate Trial", "道诡大傩测试")}
              </div>
              <div className="mt-1 font-cinzel text-base font-bold text-ink sm:text-lg">
                {t(
                  "Which Da Nuo Sect Claims Your Sanity?",
                  "五关抉择 · 看你落入哪一派门墙"
                )}
              </div>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-talisman sm:text-sm">
            <span>{t("Take Da Nuo Quiz", "测测大傩命格")}</span>
            <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </div>

      {/* Bottom Links */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line/10 pt-6 text-sm">
        <Link href="/" className="font-medium text-gold hover:underline">
          ← {t("Back to Exhibition Gallery", "返回主展厅")}
        </Link>
        <Link href="/exhibitions" className="text-ink-secondary hover:text-gold">
          {t("Browse All Exhibitions →", "浏览全站展厅目录 →")}
        </Link>
      </div>
    </div>
  );
}
