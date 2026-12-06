"use client";

import React, { useEffect, useRef, useState } from "react";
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
import {
  OPEN_SEARCH_EVENT,
  TAB_SYNC_EVENT_NAME,
  dispatchHashJump,
} from "@/lib/focusBus";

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
  const [activeId, setActiveId] = useState("overview");

  const mobileNavRef = useRef<HTMLDivElement>(null);

  const activeNovel = getNovelByPathname(pathname);
  const isCinnabar = activeNovel?.theme === "cinnabar";
  const chapters = activeNovel?.chapters ?? [];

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

  useEffect(() => {
    if (chapters.length === 0) return;

    let ticking = false;
    let syncTimer: number | null = null;

    const updateActiveSection = () => {
      ticking = false;
      const mounted = chapters.filter((ch) => {
        const el = document.getElementById(ch.id);
        return Boolean(el && el.offsetParent !== null);
      });
      if (mounted.length === 0) return;

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveId(mounted[mounted.length - 1].id);
        return;
      }

      const headerH =
        document.querySelector("header")?.getBoundingClientRect().height ?? 64;
      const barH =
        (
          document.getElementById("lotm-workspace-bar") ??
          document.getElementById("ri-workspace-bar")
        )?.getBoundingClientRect().height ?? 0;
      const threshold = headerH + barH + 40;

      let current = mounted[0].id;
      for (const ch of mounted) {
        const el = document.getElementById(ch.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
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

    const onTabChanged = (ev: Event) => {
      const custom = ev as CustomEvent<{ chapterId?: string }>;
      const chapterId = custom.detail?.chapterId;
      if (chapterId && chapters.some((ch) => ch.id === chapterId)) {
        setActiveId(chapterId);
      }
      if (syncTimer !== null) {
        window.clearTimeout(syncTimer);
      }
      syncTimer = window.setTimeout(updateActiveSection, 260);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener(TAB_SYNC_EVENT_NAME, onTabChanged);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener(TAB_SYNC_EVENT_NAME, onTabChanged);
      if (syncTimer !== null) {
        window.clearTimeout(syncTimer);
      }
    };
  }, [pathname, chapters]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line/10 bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6">
          {/* Control 1: BrandMark + MERIDIAN + Bookshelf Drawer Trigger */}
          <div className="relative flex min-w-0 items-center gap-2 sm:gap-3">
            <Link
              href="/"
              aria-label="MERIDIAN Home"
              className={`group flex shrink-0 items-center gap-2 font-cinzel text-[15px] font-semibold tracking-[0.22em] text-ink transition ${
                isCinnabar ? "hover:text-cinnabar" : "hover:text-gold"
              }`}
            >
              <BrandMark
                theme={isCinnabar ? "cinnabar" : "gold"}
                size="sm"
                className="transition-transform duration-300 group-hover:rotate-12"
              />
              <span className="hidden min-[410px]:inline">MERIDIAN</span>
            </Link>

            <span className="hidden h-4 w-px bg-line/15 sm:inline-block" />

            <ExhibitionSwitcher pathname={pathname} />
          </div>

          {/* Control 2: Chapter Index (Exhibition routes) or Fixed 5-Link Primary Nav */}
          {chapters.length > 0 ? (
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
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveId(item.id);
                      dispatchHashJump(item.id);
                    }}
                    className={`relative pb-1.5 text-[13px] font-medium tracking-wide transition ${
                      active
                        ? isCinnabar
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
                          isCinnabar ? "bg-cinnabar" : "bg-gold"
                        }`}
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          ) : (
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
                      active ? "text-gold" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {t(item.en, item.zh)}
                    {active && (
                      <m.span
                        layoutId="desktop-primary-underline"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gold"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          )}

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
              className="flex h-9 w-9 items-center justify-center gap-1.5 rounded-xl border border-line/12 bg-surface/80 text-ink-secondary transition hover:border-line/25 hover:text-ink active:scale-95 sm:w-auto sm:px-3"
            >
              <Search className="h-4 w-4" />
              <span className="hidden text-xs font-medium text-ink-muted md:inline">
                ⌘K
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
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveId(item.id);
                      dispatchHashJump(item.id);
                    }}
                    className={`relative shrink-0 rounded-full px-3 py-1 text-[13px] font-medium transition ${
                      active
                        ? isCinnabar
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
                          isCinnabar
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
          <ReadingProgressBar theme={isCinnabar ? "cinnabar" : "gold"} />
        )}
      </header>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        theme={isCinnabar ? "cinnabar" : "gold"}
      />
    </>
  );
}
