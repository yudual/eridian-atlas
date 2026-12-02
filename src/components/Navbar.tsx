"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages, Search, Volume2, VolumeX } from "lucide-react";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { BrandMark } from "@/components/BrandMark";
import { ExhibitionSwitcher } from "@/components/ExhibitionSwitcher";
import { SearchModal } from "@/components/SearchModal";

interface ChapterNavItem {
  id: string;
  label: string;
  zhLabel: string;
}

const LOTM_CHAPTERS: ChapterNavItem[] = [
  { id: "overview", label: "OVERVIEW", zhLabel: "概览" },
  { id: "pathways", label: "PATHWAYS", zhLabel: "22途径" },
  { id: "sefirot", label: "SEFIROT", zhLabel: "九大源质" },
  { id: "epochs", label: "EPOCHS", zhLabel: "五纪元" },
  { id: "tarot-club", label: "TAROT CLUB", zhLabel: "塔罗会" },
  { id: "culture", label: "CULTURE", zhLabel: "圈内文化" },
];

const RI_CHAPTERS: ChapterNavItem[] = [
  { id: "overview", label: "OVERVIEW", zhLabel: "概览" },
  { id: "nine-ranks", label: "NINE RANKS", zhLabel: "一至九转" },
  { id: "fang-yuan", label: "FANG YUAN", zhLabel: "方源" },
  { id: "culture", label: "CULTURE", zhLabel: "读者文化" },
];

export function Navbar() {
  const pathname = usePathname();
  const { lang, toggleLang, t } = useLanguage();
  const { enabled: soundEnabled, toggleSound, playTick } = useSound();
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeId, setActiveId] = useState("overview");

  const mobileNavRef = useRef<HTMLDivElement>(null);

  const isLotm = pathname?.startsWith("/novels/lord-of-the-mysteries");
  const isRi = pathname?.startsWith("/novels/reverend-insanity");

  const chapters = isLotm ? LOTM_CHAPTERS : isRi ? RI_CHAPTERS : [];

  useEffect(() => {
    const navEl = mobileNavRef.current;
    if (!navEl) return;
    const activeLink = navEl.querySelector<HTMLElement>(
      `[data-chapter-id="${activeId}"]`
    );
    if (!activeLink) return;
    const targetLeft =
      activeLink.offsetLeft -
      navEl.clientWidth / 2 +
      activeLink.clientWidth / 2;
    navEl.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [activeId]);

  useEffect(() => {
    setSearchOpen(false);
    setActiveId("overview");
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }

      if (
        e.key === "/" &&
        !searchOpen &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [searchOpen]);

  useEffect(() => {
    if (chapters.length === 0) return;

    let ticking = false;

    const updateActiveSection = () => {
      ticking = false;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveId(chapters[chapters.length - 1].id);
        return;
      }

      let current = chapters[0].id;
      for (const ch of chapters) {
        const el = document.getElementById(ch.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140) {
          current = ch.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname, chapters]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#07080C]/88 backdrop-blur-2xl">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-1.5 px-3 sm:h-16 sm:gap-3 sm:px-6">
          {/* Control 1: Geometric BrandMark + MERIDIAN + Visual Exhibition Switcher */}
          <div className="relative flex min-w-0 items-center gap-1.5 sm:gap-3">
            <Link
              href="/"
              onClick={() => playTick()}
              className={`group flex shrink-0 items-center gap-1.5 font-cinzel text-[11px] font-semibold tracking-[0.12em] text-[#F4F1EA] transition sm:gap-2.5 sm:text-[15px] sm:tracking-[0.28em] ${
                isRi ? "hover:text-cinnabar" : "hover:text-gold"
              }`}
            >
              <BrandMark
                theme={isRi ? "cinnabar" : "gold"}
                size="sm"
                className="transition-transform duration-300 group-hover:rotate-12"
              />
              <span className="hidden min-[355px]:inline">MERIDIAN</span>
            </Link>

            <span className="hidden h-4 w-px bg-white/15 sm:inline-block" />

            <ExhibitionSwitcher
              pathname={pathname}
              isLotm={Boolean(isLotm)}
              isRi={Boolean(isRi)}
            />
          </div>

          {/* Control 2: Chapter Index (Desktop) */}
          {chapters.length > 0 && (
            <nav
              aria-label="Exhibition Sections"
              className="hidden items-center gap-1 xl:flex"
            >
              {chapters.map((item, idx) => {
                const active = activeId === item.id;
                return (
                  <React.Fragment key={item.id}>
                    {idx > 0 && (
                      <span className="px-1 text-[10px] text-white/20">·</span>
                    )}
                    <a
                      href={`#${item.id}`}
                      onClick={() => {
                        playTick();
                        setActiveId(item.id);
                      }}
                      className={`border-b pb-0.5 font-mono text-[11px] tracking-[0.16em] transition ${
                        active
                          ? isRi
                            ? "border-cinnabar text-cinnabar"
                            : "border-gold text-gold"
                          : "border-transparent text-[#8E93A4] hover:text-[#F4F1EA]"
                      }`}
                    >
                      {t(item.label, item.zhLabel)}
                    </a>
                  </React.Fragment>
                );
              })}
            </nav>
          )}

          {/* Control 3, 4 & 5: Sound Toggle + Spotlight Search + Language Switcher */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={
                soundEnabled
                  ? t("Mute tactile audio", "静音交互音效")
                  : t("Enable tactile audio", "开启交互音效")
              }
              title={
                soundEnabled
                  ? t("Tactile Audio: On", "音效：开")
                  : t("Tactile Audio: Muted", "音效：关")
              }
              className={`flex h-7 w-7 items-center justify-center rounded-full border transition sm:h-8 sm:w-8 ${
                soundEnabled
                  ? isRi
                    ? "border-cinnabar/40 bg-cinnabar/10 text-red-200 hover:border-cinnabar"
                    : "border-gold/35 bg-gold/10 text-gold-bright hover:border-gold"
                  : "border-white/10 bg-white/[0.02] text-[#6E7387] hover:border-white/25 hover:text-[#B8B4AA]"
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playTick();
                setSearchOpen(true);
              }}
              aria-label={t("Search archive", "全站搜索")}
              className="flex h-7 w-7 items-center justify-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] text-xs text-[#C8C4BA] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition hover:border-gold/40 hover:text-white sm:h-auto sm:w-auto sm:px-2.5 sm:py-1.5"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[9px] text-[#8E93A4] md:inline">
                ⌘K
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                playTick();
                toggleLang();
              }}
              aria-label={t("Switch to Chinese", "切换为英文")}
              title={t("Switch language: EN / 中文", "切换语言：中文 / EN")}
              className={`flex items-center gap-1 rounded-full border px-2 py-1 font-mono text-[10px] tracking-wide transition sm:px-3 sm:py-1.5 sm:text-[11px] sm:tracking-wider ${
                isRi
                  ? "border-cinnabar/45 bg-cinnabar/12 text-red-100 hover:border-cinnabar"
                  : "border-gold/40 bg-gold/10 text-gold-bright hover:border-gold"
              }`}
            >
              <Languages className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
              <span className={lang === "zh" ? "font-bold text-white" : "opacity-60"}>
                中
              </span>
              <span className="opacity-35">/</span>
              <span className={lang === "en" ? "font-bold text-white" : "opacity-60"}>
                EN
              </span>
            </button>
          </div>
        </div>

        {/* Compact mobile/tablet section bar */}
        {chapters.length > 0 && (
          <div className="relative border-t border-white/5 xl:hidden">
            <div
              ref={mobileNavRef}
              className="no-scrollbar flex items-center gap-1.5 overflow-x-auto px-3 py-1.5 pr-8 sm:px-6"
            >
              {chapters.map((item) => {
                const active = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    data-chapter-id={item.id}
                    onClick={() => {
                      playTick();
                      setActiveId(item.id);
                    }}
                    className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] transition ${
                      active
                        ? isRi
                          ? "border-cinnabar/55 bg-cinnabar/15 text-red-200"
                          : "border-gold/45 bg-gold/12 text-gold-bright"
                        : "border-transparent text-[#8E93A4] active:bg-white/5"
                    }`}
                  >
                    {t(item.label, item.zhLabel)}
                  </a>
                );
              })}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-[#07080C] to-transparent"
            />
          </div>
        )}

        <div
          className={isRi ? "hairline-divider-cinnabar" : "hairline-divider"}
        />
      </header>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        theme={isRi ? "cinnabar" : "gold"}
      />
    </>
  );
}
