"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight } from "lucide-react";
import { RiHeroBanner, RiOverviewContent } from "@/components/ri/RiHero";
import { CultivationLadder } from "@/components/ri/CultivationLadder";
import { GuCombatSystem } from "@/components/ri/GuCombatSystem";
import { FangYuanDossier } from "@/components/ri/FangYuanDossier";
import { NextExhibitionBanner } from "@/components/NextExhibitionBanner";
import { AdSlot } from "@/components/AdSlot";
import { EASE_EDITORIAL, SPRING_SNAPPY } from "@/components/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { FocusPayload, TAB_EVENT_NAME, pulseSectionHighlight } from "@/lib/focusBus";

type RiTabId = "overview" | "ranks" | "combat" | "world";

const RI_TABS: { id: RiTabId; en: string; zh: string }[] = [
  { id: "overview", en: "01 · Overview & Laws", zh: "01 · 概览与铁律" },
  { id: "ranks", en: "02 · Ranks & Venerables", zh: "02 · 九转与尊者" },
  { id: "combat", en: "03 · Gu & Combat Lab", zh: "03 · 名蛊与战力" },
  { id: "world", en: "04 · Fang Yuan & World", zh: "04 · 方源与五域" },
];

const HASH_TO_TAB: Record<string, RiTabId> = {
  overview: "overview",
  "nine-ranks": "ranks",
  "gu-system": "combat",
  "fang-yuan": "world",
  culture: "world",
};

const FOCUS_TO_TAB: Record<string, { tab: RiTabId; elementId: string }> = {
  "ri-rank": { tab: "ranks", elementId: "nine-ranks" },
  "ri-venerable": { tab: "ranks", elementId: "nine-ranks" },
  "ri-gu": { tab: "combat", elementId: "gu-system" },
  "ri-moment": { tab: "world", elementId: "fang-yuan" },
  "ri-poem": { tab: "world", elementId: "fang-yuan" },
  "ri-timeline": { tab: "world", elementId: "fang-yuan" },
  "ri-region": { tab: "world", elementId: "fang-yuan" },
  "ri-parable": { tab: "world", elementId: "fang-yuan" },
  "ri-culture": { tab: "world", elementId: "culture" },
};

export function RiExhibitionShell() {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<RiTabId>("overview");

  const jumpToTabAndElement = useCallback((tab: RiTabId, elementId?: string) => {
    setActiveTab(tab);
    window.setTimeout(() => {
      const targetId = elementId && elementId !== "overview" ? elementId : "ri-workspace-bar";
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

  const currentIdx = RI_TABS.findIndex((tab) => tab.id === activeTab);
  const nextTab = currentIdx >= 0 && currentIdx < RI_TABS.length - 1 ? RI_TABS[currentIdx + 1] : null;

  return (
    <div className="bg-canvas text-ink">
      <RiHeroBanner />

      {/* Sticky 4-Tab Exhibition Workspace Bar */}
      <div
        id="ri-workspace-bar"
        className="sticky top-16 z-30 border-b border-line/12 bg-canvas/95 backdrop-blur-md"
      >
        <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
            {RI_TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    const bar = document.getElementById("ri-workspace-bar");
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
                      layoutId="ri-workspace-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-xl border border-cinnabar/45 bg-cinnabar/12 shadow-sm"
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
          {activeTab === "overview" && <RiOverviewContent />}

          {activeTab === "ranks" && (
            <>
              <CultivationLadder />
              <AdSlot slotLabel="In-Content Exhibition Ad Slot — Reverend Insanity Cultivation Guide" />
            </>
          )}

          {activeTab === "combat" && (
            <>
              <GuCombatSystem />
              <AdSlot slotLabel="In-Content Exhibition Ad Slot — Gu Worms & Killer Moves" />
            </>
          )}

          {activeTab === "world" && (
            <>
              <FangYuanDossier />
              <NextExhibitionBanner target="lotm" />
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
            className="surface-plate-cinnabar group flex w-full items-center justify-between rounded-2xl px-6 py-5 text-left transition hover:border-cinnabar"
          >
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-cinnabar">
                {t("Next Chapter in Exhibit", "继续浏览下一展区")}
              </div>
              <div className="mt-1 font-cinzel text-lg font-bold text-ink sm:text-xl">
                {lang === "zh" ? nextTab.zh : nextTab.en}
              </div>
            </div>
            <span className="btn-luxury-cinnabar inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm">
              <span>{t("Continue", "前往")}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
