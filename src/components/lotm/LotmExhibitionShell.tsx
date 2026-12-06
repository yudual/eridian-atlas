"use client";

import React, { useCallback, useEffect, useState } from "react";
import { m } from "motion/react";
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
import { SPRING_SNAPPY } from "@/components/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import {
  FocusPayload,
  TAB_EVENT_NAME,
  dispatchTabChanged,
  pulseSectionHighlight,
  scrollToExhibitionTarget,
} from "@/lib/focusBus";

type LotmTabId = "overview" | "pathways" | "cosmos" | "cast";

const LOTM_TABS: { id: LotmTabId; en: string; zh: string }[] = [
  { id: "overview", en: "01 · Overview & Laws", zh: "01 · 概览与铁律" },
  { id: "pathways", en: "02 · 22 Pathways & Quiz", zh: "02 · 22途径与测试" },
  { id: "cosmos", en: "03 · Sefirot & Epochs", zh: "03 · 源质与五纪元" },
  { id: "cast", en: "04 · Tarot & Culture", zh: "04 · 塔罗会与文化" },
];

const TAB_DEFAULT_CHAPTER: Record<LotmTabId, string> = {
  overview: "overview",
  pathways: "pathways",
  cosmos: "sefirot",
  cast: "tarot-club",
};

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
  const [scrollReq, setScrollReq] = useState<{
    targetId: string;
    isWorkspaceTop: boolean;
    highlightId?: string;
    nonce: number;
  } | null>(null);

  const jumpToTabAndElement = useCallback((tab: LotmTabId, elementId?: string) => {
    setActiveTab(tab);
    const isTop = !elementId || elementId === "overview";
    setScrollReq({
      targetId: isTop ? "lotm-workspace-top" : elementId,
      isWorkspaceTop: isTop,
      highlightId: isTop ? undefined : elementId,
      nonce: Date.now() + Math.random(),
    });
    dispatchTabChanged(
      elementId && elementId !== "pathway-quiz" ? elementId : TAB_DEFAULT_CHAPTER[tab]
    );
  }, []);

  useEffect(() => {
    if (!scrollReq) return;
    let raf1 = 0;
    let raf2 = 0;
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        const scrolled = scrollToExhibitionTarget(
          scrollReq.targetId,
          "lotm-workspace-bar",
          scrollReq.isWorkspaceTop
        );
        if (scrolled && scrollReq.highlightId) {
          pulseSectionHighlight(scrollReq.highlightId);
        }
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [activeTab, scrollReq]);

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
      <div id="lotm-workspace-top" aria-hidden="true" className="h-0" />
      <div
        id="lotm-workspace-bar"
        className="sticky top-[109px] z-30 border-b border-line/12 bg-canvas/95 backdrop-blur-md xl:top-16"
      >
        <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6">
          <div
            role="tablist"
            aria-label={t("Lord of the Mysteries Exhibit Sections", "诡秘之主展区切换")}
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto"
          >
            {LOTM_TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  id={`lotm-tab-${tab.id}`}
                  role="tab"
                  aria-selected={active}
                  aria-controls={`lotm-panel-${tab.id}`}
                  type="button"
                  onClick={() => jumpToTabAndElement(tab.id)}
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

      {/* Persistent Tab Panels (all 4 mounted in static HTML for SEO & AdSense crawlability) */}
      <div>
        <div
          role="tabpanel"
          id="lotm-panel-overview"
          aria-labelledby="lotm-tab-overview"
          hidden={activeTab !== "overview"}
          className={activeTab === "overview" ? "block" : "hidden"}
        >
          <LotmOverviewContent />
        </div>

        <div
          role="tabpanel"
          id="lotm-panel-pathways"
          aria-labelledby="lotm-tab-pathways"
          hidden={activeTab !== "pathways"}
          className={activeTab === "pathways" ? "block" : "hidden"}
        >
          <PathwaySanctuary />
          <PathwayQuiz />
          {activeTab === "pathways" && (
            <AdSlot slotLabel="In-Content Exhibition Ad Slot — Lord of the Mysteries Lore Guide" />
          )}
        </div>

        <div
          role="tabpanel"
          id="lotm-panel-cosmos"
          aria-labelledby="lotm-tab-cosmos"
          hidden={activeTab !== "cosmos"}
          className={activeTab === "cosmos" ? "block" : "hidden"}
        >
          <SefirotGallery />
          <EpochStratigraphy />
          {activeTab === "cosmos" && (
            <AdSlot slotLabel="In-Content Exhibition Ad Slot — Sefirot & Epochs Atlas" />
          )}
        </div>

        <div
          role="tabpanel"
          id="lotm-panel-cast"
          aria-labelledby="lotm-tab-cast"
          hidden={activeTab !== "cast"}
          className={activeTab === "cast" ? "block" : "hidden"}
        >
          <TarotTable />
          <CultureSection />
          <NextExhibitionBanner target="ri" />
        </div>
      </div>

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
