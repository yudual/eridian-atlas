"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight, ArrowUpRight, Eye, Layers, ShieldCheck } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { BrandMark } from "@/components/BrandMark";
import {
  AtmosphericWash,
  EASE_EDITORIAL,
  Reveal,
  SPRING_SNAPPY,
} from "@/components/MotionPrimitives";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { NOVEL_CATALOG, type NovelCatalogItem, type NovelGenre } from "@/data/catalog";

type FilterValue = "all" | NovelGenre | "upcoming";

function BookplateHeader({
  item,
  theme,
  compact = false,
}: {
  item: NovelCatalogItem;
  theme: "light" | "dark";
  compact?: boolean;
}) {
  const isRi = item.theme === "cinnabar";
  const accent = theme === "dark" ? item.accentHex : item.accentLightHex;

  if (item.coverImage) {
    return (
      <div
        className={`relative w-full overflow-hidden border-b border-line/10 ${
          compact ? "h-24 sm:h-28" : "h-28 sm:h-32"
        }`}
      >
        <img
          src={item.coverImage}
          alt={item.title}
          className="h-full w-full object-cover object-[center_26%] transition duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />
        <div className="absolute bottom-2.5 left-4 z-10 flex items-center gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90">
            No. {item.index}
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
      {/* Delicate archival grid texture */}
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

      {/* Geometric Watermark */}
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
              蛊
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
  const { playTick, playChime } = useSound();
  const { lang, t } = useLanguage();
  const { theme } = useTheme();
  const [filter, setFilter] = useState<FilterValue>("all");
  const [activeFolioIdx, setActiveFolioIdx] = useState<number>(0);

  const liveCatalog = NOVEL_CATALOG.filter((n) => n.status === "live");
  const activeFolio = liveCatalog[activeFolioIdx] ?? liveCatalog[0];
  const backFolio = liveCatalog[(activeFolioIdx + 1) % liveCatalog.length] ?? liveCatalog[0];

  const filterOptions: { value: FilterValue; en: string; zh: string }[] = [
    { value: "all", en: "All", zh: "全部" },
    { value: "mystery", en: "Mystery", zh: "诡秘悬疑" },
    { value: "cultivation", en: "Cultivation", zh: "仙侠蛊道" },
    { value: "upcoming", en: "Upcoming", zh: "筹备中" },
  ];

  const liveItems = NOVEL_CATALOG.filter((item) => {
    if (item.status !== "live") return false;
    if (filter === "all") return true;
    if (filter === "upcoming") return false;
    return item.genre === filter;
  });

  const upcomingItems = NOVEL_CATALOG.filter((item) => {
    if (item.status !== "upcoming") return false;
    if (filter === "all" || filter === "upcoming") return true;
    return item.genre === filter;
  });

  const pillars = [
    {
      icon: Eye,
      enTitle: "Interactive Mechanics",
      zhTitle: "交互式体系图鉴",
      enBody: "Pathway sequences and rank tiers distilled into clear diagrams instead of dense wiki walls.",
      zhBody: "把复杂序列与修炼等级转化为直观图表，告别冗长文本堆砌。",
    },
    {
      icon: ShieldCheck,
      enTitle: "Spoiler Shield Built In",
      zhTitle: "内置防剧透保护",
      enBody: "Mask late-story revelations across every exhibit and quick search until you are ready.",
      zhBody: "全站与搜索支持按阅读进度遮蔽剧透，安心查阅前期设定。",
    },
    {
      icon: Layers,
      enTitle: "Archival Bookshelf",
      zhTitle: "可扩展典籍书架",
      enBody: "Organized around a clean slide-over bookshelf so new worlds and character art join effortlessly.",
      zhBody: "以左侧书架目录承载多部作品，后续扩充新书与人物立绘也井然有序。",
    },
  ];

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Atmospheric Layered Editorial Hero */}
      <section className="relative overflow-hidden border-b border-line/10">
        <AtmosphericWash variant="home" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-22">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy with Staggered Entrance */}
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
                  "Explore magic pathways, cultivation ranks, and faction timelines cleanly—readable, bilingual, and spoiler-safe.",
                  "以清雅克制的阅读视角拆解经典网文的修炼体系、时代脉络与阵营关系，支持中英双语与全程防剧透。"
                )}
              </m.p>

              <m.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.21, ease: EASE_EDITORIAL }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <Link
                  href="/novels/lord-of-the-mysteries"
                  onClick={() => playChime()}
                  className="btn-luxury-gold group inline-flex items-center gap-2 rounded-xl px-6 py-3 text-[15px] font-medium active:scale-95"
                >
                  <span>{t("Explore Lord of the Mysteries", "进入诡秘之主展厅")}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/novels/reverend-insanity"
                  onClick={() => playChime()}
                  className="surface-plate group inline-flex items-center gap-2 rounded-xl px-6 py-3 text-[15px] font-medium text-ink hover:border-cinnabar/45 active:scale-95"
                >
                  <span>{t("Explore Reverend Insanity", "进入蛊真人展厅")}</span>
                  <ArrowUpRight className="h-4 w-4 text-cinnabar transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </m.div>
            </div>

            {/* Right Interactive Stacked Folio Deck */}
            <m.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE_EDITORIAL }}
              className="lg:col-span-5"
            >
              <div className="relative mx-auto max-w-md pt-2">
                {/* Back Bookplate shadow silhouette for physical layered book feel */}
                {backFolio && (
                  <div
                    aria-hidden="true"
                    className="surface-plate absolute inset-x-3 top-4 bottom-12 translate-x-2 translate-y-2 rotate-2 rounded-2xl opacity-65"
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
                        compact
                      />

                      <div className="p-6">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                            {lang === "zh"
                              ? activeFolio.zhGenreLabel
                              : activeFolio.genreLabel}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              activeFolio.theme === "cinnabar"
                                ? "bg-cinnabar/12 text-cinnabar"
                                : "bg-gold/15 text-gold"
                            }`}
                          >
                            {t("Live Exhibit", "开放展厅")}
                          </span>
                        </div>

                        <h2 className="mt-3 font-cinzel text-2xl font-bold text-ink">
                          {lang === "zh" ? activeFolio.zhTitle : activeFolio.title}
                        </h2>
                        <p className="mt-1 text-sm text-ink-muted">
                          {lang === "zh"
                            ? activeFolio.zhAuthor
                            : activeFolio.author}
                        </p>

                        <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                          {lang === "zh"
                            ? activeFolio.zhTagline
                            : activeFolio.tagline}
                        </p>

                        {activeFolio.href && (
                          <Link
                            href={activeFolio.href}
                            onClick={() => playChime()}
                            className="mt-5 flex items-center justify-between border-t border-line/10 pt-4 text-sm font-semibold text-ink transition hover:text-gold"
                          >
                            <span>{t("Open Exhibit", "点击进入展厅")}</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Link>
                        )}
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>

                {/* Folio Switcher Tabs */}
                <div className="relative z-10 mt-4 grid grid-cols-2 gap-1.5 rounded-xl border border-line/10 bg-stage/75 p-1">
                  {liveCatalog.map((folio, idx) => {
                    const active = idx === activeFolioIdx;
                    return (
                      <button
                        key={folio.id}
                        type="button"
                        onClick={() => {
                          playTick();
                          setActiveFolioIdx(idx);
                        }}
                        className={`relative rounded-lg px-3 py-2 text-xs font-semibold transition ${
                          active ? "text-ink" : "text-ink-muted hover:text-ink"
                        }`}
                      >
                        {active && (
                          <m.span
                            layoutId="hero-folio-tab"
                            transition={SPRING_SNAPPY}
                            className="absolute inset-0 rounded-lg bg-surface shadow-sm"
                          />
                        )}
                        <span className="relative z-10 truncate">
                          {folio.index} ·{" "}
                          {lang === "zh"
                            ? folio.zhTitle
                            : folio.id === "lotm"
                            ? "LotM"
                            : "Reverend Insanity"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </m.div>
          </div>
        </div>
      </section>

      {/* Curated Exhibitions */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal>
          <div className="flex flex-col gap-4 border-b border-line/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                {t("Curated Exhibitions", "精选主题展厅")}
              </p>
              <h2 className="mt-1.5 font-cinzel text-2xl font-semibold text-ink sm:text-3xl">
                {t("Explore by World", "按世界观进入展厅")}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {filterOptions.map((opt) => {
                const active = filter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      playTick();
                      setFilter(opt.value);
                    }}
                    className={`relative shrink-0 rounded-xl px-4 py-2 text-sm font-medium transition ${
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
          </div>
        </Reveal>

        {/* Live Exhibits 2-Column Grid with Gradient Header Cards */}
        {liveItems.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
            {liveItems.map((item, idx) => {
              const title = lang === "zh" ? item.zhTitle : item.title;
              const author = lang === "zh" ? item.zhAuthor : item.author;
              const genre = lang === "zh" ? item.zhGenreLabel : item.genreLabel;
              const summary = lang === "zh" ? item.zhSummary : item.summary;
              const accent =
                theme === "dark" ? item.accentHex : item.accentLightHex;

              return (
                <Reveal key={item.id} delay={idx * 0.08}>
                  <m.div whileHover={{ y: -4 }} transition={SPRING_SNAPPY}>
                    <Link
                      href={item.href ?? "/"}
                      onClick={() => playChime()}
                      className="surface-plate group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl hover:border-line/25"
                    >
                      <BookplateHeader item={item} theme={theme} />

                      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-xs font-medium text-ink-muted">
                              {genre}
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-line/12 bg-stage/70 px-3 py-0.5 text-xs font-medium text-ink-secondary">
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: accent }}
                              />
                              {t("Open", "开放中")}
                            </span>
                          </div>

                          <h3 className="mt-3.5 font-cinzel text-2xl font-semibold text-ink transition-colors group-hover:text-gold sm:text-[26px]">
                            {title}
                          </h3>
                          <p className="mt-1.5 text-sm text-ink-muted">
                            {t("By", "作者：")} {author}
                          </p>

                          <p className="mt-4 text-[15.5px] leading-relaxed text-ink-secondary">
                            {summary}
                          </p>

                          <div className="mt-5 flex flex-wrap gap-2">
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

                        <div className="mt-7 flex items-center justify-between border-t border-line/10 pt-5 text-[15px] font-semibold text-ink">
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

        <AdSlot variant="editorial" className="mt-12" />

        {/* Why MERIDIAN 3-Pillar Row */}
        <div className="mt-16 border-t border-line/10 pt-14">
          <Reveal>
            <div className="mb-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                {t("Curatorial Principles", "策展理念")}
              </p>
              <h2 className="mt-1.5 font-cinzel text-2xl font-semibold text-ink">
                {t("Built for Comfortable Reading", "清晰、克制、零负担阅读")}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={idx} delay={idx * 0.08}>
                  <div className="surface-plate h-full rounded-2xl p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line/12 bg-stage text-gold">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-ink">
                      {lang === "zh" ? pillar.zhTitle : pillar.enTitle}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
                      {lang === "zh" ? pillar.zhBody : pillar.enBody}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
