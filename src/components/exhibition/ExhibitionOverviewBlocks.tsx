"use client";

import React, { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { BookOpenCheck } from "lucide-react";
import { EASE_EDITORIAL, Reveal } from "@/components/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import {
  type BilingualText,
  type NovelThemeKey,
  getNovelThemeTokens,
} from "@/lib/exhibition";

export interface StoryStripItem {
  id: string;
  tag: BilingualText;
  sub: BilingualText;
  title: BilingualText;
  desc: BilingualText;
}

export function ExhibitionStoryStrip({
  theme,
  heading,
  rangeLabel,
  items,
}: {
  theme: NovelThemeKey;
  heading: BilingualText;
  rangeLabel: BilingualText;
  items: StoryStripItem[];
}) {
  const { lang } = useLanguage();
  const tokens = getNovelThemeTokens(theme);

  return (
    <Reveal>
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
        <span>{lang === "zh" ? heading.zh : heading.en}</span>
        <span className={tokens.text}>
          {lang === "zh" ? rangeLabel.zh : rangeLabel.en}
        </span>
      </div>
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="surface-plate flex h-full w-[78vw] max-w-[290px] shrink-0 snap-start flex-col justify-between rounded-2xl p-5 sm:w-auto sm:max-w-none"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-medium">
                <span className={tokens.text}>
                  {lang === "zh" ? item.tag.zh : item.tag.en}
                </span>
                <span className="text-ink-muted">
                  {lang === "zh" ? item.sub.zh : item.sub.en}
                </span>
              </div>
              <div className="mt-2 font-cinzel text-base font-bold text-ink">
                {lang === "zh" ? item.title.zh : item.title.en}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                {lang === "zh" ? item.desc.zh : item.desc.en}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

export interface CoreLawItem {
  id: string;
  formula?: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  detail: BilingualText;
}

export function ExhibitionCoreLaws({
  theme,
  heading,
  items,
  defaultOpenFirst = true,
}: {
  theme: NovelThemeKey;
  heading: BilingualText;
  items: CoreLawItem[];
  defaultOpenFirst?: boolean;
}) {
  const { lang, t } = useLanguage();
  const tokens = getNovelThemeTokens(theme);
  const [selectedId, setSelectedId] = useState<string>(
    defaultOpenFirst ? items[0]?.id ?? "" : items[0]?.id ?? ""
  );

  const activeLaw = items.find((item) => item.id === selectedId) ?? items[0];

  return (
    <Reveal delay={0.08} className="mt-8 sm:mt-12">
      <div className="mb-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted sm:mb-4">
        {lang === "zh" ? heading.zh : heading.en}
      </div>

      {/* Mobile Compact Segmented Selector + Unified Active Law Card */}
      <div className="md:hidden">
        <div className="grid grid-cols-3 gap-1.5">
          {items.map((law, idx) => {
            const active = law.id === activeLaw?.id;
            return (
              <button
                key={law.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(law.id)}
                className={`flex min-h-[48px] flex-col items-start justify-center rounded-xl border px-2.5 py-2 text-left transition ${
                  active
                    ? tokens.plate
                    : "border-line/12 bg-surface text-ink-secondary"
                }`}
              >
                <span
                  className={`font-mono text-[10px] font-semibold ${
                    active ? tokens.text : "text-ink-muted"
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="mt-0.5 line-clamp-1 w-full font-cinzel text-xs font-bold text-ink">
                  {lang === "zh" ? law.title.zh : law.title.en}
                </span>
              </button>
            );
          })}
        </div>

        {activeLaw && (
          <AnimatePresence mode="wait">
            <m.div
              key={activeLaw.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
              className={`${tokens.plate} mt-3 rounded-2xl p-4`}
            >
              {activeLaw.formula && (
                <span
                  className={`inline-flex rounded-lg border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${tokens.formulaTag}`}
                >
                  {lang === "zh" ? activeLaw.formula.zh : activeLaw.formula.en}
                </span>
              )}
              <div className="mt-2.5 font-cinzel text-lg font-bold text-ink">
                {lang === "zh" ? activeLaw.title.zh : activeLaw.title.en}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                {lang === "zh" ? activeLaw.summary.zh : activeLaw.summary.en}
              </p>
              <div className="mt-3 border-t border-line/10 pt-3">
                <p className="text-[14px] leading-[1.7] text-ink">
                  {lang === "zh" ? activeLaw.detail.zh : activeLaw.detail.en}
                </p>
              </div>
            </m.div>
          </AnimatePresence>
        )}
      </div>

      {/* Desktop Equal-Height 3-Column Selector Row + Full-Width Detail Panel */}
      <div className="hidden md:block">
        <div className="grid items-stretch gap-4 md:grid-cols-3">
          {items.map((law, idx) => {
            const active = law.id === activeLaw?.id;
            return (
              <button
                key={law.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(law.id)}
                className={`flex h-full flex-col justify-between rounded-2xl p-5 text-left transition-all sm:p-6 ${
                  active
                    ? tokens.plate
                    : `surface-plate ${tokens.borderHover}`
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    {law.formula ? (
                      <span
                        className={`inline-flex rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold ${tokens.formulaTag}`}
                      >
                        {lang === "zh" ? law.formula.zh : law.formula.en}
                      </span>
                    ) : (
                      <span className="font-mono text-[11px] font-semibold text-ink-muted">
                        0{idx + 1}
                      </span>
                    )}
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full transition ${
                        active ? tokens.bgDot : "bg-line/15"
                      }`}
                    />
                  </div>
                  <div className="mt-3 font-cinzel text-lg font-bold text-ink">
                    {lang === "zh" ? law.title.zh : law.title.en}
                  </div>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-ink-secondary">
                    {lang === "zh" ? law.summary.zh : law.summary.en}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-line/10 pt-3 text-xs font-semibold">
                  <span className={active ? tokens.text : "text-ink-muted"}>
                    {active
                      ? t("Inspecting Law", "当前正在查看")
                      : t("View Breakdown", "点击查看解析")}
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted">
                    0{idx + 1}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {activeLaw && (
          <AnimatePresence mode="wait">
            <m.div
              key={activeLaw.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
              className={`mt-4 rounded-2xl p-5 sm:p-6 ${tokens.plate}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/10 pb-3">
                <div className="flex items-center gap-2">
                  <BookOpenCheck className={`h-4 w-4 ${tokens.text}`} />
                  <span className="font-cinzel text-base font-bold text-ink sm:text-lg">
                    {lang === "zh" ? activeLaw.title.zh : activeLaw.title.en}
                  </span>
                </div>
                {activeLaw.formula && (
                  <span
                    className={`inline-flex rounded-lg border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${tokens.formulaTag}`}
                  >
                    {lang === "zh" ? activeLaw.formula.zh : activeLaw.formula.en}
                  </span>
                )}
              </div>
              <p className="mt-3 text-[14.5px] leading-[1.75] text-ink">
                {lang === "zh" ? activeLaw.detail.zh : activeLaw.detail.en}
              </p>
            </m.div>
          </AnimatePresence>
        )}
      </div>
    </Reveal>
  );
}
