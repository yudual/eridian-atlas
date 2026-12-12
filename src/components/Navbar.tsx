"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages, Moon, Search, Sun } from "lucide-react";
import { m } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { BrandMark } from "@/components/BrandMark";
import { ExhibitionSwitcher } from "@/components/ExhibitionSwitcher";
import {
  ReadingProgressBar,
  SPRING_SNAPPY,
} from "@/components/MotionPrimitives";
import { SearchModal } from "@/components/SearchModal";
import { getNovelByPathname } from "@/data/catalog";
import { type NovelThemeKey, getNovelThemeTokens } from "@/lib/exhibition";
import { OPEN_SEARCH_EVENT } from "@/lib/focusBus";

const PRIMARY_NAV_ITEMS: { href: string; en: string; zh: string }[] = [
  { href: "/", en: "Gallery", zh: "主展厅" },
  { href: "/exhibitions", en: "Exhibitions", zh: "全部展厅" },
  { href: "/guides", en: "Lore Guides", zh: "深度导读" },
  { href: "/about", en: "About", zh: "关于我们" },
  { href: "/contact", en: "Contact", zh: "投稿交流" },
];

export function Navbar() {
  const pathname = usePathname();
  const { lang, toggleLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);

  const activeNovel = getNovelByPathname(pathname);
  const novelTheme: NovelThemeKey = activeNovel?.theme ?? "gold";
  const tokens = getNovelThemeTokens(novelTheme);

  useEffect(() => {
    setSearchOpen(false);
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
        document.activeElement?.tagName !== "TEXTAREA" &&
        document.activeElement?.tagName !== "SELECT"
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    const handleOpenSearch = () => setSearchOpen(true);

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener(OPEN_SEARCH_EVENT, handleOpenSearch);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener(OPEN_SEARCH_EVENT, handleOpenSearch);
    };
  }, [searchOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line/10 bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6">
          {/* Control 1: BrandMark + MERIDIAN + Bookshelf Drawer Trigger */}
          <div className="relative flex min-w-0 flex-1 items-center gap-2 sm:gap-3 lg:flex-initial">
            <Link
              href="/"
              aria-label="MERIDIAN Home"
              className={`group flex shrink-0 items-center gap-2 font-cinzel text-[15px] font-semibold tracking-[0.22em] text-ink transition ${tokens.hoverText}`}
            >
              <BrandMark
                theme={novelTheme}
                size="sm"
                className="transition-transform duration-300 group-hover:rotate-12"
              />
              <span className="hidden min-[410px]:inline">MERIDIAN</span>
            </Link>

            <span className="hidden h-4 w-px bg-line/15 sm:inline-block" />

            <ExhibitionSwitcher pathname={pathname} />
          </div>

          {/* Control 2: Uniform 5-Link Primary Nav across all routes */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 lg:flex"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : Boolean(pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative pb-1 text-[13px] font-medium tracking-wide transition ${
                    active ? tokens.text : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {t(item.en, item.zh)}
                  {active && (
                    <m.span
                      layoutId="desktop-primary-underline"
                      transition={SPRING_SNAPPY}
                      className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full ${tokens.bgDot}`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Theme Toggle, Search, Language */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleTheme}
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
              onClick={() => setSearchOpen(true)}
              aria-label={t("Search archive", "全站搜索")}
              className="flex h-9 w-9 items-center justify-center gap-2 rounded-xl border border-line/12 bg-surface/80 text-ink-secondary transition hover:border-line/25 hover:text-ink active:scale-95 sm:w-auto sm:px-3"
            >
              <Search className="h-4 w-4 shrink-0" />
              <span className="hidden font-mono text-[11px] font-medium text-ink-muted md:inline">
                Ctrl K
              </span>
            </button>

            <button
              type="button"
              onClick={toggleLang}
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

        {activeNovel && <ReadingProgressBar theme={novelTheme} />}
      </header>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        theme={novelTheme}
      />
    </>
  );
}
