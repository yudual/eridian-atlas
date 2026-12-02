"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Eye, Layers, ShieldCheck } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { NOVEL_CATALOG, type NovelGenre } from "@/data/catalog";

type FilterValue = "all" | NovelGenre | "upcoming";

export function GalleryShowcase() {
  const { playTick, playChime } = useSound();
  const { lang, t } = useLanguage();
  const { theme } = useTheme();
  const [filter, setFilter] = useState<FilterValue>("all");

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
      {/* Editorial Hero */}
      <section className="border-b border-line/10">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {t("Meridian Literary Atlas", "Meridian 文学视觉图鉴")}
            </p>

            <h1 className="mt-4 font-cinzel text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
              {t(
                "Visual Atlas of Chinese Web Fiction",
                "东方网文世界观视觉图鉴"
              )}
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-secondary sm:text-xl">
              {t(
                "Explore magic pathways, cultivation ranks, and faction timelines cleanly—readable, bilingual, and spoiler-safe.",
                "以清雅克制的阅读视角拆解经典网文的修炼体系、时代脉络与阵营关系，支持中英双语与全程防剧透。"
              )}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/novels/lord-of-the-mysteries"
                onClick={() => playChime()}
                className="btn-luxury-gold inline-flex items-center gap-2 rounded-xl px-6 py-3 text-[15px] font-medium"
              >
                <span>{t("Explore Lord of the Mysteries", "进入诡秘之主展厅")}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/novels/reverend-insanity"
                onClick={() => playChime()}
                className="surface-plate inline-flex items-center gap-2 rounded-xl px-6 py-3 text-[15px] font-medium text-ink hover:border-cinnabar/45"
              >
                <span>{t("Explore Reverend Insanity", "进入蛊真人展厅")}</span>
                <ArrowUpRight className="h-4 w-4 text-cinnabar" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Exhibitions */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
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
                  className={`shrink-0 rounded-xl border px-3.5 py-2 text-sm font-medium transition ${
                    active
                      ? "border-gold/45 bg-gold/12 text-ink"
                      : "border-line/10 bg-surface text-ink-muted hover:border-line/25 hover:text-ink"
                  }`}
                >
                  {lang === "zh" ? opt.zh : opt.en}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Exhibits 2-Column Grid */}
        {liveItems.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
            {liveItems.map((item) => {
              const title = lang === "zh" ? item.zhTitle : item.title;
              const author = lang === "zh" ? item.zhAuthor : item.author;
              const genre = lang === "zh" ? item.zhGenreLabel : item.genreLabel;
              const summary = lang === "zh" ? item.zhSummary : item.summary;
              const accent = theme === "dark" ? item.accentHex : item.accentLightHex;

              return (
                <Link
                  key={item.id}
                  href={item.href ?? "/"}
                  onClick={() => playChime()}
                  className="surface-plate group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 hover:-translate-y-0.5 hover:border-line/25 sm:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                    style={{ backgroundColor: accent }}
                  />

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

                    <h3 className="mt-4 font-cinzel text-2xl font-semibold text-ink transition-colors group-hover:text-gold sm:text-[26px]">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-muted">
                      {t("By", "作者：")} {author}
                    </p>

                    <p className="mt-4 text-[15.5px] leading-relaxed text-ink-secondary">
                      {summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.highlights.map((hl, idx) => (
                        <span
                          key={idx}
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
                    <ArrowRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-gold" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Upcoming Exhibits */}
        {upcomingItems.length > 0 && (
          <div className="mt-12">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
              {t("Upcoming Shelves", "后续筹备书目")}
            </p>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {upcomingItems.map((item) => {
                const title = lang === "zh" ? item.zhTitle : item.title;
                const author = lang === "zh" ? item.zhAuthor : item.author;
                const genre = lang === "zh" ? item.zhGenreLabel : item.genreLabel;
                const summary = lang === "zh" ? item.zhSummary : item.summary;

                return (
                  <div
                    key={item.id}
                    className="surface-plate rounded-2xl p-6"
                  >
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
                    <p className="mt-1 text-sm text-ink-muted">
                      {author}
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                      {summary}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <AdSlot variant="editorial" className="mt-12" />

        {/* Why MERIDIAN 3-Pillar Row */}
        <div className="mt-16 border-t border-line/10 pt-14">
          <div className="mb-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
              {t("Curatorial Principles", "策展理念")}
            </p>
            <h2 className="mt-1.5 font-cinzel text-2xl font-semibold text-ink">
              {t("Built for Comfortable Reading", "清晰、克制、零负担阅读")}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="surface-plate rounded-2xl p-6"
                >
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
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
