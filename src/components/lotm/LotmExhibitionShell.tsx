"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight } from "lucide-react";
import { LotmHeroBanner, LotmOverviewContent } from "@/components/lotm/LotmHero";
import { PathwaySanctuary } from "@/components/lotm/PathwaySanctuary";
import { PathwayQuiz } from "@/components/lotm/PathwayQuiz";
import { SefirotGallery } from "@/components/lotm/SefirotGallery";
import { EpochStratigraphy } from "@/components/lotm/EpochStratigraphy";
import { TarotTable } from "@/components/lotm/TarotTable";
import { CultureSection } from "@/components/lotm/CultureSection";
import { NextExhibitionBanner } from "@/components/NextExhibitionBanner";
import { AdSlot } from "@/components/AdSlot";
import { EASE_EDITORIAL, SPRING_SNAPPY } from "@/components/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { FocusPayload, TAB_EVENT_NAME, pulseSectionHighlight } from "@/lib/focusBus";

type LotmTabId = "overview" | "pathways" | "cosmos" | "cast";

const LOTM_TABS: { id: LotmTabId; en: string; zh: string }[] = [
  { id: "overview", en: "01 · Overview & Laws", zh: "01 · 概览与铁律" },
  { id: "pathways", en: "02 · 22 Pathways & Quiz", zh: "02 · 22途径与测试" },
  { id: "cosmos", en: "03 · Sefirot & Epochs", zh: "03 · 源质与五纪元" },
  { id: "cast", en: "04 · Tarot & Culture", zh: "04 · 塔罗会与文化" },
];

const HASH_TO_TAB: Record<string, LotmTabId> = {
  overview: "overview",
  pathways: "pathways",
  "pathway-quiz": "pathways",
  sefirot: "cosmos",
  epochs: "cosmos",
  "tarot-club": "cast",
  culture: "cast",
};

const FOCUS_TO_TAB: Record<string, { tab: LotmTabId; elementId: string }> = {
  pathway: { tab: "pathways", elementId: "pathways" },
  sefirah: { tab: "cosmos", elementId: "sefirot" },
  epoch: { tab: "cosmos", elementId: "epochs" },
  deity: { tab: "cosmos", elementId: "epochs" },
  tarot: { tab: "cast", elementId: "tarot-club" },
  relationship: { tab: "cast", elementId: "tarot-club" },
  "lotm-culture": { tab: "cast", elementId: "culture" },
};

export function LotmExhibitionShell() {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<LotmTabId>("overview");

  const jumpToTabAndElement = useCallback((tab: LotmTabId, elementId?: string) => {
    setActiveTab(tab);
    window.setTimeout(() => {
      const targetId = elementId && elementId !== "overview" ? elementId : "lotm-workspace-bar";
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        if (elementId && elementId !== "overview") {
          pulseSectionHighlight(elementId);
        }
      }
    }, 85);
  }, []);

  useEffect(() => {
    // Sync initial URL hash or focusSection query parameter
    try {
      const params = new URLSearchParams(window.location.search);
      const focusSection = params.get("focusSection");
      if (focusSection && FOCUS_TO_TAB[focusSection]) {
        const target = FOCUS_TO_TAB[focusSection];
        jumpToTabAndElement(target.tab, target.elementId);
      } else if (window.location.hash) {
        const clean = window.location.hash.replace(/^#/, "");
        const tab = HASH_TO_TAB[clean];
        if (tab) {
          jumpToTabAndElement(tab, clean);
        }
      }
    } catch {
      // Ignore URL parse issues
    }

    const onHashJump = (ev: Event) => {
      const custom = ev as CustomEvent<{ hash?: string }>;
      const clean = custom.detail?.hash?.replace(/^#/, "") ?? "";
      const tab = HASH_TO_TAB[clean];
      if (tab) {
        jumpToTabAndElement(tab, clean);
      }
    };

    const onFocus = (ev: Event) => {
      const custom = ev as CustomEvent<FocusPayload>;
      const sec = custom.detail?.section ?? "";
      const mapping = FOCUS_TO_TAB[sec];
      if (mapping) {
        jumpToTabAndElement(mapping.tab, mapping.elementId);
      }
    };

    window.addEventListener(TAB_EVENT_NAME, onHashJump);
    window.addEventListener("meridian:focus", onFocus);
    return () => {
      window.removeEventListener(TAB_EVENT_NAME, onHashJump);
      window.removeEventListener("meridian:focus", onFocus);
    };
  }, [jumpToTabAndElement]);

  const currentIdx = LOTM_TABS.findIndex((tab) => tab.id === activeTab);
  const nextTab = currentIdx >= 0 && currentIdx < LOTM_TABS.length - 1 ? LOTM_TABS[currentIdx + 1] : null;

  return (
    <div className="bg-canvas text-ink">
      <LotmHeroBanner />

      {/* Sticky 4-Tab Exhibition Workspace Bar */}
      <div
        id="lotm-workspace-bar"
        className="sticky top-16 z-30 border-b border-line/12 bg-canvas/95 backdrop-blur-md"
      >
        <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
            {LOTM_TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    const bar = document.getElementById("lotm-workspace-bar");
                    if (bar && bar.getBoundingClientRect().top < 64) {
                      bar.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  }}
                  className={`relative shrink-0 rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition sm:text-[13px] ${
                    active ? "text-ink" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="lotm-workspace-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-xl border border-gold/45 bg-gold/12 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{lang === "zh" ? tab.zh : tab.en}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <m.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
        >
          {activeTab === "overview" && <LotmOverviewContent />}

          {activeTab === "pathways" && (
            <>
              <PathwaySanctuary />
              <PathwayQuiz />
              <AdSlot slotLabel="In-Content Exhibition Ad Slot — Lord of the Mysteries Lore Guide" />
            </>
          )}

          {activeTab === "cosmos" && (
            <>
              <SefirotGallery />
              <EpochStratigraphy />
              <AdSlot slotLabel="In-Content Exhibition Ad Slot — Sefirot & Epochs Atlas" />
            </>
          )}

          {activeTab === "cast" && (
            <>
              <TarotTable />
              <CultureSection />
              <NextExhibitionBanner target="ri" />
            </>
          )}
        </m.div>
      </AnimatePresence>

      {/* Bottom Next-Tab Bar for Tabs 1–3 */}
      {nextTab && (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <button
            type="button"
            onClick={() => jumpToTabAndElement(nextTab.id)}
            className="surface-plate-gold group flex w-full items-center justify-between rounded-2xl px-6 py-5 text-left transition hover:border-gold"
          >
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                {t("Next Chapter in Exhibit", "继续浏览下一展区")}
              </div>
              <div className="mt-1 font-cinzel text-lg font-bold text-ink sm:text-xl">
                {lang === "zh" ? nextTab.zh : nextTab.en}
              </div>
            </div>
            <span className="btn-luxury-gold inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm">
              <span>{t("Continue", "前往")}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
