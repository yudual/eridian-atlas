"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import {
  ChevronDown,
  Compass,
  ExternalLink,
  MessageSquareQuote,
} from "lucide-react";
import { EASE_EDITORIAL, Reveal } from "@/components/MotionPrimitives";
import {
  FANG_YUAN_MOMENTS,
  FANG_YUAN_TIMELINE,
  FIVE_REGIONS,
  REN_ZU_PARABLES,
  RI_CULTURE_MEMES,
} from "@/data/ri";
import { SpoilerGate } from "@/components/SpoilerGate";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { useFocusTarget } from "@/lib/focusBus";
import {
  RI_MEMES_ZH,
  RI_MOMENTS_ZH,
  RI_PARABLES_ZH,
  RI_REGIONS_ZH,
  RI_TIMELINE_ZH,
} from "@/data/zh-lore";

export function FangYuanDossier() {
  const { playTick, playStone, playChime } = useSound();
  const { lang, t } = useLanguage();
  const [selectedMomentId, setSelectedMomentId] = useState<string>(
    FANG_YUAN_MOMENTS[0].id
  );
  const [selectedTimelineId, setSelectedTimelineId] = useState<string>(
    FANG_YUAN_TIMELINE[0].id
  );
  const [selectedRegionId, setSelectedRegionId] = useState<string>("central");
  const [expandedParableId, setExpandedParableId] = useState<string | null>(
    REN_ZU_PARABLES[0].id
  );
  const [expandedMemeId, setExpandedMemeId] = useState<string | null>(
    RI_CULTURE_MEMES[0].id
  );

  const handleMomentFocus = useCallback((id: string) => {
    if (FANG_YUAN_MOMENTS.some((m) => m.id === id)) setSelectedMomentId(id);
  }, []);
  const handleTimelineFocus = useCallback((id: string) => {
    if (FANG_YUAN_TIMELINE.some((t) => t.id === id)) setSelectedTimelineId(id);
  }, []);
  const handleRegionFocus = useCallback((id: string) => {
    if (FIVE_REGIONS.some((r) => r.id === id)) setSelectedRegionId(id);
  }, []);
  const handleParableFocus = useCallback((id: string) => {
    if (REN_ZU_PARABLES.some((p) => p.id === id)) setExpandedParableId(id);
  }, []);
  const handleCultureFocus = useCallback((id: string) => {
    if (RI_CULTURE_MEMES.some((m) => m.id === id)) setExpandedMemeId(id);
  }, []);

  useFocusTarget("ri-moment", handleMomentFocus);
  useFocusTarget("ri-timeline", handleTimelineFocus);
  useFocusTarget("ri-region", handleRegionFocus);
  useFocusTarget("ri-parable", handleParableFocus);
  useFocusTarget("ri-culture", handleCultureFocus);

  const activeMoment =
    FANG_YUAN_MOMENTS.find((m) => m.id === selectedMomentId) ??
    FANG_YUAN_MOMENTS[0];
  const activeTimeline =
    FANG_YUAN_TIMELINE.find((t) => t.id === selectedTimelineId) ??
    FANG_YUAN_TIMELINE[0];
  const activeRegion =
    FIVE_REGIONS.find((r) => r.id === selectedRegionId) ?? FIVE_REGIONS[3];

  return (
    <>
      <section
        id="fang-yuan"
        className="relative border-b border-line/10 bg-canvas pb-14 pt-12 sm:pb-24 sm:pt-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Spring Autumn Cicada + Fang Yuan Core Philosophy */}
          <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-12">
            <div className="surface-stage-ri flex flex-col items-center justify-center rounded-2xl p-6 text-center sm:p-8 lg:col-span-5">
              <svg
                viewBox="0 0 180 180"
                className="h-32 w-32 animate-float-slow sm:h-44 sm:w-44"
              >
                <circle
                  cx="90"
                  cy="90"
                  r="76"
                  fill="none"
                  stroke="rgb(var(--rgb-cinnabar))"
                  strokeWidth="1.2"
                  strokeDasharray="6 4"
                />
                <circle
                  cx="90"
                  cy="90"
                  r="60"
                  fill="none"
                  stroke="rgb(var(--rgb-jade))"
                  strokeWidth="1"
                  opacity="0.65"
                />
                <ellipse
                  cx="90"
                  cy="92"
                  rx="14"
                  ry="34"
                  fill="rgb(var(--rgb-surface))"
                  stroke="rgb(var(--rgb-cinnabar))"
                  strokeWidth="1.8"
                />
                <path
                  d="M78 72 C42 48, 34 86, 74 102 M102 72 C138 48, 146 86, 106 102"
                  fill="rgb(var(--rgb-jade))"
                  fillOpacity="0.16"
                  stroke="rgb(var(--rgb-jade))"
                  strokeWidth="1.6"
                />
                <path
                  d="M76 92 C48 92, 46 122, 78 118 M104 92 C132 92, 134 122, 102 118"
                  fill="none"
                  stroke="rgb(var(--rgb-gold))"
                  strokeWidth="1.4"
                />
                <circle cx="84" cy="64" r="3" fill="rgb(var(--rgb-cinnabar))" />
                <circle cx="96" cy="64" r="3" fill="rgb(var(--rgb-cinnabar))" />
              </svg>
              <span className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-cinnabar">
                {t("Spring Autumn Cicada · 春秋蝉", "六转仙蛊 · 春秋蝉")}
              </span>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {t(
                  "Rank 6 Time Path Gu — Carry one’s will backward upstream along the River of Time.",
                  "六转宙道仙蛊 —— 携带个人意志逆着光阴长河上游穿梭五百年。"
                )}
              </p>
            </div>

            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cinnabar">
                {t("03 · Gu Yue Fang Yuan (古月方源)", "03 · 古月方源")}
              </span>
              <h2 className="mt-2 font-cinzel text-2xl font-bold tracking-wide text-ink sm:text-4xl">
                {t("The Unbending Demon of Eternal Life", "追寻永生、永不妥协的大魔头")}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary sm:text-base">
                {t(
                  "Free of plot-armor morality, Fang Yuan operates solely on cold calculation and terrifying perseverance.",
                  "没有廉价的圣母光环，只凭借极致冷酷的利益算计与令人敬畏的恐怖毅力一步步破局前行。"
                )}
              </p>

              <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mt-6 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
                {FANG_YUAN_MOMENTS.map((m) => {
                  const mZh = RI_MOMENTS_ZH[m.id];
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        playTick();
                        setSelectedMomentId(m.id);
                      }}
                      className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                        m.id === activeMoment.id
                          ? "border-cinnabar bg-cinnabar/15 text-cinnabar font-semibold"
                          : "border-line/12 bg-surface text-ink-secondary hover:border-cinnabar/45 hover:text-ink"
                      }`}
                    >
                      {lang === "zh" && mZh ? mZh.title : m.title}
                    </button>
                  );
                })}
              </div>

              {(() => {
                const mZh = RI_MOMENTS_ZH[activeMoment.id];
                return (
                  <AnimatePresence mode="wait">
                    <m.div
                      key={activeMoment.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                      className="surface-plate-cinnabar mt-5 rounded-2xl p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-cinzel text-xl font-bold text-ink">
                          {lang === "zh" && mZh ? mZh.title : activeMoment.title}
                        </span>
                        <span className="text-xs font-semibold text-jade">
                          {lang === "zh" && mZh ? mZh.guName : activeMoment.guName}
                        </span>
                      </div>
                      <div className="mt-3">
                        {activeMoment.id === "perseverance" ? (
                          <SpoilerGate
                            requiredLevel="mid"
                            theme="ri"
                            label={t("Mid-Story Moment", "中期高光剧透")}
                          >
                            <p className="text-[15px] leading-relaxed text-ink-secondary">
                              {lang === "zh" && mZh ? mZh.summary : activeMoment.summary}
                            </p>
                          </SpoilerGate>
                        ) : (
                          <p className="text-[15px] leading-relaxed text-ink-secondary">
                            {lang === "zh" && mZh ? mZh.summary : activeMoment.summary}
                          </p>
                        )}
                      </div>
                      <blockquote className="mt-4 border-l-2 border-cinnabar pl-4 font-cormorant text-xl italic text-cinnabar">
                        {lang === "zh" && mZh ? mZh.quote : `“${activeMoment.quote}”`}
                      </blockquote>
                    </m.div>
                  </AnimatePresence>
                );
              })()}
            </div>
          </div>

          {/* Interactive 500-Year Regression Timeline */}
          <Reveal className="surface-plate mt-10 rounded-2xl p-5 sm:mt-14 sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-cinnabar">
                  {t("Chronicle of Regression", "五百年逆流编年史")}
                </span>
                <h3 className="mt-1 font-cinzel text-xl font-bold text-ink sm:text-2xl">
                  {t("Fang Yuan’s 500-Year March Timeline", "方源成尊之路关键节点")}
                </h3>
              </div>
              <span className="text-xs font-medium text-ink-muted">
                {t("Protected by Spoiler Shield", "中后期节点已设防剧透遮罩")}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:grid-cols-3 lg:grid-cols-6">
              {FANG_YUAN_TIMELINE.map((step, idx) => {
                const active = step.id === activeTimeline.id;
                const tZh = RI_TIMELINE_ZH[step.id];
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => {
                      playStone();
                      setSelectedTimelineId(step.id);
                    }}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      active
                        ? "border-cinnabar bg-cinnabar/12 shadow-sm"
                        : "border-line/12 bg-stage/60 hover:border-cinnabar/40"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-cinnabar">
                      <span>0{idx + 1}</span>
                      <span className="text-ink-muted">
                        {lang === "zh" && tZh ? tZh.rank : step.rank}
                      </span>
                    </div>
                    <div className="mt-1.5 font-cinzel text-[13px] font-bold leading-snug text-ink">
                      {lang === "zh" && tZh ? tZh.title : step.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {(() => {
              const tZh = RI_TIMELINE_ZH[activeTimeline.id];
              return (
                <AnimatePresence mode="wait">
                  <m.div
                    key={activeTimeline.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                    className="mt-5 rounded-xl border border-cinnabar/30 bg-stage/65 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-cinnabar">
                        {lang === "zh" && tZh ? tZh.era : activeTimeline.era}
                      </span>
                      <span className="rounded-full border border-jade/40 bg-jade/12 px-3 py-0.5 text-xs font-medium text-jade">
                        {lang === "zh" && tZh ? tZh.rank : activeTimeline.rank}
                      </span>
                    </div>
                    <h4 className="mt-2 font-cinzel text-xl font-bold text-ink">
                      {lang === "zh" && tZh ? tZh.title : activeTimeline.title}{" "}
                      <span className="text-xs font-normal text-ink-muted">
                        ({lang === "zh" ? activeTimeline.title : activeTimeline.zhTitle})
                      </span>
                    </h4>
                    <div className="mt-3">
                      <SpoilerGate
                        requiredLevel={activeTimeline.spoilerLevel}
                        theme="ri"
                        label={t(
                          `${activeTimeline.rank} Milestone`,
                          `${tZh?.rank ?? activeTimeline.rank}节点剧透`
                        )}
                      >
                        <p className="text-[15px] leading-relaxed text-ink-secondary">
                          {lang === "zh" && tZh ? tZh.summary : activeTimeline.summary}
                        </p>
                      </SpoilerGate>
                    </div>
                  </m.div>
                </AnimatePresence>
              );
            })()}
          </Reveal>

          {/* Five Regions & Two Heavens Map */}
          <Reveal className="surface-plate mt-10 rounded-2xl p-5 sm:mt-12 sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-jade">
                  {t("Interactive Cosmography · 五域两天", "地理格局交互图 · 五域两天")}
                </span>
                <h3 className="mt-1 font-cinzel text-xl font-bold text-ink sm:text-2xl">
                  {t("The Five Regions & Two Heavens", "五域两天大地图")}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                <Compass className="h-4 w-4 text-cinnabar" />
                {t("Tap any territory to inspect", "点击任意大域查看势力与足迹")}
              </span>
            </div>

            <div className="mt-5 grid items-center gap-6 sm:mt-6 sm:gap-8 lg:grid-cols-12">
              <div className="surface-stage-ri overflow-hidden rounded-xl p-3 sm:p-4 lg:col-span-6">
                <svg viewBox="0 0 360 272" className="aspect-[360/272] h-auto w-full">
                  {FIVE_REGIONS.map((reg) => {
                    const active = reg.id === activeRegion.id;
                    return (
                      <g
                        key={reg.id}
                        className="cursor-pointer"
                        onClick={() => {
                          playChime();
                          setSelectedRegionId(reg.id);
                        }}
                      >
                        <path
                          d={reg.svgPath}
                          fill={reg.color}
                          fillOpacity={active ? 0.3 : 0.12}
                          stroke={reg.color}
                          strokeWidth={active ? 2.2 : 1.2}
                          strokeOpacity={active ? 1 : 0.65}
                        />
                        <text
                          x={reg.labelX}
                          y={reg.labelY}
                          textAnchor="middle"
                          fill={active ? "rgb(var(--rgb-ink))" : "rgb(var(--rgb-ink-secondary))"}
                          fontSize={reg.id === "two-heavens" ? "10.5" : "11"}
                          fontWeight={active ? "700" : "500"}
                          fontFamily="sans-serif"
                        >
                          {lang === "zh" ? reg.zhName : reg.name}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Mobile Quick Region Pills */}
                <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto border-t border-line/12 pt-3 md:hidden">
                  {FIVE_REGIONS.map((reg) => {
                    const active = reg.id === activeRegion.id;
                    return (
                      <button
                        key={reg.id}
                        type="button"
                        onClick={() => {
                          playChime();
                          setSelectedRegionId(reg.id);
                        }}
                        className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition ${
                          active
                            ? "border-cinnabar bg-cinnabar/15 text-cinnabar font-semibold"
                            : "border-line/12 bg-surface text-ink-secondary"
                        }`}
                      >
                        {lang === "zh" ? reg.zhName : reg.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {(() => {
                const regZh = RI_REGIONS_ZH[activeRegion.id];
                return (
                  <div className="lg:col-span-6">
                    <AnimatePresence mode="wait">
                      <m.div
                        key={activeRegion.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                        className="surface-plate-cinnabar rounded-2xl p-5 sm:p-6"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold uppercase tracking-wider text-cinnabar">
                            {lang === "zh" ? activeRegion.name : activeRegion.zhName}
                          </span>
                          <span className="text-xs font-medium text-ink-muted">
                            {lang === "zh" && regZh ? regZh.terrain : activeRegion.terrain}
                          </span>
                        </div>

                        <h4 className="mt-2 font-cinzel text-2xl font-bold text-ink">
                          {lang === "zh" ? activeRegion.zhName : activeRegion.name}
                        </h4>

                        <div className="mt-4 rounded-xl border border-line/12 bg-stage/65 p-4">
                          <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                            {t("Dominant Superpowers", "主导超级势力")}
                          </div>
                          <p className="mt-1 text-sm text-ink">
                            {lang === "zh" && regZh
                              ? regZh.rulingPower
                              : activeRegion.rulingPower}
                          </p>
                        </div>

                        <div className="mt-4">
                          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-cinnabar">
                            {t("Fang Yuan’s Defining Footprint", "方源在此域的关键足迹")}
                          </div>
                          <SpoilerGate
                            requiredLevel={activeRegion.spoilerLevel}
                            theme="ri"
                            label={t(
                              `${activeRegion.name} Arc`,
                              `${activeRegion.zhName}篇剧透`
                            )}
                          >
                            <div className="rounded-xl border border-cinnabar/25 bg-stage/65 p-4 text-[15px] leading-relaxed text-ink-secondary">
                              {lang === "zh" && regZh
                                ? regZh.fangYuanArc
                                : activeRegion.fangYuanArc}
                            </div>
                          </SpoilerGate>
                        </div>
                      </m.div>
                    </AnimatePresence>
                  </div>
                );
              })()}
            </div>
          </Reveal>

          {/* Legends of Ren Zu Parables */}
          <div className="surface-plate mt-10 rounded-2xl p-5 sm:mt-12 sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-jade">
                  {t("Book-Within-a-Book Philosophy", "书中书 · 哲理史诗")}
                </span>
                <h3 className="mt-1 font-cinzel text-xl font-bold text-ink sm:text-2xl">
                  {t("The Legends of Ren Zu (《人祖传》)", "《人祖传》核心寓言")}
                </h3>
              </div>
              <span className="text-xs font-medium text-ink-muted">
                {t("Tap any parable to expand", "点击展开寓言全文与哲理")}
              </span>
            </div>

            <div className="mt-5 grid items-start gap-4 md:grid-cols-3">
              {REN_ZU_PARABLES.map((p) => {
                const expanded = p.id === expandedParableId;
                const pZh = RI_PARABLES_ZH[p.id];
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => {
                      playTick();
                      setExpandedParableId(expanded ? null : p.id);
                    }}
                    className={`rounded-2xl border p-5 text-left transition ${
                      expanded
                        ? "border-jade bg-jade/10"
                        : "border-line/12 bg-stage/50 hover:border-jade/45"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-jade">
                      <span>{lang === "zh" && pZh ? pZh.guFeatured : p.guFeatured}</span>
                      <span>{p.zhTitle}</span>
                    </div>
                    <div className="mt-2 font-cinzel text-lg font-bold text-ink">
                      {lang === "zh" && pZh ? pZh.title : p.title}
                    </div>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-ink-secondary">
                      {expanded
                        ? lang === "zh" && pZh
                          ? pZh.parable
                          : p.parable
                        : lang === "zh" && pZh
                        ? pZh.teaser
                        : p.teaser}
                    </p>
                    {expanded ? (
                      <div className="mt-3.5 space-y-2 border-t border-line/12 pt-3">
                        <p className="text-sm leading-relaxed text-jade">
                          <span className="font-semibold">{t("Takeaway:", "深意：")}</span>{" "}
                          {lang === "zh" && pZh ? pZh.meaning : p.meaning}
                        </p>
                        <div className="flex items-center justify-end gap-1 text-xs font-semibold text-jade">
                          {t("Collapse", "收起")} <ChevronDown className="h-3.5 w-3.5 rotate-180" />
                        </div>
                      </div>
                    ) : (
                      <div className="mt-3.5 flex items-center justify-between border-t border-line/10 pt-3 text-xs font-semibold text-jade">
                        <span>{t("Read Parable", "阅读寓言")}</span>
                        <ChevronDown className="h-4 w-4" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Chinese Fandom & Hiatus Context */}
      <section
        id="culture"
        className="border-b border-line/10 bg-canvas pb-14 pt-12 sm:pb-24 sm:pt-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cinnabar">
            {t("04 · Chinese Reader Context", "04 · 读者文化与停更始末")}
          </span>
          <h2 className="mt-2 font-cinzel text-2xl font-bold text-ink sm:text-4xl">
            {t(
              "Why It Became a Cult Phenomenon—And Stopped at Ch. 2,334",
              "为什么它能封神出圈——以及 2334 章的遗憾"
            )}
          </h2>

          {/* Expandable RI Culture Cards */}
          <div className="mt-8 grid items-start gap-4 md:grid-cols-2">
            {RI_CULTURE_MEMES.map((item) => {
              const expanded = item.id === expandedMemeId;
              const mZh = RI_MEMES_ZH[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => {
                    playTick();
                    setExpandedMemeId(expanded ? null : item.id);
                  }}
                  className={`rounded-2xl p-6 text-left transition ${
                    expanded
                      ? "surface-plate-cinnabar"
                      : "surface-plate hover:border-cinnabar/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-cinnabar">
                      {lang === "zh" && mZh ? mZh.tag : item.tag}
                    </span>
                    <span className="text-xs font-medium text-ink-muted">
                      {item.zhTerm}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-cinzel text-xl font-bold text-ink">
                    {lang === "zh" && mZh ? mZh.title : item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-secondary">
                    {lang === "zh" && mZh ? mZh.teaser : item.teaser}
                  </p>

                  {expanded ? (
                    <div className="mt-4 space-y-3 border-t border-line/12 pt-4">
                      <div className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink">
                        <MessageSquareQuote className="mt-0.5 h-4 w-4 shrink-0 text-cinnabar" />
                        <span>{lang === "zh" && mZh ? mZh.deepDive : item.deepDive}</span>
                      </div>
                      <div className="rounded-xl border border-line/10 bg-stage/70 px-3.5 py-2.5 font-cormorant text-base italic text-ink">
                        {lang === "zh" && mZh ? mZh.classicQuote : item.classicQuote}
                      </div>
                      <div className="flex justify-end text-xs font-semibold text-cinnabar">
                        {t("Collapse ↑", "收起 ↑")}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 flex items-center justify-between border-t border-line/10 pt-3.5 text-xs font-semibold text-cinnabar">
                      <span>{t("Expand Reader Context", "展开读者文化解读")}</span>
                      <ChevronDown className="h-4 w-4" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-8">
            <a
              href="https://www.reddit.com/r/ReverendInsanity/"
              target="_blank"
              rel="noopener noreferrer"
              className="surface-plate-cinnabar group flex items-center justify-between gap-4 rounded-2xl p-6 transition hover:border-cinnabar"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-cinnabar">
                  {t("Global Community", "海内外读者社区")}
                </span>
                <h3 className="mt-1.5 font-cinzel text-xl font-bold text-ink">
                  {t(
                    "r/ReverendInsanity & International Reader Hub",
                    "r/ReverendInsanity 海外读者讨论区"
                  )}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {t(
                    "Ren Zu memes, Venerable power rankings, and philosophical debates.",
                    "《人祖传》讨论、十大尊者战力分析与中外书友对方源哲学的长文解析。"
                  )}
                </p>
              </div>
              <ExternalLink className="h-5 w-5 shrink-0 text-ink-muted group-hover:text-cinnabar" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
