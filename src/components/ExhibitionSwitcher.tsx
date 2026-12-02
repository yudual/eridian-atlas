"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  ChevronsUpDown,
  Search,
  X,
} from "lucide-react";
import { NOVEL_CATALOG } from "@/data/catalog";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";

interface ExhibitionSwitcherProps {
  pathname: string | null;
  isLotm: boolean;
  isRi: boolean;
  onBeforeOpen?: () => void;
}

type StatusFilter = "all" | "live" | "upcoming";

export function ExhibitionSwitcher({
  pathname,
  isLotm,
  isRi,
  onBeforeOpen,
}: ExhibitionSwitcherProps) {
  const { lang, t } = useLanguage();
  const { playTick } = useSound();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [filterQuery, setFilterQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
    setFilterQuery("");
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const currentTitle = isLotm
    ? t("Lord of the Mysteries", "诡秘之主")
    : isRi
    ? t("Reverend Insanity", "蛊真人")
    : t("Bookshelf", "展厅书架");

  const mobileTitle = isLotm
    ? t("LOTM", "诡秘")
    : isRi
    ? t("RI", "蛊真人")
    : t("Atlas", "书架");

  const dotColor = isRi ? "#C84B43" : isLotm ? "#DFC180" : "#9A9EA9";

  const liveCount = useMemo(
    () => NOVEL_CATALOG.filter((n) => n.status === "live").length,
    []
  );
  const upcomingCount = NOVEL_CATALOG.length - liveCount;

  const filteredNovels = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    return NOVEL_CATALOG.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.zhTitle.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.zhAuthor.toLowerCase().includes(q) ||
        item.genreLabel.toLowerCase().includes(q) ||
        item.zhGenreLabel.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.zhTagline.toLowerCase().includes(q)
      );
    });
  }, [filterQuery, statusFilter]);

  return (
    <>
      {/* Minimal Trigger Button */}
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={t("Open exhibition bookshelf", "打开展厅书架")}
        onClick={() => {
          playTick();
          if (!open) onBeforeOpen?.();
          setOpen((prev) => !prev);
        }}
        className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-medium transition sm:gap-2 sm:px-2.5 sm:py-1.5 sm:text-xs ${
          open
            ? isRi
              ? "border-cinnabar/50 bg-cinnabar/10 text-white"
              : "border-gold/45 bg-gold/10 text-white"
            : "border-white/10 bg-white/[0.03] text-[#D5D1C8] hover:border-white/25 hover:text-white"
        }`}
      >
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          style={{ backgroundColor: dotColor }}
        />
        <span className="sm:hidden">{mobileTitle}</span>
        <span className="hidden max-w-[170px] truncate sm:inline">
          {currentTitle}
        </span>
        <ChevronsUpDown className="h-3 w-3 shrink-0 text-[#8E93A4]" />
      </button>

      {/* Slide-Over Bookshelf Drawer (portaled to document.body) */}
      {mounted &&
        open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t("Atlas Bookshelf", "展厅书架目录")}
            className="fixed inset-0 z-[80] flex justify-start"
          >
            {/* Backdrop */}
            <div
              aria-hidden="true"
              className="fixed inset-0 bg-black/65 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />

            {/* Left Drawer Panel */}
            <aside className="animate-drawer-in relative z-10 flex h-full w-[88vw] max-w-[360px] flex-col border-r border-white/10 bg-[#0B0C10]">
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3.5 sm:px-5">
                <div>
                  <div className="font-cinzel text-sm font-semibold tracking-wide text-[#F4EFE4]">
                    {t("Atlas Index", "书架目录")}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-[#7E8394]">
                    {t(
                      `${liveCount} Live · ${upcomingCount} Upcoming`,
                      `已上线 ${liveCount} 部 · 筹备中 ${upcomingCount} 部`
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t("Close bookshelf", "关闭书架")}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-[#8E93A4] transition hover:bg-white/[0.06] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Filter Input + Status Chips */}
              <div className="space-y-2.5 border-b border-white/[0.07] px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#101218] px-3 py-2 focus-within:border-white/25">
                  <Search className="h-3.5 w-3.5 shrink-0 text-[#7E8394]" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={filterQuery}
                    onChange={(e) => setFilterQuery(e.target.value)}
                    placeholder={t(
                      "Filter novels, authors...",
                      "筛选小说名、作者、题材..."
                    )}
                    className="w-full bg-transparent text-base text-[#F4F1EA] placeholder:text-[#666B7D] sm:text-sm"
                  />
                  {filterQuery && (
                    <button
                      type="button"
                      onClick={() => setFilterQuery("")}
                      aria-label={t("Clear filter", "清空筛选")}
                      className="text-[#7E8394] hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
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
                        onClick={() => {
                          playTick();
                          setStatusFilter(chip.id);
                        }}
                        className={`rounded-md border px-2.5 py-1 font-mono text-[10px] transition ${
                          active
                            ? "border-gold/45 bg-gold/10 text-[#F4EFE4]"
                            : "border-white/[0.07] bg-transparent text-[#7E8394] hover:text-[#D5D1C8]"
                        }`}
                      >
                        {t(chip.en, chip.zh)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scrollable Novel List */}
              <div className="flex-1 space-y-1.5 overflow-y-auto px-3 py-3 sm:px-4">
                {/* Home Gallery Shortcut */}
                <Link
                  href="/"
                  onClick={() => {
                    playTick();
                    setOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2.5 transition ${
                    pathname === "/"
                      ? "border-gold/40 bg-white/[0.05] text-white"
                      : "border-transparent text-[#B8B4AA] hover:border-white/[0.08] hover:bg-white/[0.03] hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="h-4 w-4 text-gold/80" />
                    <div>
                      <div className="text-xs font-semibold">
                        {t("Exhibition Gallery", "总览首页")}
                      </div>
                      <div className="font-mono text-[10px] text-[#7E8394]">
                        {t("All exhibitions overview", "查看全部展厅索引")}
                      </div>
                    </div>
                  </div>
                  {pathname === "/" && (
                    <span className="font-mono text-[9.5px] text-gold">
                      {t("Current", "当前")}
                    </span>
                  )}
                </Link>

                <div className="my-2 h-px bg-white/[0.06]" />

                {filteredNovels.length === 0 ? (
                  <div className="px-3 py-10 text-center text-xs text-[#7E8394]">
                    {t(
                      `No exhibits matching “${filterQuery}”.`,
                      `未找到匹配“${filterQuery}”的作品。`
                    )}
                  </div>
                ) : (
                  filteredNovels.map((item) => {
                    const isCurrent = item.href ? pathname?.startsWith(item.href) : false;
                    const primaryTitle = lang === "zh" ? item.zhTitle : item.title;
                    const secondaryTitle = lang === "zh" ? item.title : item.zhTitle;
                    const authorName = lang === "zh" ? item.zhAuthor : item.author;
                    const genreName = lang === "zh" ? item.zhGenreLabel : item.genreLabel;

                    const inner = (
                      <>
                        {/* Crisp spine bar */}
                        <span
                          aria-hidden="true"
                          className="h-9 w-[3px] shrink-0 rounded-full"
                          style={{
                            backgroundColor: item.accentHex,
                            opacity: item.status === "live" ? 0.9 : 0.45,
                          }}
                        />

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-[10px] text-[#6E7385]">
                              {item.index}
                            </span>
                            <span className="truncate text-[13px] font-semibold text-[#F4F1EA]">
                              {primaryTitle}
                            </span>
                          </div>
                          <div className="mt-0.5 truncate text-[11px] text-[#8E93A4]">
                            {secondaryTitle} · {authorName}
                          </div>
                          <div className="mt-1 font-mono text-[9.5px] text-[#6E7385]">
                            {genreName}
                          </div>
                        </div>

                        <div className="shrink-0">
                          {item.status === "live" ? (
                            isCurrent ? (
                              <span className="rounded border border-white/15 bg-white/[0.06] px-2 py-0.5 font-mono text-[9.5px] text-[#E5E0D5]">
                                {t("Viewing", "当前")}
                              </span>
                            ) : (
                              <ArrowUpRight className="h-3.5 w-3.5 text-[#7E8394] transition group-hover:text-white" />
                            )
                          ) : (
                            <span className="rounded border border-white/[0.08] px-2 py-0.5 font-mono text-[9.5px] text-[#6E7385]">
                              {t("Soon", "筹备中")}
                            </span>
                          )}
                        </div>
                      </>
                    );

                    if (item.href && item.status === "live") {
                      return (
                        <Link
                          key={item.id}
                          href={item.href}
                          onClick={() => {
                            playTick();
                            setOpen(false);
                          }}
                          className={`group flex items-center gap-3 rounded-xl border px-3 py-2.5 transition ${
                            isCurrent
                              ? "border-white/20 bg-white/[0.05]"
                              : "border-transparent hover:border-white/10 hover:bg-white/[0.03]"
                          }`}
                        >
                          {inner}
                        </Link>
                      );
                    }

                    return (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 opacity-60"
                      >
                        {inner}
                      </div>
                    );
                  })
                )}
              </div>

              {/* Drawer Footer */}
              <div className="border-t border-white/[0.08] px-4 py-3 sm:px-5">
                <Link
                  href="/contact"
                  onClick={() => {
                    playTick();
                    setOpen(false);
                  }}
                  className="flex items-center justify-between text-xs text-[#9A9EA9] transition hover:text-[#F4EFE4]"
                >
                  <span>
                    {t(
                      "Suggest a novel or correction",
                      "投稿许愿下一部小说 / 勘误"
                    )}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </aside>
          </div>,
          document.body
        )}
    </>
  );
}
