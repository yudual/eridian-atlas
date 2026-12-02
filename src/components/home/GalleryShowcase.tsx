"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Eye, Layers, ShieldCheck } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { NOVEL_CATALOG, type NovelGenre } from "@/data/catalog";

type FilterValue = "all" | NovelGenre | "upcoming";

export function GalleryShowcase() {
  const { playTick, playChime } = useSound();
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<FilterValue>("all");

  const filterOptions: { value: FilterValue; en: string; zh: string }[] = [
    { value: "all", en: "All Exhibits", zh: "全部展厅" },
    { value: "mystery", en: "Xuanhuan · Mystery", zh: "玄幻 · 诡秘" },
    { value: "cultivation", en: "Xianxia · Cultivation", zh: "仙侠 · 蛊道" },
    { value: "upcoming", en: "Curating Next", zh: "筹备中" },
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
      enBody: "Explore pathway sequences, rank tiers, and canonical rules cleanly without walls of wiki text.",
      zhBody: "用清晰克制的交互视图梳理途径序列、等级法则与核心设定，告别冗长文本堆砌。",
    },
    {
      icon: ShieldCheck,
      enTitle: "Built-In Spoiler Shield",
      zhTitle: "内置防剧透保护",
      enBody: "Mask late-story twists by volume or chapter progress across every exhibit and quick search.",
      zhBody: "全站与搜索支持按阅读卷数或剧情进度遮蔽剧透，放心查阅早期章节细节。",
    },
    {
      icon: Layers,
      enTitle: "Expanding Archive",
      zhTitle: "持续扩展的书架",
      enBody: "Built cleanly around a scalable bookshelf drawer so new worlds join with zero clutter.",
      zhBody: "以侧滑书架目录承载多作品扩充，后续收录更多新书与人物立绘也井然有序。",
    },
  ];

  return (
    <div className="min-h-screen bg-[#090A0E] text-[#FAF5F0]">
      {/* Calm Editorial Hero */}
      <section className="relative border-b border-white/[0.07]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D8B979]">
                {t("Meridian Literary Atlas", "Meridian 文学视觉图鉴")}
              </p>

              <h1 className="mt-4 font-cinzel text-3xl font-semibold tracking-tight text-[#FAF5F0] sm:text-5xl sm:leading-[1.12]">
                {t(
                  "Visual Atlas of Chinese Web Fiction",
                  "东方网文世界观视觉图鉴"
                )}
              </h1>

              <p className="mt-4 max-w-2xl font-cormorant text-lg italic leading-relaxed text-[#CFC9BE] sm:text-xl">
                {t(
                  "A quiet, spoiler-safe museum for exploring magic systems, world timelines, and character factions across landmark web novels.",
                  "克制而专注的阅读辅助展馆：为您系统梳理经典网文的修炼体系、时代脉络与阵营关系，并全程提供防剧透保护。"
                )}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/novels/lord-of-the-mysteries"
                  onClick={() => playChime()}
                  className="btn-luxury-gold inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-[#090A0E]"
                >
                  <span>{t("Enter LotM Exhibit", "进入诡秘之主展厅")}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/novels/reverend-insanity"
                  onClick={() => playChime()}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-[#FAF5F0] transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                >
                  <span>{t("Enter Reverend Insanity", "进入蛊真人展厅")}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#B8423B]" />
                </Link>
              </div>
            </div>

            {/* Editorial Directory Summary Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#0E1016] p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B8B2A6]">
                    {t("Exhibition Index", "馆藏目录")}
                  </span>
                  <span className="font-mono text-[11px] text-[#7A756D]">
                    {NOVEL_CATALOG.length} {t("Entries", "部作品")}
                  </span>
                </div>

                <ul className="mt-2 divide-y divide-white/[0.06]">
                  {NOVEL_CATALOG.map((item) => {
                    const isLive = item.status === "live" && item.href;
                    const rowTitle = lang === "zh" ? item.zhTitle : item.title;
                    const rowMeta =
                      lang === "zh"
                        ? item.status === "live"
                          ? item.zhTagline
                          : "筹备中"
                        : item.status === "live"
                        ? item.tagline
                        : "Soon";

                    if (isLive && item.href) {
                      return (
                        <li key={item.id}>
                          <Link
                            href={item.href}
                            onClick={() => playChime()}
                            className="group flex items-center justify-between gap-3 py-3 transition-colors"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span className="font-mono text-xs text-[#7A756D]">
                                {item.index}
                              </span>
                              <span
                                className="h-3.5 w-[2px] shrink-0 rounded-full"
                                style={{ backgroundColor: item.accentHex }}
                              />
                              <div className="min-w-0">
                                <div className="truncate text-sm font-medium text-[#FAF5F0] transition-colors group-hover:text-[#D8B979]">
                                  {rowTitle}
                                </div>
                                <div className="truncate text-xs text-[#8D877E]">
                                  {rowMeta}
                                </div>
                              </div>
                            </div>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7A756D] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#D8B979]" />
                          </Link>
                        </li>
                      );
                    }

                    return (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 py-3 opacity-60"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="font-mono text-xs text-[#7A756D]">
                            {item.index}
                          </span>
                          <span
                            className="h-3.5 w-[2px] shrink-0 rounded-full"
                            style={{ backgroundColor: item.accentHex }}
                          />
                          <div className="min-w-0">
                            <div className="truncate text-sm font-medium text-[#CFC9BE]">
                              {rowTitle}
                            </div>
                            <div className="truncate text-xs text-[#7A756D]">
                              {rowMeta}
                            </div>
                          </div>
                        </div>
                        <span className="shrink-0 rounded border border-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#7A756D]">
                          {t("Soon", "待开放")}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Exhibitions */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8D877E]">
              {t("Curated Exhibitions", "精选主题展厅")}
            </p>
            <h2 className="mt-1.5 font-cinzel text-2xl font-semibold text-[#FAF5F0] sm:text-3xl">
              {t("Explore by World & System", "按世界观与力量体系浏览")}
            </h2>
          </div>

          {/* Single-row horizontal filter bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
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
                  className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-[#D8B979]/45 bg-[#D8B979]/12 text-[#E8D2A0]"
                      : "border-white/10 bg-[#101218] text-[#B8B2A6] hover:border-white/20 hover:text-[#FAF5F0]"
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
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {liveItems.map((item) => {
              const title = lang === "zh" ? item.zhTitle : item.title;
              const author = lang === "zh" ? item.zhAuthor : item.author;
              const genre = lang === "zh" ? item.zhGenreLabel : item.genreLabel;
              const summary = lang === "zh" ? item.zhSummary : item.summary;

              return (
                <Link
                  key={item.id}
                  href={item.href ?? "/"}
                  onClick={() => playChime()}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#101218] p-6 transition-colors hover:border-white/20 sm:p-8"
                >
                  {/* 2px top accent hairline */}
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                    style={{ backgroundColor: item.accentHex }}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E988D]">
                        {item.index} · {genre}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#CFC9BE]">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: item.accentHex }}
                        />
                        {t("Open", "开放中")}
                      </span>
                    </div>

                    <h3 className="mt-4 font-cinzel text-2xl font-semibold text-[#FAF5F0] transition-colors group-hover:text-[#D8B979]">
                      {title}
                    </h3>
                    <p className="mt-1 text-xs text-[#8D877E]">
                      {t("Author", "作者")}: {author}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#CFC9BE]">
                      {summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.highlights.map((hl, idx) => (
                        <span
                          key={idx}
                          className="rounded-md border border-white/[0.08] bg-[#0B0C10] px-2.5 py-1 text-xs text-[#B8B2A6]"
                        >
                          {lang === "zh" ? hl.zh : hl.en}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 text-sm font-medium text-[#FAF5F0]">
                    <span className="transition-colors group-hover:text-[#D8B979]">
                      {t("Open Exhibit", "进入展厅")}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#8D877E] transition-transform group-hover:translate-x-1 group-hover:text-[#D8B979]" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Upcoming Exhibits */}
        {upcomingItems.length > 0 && (
          <div className="mt-10">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#7A756D]">
              {t("Upcoming Shelves", "后续筹备书目")}
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {upcomingItems.map((item) => {
                const title = lang === "zh" ? item.zhTitle : item.title;
                const author = lang === "zh" ? item.zhAuthor : item.author;
                const genre = lang === "zh" ? item.zhGenreLabel : item.genreLabel;
                const summary = lang === "zh" ? item.zhSummary : item.summary;

                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-white/[0.08] bg-[#0E1016] p-5 sm:p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A756D]">
                        {item.index} · {genre}
                      </span>
                      <span className="rounded border border-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#8D877E]">
                        {t("Curating", "筹备中")}
                      </span>
                    </div>

                    <h3 className="mt-3 font-cinzel text-lg font-semibold text-[#E6E0D4]">
                      {title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#7A756D]">
                      {t("Author", "作者")}: {author}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#9E988D]">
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
        <div className="mt-14 border-t border-white/[0.07] pt-12">
          <div className="mb-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8D877E]">
              {t("Curatorial Principles", "策展原则")}
            </p>
            <h2 className="mt-1.5 font-cinzel text-xl font-semibold text-[#FAF5F0] sm:text-2xl">
              {t("Why MERIDIAN?", "为什么做 MERIDIAN？")}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="surface-plate rounded-2xl p-6"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#D8B979]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#FAF5F0]">
                    {lang === "zh" ? pillar.zhTitle : pillar.enTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9E988D]">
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
