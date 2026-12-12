"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  ChevronsUpDown,
  Library,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import {
  GENRE_META,
  NOVEL_CATALOG,
  getLiveNovels,
  getNovelByPathname,
  type NovelGenre,
} from "@/data/catalog";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { EASE_EDITORIAL, SPRING_SNAPPY } from "@/components/MotionPrimitives";
import { getNovelThemeTokens } from "@/lib/exhibition";

interface ExhibitionSwitcherProps {
  pathname: string | null;
  onBeforeOpen?: () => void;
}

type StatusFilter = "all" | "live" | "upcoming";
type GenreFilter = "all" | NovelGenre;
const LAST_EXHIBIT_KEY = "meridian_last_exhibit";

export function ExhibitionSwitcher({
  pathname,
  onBeforeOpen,
}: ExhibitionSwitcherProps) {
  const { lang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [filterQuery, setFilterQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [genreFilter, setGenreFilter] = useState<GenreFilter>("all");
  const [lastVisitedHref, setLastVisitedHref] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const activeNovel = getNovelByPathname(pathname);
  const activeTokens = getNovelThemeTokens(activeNovel?.theme);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(LAST_EXHIBIT_KEY);
      if (saved) setLastVisitedHref(saved);
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    setOpen(false);
    setFilterQuery("");
    if (activeNovel?.href) {
      try {
        localStorage.setItem(LAST_EXHIBIT_KEY, activeNovel.href);
        setLastVisitedHref(activeNovel.href);
      } catch {
        // Ignore storage errors
      }
    }
  }, [pathname, activeNovel]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let timer: number | undefined;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches
    ) {
      timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      if (timer) window.clearTimeout(timer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const currentTitle = activeNovel
    ? lang === "zh"
      ? activeNovel.zhTitle
      : activeNovel.title
    : t("Bookshelf", "展厅书架");

  const mobileTitle = activeNovel
    ? lang === "zh"
      ? activeNovel.zhShortTitle
      : activeNovel.shortTitle
    : t("Atlas", "书架");

  const dotColor = activeNovel
    ? theme === "dark"
      ? activeNovel.accentHex
      : activeNovel.accentLightHex
    : "rgb(var(--rgb-ink-muted))";

  const liveCount = useMemo(() => getLiveNovels().length, []);
  const upcomingCount = NOVEL_CATALOG.length - liveCount;

  const filteredNovels = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    return NOVEL_CATALOG.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (genreFilter !== "all" && item.genre !== genreFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.zhTitle.toLowerCase().includes(q) ||
        item.shortTitle.toLowerCase().includes(q) ||
        item.zhShortTitle.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.zhAuthor.toLowerCase().includes(q) ||
        item.genreLabel.toLowerCase().includes(q) ||
        item.zhGenreLabel.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.zhTagline.toLowerCase().includes(q)
      );
    });
  }, [filterQuery, statusFilter, genreFilter]);

  return (
    <>
      {/* Trigger Button */}
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={t("Open exhibition bookshelf", "打开展厅书架")}
        onClick={() => {
          if (!open) onBeforeOpen?.();
          setOpen((prev) => !prev);
        }}
        className={`flex h-9 min-w-0 max-w-full items-center gap-1.5 rounded-xl border px-2.5 text-xs font-medium transition active:scale-95 sm:gap-2 sm:px-3 sm:text-[13px] ${
          open
            ? `${activeTokens.pillActive} text-ink`
            : "border-line/12 bg-surface text-ink-secondary hover:border-line/25 hover:text-ink"
        }`}
      >
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ backgroundColor: dotColor }}
        />
        <span className="truncate sm:hidden">{mobileTitle}</span>
        <span className="hidden max-w-[175px] truncate sm:inline">
          {currentTitle}
        </span>
        <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
      </button>

      {/* Slide-Over Bookshelf Drawer */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <div
                role="dialog"
                aria-modal="true"
                aria-label={t("Atlas Bookshelf", "展厅书架目录")}
                className="fixed inset-0 z-[80] flex justify-start"
              >
                {/* Backdrop */}
                <m.div
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="fixed inset-0 bg-black/45 backdrop-blur-sm dark:bg-black/70"
                  onClick={() => setOpen(false)}
                />

                {/* Left Drawer Panel */}
                <m.aside
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                  className="relative z-10 flex h-full w-[88vw] max-w-[380px] flex-col border-r border-line/12 bg-surface text-ink shadow-2xl"
                >
                  {/* Drawer Header */}
                  <div className="flex items-start justify-between border-b border-line/10 px-5 pb-4 pt-[max(1.25rem,env(safe-area-inset-top))]">
                    <div>
                      <h2 className="font-cinzel text-base font-semibold tracking-wide text-ink">
                        {t("Atlas Index", "书架目录")}
                      </h2>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {upcomingCount > 0
                          ? t(
                              `${liveCount} Live · ${upcomingCount} Upcoming`,
                              `已上线 ${liveCount} 部 · 筹备中 ${upcomingCount} 部`
                            )
                          : t(
                              `${liveCount} Live Exhibitions`,
                              `已上线 ${liveCount} 座展厅`
                            )}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label={t("Close bookshelf", "关闭书架")}
                      className="flex h-9 w-9 items-center justify-center rounded-xl text-ink-muted transition hover:bg-stage hover:text-ink active:scale-95"
                    >
                      <X className="h-4.5 w-4.5" />
                    </button>
                  </div>

                  {/* Search, Status & Genre Filters */}
                  <div className="space-y-2.5 border-b border-line/10 px-5 py-3.5">
                    <div className="flex items-center gap-2.5 rounded-xl border border-line/15 bg-stage/70 px-3.5 py-2.5 transition focus-within:border-gold focus-within:bg-surface focus-within:ring-2 focus-within:ring-gold/15">
                      <Search className="h-4 w-4 shrink-0 text-ink-muted" />
                      <input
                        ref={inputRef}
                        type="text"
                        value={filterQuery}
                        onChange={(e) => setFilterQuery(e.target.value)}
                        placeholder={t(
                          "Filter novels, authors...",
                          "筛选小说名、作者、题材..."
                        )}
                        className="w-full bg-transparent text-[15px] text-ink placeholder:text-ink-muted outline-none"
                      />
                      {filterQuery && (
                        <button
                          type="button"
                          onClick={() => setFilterQuery("")}
                          aria-label={t("Clear filter", "清空筛选")}
                          className="rounded-md p-0.5 text-ink-muted hover:text-ink"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    {upcomingCount > 0 && (
                      <div className="grid grid-cols-3 gap-1 rounded-xl bg-stage/80 p-1">
                        {(
                          [
                            { id: "all", en: "All", zh: "全部" },
                            { id: "live", en: "Live", zh: "已上线" },
                            { id: "upcoming", en: "Upcoming", zh: "筹备中" },
                          ] as const
                        ).map((chip) => {
                          const active = statusFilter === chip.id;
                          return (
                            <button
                              key={chip.id}
                              type="button"
                              onClick={() => setStatusFilter(chip.id)}
                              className={`relative rounded-lg py-1.5 text-[13px] font-medium transition ${
                                active ? "text-ink" : "text-ink-muted hover:text-ink"
                              }`}
                            >
                              {active && (
                                <m.span
                                  layoutId="drawer-status-pill"
                                  transition={SPRING_SNAPPY}
                                  className="absolute inset-0 rounded-lg bg-surface shadow-sm"
                                />
                              )}
                              <span className="relative z-10">
                                {lang === "zh" ? chip.zh : chip.en}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Scalable Genre Chips */}
                    <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pt-0.5">
                      <button
                        type="button"
                        onClick={() => setGenreFilter("all")}
                        className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                          genreFilter === "all"
                            ? "border border-gold/45 bg-gold/12 text-ink"
                            : "border border-line/10 bg-stage/60 text-ink-muted hover:text-ink"
                        }`}
                      >
                        {t("All Genres", "全题材")}
                      </button>
                      {(Object.keys(GENRE_META) as NovelGenre[]).map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setGenreFilter(g)}
                          className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                            genreFilter === g
                              ? "border border-gold/45 bg-gold/12 text-ink"
                              : "border border-line/10 bg-stage/60 text-ink-muted hover:text-ink"
                          }`}
                        >
                          {lang === "zh"
                            ? GENRE_META[g].zh
                            : GENRE_META[g].en}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Scrollable Bookshelf List */}
                  <div className="flex-1 space-y-2.5 overflow-y-auto px-5 py-4">
                    <Link
                      href="/"
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-3.5 rounded-xl border px-4 py-3 transition ${
                        pathname === "/"
                          ? "border-gold/40 bg-gold/10 text-ink"
                          : "border-transparent bg-stage/55 text-ink-secondary hover:border-line/15 hover:bg-stage"
                      }`}
                    >
                      <BookOpen className="h-4 w-4 shrink-0 text-gold" />
                      <div className="min-w-0 flex-1">
                        <div className="text-[15px] font-semibold text-ink">
                          {t("Exhibition Gallery", "总览主展厅")}
                        </div>
                        <div className="text-[13px] text-ink-muted">
                          {t("Curated front page", "精选首页导览")}
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/exhibitions"
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-3.5 rounded-xl border px-4 py-3 transition ${
                        pathname?.startsWith("/exhibitions")
                          ? "border-gold/40 bg-gold/10 text-ink"
                          : "border-transparent bg-stage/55 text-ink-secondary hover:border-line/15 hover:bg-stage"
                      }`}
                    >
                      <Library className="h-4 w-4 shrink-0 text-gold" />
                      <div className="min-w-0 flex-1">
                        <div className="text-[15px] font-semibold text-ink">
                          {t("All Exhibitions Directory", "全站展厅目录")}
                        </div>
                        <div className="text-[13px] text-ink-muted">
                          {t(
                            `Filter all ${NOVEL_CATALOG.length} works`,
                            `按题材检索全部 ${NOVEL_CATALOG.length} 部书目`
                          )}
                        </div>
                      </div>
                    </Link>

                    <div className="pt-1 text-xs font-medium uppercase tracking-wider text-ink-muted">
                      {t("Cataloged Works", "收录书目")}
                    </div>

                    {filteredNovels.length === 0 ? (
                      <div className="rounded-xl border border-line/10 bg-stage/50 px-4 py-8 text-center text-sm text-ink-muted">
                        {t("No matching novels found.", "暂无匹配书目。")}
                      </div>
                    ) : (
                      filteredNovels.map((item) => {
                        const isCurrent = Boolean(
                          item.href && pathname?.startsWith(item.href)
                        );
                        const isRecent =
                          !isCurrent &&
                          Boolean(item.href && lastVisitedHref === item.href);
                        const isLive = item.status === "live" && item.href;
                        const primaryTitle =
                          lang === "zh" ? item.zhTitle : item.title;
                        const author =
                          lang === "zh" ? item.zhAuthor : item.author;
                        const accentBar =
                          theme === "dark"
                            ? item.accentHex
                            : item.accentLightHex;
                        const itemTokens = getNovelThemeTokens(item.theme);

                        if (!isLive || !item.href) {
                          return (
                            <div
                              key={item.id}
                              className="flex items-center justify-between gap-3 rounded-xl border border-line/10 bg-stage/40 p-4 opacity-70"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <span
                                  aria-hidden="true"
                                  className="h-9 w-[3px] shrink-0 rounded-full"
                                  style={{ backgroundColor: accentBar }}
                                />
                                <div className="min-w-0">
                                  <div className="truncate text-[15px] font-semibold text-ink">
                                    {primaryTitle}
                                  </div>
                                  <div className="truncate text-[13px] text-ink-muted">
                                    {author}
                                  </div>
                                </div>
                              </div>
                              <span className="shrink-0 rounded-md border border-line/15 bg-surface px-2 py-0.5 text-xs font-medium text-ink-muted">
                                {t("Soon", "筹备")}
                              </span>
                            </div>
                          );
                        }

                        return (
                          <Link
                            key={item.id}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className={`group flex items-center justify-between gap-3 rounded-xl border p-4 transition ${
                              isCurrent
                                ? itemTokens.pillActive
                                : "border-line/10 bg-surface hover:border-line/25 hover:bg-stage/55"
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span
                                aria-hidden="true"
                                className="h-9 w-[3px] shrink-0 rounded-full"
                                style={{ backgroundColor: accentBar }}
                              />
                              <div className="min-w-0">
                                <div className="truncate text-[15px] font-semibold text-ink">
                                  {primaryTitle}
                                </div>
                                <div className="truncate text-[13px] text-ink-muted">
                                  {author}
                                </div>
                              </div>
                            </div>
                            {isCurrent ? (
                              <span
                                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${itemTokens.badge}`}
                              >
                                <span
                                  className="h-1.5 w-1.5 rounded-full"
                                  style={{ backgroundColor: accentBar }}
                                />
                                {t("Viewing", "浏览中")}
                              </span>
                            ) : isRecent ? (
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-line/12 bg-stage px-2.5 py-0.5 text-xs font-medium text-ink-secondary">
                                {t("Recent", "上次浏览")}
                              </span>
                            ) : (
                              <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                            )}
                          </Link>
                        );
                      })
                    )}
                  </div>

                  {/* Drawer Footer */}
                  <div className="space-y-3 border-t border-line/10 px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={toggleTheme}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-line/12 bg-stage/70 px-3 py-2 text-[13px] font-medium text-ink transition hover:border-line/25 active:scale-95"
                      >
                        {theme === "dark" ? (
                          <>
                            <Sun className="h-4 w-4 text-gold" />
                            <span>{t("Light Paper", "典籍浅色")}</span>
                          </>
                        ) : (
                          <>
                            <Moon className="h-4 w-4 text-gold" />
                            <span>{t("Dark Ink", "夜读深墨")}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="space-y-1">
                      <Link
                        href="/guides"
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between rounded-xl px-1 py-1 text-sm text-ink-muted transition hover:text-ink"
                      >
                        <span>
                          {t("Lore Guides & Essays", "深度导读文章")}
                        </span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href="/about"
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between rounded-xl px-1 py-1 text-sm text-ink-muted transition hover:text-ink"
                      >
                        <span>{t("About MERIDIAN", "关于我们")}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href="/contact"
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between rounded-xl px-1 py-1 text-sm text-ink-muted transition hover:text-ink"
                      >
                        <span>
                          {t(
                            "Suggest a novel or correction",
                            "投稿新书 / 勘误反馈"
                          )}
                        </span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </m.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
