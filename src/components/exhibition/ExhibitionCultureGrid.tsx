"use client";

import React from "react";
import { AnimatePresence, m } from "motion/react";
import { ChevronDown, ChevronRight, MessageSquareQuote, X } from "lucide-react";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import {
  type BilingualText,
  type NovelThemeKey,
  getNovelThemeTokens,
} from "@/lib/exhibition";

export interface CultureCardItem {
  id: string;
  tag: BilingualText;
  meta?: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  detail: BilingualText;
  quote: BilingualText;
}

export function ExhibitionCultureGrid({
  theme,
  items,
  expandedId,
  onToggle,
  expandLabel,
  columns = 3,
}: {
  theme: NovelThemeKey;
  items: CultureCardItem[];
  expandedId: string | null;
  onToggle: (id: string) => void;
  expandLabel: BilingualText;
  columns?: 2 | 3;
}) {
  const { lang, t } = useLanguage();
  const tokens = getNovelThemeTokens(theme);

  const gridCols =
    columns === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";

  const activeEntry = items.find((item) => item.id === expandedId) ?? null;

  return (
    <div className="mt-6 sm:mt-10">
      {/* Mobile Inline-Expanding Cards */}
      <div className="space-y-3 md:hidden">
        {items.map((entry) => {
          const expanded = expandedId === entry.id;
          return (
            <button
              key={entry.id}
              type="button"
              aria-expanded={expanded}
              onClick={() => onToggle(entry.id)}
              className={`flex w-full flex-col rounded-2xl p-4 text-left transition-all ${
                expanded ? tokens.plate : "surface-plate"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-semibold uppercase tracking-wider ${tokens.text}`}
                >
                  {lang === "zh" ? entry.tag.zh : entry.tag.en}
                </span>
                {entry.meta &&
                  (lang === "zh" ? entry.meta.zh : entry.meta.en) && (
                    <span className="text-xs font-medium text-ink-muted">
                      {lang === "zh" ? entry.meta.zh : entry.meta.en}
                    </span>
                  )}
              </div>

              <h3 className="mt-1.5 font-cinzel text-base font-bold text-ink">
                {lang === "zh" ? entry.title.zh : entry.title.en}
              </h3>

              <p className="mt-1 text-[13.5px] leading-relaxed text-ink-secondary">
                {lang === "zh" ? entry.summary.zh : entry.summary.en}
              </p>

              <AnimatePresence initial={false}>
                {expanded && (
                  <m.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 space-y-3 border-t border-line/12 pt-3">
                      <div className="flex items-start gap-2 text-[13.5px] leading-relaxed text-ink">
                        <MessageSquareQuote
                          className={`mt-0.5 h-4 w-4 shrink-0 ${tokens.text}`}
                        />
                        <span>
                          {lang === "zh" ? entry.detail.zh : entry.detail.en}
                        </span>
                      </div>
                      <div
                        className={`rounded-xl border-l-2 bg-stage/70 px-3 py-2 font-cormorant text-base italic text-ink ${tokens.quoteBorder}`}
                      >
                        {lang === "zh" ? entry.quote.zh : entry.quote.en}
                      </div>
                    </div>
                  </m.div>
                )}
              </AnimatePresence>

              <div
                className={`mt-3 flex items-center justify-between border-t border-line/10 pt-2.5 text-xs font-semibold ${tokens.text}`}
              >
                <span>
                  {expanded
                    ? t("Collapse", "收起详情")
                    : lang === "zh"
                    ? expandLabel.zh
                    : expandLabel.en}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    expanded ? "rotate-180" : ""
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Desktop Equal-Height Selector Cards + Bottom Reader Panel */}
      <div className="hidden md:block">
        <div className={`grid items-stretch gap-4 ${gridCols}`}>
          {items.map((entry) => {
            const active = expandedId === entry.id;
            return (
              <button
                key={entry.id}
                type="button"
                aria-pressed={active}
                onClick={() => onToggle(entry.id)}
                className={`flex h-full flex-col justify-between rounded-2xl p-5 text-left transition-all ${
                  active
                    ? tokens.plate
                    : `surface-plate ${tokens.borderHover}`
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold uppercase tracking-wider ${tokens.text}`}
                    >
                      {lang === "zh" ? entry.tag.zh : entry.tag.en}
                    </span>
                    {entry.meta &&
                      (lang === "zh" ? entry.meta.zh : entry.meta.en) && (
                        <span className="text-xs font-medium text-ink-muted">
                          {lang === "zh" ? entry.meta.zh : entry.meta.en}
                        </span>
                      )}
                  </div>

                  <h3 className="mt-2 font-cinzel text-lg font-bold text-ink">
                    {lang === "zh" ? entry.title.zh : entry.title.en}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-ink-secondary">
                    {lang === "zh" ? entry.summary.zh : entry.summary.en}
                  </p>

                  <div className="mt-3 rounded-lg border border-line/10 bg-stage/60 px-3 py-2">
                    <p className="truncate font-cormorant text-[15px] italic text-ink">
                      {lang === "zh" ? entry.quote.zh : entry.quote.en}
                    </p>
                  </div>
                </div>

                <div
                  className={`mt-4 flex items-center justify-between border-t border-line/10 pt-3.5 text-xs font-semibold ${tokens.text}`}
                >
                  <span>
                    {active
                      ? t("Inspecting Below ↓", "已在下方展开 ↓")
                      : lang === "zh"
                      ? expandLabel.zh
                      : expandLabel.en}
                  </span>
                  <ChevronRight
                    className={`h-4 w-4 transition-transform ${
                      active ? "rotate-90" : ""
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Full-Width Fandom Dossier Reader Panel */}
        <AnimatePresence mode="wait">
          {activeEntry && (
            <m.div
              key={activeEntry.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
              className={`${tokens.plate} mt-5 rounded-2xl p-5 sm:p-7`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line/12 pb-3.5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tokens.badge}`}
                    >
                      {lang === "zh" ? activeEntry.tag.zh : activeEntry.tag.en}
                    </span>
                    {activeEntry.meta &&
                      (lang === "zh"
                        ? activeEntry.meta.zh
                        : activeEntry.meta.en) && (
                        <span className="text-xs font-medium text-ink-muted">
                          {lang === "zh"
                            ? activeEntry.meta.zh
                            : activeEntry.meta.en}
                        </span>
                      )}
                  </div>
                  <h4 className="mt-2 font-cinzel text-xl font-bold text-ink">
                    {lang === "zh" ? activeEntry.title.zh : activeEntry.title.en}
                  </h4>
                </div>

                <button
                  type="button"
                  onClick={() => onToggle(activeEntry.id)}
                  aria-label={t("Close details", "关闭详情")}
                  className="inline-flex items-center gap-1 rounded-lg border border-line/12 bg-stage/70 px-3 py-1.5 text-xs font-semibold text-ink-secondary transition hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>{t("Close", "收起")}</span>
                </button>
              </div>

              <div className="mt-4 grid gap-5 lg:grid-cols-12">
                <div className="flex items-start gap-3 text-[15px] leading-[1.75] text-ink lg:col-span-7">
                  <MessageSquareQuote
                    className={`mt-1 h-4 w-4 shrink-0 ${tokens.text}`}
                  />
                  <span>
                    {lang === "zh"
                      ? activeEntry.detail.zh
                      : activeEntry.detail.en}
                  </span>
                </div>

                <div
                  className={`rounded-xl border-l-4 bg-stage/70 px-4 py-3.5 font-cormorant text-lg italic leading-relaxed text-ink lg:col-span-5 ${tokens.quoteBorder}`}
                >
                  {lang === "zh" ? activeEntry.quote.zh : activeEntry.quote.en}
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
