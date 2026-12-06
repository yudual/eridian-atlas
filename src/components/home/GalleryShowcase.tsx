"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  Layers,
  Library,
  Search,
  Sparkles,
  Table2,
  X,
} from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { BrandMark } from "@/components/BrandMark";
import {
  AtmosphericWash,
  EASE_EDITORIAL,
  Reveal,
  SPRING_SNAPPY,
} from "@/components/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import {
  GENRE_META,
  NOVEL_CATALOG,
  getFeaturedNovels,
  getLiveNovels,
  getUpcomingNovels,
  type NovelCatalogItem,
  type NovelGenre,
} from "@/data/catalog";
import { LORE_GUIDES } from "@/data/guides";
import { dispatchOpenSearch } from "@/lib/focusBus";

type FilterValue = "all" | NovelGenre | "upcoming";

const HOME_LIVE_CAP = 6;

function BookplateHeader({
  item,
  theme,
  lang,
  compact = false,
}: {
  item: NovelCatalogItem;
  theme: "light" | "dark";
  lang: "en" | "zh";
  compact?: boolean;
}) {
  const isRi = item.theme === "cinnabar";
  const accent = theme === "dark" ? item.accentHex : item.accentLightHex;

  if (item.coverImage) {
    return (
      <div
        className={`relative w-full overflow-hidden border-b border-line/10 bg-[#141312] ${
          compact ? "h-44 sm:h-52" : "h-48 sm:h-56"
        }`}
      >
        <img
          src={item.coverImage}
          alt={lang === "zh" ? item.zhTitle : item.title}
          width={1376}
          height={768}
          decoding="async"
          loading={compact ? undefined : "lazy"}
          fetchPriority={compact ? "high" : undefined}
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
            {lang === "zh" ? item.zhGenreLabel : item.genreLabel}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full items-center justify-between overflow-hidden border-b border-line/10 px-6 ${
        compact ? "h-24 sm:h-28" : "h-28 sm:h-32"
      }`}
      style={{
        background: isRi
          ? theme === "dark"
            ? "linear-gradient(135deg, rgba(217,88,80,0.2) 0%, rgba(104,187,162,0.08) 60%, rgba(28,26,23,0.9) 100%)"
            : "linear-gradient(135deg, rgba(174,47,41,0.13) 0%, rgba(31,106,84,0.07) 58%, rgba(253,251,247,0.96) 100%)"
          : theme === "dark"
          ? "linear-gradient(135deg, rgba(223,193,128,0.2) 0%, rgba(120,90,170,0.1) 60%, rgba(28,26,23,0.9) 100%)"
          : "linear-gradient(135deg, rgba(148,104,30,0.14) 0%, rgba(180,145,75,0.08) 58%, rgba(253,251,247,0.96) 100%)",
      }}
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

      <div className="relative z-10 flex items-center gap-3">
        <span
          className="font-mono text-xs font-semibold uppercase tracking-[0.22em]"
          style={{ color: accent }}
        >
          No. {item.index}
        </span>
        <span className="h-px w-8 bg-line/20" />
      </div>

      <div className="relative z-10 opacity-85 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
        {isRi ? (
          <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
            <rect
              x="10"
              y="10"
              width="44"
              height="44"
              rx="10"
              fill="none"
              stroke={accent}
              strokeWidth="1.5"
              strokeOpacity="0.6"
            />
            <circle
              cx="32"
              cy="32"
              r="14"
              fill="none"
              stroke="rgb(var(--rgb-jade))"
              strokeWidth="1.3"
              strokeDasharray="3 3"
            />
            <text
              x="32"
              y="38"
              textAnchor="middle"
              fill={accent}
              fontSize="18"
              fontWeight="700"
              fontFamily="serif"
            >
              {lang === "zh" ? "蛊" : "GU"}
            </text>
          </svg>
        ) : (
          <BrandMark theme="gold" size="md" className="h-12 w-12" />
        )}
      </div>
    </div>
  );
}

export function GalleryShowcase() {
  const { lang, t } = useLanguage();
  const { theme } = useTheme();
  const [filter, setFilter] = useState<FilterValue>("all");
  const [catalogQuery, setCatalogQuery] = useState("");
  const [activeFolioIdx, setActiveFolioIdx] = useState<number>(0);

  const spotlightItems = useMemo(() => getFeaturedNovels(4), []);
  const totalLiveCount = useMemo(() => getLiveNovels().length, []);
  const totalUpcomingCount = useMemo(() => getUpcomingNovels().length, []);
  const safeIdx =
    spotlightItems.length > 0 ? activeFolioIdx % spotlightItems.length : 0;
  const activeFolio = spotlightItems[safeIdx] ?? spotlightItems[0];
  const backFolio =
    spotlightItems.length > 1
      ? spotlightItems[(safeIdx + 1) % spotlightItems.length]
      : null;

  const filterOptions: { value: FilterValue; en: string; zh: string }[] = [
    { value: "all", en: "All", zh: "全部" },
    ...(Object.keys(GENRE_META) as NovelGenre[]).map((g) => ({
      value: g,
      en: GENRE_META[g].en,
      zh: GENRE_META[g].zh,
    })),
    { value: "upcoming", en: "Upcoming", zh: "筹备中" },
  ];

  const normalizedQuery = catalogQuery.trim().toLowerCase();

  const matchingLiveItems = useMemo(() => {
    return NOVEL_CATALOG.filter((item) => {
      if (item.status !== "live") return false;
      if (filter === "upcoming") return false;
      if (filter !== "all" && item.genre !== filter) return false;
      if (!normalizedQuery) return true;
      return (
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.zhTitle.toLowerCase().includes(normalizedQuery) ||
        item.author.toLowerCase().includes(normalizedQuery) ||
        item.zhAuthor.toLowerCase().includes(normalizedQuery) ||
        item.tagline.toLowerCase().includes(normalizedQuery) ||
        item.zhTagline.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [filter, normalizedQuery]);

  const displayedLiveItems = matchingLiveItems.slice(0, HOME_LIVE_CAP);
  const hasMoreLive = matchingLiveItems.length > HOME_LIVE_CAP;

  const upcomingItems = useMemo(() => {
    return NOVEL_CATALOG.filter((item) => {
      if (item.status !== "upcoming") return false;
      if (filter !== "all" && filter !== "upcoming" && item.genre !== filter) {
        return false;
      }
      if (!normalizedQuery) return true;
      return (
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.zhTitle.toLowerCase().includes(normalizedQuery) ||
        item.author.toLowerCase().includes(normalizedQuery) ||
        item.zhAuthor.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [filter, normalizedQuery]);

  const pillars = [
    {
      icon: Eye,
      enTitle: "Visual-First Diagrams",
      zhTitle: "一图胜千言",
      enBody: "Pathways & ranks as interactive charts.",
      zhBody: "序列与境界全部图表化。",
    },
    {
      icon: Sparkles,
      enTitle: "Interactive Lore Labs",
      zhTitle: "交互式图鉴实验室",
      enBody: "Simulate potions, pathways & 6-axis combat.",
      zhBody: "魔药扮演、途径互换与六维雷达图。",
    },
    {
      icon: Layers,
      enTitle: "Scalable Directory",
      zhTitle: "可扩展馆藏目录",
      enBody: "Built to filter dozens of worlds effortlessly.",
      zhBody: "支持多书目按题材与关键词快速检索。",
    },
  ];

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Atmospheric Layered Editorial Hero */}
      <section className="relative overflow-hidden border-b border-line/10">
        <AtmosphericWash variant="home" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-22">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy — Scalable Archive Entry */}
            <div className="lg:col-span-7">
              <m.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-gold"
              >
                {t("Meridian Literary Atlas", "Meridian 文学视觉图鉴")}
              </m.p>

              <m.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.07, ease: EASE_EDITORIAL }}
                className="mt-4 font-cinzel text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.45rem] lg:leading-[1.1]"
              >
                {lang === "zh" ? (
                  <>
                    东方网文世界观
                    <span className="text-gradient-gold">视觉图鉴</span>
                  </>
                ) : (
                  <>
                    Visual Atlas of{" "}
                    <span className="text-gradient-gold">Chinese Web Fiction</span>
                  </>
                )}
              </m.h1>

              <m.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: EASE_EDITORIAL }}
                className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-secondary sm:text-xl"
              >
                {t(
                  "Interactive lore maps, power tiers, and deep companion essays across classic web fiction worlds.",
                  "零门槛交互图谱与深度世界观导读——一站式看懂经典东方长篇的境界体系、势力脉络与原著规则。"
                )}
              </m.p>

              {/* Scalable Primary CTAs (Directory + Deep Guides) */}
              <m.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.21, ease: EASE_EDITORIAL }}
                className="mt-7 flex flex-wrap items-center gap-3.5"
              >
                <Link
                  href="/exhibitions"
                  className="btn-luxury-gold group inline-flex items-center gap-2 rounded-xl px-6 py-3 text-[15px] font-medium active:scale-95"
                >
                  <Library className="h-4 w-4" />
                  <span>{t("Browse All Exhibitions", "浏览全站展厅目录")}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/guides"
                  className="surface-plate group inline-flex items-center gap-2 rounded-xl px-6 py-3 text-[15px] font-medium text-ink hover:border-gold/45 active:scale-95"
                >
                  <BookOpen className="h-4 w-4 text-gold" />
                  <span>{t("Read Deep Lore Guides", "进入深度导读专栏")}</span>
                  <ArrowUpRight className="h-4 w-4 text-gold transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </m.div>

              {/* Quick Archive Search Trigger + Dynamic Scale Counter */}
              <m.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.27, ease: EASE_EDITORIAL }}
                className="mt-5 max-w-xl space-y-3"
              >
                <button
                  type="button"
                  onClick={dispatchOpenSearch}
                  className="surface-plate group flex w-full items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-left transition hover:border-gold/45"
                >
                  <span className="flex min-w-0 items-center gap-2.5 text-sm text-ink-muted group-hover:text-ink-secondary">
                    <Search className="h-4 w-4 shrink-0 text-gold" />
                    <span className="truncate">
                      {t(
                        "Search 22 pathways, Gu ranks, characters, terms...",
                        "快捷全站检索：22 条途径、九转仙蛊、人物与词条..."
                      )}
                    </span>
                  </span>
                  <span className="shrink-0 rounded-md border border-line/15 bg-stage px-2 py-0.5 font-mono text-[11px] font-semibold text-ink-muted">
                    ⌘K
                  </span>
                </button>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-ink-muted">
                  <span>
                    <strong className="text-ink">{totalLiveCount}</strong>{" "}
                    {t("Live Exhibits", "座已开放展厅")}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    <strong className="text-ink">{totalUpcomingCount}</strong>{" "}
                    {t("In Curation", "部筹备中")}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    <strong className="text-ink">{LORE_GUIDES.length}</strong>{" "}
                    {t("Deep Essays", "篇深度导读")}
                  </span>
                  <span aria-hidden="true">·</span>
                  <Link
                    href="/quiz/lotm-pathway"
                    className="inline-flex items-center gap-1 font-semibold text-gold hover:underline"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>{t("Take LOTM Pathway Quiz", "测测诡秘本命途径")}</span>
                  </Link>
                </div>
              </m.div>
            </div>

            {/* Right Interactive Curated Spotlight Deck (Scales to N Featured Works) */}
            <m.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE_EDITORIAL }}
              className="lg:col-span-5"
            >
              <div className="relative mx-auto max-w-md pt-2">
                {backFolio && (
                  <div
                    aria-hidden="true"
                    className="surface-plate absolute inset-x-3 top-4 bottom-14 translate-x-2 translate-y-2 rotate-2 rounded-2xl opacity-65"
                  />
                )}

                <AnimatePresence mode="wait">
                  {activeFolio && (
                    <m.div
                      key={activeFolio.id}
                      initial={{ opacity: 0, y: 10, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.985 }}
                      transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                      className="surface-plate group relative overflow-hidden rounded-2xl"
                    >
                      <BookplateHeader
                        item={activeFolio}
                        theme={theme}
                        lang={lang}
                        compact
                      />

                      <div className="p-5 sm:p-6">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                            {t("Curated Spotlight", "馆长精选展厅")} ·{" "}
                            {String(safeIdx + 1).padStart(2, "0")} /{" "}
                            {String(spotlightItems.length).padStart(2, "0")}
                          </span>
                          <span
                            className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              activeFolio.theme === "cinnabar"
                                ? "bg-cinnabar/12 text-cinnabar"
                                : "bg-gold/15 text-gold"
                            }`}
                          >
                            {t("Live", "开放")}
                          </span>
                        </div>

                        <h2 className="mt-2 font-cinzel text-2xl font-bold text-ink">
                          {lang === "zh"
                            ? activeFolio.zhTitle
                            : activeFolio.title}
                        </h2>
                        <p className="mt-1 text-xs text-ink-muted">
                          {lang === "zh"
                            ? activeFolio.zhAuthor
                            : activeFolio.author}{" "}
                          ·{" "}
                          {lang === "zh"
                            ? activeFolio.scaleLabel.zh
                            : activeFolio.scaleLabel.en}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {activeFolio.highlights.map((hl, hlIdx) => (
                            <span
                              key={hlIdx}
                              className="rounded-lg border border-line/10 bg-stage/75 px-2.5 py-1 text-xs font-medium text-ink-secondary"
                            >
                              {lang === "zh" ? hl.zh : hl.en}
                            </span>
                          ))}
                        </div>

                        {activeFolio.href && (
                          <Link
                            href={activeFolio.href}
                            className="mt-4 flex items-center justify-between border-t border-line/10 pt-3.5 text-sm font-semibold text-ink transition hover:text-gold"
                          >
                            <span>{t("Open Exhibit", "点击进入展厅")}</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Link>
                        )}
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>

                {/* Scalable Spotlight Carousel Bar */}
                {spotlightItems.length > 0 && (
                  <div className="relative z-10 mt-4 flex items-center gap-1.5 rounded-xl border border-line/10 bg-stage/75 p-1">
                    {spotlightItems.length > 1 && (
                      <button
                        type="button"
                        aria-label={t("Previous featured exhibit", "上一部精选展厅")}
                        onClick={() =>
                          setActiveFolioIdx(
                            (safeIdx - 1 + spotlightItems.length) %
                              spotlightItems.length
                          )
                        }
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted transition hover:bg-surface hover:text-ink"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                    )}

                    <div className="no-scrollbar flex flex-1 items-center gap-1 overflow-x-auto">
                      {spotlightItems.map((folio, idx) => {
                        const active = idx === safeIdx;
                        return (
                          <button
                            key={folio.id}
                            type="button"
                            onClick={() => setActiveFolioIdx(idx)}
                            className={`relative flex-1 shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                              active
                                ? "text-ink"
                                : "text-ink-muted hover:text-ink"
                            }`}
                          >
                            {active && (
                              <m.span
                                layoutId="hero-folio-tab"
                                transition={SPRING_SNAPPY}
                                className="absolute inset-0 rounded-lg bg-surface shadow-sm"
                              />
                            )}
                            <span className="relative z-10">
                              {folio.index} ·{" "}
                              {lang === "zh"
                                ? folio.zhShortTitle
                                : folio.shortTitle}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {spotlightItems.length > 1 && (
                      <button
                        type="button"
                        aria-label={t("Next featured exhibit", "下一部精选展厅")}
                        onClick={() =>
                          setActiveFolioIdx((safeIdx + 1) % spotlightItems.length)
                        }
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted transition hover:bg-surface hover:text-ink"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </m.div>
          </div>
        </div>
      </section>

      {/* Curated Exhibitions */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal>
          <div className="flex flex-col gap-5 border-b border-line/10 pb-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                  {t("Curated Exhibitions", "精选主题展厅")}
                </p>
                <h2 className="mt-1.5 font-cinzel text-2xl font-semibold text-ink sm:text-3xl">
                  {t("Explore by World", "按世界观进入展厅")}
                </h2>
              </div>

              <Link
                href="/exhibitions"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:underline"
              >
                <span>
                  {t(
                    `Full Directory (${NOVEL_CATALOG.length} Works)`,
                    `进入全站目录（共 ${NOVEL_CATALOG.length} 部）`
                  )}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                {filterOptions.map((opt) => {
                  const active = filter === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setFilter(opt.value)}
                      className={`relative shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-medium transition sm:text-sm ${
                        active
                          ? "text-ink"
                          : "border border-line/10 bg-surface text-ink-muted hover:border-line/25 hover:text-ink"
                      }`}
                    >
                      {active && (
                        <m.span
                          layoutId="home-filter-pill"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-xl border border-gold/45 bg-gold/12"
                        />
                      )}
                      <span className="relative z-10">
                        {lang === "zh" ? opt.zh : opt.en}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Inline quick filter input */}
              <div className="flex w-full items-center gap-2 rounded-xl border border-line/12 bg-surface px-3 py-2 focus-within:border-gold lg:w-64">
                <Search className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
                <input
                  type="text"
                  value={catalogQuery}
                  onChange={(e) => setCatalogQuery(e.target.value)}
                  placeholder={t("Filter works...", "筛选书名/作者...")}
                  className="w-full bg-transparent text-xs text-ink placeholder:text-ink-muted outline-none sm:text-sm"
                />
                {catalogQuery && (
                  <button
                    type="button"
                    onClick={() => setCatalogQuery("")}
                    aria-label={t("Clear filter", "清空筛选")}
                    className="text-ink-muted hover:text-ink"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Live Exhibits Grid (Capped on Home for Scalability) */}
        {displayedLiveItems.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
            {displayedLiveItems.map((item, idx) => {
              const title = lang === "zh" ? item.zhTitle : item.title;
              const author = lang === "zh" ? item.zhAuthor : item.author;
              const summary = lang === "zh" ? item.zhSummary : item.summary;

              return (
                <Reveal key={item.id} delay={idx * 0.08}>
                  <m.div whileHover={{ y: -4 }} transition={SPRING_SNAPPY}>
                    <Link
                      href={item.href ?? "/exhibitions"}
                      className="surface-plate group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl hover:border-line/25"
                    >
                      <BookplateHeader item={item} theme={theme} lang={lang} />

                      <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                        <div>
                          <div className="flex items-baseline justify-between gap-3">
                            <h3 className="font-cinzel text-2xl font-semibold text-ink transition-colors group-hover:text-gold sm:text-[26px]">
                              {title}
                            </h3>
                            <span className="shrink-0 text-xs font-medium text-ink-muted">
                              {author}
                            </span>
                          </div>

                          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
                            {summary}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {item.highlights.map((hl, hlIdx) => (
                              <span
                                key={hlIdx}
                                className="rounded-lg border border-line/10 bg-stage/75 px-3 py-1 text-[13px] font-medium text-ink-secondary"
                              >
                                {lang === "zh" ? hl.zh : hl.en}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-line/10 pt-4 text-[15px] font-semibold text-ink">
                          <span className="transition-colors group-hover:text-gold">
                            {t("Open Exhibit", "进入展厅")}
                          </span>
                          <ArrowRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-1.5 group-hover:text-gold" />
                        </div>
                      </div>
                    </Link>
                  </m.div>
                </Reveal>
              );
            })}
          </div>
        )}

        {hasMoreLive && (
          <div className="mt-8 text-center">
            <Link
              href="/exhibitions"
              className="btn-luxury-gold inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
            >
              <span>
                {t(
                  `View All ${matchingLiveItems.length} Live Exhibitions`,
                  `查看全部 ${matchingLiveItems.length} 座已开放展厅`
                )}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}

        {/* Upcoming Shelves */}
        {upcomingItems.length > 0 && (
          <div className="mt-12">
            <Reveal>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                {t("Upcoming Shelves", "后续筹备书目")}
              </p>
            </Reveal>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {upcomingItems.map((item, idx) => {
                const title = lang === "zh" ? item.zhTitle : item.title;
                const author = lang === "zh" ? item.zhAuthor : item.author;
                const genre = lang === "zh" ? item.zhGenreLabel : item.genreLabel;
                const summary = lang === "zh" ? item.zhSummary : item.summary;

                return (
                  <Reveal key={item.id} delay={idx * 0.08}>
                    <div className="surface-plate rounded-2xl p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-ink-muted">
                          {genre}
                        </span>
                        <span className="rounded-full border border-line/12 bg-stage/75 px-2.5 py-0.5 text-xs font-medium text-ink-muted">
                          {t("Curating", "筹备中")}
                        </span>
                      </div>

                      <h3 className="mt-3 font-cinzel text-xl font-semibold text-ink">
                        {title}
                      </h3>
                      <p className="mt-1 text-sm text-ink-muted">{author}</p>
                      <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                        {summary}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        )}

        {displayedLiveItems.length === 0 && upcomingItems.length === 0 && (
          <div className="surface-plate mt-8 rounded-2xl p-8 text-center text-sm text-ink-muted">
            {t(
              "No exhibits match your current filter. Try resetting or searching the full directory.",
              "当前筛选条件下暂无匹配书目，可清空搜索或前往全站目录浏览。"
            )}
          </div>
        )}

        {/* Featured Lore Guides */}
        <div className="mt-14 border-t border-line/10 pt-12">
          <Reveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  {t("Companion Monographs", "原创深度导读专栏")}
                </p>
                <h2 className="mt-1.5 font-cinzel text-2xl font-semibold text-ink sm:text-3xl">
                  {t("Featured Lore Guides", "精选世界观深挖文章")}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/quiz/lotm-pathway"
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold transition hover:bg-gold/15"
                >
                  <Sparkles className="h-3 w-3" />
                  <span>{t("LOTM Pathway Quiz", "诡秘途径测试")}</span>
                </Link>
                <Link
                  href="/guides"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:underline"
                >
                  <span>
                    {t(
                      `View All ${LORE_GUIDES.length} Guides`,
                      `查看全部 ${LORE_GUIDES.length} 篇导读`
                    )}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {LORE_GUIDES.slice(0, 4).map((guide, idx) => {
              const isRi = guide.category === "ri";
              const tableCount = guide.sections.filter((s) => Boolean(s.table)).length;

              return (
                <Reveal key={guide.slug} delay={idx * 0.05}>
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="surface-plate group flex h-full flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-gold/45 sm:p-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            isRi
                              ? "bg-cinnabar/12 text-cinnabar"
                              : "bg-gold/15 text-gold"
                          }`}
                        >
                          {lang === "zh"
                            ? guide.zhCategoryLabel
                            : guide.enCategoryLabel}
                        </span>
                        <div className="flex items-center gap-2.5 text-xs text-ink-muted">
                          {tableCount > 0 && (
                            <span className="inline-flex items-center gap-1 rounded-md border border-line/10 bg-stage px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
                              <Table2 className="h-3 w-3 text-gold" />
                              {t("Tables + Deep Dive", "含对照表与深挖")}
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

                      <h3 className="mt-3 font-cinzel text-lg font-bold leading-snug text-ink transition-colors group-hover:text-gold">
                        {lang === "zh" ? guide.zhTitle : guide.enTitle}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
                        {lang === "zh" ? guide.zhSubtitle : guide.enSubtitle}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-line/10 pt-3 text-xs font-semibold text-ink-secondary">
                      <span className="inline-flex items-center gap-1.5 group-hover:text-gold">
                        <BookOpen className="h-3.5 w-3.5 text-gold" />
                        {t("Read Deep Monograph", "阅读深度专题")}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-gold" />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>

        <AdSlot variant="editorial" className="mt-12" />

        {/* Compact 3-Pillar Strip */}
        <div className="mt-12 border-t border-line/10 pt-10">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={idx} delay={idx * 0.06}>
                  <div className="surface-plate flex items-center gap-4 rounded-2xl px-5 py-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line/12 bg-stage text-gold">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-ink">
                        {lang === "zh" ? pillar.zhTitle : pillar.enTitle}
                      </h3>
                      <p className="mt-0.5 text-xs text-ink-secondary">
                        {lang === "zh" ? pillar.zhBody : pillar.enBody}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Editorial Mission & About Card */}
          <Reveal delay={0.1}>
            <div className="surface-plate-gold mt-6 flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
              <div className="max-w-2xl">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  {t("About MERIDIAN Atlas", "关于 MERIDIAN Atlas")}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {t(
                    "Curated independently from primary Chinese texts and official English translations, MERIDIAN transforms dense cultivation and Beyonder lore into spoiler-safe diagrams with zero pirated chapters.",
                    "本站由独立站长对照原著文本与官方译本手工校对整理，专注打造零剧透、零盗版的网文世界观视觉图鉴与深度导读。"
                  )}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2.5">
                <Link
                  href="/about"
                  className="btn-luxury-gold inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
                >
                  <span>{t("About Us", "关于我们")}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/contact"
                  className="surface-plate inline-flex items-center rounded-xl px-4 py-2.5 text-xs font-medium text-ink hover:border-gold/50 sm:text-sm"
                >
                  {t("Contribute", "投稿勘误")}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
