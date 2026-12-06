"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  LayoutGrid,
  List,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import {
  GENRE_META,
  NOVEL_CATALOG,
  getLiveNovels,
  getUpcomingNovels,
  type NovelGenre,
} from "@/data/catalog";

type StatusFilter = "all" | "live" | "upcoming";
type GenreFilter = "all" | NovelGenre;
type SortMode = "index" | "live-first" | "title";
type ViewMode = "cards" | "compact";

export function ExhibitionsDirectoryContent() {
  const { lang, t } = useLanguage();
  const { theme } = useTheme();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [genreFilter, setGenreFilter] = useState<GenreFilter>("all");
  const [sortMode, setSortMode] = useState<SortMode>("index");
  const [viewMode, setViewMode] = useState<ViewMode>("cards");

  const liveCount = getLiveNovels().length;
  const upcomingCount = getUpcomingNovels().length;
  const genreCount = Object.keys(GENRE_META).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = NOVEL_CATALOG.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (genreFilter !== "all" && item.genre !== genreFilter) return false;
      if (!q) return true;
      const haystack = [
        item.title,
        item.zhTitle,
        item.shortTitle,
        item.zhShortTitle,
        item.author,
        item.zhAuthor,
        item.genreLabel,
        item.zhGenreLabel,
        item.tagline,
        item.zhTagline,
        item.summary,
        item.zhSummary,
        ...item.highlights.map((h) => `${h.en} ${h.zh}`),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (sortMode === "live-first") {
      return [...list].sort((a, b) => {
        if (a.status === b.status) return a.index.localeCompare(b.index);
        return a.status === "live" ? -1 : 1;
      });
    }
    if (sortMode === "title") {
      return [...list].sort((a, b) =>
        (lang === "zh" ? a.zhTitle : a.title).localeCompare(
          lang === "zh" ? b.zhTitle : b.title
        )
      );
    }
    return list;
  }, [query, statusFilter, genreFilter, sortMode, lang]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-line/10 pb-8 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            {t("MERIDIAN Catalog Directory", "MERIDIAN 全站展厅档案馆")}
          </span>
          <h1 className="mt-3 font-cinzel text-3xl font-bold text-ink sm:text-4xl lg:text-[2.65rem]">
            {t("All Exhibitions Directory", "全站作品展厅目录")}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            {t(
              "Browse every live interactive worldbuilding atlas and upcoming archive entry. Filter by genre, status, or keyword—built to scale seamlessly as new works join MERIDIAN.",
              "按题材、开放状态或关键词检索 MERIDIAN 收录的全部交互图鉴与筹备书目。无论馆藏扩展到多少部作品，都能快速定位直达。"
            )}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 text-gold">
            {t(`${liveCount} Live`, `已开放 ${liveCount} 部`)}
          </span>
          <span className="rounded-full border border-line/15 bg-stage px-3 py-1.5 text-ink-secondary">
            {t(`${upcomingCount} Upcoming`, `筹备中 ${upcomingCount} 部`)}
          </span>
          <span className="rounded-full border border-line/15 bg-stage px-3 py-1.5 text-ink-muted">
            {t(`${genreCount} Genres`, `${genreCount} 大题材`)}
          </span>
        </div>
      </div>

      {/* Scalable Control Bar */}
      <div className="surface-plate mt-8 space-y-4 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="flex flex-1 items-center gap-2.5 rounded-xl border border-line/15 bg-stage/70 px-3.5 py-2.5 transition focus-within:border-gold focus-within:bg-surface focus-within:ring-2 focus-within:ring-gold/15">
            <Search className="h-4 w-4 shrink-0 text-ink-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(
                "Search title, author, power system, or tag...",
                "搜索书名、作者、境界体系或标签..."
              )}
              className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={t("Clear search", "清空搜索")}
                className="rounded-md p-0.5 text-ink-muted hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Status Segmented Control */}
            <div className="inline-flex rounded-xl border border-line/10 bg-stage/80 p-1">
              {(
                [
                  { id: "all", en: "All", zh: "全部" },
                  { id: "live", en: "Live", zh: "已开放" },
                  { id: "upcoming", en: "Upcoming", zh: "筹备中" },
                ] as const
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStatusFilter(s.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    statusFilter === s.id
                      ? "bg-surface text-ink shadow-sm"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {lang === "zh" ? s.zh : s.en}
                </button>
              ))}
            </div>

            {/* Sort Select */}
            <select
              aria-label={t("Sort exhibitions", "排序方式")}
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              className="rounded-xl border border-line/12 bg-surface px-3 py-2 text-xs font-semibold text-ink-secondary outline-none transition hover:border-line/25"
            >
              <option value="index">{t("Sort: Catalog Index", "按馆藏编号")}</option>
              <option value="live-first">{t("Sort: Live First", "已开放优先")}</option>
              <option value="title">{t("Sort: Title A–Z", "按书名排序")}</option>
            </select>

            {/* View Toggle */}
            <div className="inline-flex rounded-xl border border-line/10 bg-stage/80 p-1">
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                aria-label={t("Editorial Cards View", "图文卡片视图")}
                title={t("Editorial Cards", "图文卡片视图")}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  viewMode === "cards"
                    ? "bg-surface text-ink shadow-sm"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t("Cards", "卡片")}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("compact")}
                aria-label={t("Compact Index List", "紧凑目录视图")}
                title={t("Compact Index List", "紧凑目录视图")}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  viewMode === "compact"
                    ? "bg-surface text-ink shadow-sm"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t("Compact", "目录")}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Genre Chips */}
        <div className="flex flex-wrap items-center gap-2 border-t border-line/10 pt-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            {t("Genre:", "题材筛选：")}
          </span>
          <button
            type="button"
            onClick={() => setGenreFilter("all")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              genreFilter === "all"
                ? "border border-gold/45 bg-gold/12 text-ink"
                : "border border-line/10 bg-stage/60 text-ink-muted hover:text-ink"
            }`}
          >
            {t("All Genres", "全部题材")}
          </button>
          {(Object.keys(GENRE_META) as NovelGenre[]).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGenreFilter(g)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                genreFilter === g
                  ? "border border-gold/45 bg-gold/12 text-ink"
                  : "border border-line/10 bg-stage/60 text-ink-muted hover:text-ink"
              }`}
            >
              {lang === "zh" ? GENRE_META[g].zh : GENRE_META[g].en}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-xs text-ink-muted">
        <span>
          {t(
            `Showing ${filtered.length} of ${NOVEL_CATALOG.length} cataloged works`,
            `共显示 ${filtered.length} / ${NOVEL_CATALOG.length} 部收录书目`
          )}
        </span>
        {(query || statusFilter !== "all" || genreFilter !== "all") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setStatusFilter("all");
              setGenreFilter("all");
            }}
            className="font-medium text-gold hover:underline"
          >
            {t("Reset filters", "重置筛选")}
          </button>
        )}
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="surface-plate mt-6 rounded-2xl px-6 py-12 text-center">
          <BookOpen className="mx-auto h-8 w-8 text-gold/70" />
          <h2 className="mt-3 font-cinzel text-lg font-bold text-ink">
            {t("No matching works found", "暂未匹配到相关作品")}
          </h2>
          <p className="mt-1.5 text-sm text-ink-secondary">
            {t(
              "Try clearing filters or suggest a classic web novel for our next exhibition.",
              "可以清空筛选条件，或前往投稿页告诉我们你最想看到的下一部作品。"
            )}
          </p>
          <Link
            href="/contact"
            className="btn-luxury-gold mt-5 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t("Suggest a Novel", "许愿新展厅")}</span>
          </Link>
        </div>
      ) : viewMode === "compact" ? (
        /* Compact Index List View — built for 20-50+ works */
        <div className="surface-plate mt-5 divide-y divide-line/10 overflow-hidden rounded-2xl">
          {filtered.map((item) => {
            const title = lang === "zh" ? item.zhTitle : item.title;
            const author = lang === "zh" ? item.zhAuthor : item.author;
            const genre = lang === "zh" ? item.zhGenreLabel : item.genreLabel;
            const scale = lang === "zh" ? item.scaleLabel.zh : item.scaleLabel.en;
            const accent =
              theme === "dark" ? item.accentHex : item.accentLightHex;
            const isLive = item.status === "live" && item.href;

            const inner = (
              <div className="flex flex-col gap-3 px-5 py-4 transition hover:bg-stage/55 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="h-9 w-[3px] shrink-0 rounded-full"
                    style={{ backgroundColor: accent }}
                  />
                  <span className="shrink-0 font-mono text-xs font-semibold text-ink-muted">
                    {item.index}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-cinzel text-base font-bold text-ink">
                        {title}
                      </span>
                      <span className="text-xs text-ink-muted">· {author}</span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-ink-secondary">
                      {lang === "zh" ? item.zhTagline : item.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
                  <span className="rounded-lg border border-line/10 bg-stage/70 px-2.5 py-1 text-[11px] font-medium text-ink-secondary">
                    {genre}
                  </span>
                  <span className="hidden rounded-lg border border-line/10 bg-stage/70 px-2.5 py-1 font-mono text-[11px] text-ink-muted md:inline-block">
                    {scale}
                  </span>
                  {isLive ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold">
                      {t("Open", "进入")}
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  ) : (
                    <span className="rounded-full border border-line/15 bg-surface px-3 py-1 text-xs font-medium text-ink-muted">
                      {t("Upcoming", "筹备中")}
                    </span>
                  )}
                </div>
              </div>
            );

            return isLive && item.href ? (
              <Link key={item.id} href={item.href} className="block">
                {inner}
              </Link>
            ) : (
              <div key={item.id}>{inner}</div>
            );
          })}
        </div>
      ) : (
        /* Editorial Cards Grid View */
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const title = lang === "zh" ? item.zhTitle : item.title;
            const author = lang === "zh" ? item.zhAuthor : item.author;
            const genre = lang === "zh" ? item.zhGenreLabel : item.genreLabel;
            const summary = lang === "zh" ? item.zhSummary : item.summary;
            const scale = lang === "zh" ? item.scaleLabel.zh : item.scaleLabel.en;
            const accent =
              theme === "dark" ? item.accentHex : item.accentLightHex;
            const isLive = item.status === "live" && item.href;

            const cardBody = (
              <div className="surface-plate group flex h-full flex-col justify-between overflow-hidden rounded-2xl transition hover:-translate-y-0.5 hover:border-line/25">
                {item.coverImage ? (
                  <div className="relative h-44 w-full overflow-hidden border-b border-line/10 bg-[#141312]">
                    <img
                      src={item.coverImage}
                      alt={title}
                      width={1376}
                      height={768}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                    />
                    <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between gap-2">
                      <span
                        className="rounded-md border border-white/15 bg-black/50 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] backdrop-blur-sm"
                        style={{ color: item.accentHex }}
                      >
                        No. {item.index}
                      </span>
                      <span className="rounded-full border border-white/15 bg-black/45 px-2.5 py-0.5 text-[11px] font-medium text-[#EFECE6] backdrop-blur-sm">
                        {genre}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between border-b border-line/10 bg-stage/60 px-5 py-4">
                    <span
                      className="font-mono text-xs font-semibold uppercase tracking-[0.2em]"
                      style={{ color: accent }}
                    >
                      No. {item.index}
                    </span>
                    <span className="rounded-full border border-line/15 bg-surface px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
                      {genre}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-cinzel text-xl font-bold text-ink transition-colors group-hover:text-gold">
                        {title}
                      </h2>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          isLive
                            ? "bg-gold/15 text-gold"
                            : "border border-line/15 bg-stage text-ink-muted"
                        }`}
                      >
                        {isLive ? t("Live", "开放") : t("Soon", "筹备")}
                      </span>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                      <span>{author}</span>
                      <span>·</span>
                      <span className="font-mono">{scale}</span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.highlights.map((hl, i) => (
                        <span
                          key={i}
                          className="rounded-lg border border-line/10 bg-stage/75 px-2.5 py-1 text-xs font-medium text-ink-secondary"
                        >
                          {lang === "zh" ? hl.zh : hl.en}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-line/10 pt-3.5 text-sm font-semibold">
                    {isLive ? (
                      <>
                        <span className="text-ink group-hover:text-gold">
                          {t("Open Exhibit", "进入展厅")}
                        </span>
                        <ArrowRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-gold" />
                      </>
                    ) : (
                      <>
                        <span className="text-ink-muted">
                          {t("In Editorial Curation", "资料校对筹备中")}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-ink-muted" />
                      </>
                    )}
                  </div>
                </div>
              </div>
            );

            return isLive && item.href ? (
              <Link key={item.id} href={item.href} className="block h-full">
                {cardBody}
              </Link>
            ) : (
              <Link key={item.id} href="/contact" className="block h-full">
                {cardBody}
              </Link>
            );
          })}
        </div>
      )}

      {/* Suggest next work banner */}
      <div className="surface-plate-gold mt-12 flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            {t("Expand the Archive", "共建后续书单")}
          </div>
          <p className="mt-1.5 text-sm text-ink-secondary">
            {t(
              "Want to see Renegade Immortal, Shadow Slave, Cradle, or another epic mapped next? Send us a vote.",
              "想让《仙逆》《诡秘之主2》《凡人修仙传》或你最爱的长篇成为下一座交互展厅？欢迎来信许愿。"
            )}
          </p>
        </div>
        <Link
          href="/contact"
          className="btn-luxury-gold inline-flex shrink-0 items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold sm:text-sm"
        >
          <span>{t("Request Exhibition", "许愿新展厅")}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
