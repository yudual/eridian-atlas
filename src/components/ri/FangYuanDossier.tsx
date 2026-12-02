"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import {
  ChevronDown,
  Compass,
  ExternalLink,
  Feather,
  MessageSquareQuote,
} from "lucide-react";
import { EASE_EDITORIAL, Reveal } from "@/components/MotionPrimitives";
import {
  FANG_YUAN_MOMENTS,
  FANG_YUAN_POEMS,
  FANG_YUAN_TIMELINE,
  FIVE_REGIONS,
  REN_ZU_PARABLES,
  RI_CULTURE_MEMES,
} from "@/data/ri";
import { SpoilerGate } from "@/components/SpoilerGate";
import {
  CinnabarSealStamp,
  FiveRegionsMapSvg,
  IconicGuArt,
  ManAndGuScaleSvg,
  RenZuWoodblockSvg,
} from "@/components/ri/RiArtwork";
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

const FANG_YUAN_PLATES = [
  {
    id: "cicada-art",
    momentId: "cicada",
    src: "/images/ri/fang-yuan-cicada.jpg",
    seal: "蝉",
    label: "Spring Autumn Cicada",
    zhLabel: "执蝉逆流",
    caption: "Rewinding 500 years upstream along the River of Time.",
    zhCaption: "手托春秋蝉，五百年血战后逆流光阴归来。",
    objectPos: "object-[center_20%]",
  },
  {
    id: "fixed-travel-art",
    momentId: "fixed-travel",
    src: "/images/ri/fang-yuan-fixed-travel.jpg",
    seal: "游",
    label: "Fixed Immortal Travel",
    zhLabel: "定仙游",
    caption: "“At Dang Hun Mountain stone men weep; Fixed Immortal Travel bears the demon north.”",
    zhCaption: "荡魂山上石人泪，定仙游走魔向北。",
    objectPos: "object-[center_18%]",
  },
  {
    id: "portrait-art",
    momentId: "benefits",
    src: "/images/ri/fang-yuan-portrait.jpg",
    seal: "魔",
    label: "Gu Yue Fang Yuan",
    zhLabel: "古月方源",
    caption: "Calm, unmoved by mortal love or hatred—only Eternal Life.",
    zhCaption: "黑袍长发，不喜不悲，唯求永恒永生。",
    objectPos: "object-[center_15%]",
  },
  {
    id: "cicada-svg",
    momentId: "perseverance",
    src: null,
    seal: "宙",
    label: "Seal Diagram",
    zhLabel: "仙蛊印图",
    caption: "Rank 6 Time Path Gu — Carry one's will backward upstream along the River of Time.",
    zhCaption: "六转宙道仙蛊 —— 携带个人意志逆着光阴长河上游穿梭五百年。",
    objectPos: "",
  },
] as const;

export function FangYuanDossier() {
  const { playTick, playStone, playChime } = useSound();
  const { lang, t } = useLanguage();
  const [selectedMomentId, setSelectedMomentId] = useState<string>(
    FANG_YUAN_MOMENTS[0].id
  );
  const [selectedPlateId, setSelectedPlateId] = useState<string>(
    FANG_YUAN_PLATES[0].id
  );
  const [selectedPoemId, setSelectedPoemId] = useState<string>(
    FANG_YUAN_POEMS[0].id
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
  const handlePoemFocus = useCallback((id: string) => {
    if (FANG_YUAN_POEMS.some((p) => p.id === id)) setSelectedPoemId(id);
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
  useFocusTarget("ri-poem", handlePoemFocus);
  useFocusTarget("ri-timeline", handleTimelineFocus);
  useFocusTarget("ri-region", handleRegionFocus);
  useFocusTarget("ri-parable", handleParableFocus);
  useFocusTarget("ri-culture", handleCultureFocus);

  const activeMoment =
    FANG_YUAN_MOMENTS.find((m) => m.id === selectedMomentId) ??
    FANG_YUAN_MOMENTS[0];
  const activePlate =
    FANG_YUAN_PLATES.find((p) => p.id === selectedPlateId) ??
    FANG_YUAN_PLATES[0];
  const activePoem =
    FANG_YUAN_POEMS.find((p) => p.id === selectedPoemId) ?? FANG_YUAN_POEMS[0];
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
          {/* Fang Yuan Visual Plates + Core Philosophy */}
          <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-12">
            <div className="surface-stage-ri flex flex-col justify-between rounded-2xl p-4 sm:p-5 lg:col-span-5">
              <div className="flex w-full items-center justify-between pb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-cinnabar">
                <span>
                  {t("Gu Yue Fang Yuan · Archival Plates", "古月方源 · 人物与名场面画卷")}
                </span>
                <CinnabarSealStamp
                  char={
                    lang === "zh"
                      ? activePlate.seal
                      : `0${FANG_YUAN_PLATES.findIndex((p) => p.id === activePlate.id) + 1}`
                  }
                  size="sm"
                />
              </div>

              <AnimatePresence mode="wait">
                <m.div
                  key={activePlate.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-cinnabar/25 bg-[#141210]"
                >
                  {activePlate.src ? (
                    <>
                      <img
                        src={activePlate.src}
                        alt={lang === "zh" ? activePlate.zhLabel : activePlate.label}
                        className={`h-full w-full object-cover ${activePlate.objectPos}`}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-4 text-left">
                        <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E87A72]">
                          {lang === "zh" ? activePlate.zhLabel : activePlate.label}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#E9E2D8]">
                          {lang === "zh" ? activePlate.zhCaption : activePlate.caption}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <IconicGuArt
                        id="cicada"
                        className="h-52 w-52 animate-float-slow sm:h-60 sm:w-60"
                      />
                      <span className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#E87A72]">
                        {t("Spring Autumn Cicada", "六转宙道仙蛊 · 春秋蝉")}
                      </span>
                      <p className="mt-2 text-xs leading-relaxed text-[#CFC6B8]">
                        {lang === "zh" ? activePlate.zhCaption : activePlate.caption}
                      </p>
                    </div>
                  )}
                </m.div>
              </AnimatePresence>

              {/* Plate Switcher Pills */}
              <div className="mt-3 grid grid-cols-4 gap-1.5">
                {FANG_YUAN_PLATES.map((plate) => {
                  const active = plate.id === activePlate.id;
                  return (
                    <button
                      key={plate.id}
                      type="button"
                      onClick={() => {
                        playChime();
                        setSelectedPlateId(plate.id);
                      }}
                      className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition ${
                        active
                          ? "border-cinnabar bg-cinnabar/15 text-cinnabar"
                          : "border-line/12 bg-surface/80 text-ink-secondary hover:border-cinnabar/40 hover:text-ink"
                      }`}
                    >
                      <span className="block truncate">
                        {lang === "zh" ? plate.zhLabel : plate.label.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cinnabar">
                {t("04 · Gu Yue Fang Yuan · Great Love", "04 · 古月方源 · 大爱仙尊")}
              </span>
              <h2 className="mt-2 font-cinzel text-2xl font-bold tracking-wide text-ink sm:text-4xl">
                {t("The Unbending Demon of Eternal Life", "追寻永生、永不妥协的冷酷清醒者")}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary sm:text-base">
                {t(
                  "Free of cheap morality or hypocritical rage, Fang Yuan weighs every step with one question: is it worth it for Eternal Life? From Spring Autumn Cicada to Fixed Immortal Travel, Reverse Flow River, and 'Great Love Immortal Venerable', he never turns back.",
                  "不恨谁，也不爱谁，只算一件事：这一步值不值。从春秋蝉逆流归来、三王山强炼定仙游、逆流河踏浪成蛊，到成尊后自封“大爱仙尊”，全书只为四个字：永恒永生。"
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
                        const matchPlate = FANG_YUAN_PLATES.find(
                          (p) => p.momentId === m.id
                        );
                        if (matchPlate) setSelectedPlateId(matchPlate.id);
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
                const needsSpoiler =
                  activeMoment.id === "perseverance" ||
                  activeMoment.id === "fixed-travel";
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
                        {needsSpoiler ? (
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

          {/* Iconic Poems & Monologues Anthology */}
          <Reveal className="surface-plate mt-10 rounded-2xl p-5 sm:mt-14 sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cinnabar">
                  <Feather className="h-3.5 w-3.5" />
                  {t("Iconic Verses & Declarations", "传世诗词与名场面独白")}
                </span>
                <h3 className="mt-1 font-cinzel text-xl font-bold text-ink sm:text-2xl">
                  {t("The Poems of Fang Yuan", "方源代表诗词录")}
                </h3>
              </div>
              <span className="text-xs font-medium text-ink-muted">
                {t("Canon verses + viral fandom tribute", "原著定仙游/成尊诗 + 书友传唱名篇")}
              </span>
            </div>

            <div className="no-scrollbar -mx-2 mt-5 flex gap-2 overflow-x-auto px-2 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
              {FANG_YUAN_POEMS.map((poem) => {
                const active = poem.id === activePoem.id;
                return (
                  <button
                    key={poem.id}
                    type="button"
                    onClick={() => {
                      playTick();
                      setSelectedPoemId(poem.id);
                    }}
                    className={`shrink-0 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                      active
                        ? "border-cinnabar bg-cinnabar/15 text-cinnabar font-semibold"
                        : "border-line/12 bg-stage/60 text-ink-secondary hover:border-cinnabar/45 hover:text-ink"
                    }`}
                  >
                    {lang === "zh" ? poem.zhTitle : poem.title}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <m.div
                key={activePoem.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                className="surface-stage-ri mt-5 rounded-2xl p-5 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cinnabar/20 pb-3.5">
                  <div>
                    <div className="flex items-center gap-2">
                      <CinnabarSealStamp
                        char={
                          lang === "zh"
                            ? activePoem.category === "fandom"
                              ? "传"
                              : "诗"
                            : activePoem.category === "fandom"
                            ? "OD"
                            : "VS"
                        }
                        size="sm"
                      />
                      <h4 className="font-cinzel text-lg font-bold text-ink sm:text-xl">
                        {lang === "zh" ? activePoem.zhTitle : activePoem.title}
                      </h4>
                    </div>
                    <p className="mt-1 text-xs text-ink-muted">
                      {lang === "zh" ? activePoem.zhChapterRef : activePoem.chapterRef}
                    </p>
                  </div>
                  <span
                    className={`rounded-full border px-3 py-0.5 text-[11px] font-semibold ${
                      activePoem.category === "fandom"
                        ? "border-gold/45 bg-gold/12 text-gold"
                        : "border-cinnabar/45 bg-cinnabar/12 text-cinnabar"
                    }`}
                  >
                    {activePoem.category === "fandom"
                      ? t("Reader Tribute Ode", "书友经典传唱")
                      : t("Original Canon Verse", "原著正文名诗")}
                  </span>
                </div>

                <div className="mt-4">
                  <SpoilerGate
                    requiredLevel={activePoem.spoilerLevel}
                    theme="ri"
                    label={t(
                      `${activePoem.title} (Late Arc)`,
                      `${activePoem.zhTitle} 剧情关联`
                    )}
                  >
                    <div className="grid gap-6 md:grid-cols-12">
                      <div className="space-y-2 border-l-2 border-cinnabar/60 pl-4 md:col-span-7">
                        {(lang === "zh" ? activePoem.zhLines : activePoem.lines).map(
                          (line, i) => (
                            <p
                              key={i}
                              className="font-cormorant text-lg font-semibold leading-relaxed text-ink sm:text-xl"
                            >
                              {line}
                            </p>
                          )
                        )}
                      </div>
                      <div className="flex flex-col justify-between rounded-xl border border-line/10 bg-canvas/70 p-4 md:col-span-5">
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-cinnabar">
                            {t("Context & Significance", "典故与背景")}
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                            {lang === "zh" ? activePoem.zhContext : activePoem.context}
                          </p>
                        </div>
                        {lang === "en" && (
                          <div className="mt-3 border-t border-line/10 pt-2.5 text-xs text-ink-muted">
                            {activePoem.chapterRef}
                          </div>
                        )}
                      </div>
                    </div>
                  </SpoilerGate>
                </div>
              </m.div>
            </AnimatePresence>
          </Reveal>

          {/* Interactive 500-Year Regression Timeline + River of Time Visual */}
          <Reveal className="surface-plate mt-10 rounded-2xl p-5 sm:mt-12 sm:p-8">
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

            {/* River of Time Regression Diagram */}
            <div className="surface-stage-ri mt-5 overflow-hidden rounded-xl px-4 py-3">
              <svg viewBox="0 0 720 74" className="h-auto w-full">
                {/* Main Time River Line */}
                <line x1="36" y1="42" x2="684" y2="42" stroke="rgb(var(--rgb-line))" strokeOpacity="0.22" strokeWidth="2" />
                {/* Regression Arc from Self-Detonation back to Qing Mao */}
                <path
                  d="M250 40 Q180 6 112 38"
                  fill="none"
                  stroke="rgb(var(--rgb-cinnabar))"
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                />
                <polygon points="108,40 116,32 118,40" fill="rgb(var(--rgb-cinnabar))" />
                <text x="180" y="13" textAnchor="middle" fill="rgb(var(--rgb-cinnabar))" fontSize="9.5" fontWeight="700">
                  {lang === "zh" ? "春秋蝉自爆 · 逆流五百年回十五岁" : "SPRING AUTUMN CICADA · -500 YRS"}
                </text>

                {[
                  { x: 46, en: "Earth", zh: "地球穿越", active: false },
                  { x: 112, en: "Age 15", zh: "15岁开窍", active: selectedTimelineId === "tl-2" },
                  { x: 182, en: "300 Yrs", zh: "三百年凡尘", active: false },
                  { x: 250, en: "Detonate", zh: "血翼自爆", active: selectedTimelineId === "tl-1" },
                  { x: 360, en: "San Cha", zh: "定仙游入中洲", active: selectedTimelineId === "tl-3" },
                  { x: 472, en: "Reverse Flow", zh: "仙胎/逆流河", active: selectedTimelineId === "tl-4" },
                  { x: 580, en: "Fate War", zh: "摧毁宿命蛊", active: selectedTimelineId === "tl-5" },
                  { x: 674, en: "Rank 9", zh: "大爱仙尊", active: selectedTimelineId === "tl-6" },
                ].map((pt) => (
                  <g key={pt.en}>
                    <circle
                      cx={pt.x}
                      cy="42"
                      r={pt.active ? 6 : 4}
                      fill={pt.active ? "rgb(var(--rgb-cinnabar))" : "rgb(var(--rgb-gold))"}
                      stroke="rgb(var(--rgb-canvas))"
                      strokeWidth="1.5"
                    />
                    <text
                      x={pt.x}
                      y="62"
                      textAnchor="middle"
                      fill={pt.active ? "rgb(var(--rgb-cinnabar))" : "rgb(var(--rgb-ink-muted))"}
                      fontSize="9.5"
                      fontWeight={pt.active ? "700" : "500"}
                    >
                      {lang === "zh" ? pt.zh : pt.en}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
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
                      {lang === "zh" && tZh ? tZh.title : activeTimeline.title}
                      {lang === "zh" && (
                        <span className="ml-2 text-xs font-normal text-ink-muted">
                          ({activeTimeline.title})
                        </span>
                      )}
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

          {/* Five Regions & Two Heavens Rebuilt Cartographic Map */}
          <Reveal className="surface-plate mt-10 rounded-2xl p-5 sm:mt-12 sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-jade">
                  {t("Interactive Cosmography · Five Regions & Two Heavens", "地理格局交互舆图 · 五域两天与界壁")}
                </span>
                <h3 className="mt-1 font-cinzel text-xl font-bold text-ink sm:text-2xl">
                  {t("The Five Regions, Two Heavens & Regional Walls", "五域两天舆图（宇）与光阴长河（宙）")}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                <Compass className="h-4 w-4 text-cinnabar" />
                {t("Tap any territory to inspect", "点击任意大域查看界壁、地标与足迹")}
              </span>
            </div>

            <div className="mt-5 grid items-center gap-6 sm:mt-6 sm:gap-8 lg:grid-cols-12">
              <div className="surface-stage-ri overflow-hidden rounded-xl p-3 sm:p-4 lg:col-span-6">
                <FiveRegionsMapSvg
                  activeRegionId={activeRegion.id}
                  onSelectRegion={(id) => {
                    playChime();
                    setSelectedRegionId(id);
                  }}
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
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold uppercase tracking-wider text-cinnabar">
                            {lang === "zh" ? activeRegion.name : "Territory Dossier"}
                          </span>
                          <span className="rounded-full border border-cinnabar/35 bg-cinnabar/10 px-2.5 py-0.5 text-xs font-semibold text-cinnabar">
                            {lang === "zh" ? activeRegion.wallZhName : activeRegion.wallName}
                          </span>
                        </div>

                        <h4 className="mt-2 font-cinzel text-2xl font-bold text-ink">
                          {lang === "zh" ? activeRegion.zhName : activeRegion.name}
                        </h4>
                        <p className="mt-1 text-xs text-ink-muted">
                          {lang === "zh" && regZh ? regZh.terrain : activeRegion.terrain}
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

          {/* Legends of Ren Zu Parables + Man & Gu Balance Scale */}
          <div className="surface-plate mt-10 rounded-2xl p-5 sm:mt-12 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-line/10 pb-6 lg:flex-row lg:items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-jade">
                  {t("Book-Within-a-Book Philosophy", "书中书 · 哲理史诗")}
                </span>
                <h3 className="mt-1 font-cinzel text-xl font-bold text-ink sm:text-2xl">
                  {t("The Legends of Ren Zu", "《人祖传》核心寓言与“人蛊一秤”")}
                </h3>
                <p className="mt-1.5 max-w-xl text-sm text-ink-secondary">
                  {t(
                    "Opening the novel with 'Man is the spirit of all living beings; Gu are the essence of heaven and earth' places Man and Gu on the exact same scale.",
                    "开篇第一句也是全书最狠的一句——把人与蛊放在同一杆秤上，究竟谁养谁，还真不好说。"
                  )}
                </p>
              </div>
              <div className="surface-stage-ri flex shrink-0 items-center justify-center rounded-xl px-4 py-2">
                <ManAndGuScaleSvg lang={lang} />
              </div>
            </div>

            <div className="mt-6 grid items-start gap-4 md:grid-cols-3">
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
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-jade">
                        <RenZuWoodblockSvg id={p.id} />
                        <span>{lang === "zh" && pZh ? pZh.guFeatured : p.guFeatured}</span>
                      </div>
                      {lang === "zh" && (
                        <span className="text-xs font-medium text-ink-muted">{p.zhTitle}</span>
                      )}
                    </div>
                    <div className="mt-2.5 font-cinzel text-lg font-bold text-ink">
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
            {t("05 · Chinese Reader Context", "05 · 读者文化与停更始末")}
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
                    {lang === "zh" && (
                      <span className="text-xs font-medium text-ink-muted">
                        {item.zhTerm}
                      </span>
                    )}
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
