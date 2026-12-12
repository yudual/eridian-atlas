"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ChevronRight, Compass } from "lucide-react";
import { ExhibitionSectionHeader } from "@/components/exhibition/ExhibitionSectionHeader";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";
import {
  FiveRegionsMapSvg,
  ManAndGuScaleSvg,
  RenZuWoodblockSvg,
} from "@/components/ri/RiArtwork";
import { useLanguage } from "@/context/LanguageContext";
import { FIVE_REGIONS, REN_ZU_PARABLES } from "@/data/ri";
import { RI_PARABLES_ZH, RI_REGIONS_ZH } from "@/data/zh-lore";
import { useFocusTarget } from "@/lib/focusBus";

export function RiWorldSection() {
  const { lang, t } = useLanguage();
  const [selectedRegionId, setSelectedRegionId] = useState<string>("central");
  const [selectedParableId, setSelectedParableId] = useState<string>(
    REN_ZU_PARABLES[0].id
  );

  const handleRegionFocus = useCallback((id: string) => {
    if (FIVE_REGIONS.some((r) => r.id === id)) setSelectedRegionId(id);
  }, []);

  const handleParableFocus = useCallback((id: string) => {
    if (REN_ZU_PARABLES.some((p) => p.id === id)) setSelectedParableId(id);
  }, []);

  useFocusTarget("ri-region", handleRegionFocus);
  useFocusTarget("ri-parable", handleParableFocus);

  const activeRegion =
    FIVE_REGIONS.find((r) => r.id === selectedRegionId) ?? FIVE_REGIONS[3];
  const regZh = RI_REGIONS_ZH[activeRegion.id];
  const activeParable =
    REN_ZU_PARABLES.find((p) => p.id === selectedParableId) ??
    REN_ZU_PARABLES[0];
  const activeParableZh = RI_PARABLES_ZH[activeParable.id];

  return (
    <>
      {/* 03A · Five Regions & Two Heavens */}
      <section
        id="five-regions"
        className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ExhibitionSectionHeader
            theme="cinnabar"
            eyebrow={{
              en: "03A · Five Regions & Two Heavens",
              zh: "03A · 地理格局交互舆图 · 五域两天与界壁",
            }}
            title={{
              en: "The Five Regions, Two Heavens & Regional Walls",
              zh: "五域两天舆图（宇）与光阴长河（宙）",
            }}
            description={{
              en: "Five continents divided by dense Regional Walls beneath Black and White Two Heavens, threaded from end to end by the River of Time.",
              zh: "五座大域被五色界壁隔绝，头顶黑白两天，光阴长河贯通古今——点击任意区域查看界壁、地标与方源足迹。",
            }}
            rightSlot={
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-cinnabar/25 bg-surface px-3.5 py-2 text-xs font-medium text-ink-secondary">
                <Compass className="h-4 w-4 text-cinnabar" />
                {t(
                  "Tap any territory to inspect",
                  "点击任意大域查看界壁、地标与足迹"
                )}
              </span>
            }
          />

          <div className="surface-plate mt-8 rounded-2xl p-5 sm:mt-10 sm:p-8">
            <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-12">
              <div className="surface-stage-ri min-w-0 overflow-hidden rounded-xl p-3 sm:p-4 lg:col-span-6">
                <FiveRegionsMapSvg
                  activeRegionId={activeRegion.id}
                  onSelectRegion={(id) => setSelectedRegionId(id)}
                  lang={lang}
                />

                {/* Mobile Quick Region Pills */}
                <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto border-t border-line/12 pt-3 md:hidden">
                  {FIVE_REGIONS.map((reg) => {
                    const active = reg.id === activeRegion.id;
                    return (
                      <button
                        key={reg.id}
                        type="button"
                        onClick={() => setSelectedRegionId(reg.id)}
                        className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition ${
                          active
                            ? "border-cinnabar bg-cinnabar/15 font-semibold text-cinnabar"
                            : "border-line/12 bg-surface text-ink-secondary"
                        }`}
                      >
                        {lang === "zh" ? reg.zhName : reg.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="min-w-0 lg:col-span-6">
                <AnimatePresence mode="wait">
                  <m.div
                    key={activeRegion.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                    className="surface-plate-cinnabar rounded-2xl p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-cinnabar">
                        {t("Territory Dossier", "大域档案")}
                      </span>
                      <span className="rounded-full border border-cinnabar/35 bg-cinnabar/10 px-2.5 py-0.5 text-xs font-semibold text-cinnabar">
                        {lang === "zh"
                          ? activeRegion.wallZhName
                          : activeRegion.wallName}
                      </span>
                    </div>

                    <h3 className="mt-2 font-cinzel text-2xl font-bold text-ink">
                      {lang === "zh" ? activeRegion.zhName : activeRegion.name}
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted">
                      {lang === "zh" && regZh
                        ? regZh.terrain
                        : activeRegion.terrain}
                    </p>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-line/12 bg-stage/65 p-3.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                          {t("Dominant Superpowers", "主导超级势力")}
                        </div>
                        <p className="mt-1 text-sm text-ink">
                          {lang === "zh" && regZh
                            ? regZh.rulingPower
                            : activeRegion.rulingPower}
                        </p>
                      </div>
                      <div className="rounded-xl border border-line/12 bg-stage/65 p-3.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                          {t("Iconic Landmarks", "代表地标")}
                        </div>
                        <p className="mt-1 text-sm text-ink">
                          {lang === "zh" && regZh
                            ? regZh.landmarks
                            : activeRegion.landmarks}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-cinnabar">
                        {t("Fang Yuan’s Defining Footprint", "方源在此域的关键足迹")}
                      </div>
                      <div className="rounded-xl border border-cinnabar/25 bg-stage/65 p-4 text-[15px] leading-relaxed text-ink-secondary">
                        {lang === "zh" && regZh
                          ? regZh.fangYuanArc
                          : activeRegion.fangYuanArc}
                      </div>
                    </div>
                  </m.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03B · Legends of Ren Zu */}
      <section
        id="ren-zu"
        className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ExhibitionSectionHeader
            theme="cinnabar"
            eyebrow={{
              en: "03B · Book-Within-a-Book Philosophy",
              zh: "03B · 书中书 · 哲理史诗",
            }}
            title={{
              en: "The Legends of Ren Zu",
              zh: "《人祖传》核心寓言与“人蛊一秤”",
            }}
            description={{
              en: "Opening the novel with 'Man is the spirit of all living beings; Gu are the essence of heaven and earth' places Man and Gu on the exact same scale.",
              zh: "开篇第一句也是全书最狠的一句——把人与蛊放在同一杆秤上，究竟谁养谁，还真不好说。",
            }}
            rightSlot={
              <div className="surface-stage-ri flex shrink-0 items-center justify-center rounded-xl px-4 py-2">
                <ManAndGuScaleSvg lang={lang} />
              </div>
            }
          />

          {/* Mobile Compact Parable Selector Bar */}
          <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 md:hidden">
            {REN_ZU_PARABLES.map((p) => {
              const active = p.id === activeParable.id;
              const pZh = RI_PARABLES_ZH[p.id];
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedParableId(p.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    active
                      ? "border-jade bg-jade/12 text-jade"
                      : "border-line/12 bg-surface text-ink-secondary"
                  }`}
                >
                  <RenZuWoodblockSvg id={p.id} />
                  <span>{lang === "zh" && pZh ? pZh.title : p.title}</span>
                </button>
              );
            })}
          </div>

          {/* Desktop Equal-Height 3-Column Selector Row */}
          <div className="mt-8 hidden items-stretch gap-4 sm:mt-10 md:grid md:grid-cols-3">
            {REN_ZU_PARABLES.map((p) => {
              const active = p.id === activeParable.id;
              const pZh = RI_PARABLES_ZH[p.id];
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedParableId(p.id)}
                  className={`flex h-full flex-col justify-between rounded-2xl border p-5 text-left transition ${
                    active
                      ? "border-jade bg-jade/10 shadow-sm"
                      : "border-line/12 bg-surface hover:border-jade/45"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-jade">
                        <RenZuWoodblockSvg id={p.id} />
                        <span>
                          {lang === "zh" && pZh ? pZh.guFeatured : p.guFeatured}
                        </span>
                      </div>
                      {lang === "zh" && (
                        <span className="text-xs font-medium text-ink-muted">
                          {p.zhTitle}
                        </span>
                      )}
                    </div>
                    <div className="mt-2.5 font-cinzel text-lg font-bold text-ink">
                      {lang === "zh" && pZh ? pZh.title : p.title}
                    </div>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-ink-secondary">
                      {lang === "zh" && pZh ? pZh.teaser : p.teaser}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-line/10 pt-3 text-xs font-semibold text-jade">
                    <span>
                      {active
                        ? t("Inspecting Parable ↓", "正在品读寓言 ↓")
                        : t("Read Parable", "阅读寓言")}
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

          <AnimatePresence mode="wait">
            <m.div
              key={activeParable.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
              className="surface-plate-jade mt-3 rounded-2xl p-4 sm:p-6 md:mt-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <RenZuWoodblockSvg id={activeParable.id} />
                  <h3 className="font-cinzel text-lg font-bold text-ink sm:text-xl">
                    {lang === "zh" && activeParableZh
                      ? activeParableZh.title
                      : activeParable.title}
                  </h3>
                </div>
                <span className="rounded-full bg-jade/15 px-3 py-0.5 text-xs font-semibold text-jade">
                  {lang === "zh" && activeParableZh
                    ? activeParableZh.guFeatured
                    : activeParable.guFeatured}
                </span>
              </div>

              <div className="mt-4 grid gap-5 lg:grid-cols-12">
                <p className="text-[15px] leading-[1.75] text-ink lg:col-span-7">
                  {lang === "zh" && activeParableZh
                    ? activeParableZh.parable
                    : activeParable.parable}
                </p>
                <div className="rounded-xl border border-jade/25 bg-stage/65 p-4 lg:col-span-5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-jade">
                    {t("Philosophical Takeaway", "寓言深意")}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {lang === "zh" && activeParableZh
                      ? activeParableZh.meaning
                      : activeParable.meaning}
                  </p>
                </div>
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
