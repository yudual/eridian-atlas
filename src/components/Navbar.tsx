"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages, Moon, Search, Sun, Volume2, VolumeX } from "lucide-react";
import { m } from "motion/react";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { BrandMark } from "@/components/BrandMark";
import { ExhibitionSwitcher } from "@/components/ExhibitionSwitcher";
import { ReadingProgressBar, SPRING_SNAPPY } from "@/components/MotionPrimitives";
import { SearchModal } from "@/components/SearchModal";

interface ChapterNavItem {
  id: string;
  label: string;
  zhLabel: string;
}

const LOTM_CHAPTERS: ChapterNavItem[] = [
  { id: "overview", label: "Overview", zhLabel: "概览" },
  { id: "pathways", label: "Pathways", zhLabel: "22途径" },
  { id: "sefirot", label: "Sefirot", zhLabel: "九大源质" },
  { id: "epochs", label: "Epochs", zhLabel: "五纪元" },
  { id: "tarot-club", label: "Tarot Club", zhLabel: "塔罗会" },
  { id: "culture", label: "Culture", zhLabel: "圈内文化" },
];

const RI_CHAPTERS: ChapterNavItem[] = [
  { id: "overview", label: "Overview", zhLabel: "概览" },
  { id: "nine-ranks", label: "Nine Ranks", zhLabel: "一至九转" },
  { id: "gu-system", label: "Gu & Paths", zhLabel: "名蛊杀招" },
  { id: "fang-yuan", label: "Fang Yuan", zhLabel: "方源与诗词" },
  { id: "culture", label: "Culture", zhLabel: "读者文化" },
];

export function Navbar() {
  const pathname = usePathname();
  const { lang, toggleLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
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
      <header className="sticky top-0 z-50 border-b border-line/10 bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6">
          {/* Control 1: BrandMark + MERIDIAN + Bookshelf Drawer Trigger */}
          <div className="relative flex min-w-0 items-center gap-2 sm:gap-3">
            <Link
              href="/"
              onClick={() => playTick()}
              aria-label="MERIDIAN Home"
              className={`group flex shrink-0 items-center gap-2 font-cinzel text-[15px] font-semibold tracking-[0.22em] text-ink transition ${
                isRi ? "hover:text-cinnabar" : "hover:text-gold"
              }`}
            >
              <BrandMark
                theme={isRi ? "cinnabar" : "gold"}
                size="sm"
                className="transition-transform duration-300 group-hover:rotate-12"
              />
              <span className="hidden min-[410px]:inline">MERIDIAN</span>
            </Link>

            <span className="hidden h-4 w-px bg-line/15 sm:inline-block" />

            <ExhibitionSwitcher
              pathname={pathname}
              isLotm={Boolean(isLotm)}
              isRi={Boolean(isRi)}
            />
          </div>

          {/* Control 2: Chapter Index (Desktop) with sliding underline */}
          {chapters.length > 0 && (
            <nav
              aria-label="Exhibition Sections"
              className="hidden items-center gap-4 xl:flex"
            >
              {chapters.map((item) => {
                const active = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => {
                      playTick();
                      setActiveId(item.id);
                    }}
                    className={`relative pb-1.5 text-[13px] font-medium tracking-wide transition ${
                      active
                        ? isRi
                          ? "text-cinnabar"
                          : "text-gold"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {t(item.label, item.zhLabel)}
                    {active && (
                      <m.span
                        layoutId="desktop-chapter-underline"
                        transition={SPRING_SNAPPY}
                        className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full ${
                          isRi ? "bg-cinnabar" : "bg-gold"
                        }`}
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          )}

          {/* Right Controls: Theme Toggle, Sound (desktop), Search, Language */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                playTick();
                toggleTheme();
              }}
              aria-label={
                theme === "dark"
                  ? t("Switch to light paper theme", "切换为浅色典籍主题")
                  : t("Switch to dark ink theme", "切换为深色夜读主题")
              }
              title={
                theme === "dark"
                  ? t("Light Paper Mode", "浅色典籍模式")
                  : t("Dark Ink Mode", "深色夜读模式")
              }
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-line/12 bg-surface/80 text-ink-secondary transition hover:border-line/25 hover:text-ink active:scale-95"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-gold" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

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
              className={`hidden h-9 w-9 items-center justify-center rounded-xl border border-line/12 bg-surface/80 transition active:scale-95 sm:flex ${
                soundEnabled
                  ? "text-ink hover:border-line/25"
                  : "text-ink-muted hover:border-line/25 hover:text-ink"
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playTick();
                setSearchOpen(true);
              }}
              aria-label={t("Search archive", "全站搜索")}
              className="flex h-9 w-9 items-center justify-center gap-1.5 rounded-xl border border-line/12 bg-surface/80 text-ink-secondary transition hover:border-line/25 hover:text-ink active:scale-95 sm:w-auto sm:px-3"
            >
              <Search className="h-4 w-4" />
              <span className="hidden text-xs font-medium text-ink-muted md:inline">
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
              title={t("Switch language: EN / ZH", "切换语言：中文 / EN")}
              className="flex h-9 items-center gap-1 rounded-xl border border-line/12 bg-surface/80 px-2.5 text-xs font-semibold text-ink-secondary transition hover:border-line/25 hover:text-ink active:scale-95"
            >
              <Languages className="h-3.5 w-3.5 shrink-0" />
              <span className={lang === "zh" ? "text-ink" : "opacity-55"}>
                {t("ZH", "中")}
              </span>
              <span className="opacity-30">/</span>
              <span className={lang === "en" ? "text-ink" : "opacity-55"}>
                {t("EN", "英")}
              </span>
            </button>
          </div>
        </div>

        {/* Compact mobile/tablet section bar with sliding pill */}
        {chapters.length > 0 && (
          <div className="relative border-t border-line/10 xl:hidden">
            <div
              ref={mobileNavRef}
              className="no-scrollbar flex items-center gap-1.5 overflow-x-auto px-3 py-2 pr-8 sm:px-6"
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
                    className={`relative shrink-0 rounded-full px-3 py-1 text-[13px] font-medium transition ${
                      active
                        ? isRi
                          ? "text-cinnabar"
                          : "text-gold"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId="mobile-chapter-pill"
                        transition={SPRING_SNAPPY}
                        className={`absolute inset-0 rounded-full border ${
                          isRi
                            ? "border-cinnabar/45 bg-cinnabar/12"
                            : "border-gold/45 bg-gold/12"
                        }`}
                      />
                    )}
                    <span className="relative z-10">
                      {t(item.label, item.zhLabel)}
                    </span>
                  </a>
                );
              })}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-canvas to-transparent"
            />
          </div>
        )}

        {chapters.length > 0 && (
          <ReadingProgressBar theme={isRi ? "cinnabar" : "gold"} />
        )}
      </header>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        theme={isRi ? "cinnabar" : "gold"}
      />
    </>
  );
}
