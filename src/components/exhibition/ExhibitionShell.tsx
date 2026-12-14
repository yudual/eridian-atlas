"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { m } from "motion/react";
import { AdSlot } from "@/components/AdSlot";
import { SPRING_SNAPPY } from "@/components/MotionPrimitives";
import { NextExhibitionBanner } from "@/components/NextExhibitionBanner";
import {
  RelatedGuidesSection,
  getRelatedGuidesForNovel,
} from "@/components/exhibition/RelatedGuidesSection";
import { useLanguage } from "@/context/LanguageContext";
import {
  type BilingualText,
  EXHIBITION_WINGS,
  type ExhibitionWingId,
  type NovelThemeKey,
  getNovelThemeTokens,
} from "@/lib/exhibition";
import {
  FOCUS_HASH_PREFIX,
  type FocusPayload,
  TAB_EVENT_NAME,
  parseFocusFromLocation,
  pulseSectionHighlight,
  scrollToExhibitionTarget,
} from "@/lib/focusBus";

export const WORKSPACE_TOP_ID = "exhibition-workspace-top";
export const WORKSPACE_BAR_ID = "exhibition-workspace-bar";

export interface ExhibitionWingAnchor {
  id: string;
  label: BilingualText;
}

export interface ExhibitionWingConfig {
  id: ExhibitionWingId;
  subtitle?: BilingualText;
  anchors?: ExhibitionWingAnchor[];
  content: React.ReactNode;
  adSlotLabel?: string;
}

interface ExhibitionShellProps {
  novelId: string;
  theme: NovelThemeKey;
  ariaLabel: BilingualText;
  hero: React.ReactNode;
  wings: ExhibitionWingConfig[];
  hashToWing?: Record<string, ExhibitionWingId>;
  focusToWing?: Record<
    string,
    { wing: ExhibitionWingId; elementId: string }
  >;
  showRelatedGuides?: boolean;
  nextNovelId?: string;
}

export function ExhibitionShell({
  novelId,
  theme,
  ariaLabel,
  hero,
  wings,
  hashToWing = {},
  focusToWing = {},
  showRelatedGuides = true,
  nextNovelId,
}: ExhibitionShellProps) {
  const { lang } = useLanguage();
  const tokens = getNovelThemeTokens(theme);

  const visibleWings = useMemo(() => {
    const map = new Map(wings.map((w) => [w.id, w]));
    return EXHIBITION_WINGS.flatMap((meta) => {
      const cfg = map.get(meta.id);
      return cfg ? [{ meta, cfg }] : [];
    });
  }, [wings]);

  const defaultWingId = visibleWings[0]?.meta.id ?? "overview";
  const [activeWing, setActiveWing] = useState<ExhibitionWingId>(defaultWingId);
  const navScrollRef = useRef<HTMLDivElement>(null);
  const manualJumpLockUntilRef = useRef<number>(0);

  const hasRelatedGuides = useMemo(
    () =>
      showRelatedGuides && getRelatedGuidesForNovel(novelId).length > 0,
    [novelId, showRelatedGuides]
  );

  const jumpToWing = useCallback(
    (wingId: ExhibitionWingId, elementId?: string) => {
      manualJumpLockUntilRef.current = Date.now() + 700;
      setActiveWing(wingId);

      const isTop = !elementId && wingId === "overview";
      const targetId = isTop
        ? WORKSPACE_TOP_ID
        : elementId ?? `exhibition-wing-${wingId}`;

      window.requestAnimationFrame(() => {
        const scrolled = scrollToExhibitionTarget(
          targetId,
          WORKSPACE_BAR_ID,
          isTop
        );
        if (scrolled && elementId && elementId !== "overview") {
          pulseSectionHighlight(elementId);
        }
      });
    },
    []
  );

  // Center active wing pill in horizontal scroll bar on mobile
  useEffect(() => {
    const navEl = navScrollRef.current;
    if (!navEl) return;
    const activeBtn = navEl.querySelector<HTMLElement>(
      `[data-wing-tab="${activeWing}"]`
    );
    if (!activeBtn) return;
    const targetLeft =
      activeBtn.offsetLeft -
      navEl.clientWidth / 2 +
      activeBtn.clientWidth / 2;
    navEl.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [activeWing]);

  // Continuous ScrollSpy for the 5 exhibition wings
  useEffect(() => {
    if (visibleWings.length <= 1) return;

    let ticking = false;

    const updateActiveWingFromScroll = () => {
      ticking = false;
      if (Date.now() < manualJumpLockUntilRef.current) return;

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60;
      if (nearBottom) {
        setActiveWing(visibleWings[visibleWings.length - 1].meta.id);
        return;
      }

      const headerH =
        document.querySelector("header")?.getBoundingClientRect().height ?? 64;
      const barH =
        document.getElementById(WORKSPACE_BAR_ID)?.getBoundingClientRect()
          .height ?? 54;
      const threshold = headerH + barH + 56;

      let current = visibleWings[0].meta.id;
      for (const { meta } of visibleWings) {
        const el = document.getElementById(`exhibition-wing-${meta.id}`);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = meta.id;
        }
      }
      setActiveWing(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActiveWingFromScroll);
      }
    };

    updateActiveWingFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [visibleWings]);

  const resolveHashTarget = useCallback(
    (rawHash: string): { wing: ExhibitionWingId; elementId?: string } | null => {
      const clean = rawHash.replace(/^#/, "");
      if (!clean) return null;

      if (hashToWing[clean]) {
        return { wing: hashToWing[clean], elementId: clean };
      }

      const matchingWing = visibleWings.find((w) => w.meta.id === clean);
      if (matchingWing) {
        return {
          wing: matchingWing.meta.id,
          elementId: matchingWing.cfg.anchors?.[0]?.id,
        };
      }
      return null;
    },
    [hashToWing, visibleWings]
  );

  useEffect(() => {
    const syncLocationTarget = () => {
      try {
        const parsed = parseFocusFromLocation();
        if (parsed && focusToWing[parsed.section]) {
          const target = focusToWing[parsed.section];
          jumpToWing(target.wing, target.elementId);
        } else if (
          window.location.hash &&
          !window.location.hash.startsWith(FOCUS_HASH_PREFIX)
        ) {
          const resolved = resolveHashTarget(window.location.hash);
          if (resolved) {
            jumpToWing(resolved.wing, resolved.elementId);
          }
        }
      } catch {
        // Ignore URL parse errors
      }
    };

    syncLocationTarget();

    const onHashJump = (ev: Event) => {
      const custom = ev as CustomEvent<{ hash?: string }>;
      const resolved = resolveHashTarget(custom.detail?.hash ?? "");
      if (resolved) {
        jumpToWing(resolved.wing, resolved.elementId);
      }
    };

    const onFocus = (ev: Event) => {
      const custom = ev as CustomEvent<FocusPayload>;
      const sec = custom.detail?.section ?? "";
      const mapping = focusToWing[sec];
      if (mapping) {
        jumpToWing(mapping.wing, mapping.elementId);
      }
    };

    window.addEventListener(TAB_EVENT_NAME, onHashJump);
    window.addEventListener("meridian:focus", onFocus);
    window.addEventListener("hashchange", syncLocationTarget);
    return () => {
      window.removeEventListener(TAB_EVENT_NAME, onHashJump);
      window.removeEventListener("meridian:focus", onFocus);
      window.removeEventListener("hashchange", syncLocationTarget);
    };
  }, [focusToWing, jumpToWing, resolveHashTarget]);

  return (
    <div className="bg-canvas text-ink">
      {hero}

      {/* Unified Sticky 5-Wing Exhibition Secondary Nav */}
      <div id={WORKSPACE_TOP_ID} aria-hidden="true" className="h-0" />
      <div
        id={WORKSPACE_BAR_ID}
        className="sticky top-16 z-30 border-b border-line/12 bg-canvas/95 backdrop-blur-md"
      >
        <div className="relative mx-auto max-w-7xl px-3 py-2 sm:px-6 sm:py-2.5">
          <nav
            ref={navScrollRef}
            aria-label={lang === "zh" ? ariaLabel.zh : ariaLabel.en}
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pr-7 sm:pr-0"
          >
            {visibleWings.map(({ meta }) => {
              const active = meta.id === activeWing;
              return (
                <button
                  key={meta.id}
                  id={`exhibition-tab-${meta.id}`}
                  data-wing-tab={meta.id}
                  aria-current={active ? "location" : undefined}
                  type="button"
                  onClick={() => jumpToWing(meta.id)}
                  className={`relative shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold tracking-wide transition sm:px-4 sm:py-2 sm:text-[13px] ${
                    active ? "text-ink" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId={`exhibition-wing-pill-${novelId}`}
                      transition={SPRING_SNAPPY}
                      className={`absolute inset-0 rounded-xl border shadow-sm ${tokens.pillActive}`}
                    />
                  )}
                  <span className="relative z-10">
                    {meta.index} · {lang === "zh" ? meta.zh : meta.en}
                  </span>
                </button>
              );
            })}
          </nav>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-canvas to-transparent sm:hidden"
          />
        </div>
      </div>

      {/* Continuous Scrollable 5-Wing Flow */}
      <div>
        {visibleWings.map(({ meta, cfg }) => {
          const baseAnchors = cfg.anchors ?? [];
          const resolvedAnchors =
            meta.id === "guide" &&
            hasRelatedGuides &&
            !baseAnchors.some((a) => a.id === "related-guides")
              ? [
                  ...baseAnchors,
                  {
                    id: "related-guides",
                    label: { en: "Companion Guides", zh: "深度导读" },
                  },
                ]
              : baseAnchors;

          const showWingBand =
            Boolean(cfg.subtitle) || resolvedAnchors.length > 1;

          return (
            <div
              key={meta.id}
              id={`exhibition-wing-${meta.id}`}
              data-wing-id={meta.id}
            >
              {showWingBand && (
                <div className="border-b border-line/10 bg-stage/40">
                  <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 sm:py-2.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${tokens.badge}`}
                      >
                        {meta.index} · {lang === "zh" ? meta.zh : meta.en}
                      </span>
                      {cfg.subtitle && (
                        <span className="text-xs font-medium text-ink-secondary">
                          {lang === "zh" ? cfg.subtitle.zh : cfg.subtitle.en}
                        </span>
                      )}
                    </div>

                    {resolvedAnchors.length > 1 && (
                      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
                        {resolvedAnchors.map((anchor) => (
                          <button
                            key={anchor.id}
                            type="button"
                            onClick={() => jumpToWing(meta.id, anchor.id)}
                            className={`shrink-0 rounded-lg border border-line/12 bg-surface px-2.5 py-1 text-[11px] font-semibold text-ink-secondary transition ${tokens.borderHover} ${tokens.hoverText}`}
                          >
                            {lang === "zh" ? anchor.label.zh : anchor.label.en}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {cfg.content}

              {cfg.adSlotLabel && <AdSlot slotLabel={cfg.adSlotLabel} />}

              {meta.id === "guide" && (
                <>
                  {showRelatedGuides && (
                    <RelatedGuidesSection novelId={novelId} theme={theme} />
                  )}
                  <NextExhibitionBanner
                    currentId={novelId}
                    target={nextNovelId}
                  />
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
