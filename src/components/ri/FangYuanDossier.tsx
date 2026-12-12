"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Feather } from "lucide-react";
import { ExhibitionSectionHeader } from "@/components/exhibition/ExhibitionSectionHeader";
import { EASE_EDITORIAL, Reveal } from "@/components/MotionPrimitives";
import { CinnabarSealStamp } from "@/components/ri/RiArtwork";
import { useLanguage } from "@/context/LanguageContext";
import {
  FANG_YUAN_MOMENTS,
  FANG_YUAN_POEMS,
  FANG_YUAN_TIMELINE,
} from "@/data/ri";
import { RI_MOMENTS_ZH, RI_TIMELINE_ZH } from "@/data/zh-lore";
import { useFocusTarget } from "@/lib/focusBus";

const FANG_YUAN_PLATES = [
  {
    id: "cicada-art",
    momentId: "cicada",
    imageSrc: "/images/art/fy-cicada.jpg",
    seal: "蝉",
    label: "Cicada",
    zhLabel: "执蝉逆流",
    caption: "Rewinding 500 years upstream along the River of Time.",
    zhCaption: "手托春秋蝉，五百年血战后逆流光阴归来。",
  },
  {
    id: "fixed-travel-art",
    momentId: "fixed-travel",
    imageSrc: "/images/art/fy-fixed-travel.jpg",
    seal: "游",
    label: "Fixed Travel",
    zhLabel: "定仙游",
    caption:
      "“At Dang Hun Mountain stone men weep; Fixed Immortal Travel bears the demon north.”",
    zhCaption: "荡魂山上石人泪，定仙游走魔向北。",
  },
  {
    id: "portrait-art",
    momentId: "benefits",
    imageSrc: "/images/art/fy-portrait.jpg",
    seal: "魔",
    label: "Portrait",
    zhLabel: "古月方源",
    caption: "Calm, unmoved by mortal love or hatred—only Eternal Life.",
    zhCaption: "黑袍长发，不喜不悲，唯求永恒永生。",
  },
  {
    id: "cicada-svg",
    momentId: "perseverance",
    imageSrc: "/images/art/gu-cicada.webp",
    seal: "宙",
    label: "Specimen",
    zhLabel: "仙蛊标本",
    caption:
      "Rank 6 Time Path Gu — Carry one's will backward upstream along the River of Time.",
    zhCaption: "六转宙道仙蛊 —— 携带个人意志逆着光阴长河上游穿梭五百年。",
  },
] as const;

export function FangYuanDossier() {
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

  const handleMomentFocus = useCallback((id: string) => {
    if (FANG_YUAN_MOMENTS.some((m) => m.id === id)) {
      setSelectedMomentId(id);
      const matchPlate = FANG_YUAN_PLATES.find((p) => p.momentId === id);
      if (matchPlate) setSelectedPlateId(matchPlate.id);
    }
  }, []);
  const handlePoemFocus = useCallback((id: string) => {
    if (FANG_YUAN_POEMS.some((p) => p.id === id)) setSelectedPoemId(id);
  }, []);
  const handleTimelineFocus = useCallback((id: string) => {
    if (FANG_YUAN_TIMELINE.some((t) => t.id === id)) setSelectedTimelineId(id);
  }, []);

  useFocusTarget("ri-moment", handleMomentFocus);
  useFocusTarget("ri-poem", handlePoemFocus);
  useFocusTarget("ri-timeline", handleTimelineFocus);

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

  const activeMomentZh = RI_MOMENTS_ZH[activeMoment.id];
  const activeTimelineZh = RI_TIMELINE_ZH[activeTimeline.id];

  return (
    <section
      id="fang-yuan"
      className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ExhibitionSectionHeader
          theme="cinnabar"
          eyebrow={{
            en: "04 · Gu Yue Fang Yuan · Great Love",
            zh: "04 · 古月方源 · 大爱仙尊",
          }}
          title={{
            en: "The Unbending Demon of Eternal Life",
            zh: "追寻永生、永不妥协的冷酷清醒者",
          }}
          description={{
            en: "Free of cheap morality or hypocritical rage, Fang Yuan weighs every step with one question: is it worth it for Eternal Life? From Spring Autumn Cicada to Fixed Immortal Travel, Reverse Flow River, and 'Great Love Immortal Venerable', he never turns back.",
            zh: "不恨谁，也不爱谁，只算一件事：这一步值不值。从春秋蝉逆流归来、三王山强炼定仙游、逆流河踏浪成蛊，到成尊后自封“大爱仙尊”，全书只为四个字：永恒永生。",
          }}
        />

        {/* Fang Yuan Visual Plates + Core Philosophy */}
        <div className="mt-8 grid items-center gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-12">
          <div className="surface-stage-ri flex min-w-0 flex-col justify-between rounded-2xl p-4 sm:p-5 lg:col-span-5">
            <div className="flex w-full items-center justify-between pb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-cinnabar">
              <span>
                {t(
                  "Gu Yue Fang Yuan · Archival Plates",
                  "古月方源 · 人物与名场面画卷"
                )}
              </span>
              <CinnabarSealStamp
                char={
                  lang === "zh"
                    ? activePlate.seal
                    : `0${
                        FANG_YUAN_PLATES.findIndex(
                          (p) => p.id === activePlate.id
                        ) + 1
                      }`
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
                className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-cinnabar/25 bg-[#141210] sm:aspect-[3/4]"
              >
                <img
                  src={activePlate.imageSrc}
                  alt={lang === "zh" ? activePlate.zhLabel : activePlate.label}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4 text-left">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E87A72]">
                    {lang === "zh" ? activePlate.zhLabel : activePlate.label}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#E9E2D8]">
                    {lang === "zh" ? activePlate.zhCaption : activePlate.caption}
                  </p>
                </div>
              </m.div>
            </AnimatePresence>

            {/* Plate Switcher Pills */}
            <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {FANG_YUAN_PLATES.map((plate) => {
                const active = plate.id === activePlate.id;
                return (
                  <button
                    key={plate.id}
                    type="button"
                    onClick={() => setSelectedPlateId(plate.id)}
                    className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition ${
                      active
                        ? "border-cinnabar bg-cinnabar/15 text-cinnabar"
                        : "border-line/12 bg-surface/80 text-ink-secondary hover:border-cinnabar/40 hover:text-ink"
                    }`}
                  >
                    <span className="block truncate">
                      {lang === "zh" ? plate.zhLabel : plate.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
              {FANG_YUAN_MOMENTS.map((moment) => {
                const mZh = RI_MOMENTS_ZH[moment.id];
                return (
                  <button
                    key={moment.id}
                    type="button"
                    onClick={() => {
                      setSelectedMomentId(moment.id);
                      const matchPlate = FANG_YUAN_PLATES.find(
                        (p) => p.momentId === moment.id
                      );
                      if (matchPlate) setSelectedPlateId(matchPlate.id);
                    }}
                    className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                      moment.id === activeMoment.id
                        ? "border-cinnabar bg-cinnabar/15 font-semibold text-cinnabar"
                        : "border-line/12 bg-surface text-ink-secondary hover:border-cinnabar/45 hover:text-ink"
                    }`}
                  >
                    {lang === "zh" && mZh ? mZh.title : moment.title}
                  </button>
                );
              })}
            </div>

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
                    {lang === "zh" && activeMomentZh
                      ? activeMomentZh.title
                      : activeMoment.title}
                  </span>
                  <span className="text-xs font-semibold text-jade">
                    {lang === "zh" && activeMomentZh
                      ? activeMomentZh.guName
                      : activeMoment.guName}
                  </span>
                </div>
                <div className="mt-3">
                  <p className="text-[15px] leading-relaxed text-ink-secondary">
                    {lang === "zh" && activeMomentZh
                      ? activeMomentZh.summary
                      : activeMoment.summary}
                  </p>
                </div>
                <blockquote className="mt-4 border-l-2 border-cinnabar pl-4 font-cormorant text-xl italic text-cinnabar">
                  {lang === "zh" && activeMomentZh
                    ? activeMomentZh.quote
                    : `“${activeMoment.quote}”`}
                </blockquote>
              </m.div>
            </AnimatePresence>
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
              {t(
                "Canon verses + viral fandom tribute",
                "原著定仙游/成尊诗 + 书友传唱名篇"
              )}
            </span>
          </div>

          <div className="no-scrollbar -mx-2 mt-5 flex gap-2 overflow-x-auto px-2 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {FANG_YUAN_POEMS.map((poem) => {
              const active = poem.id === activePoem.id;
              return (
                <button
                  key={poem.id}
                  type="button"
                  onClick={() => setSelectedPoemId(poem.id)}
                  className={`shrink-0 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                    active
                      ? "border-cinnabar bg-cinnabar/15 font-semibold text-cinnabar"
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
                    {lang === "zh"
                      ? activePoem.zhChapterRef
                      : activePoem.chapterRef}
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
                <div className="grid gap-6 md:grid-cols-12">
                  <div className="space-y-2 border-l-2 border-cinnabar/60 pl-4 md:col-span-7">
                    {(lang === "zh"
                      ? activePoem.zhLines
                      : activePoem.lines
                    ).map((line, i) => (
                      <p
                        key={i}
                        className="font-cormorant text-lg font-semibold leading-relaxed text-ink sm:text-xl"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                  <div className="flex flex-col justify-between rounded-xl border border-line/10 bg-canvas/70 p-4 md:col-span-5">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-cinnabar">
                        {t("Context & Significance", "典故与背景")}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {lang === "zh"
                          ? activePoem.zhContext
                          : activePoem.context}
                      </p>
                    </div>
                    {lang === "en" && (
                      <div className="mt-3 border-t border-line/10 pt-2.5 text-xs text-ink-muted">
                        {activePoem.chapterRef}
                      </div>
                    )}
                  </div>
                </div>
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
                {t(
                  "Fang Yuan’s 500-Year March Timeline",
                  "方源成尊之路关键节点"
                )}
              </h3>
            </div>
            <span className="text-xs font-medium text-ink-muted">
              {t(
                "500-Year Chronicle · 6 Milestones",
                "五百年逆流 · 六大节点"
              )}
            </span>
          </div>

          {/* River of Time Regression Diagram */}
          <div className="surface-stage-ri mt-5 overflow-hidden rounded-xl px-4 py-3">
            <svg viewBox="0 0 720 74" className="h-auto w-full">
              <line
                x1="36"
                y1="42"
                x2="684"
                y2="42"
                stroke="rgb(var(--rgb-line))"
                strokeOpacity="0.22"
                strokeWidth="2"
              />
              <path
                d="M250 40 Q180 6 112 38"
                fill="none"
                stroke="rgb(var(--rgb-cinnabar))"
                strokeWidth="1.8"
                strokeDasharray="4 3"
              />
              <polygon
                points="108,40 116,32 118,40"
                fill="rgb(var(--rgb-cinnabar))"
              />
              <text
                x="180"
                y="13"
                textAnchor="middle"
                fill="rgb(var(--rgb-cinnabar))"
                fontSize="9.5"
                fontWeight="700"
              >
                {lang === "zh"
                  ? "春秋蝉自爆 · 逆流五百年回十五岁"
                  : "SPRING AUTUMN CICADA · -500 YRS"}
              </text>

              {[
                { x: 46, en: "Earth", zh: "地球穿越", active: false },
                {
                  x: 112,
                  en: "Age 15",
                  zh: "15岁开窍",
                  active: selectedTimelineId === "tl-2",
                },
                { x: 182, en: "300 Yrs", zh: "三百年凡尘", active: false },
                {
                  x: 250,
                  en: "Detonate",
                  zh: "血翼自爆",
                  active: selectedTimelineId === "tl-1",
                },
                {
                  x: 360,
                  en: "San Cha",
                  zh: "定仙游入中洲",
                  active: selectedTimelineId === "tl-3",
                },
                {
                  x: 472,
                  en: "Reverse Flow",
                  zh: "仙胎/逆流河",
                  active: selectedTimelineId === "tl-4",
                },
                {
                  x: 580,
                  en: "Fate War",
                  zh: "摧毁宿命蛊",
                  active: selectedTimelineId === "tl-5",
                },
                {
                  x: 674,
                  en: "Rank 9",
                  zh: "大爱仙尊",
                  active: selectedTimelineId === "tl-6",
                },
              ].map((pt) => (
                <g key={pt.en}>
                  <circle
                    cx={pt.x}
                    cy="42"
                    r={pt.active ? 6 : 4}
                    fill={
                      pt.active
                        ? "rgb(var(--rgb-cinnabar))"
                        : "rgb(var(--rgb-gold))"
                    }
                    stroke="rgb(var(--rgb-canvas))"
                    strokeWidth="1.5"
                  />
                  <text
                    x={pt.x}
                    y="62"
                    textAnchor="middle"
                    fill={
                      pt.active
                        ? "rgb(var(--rgb-cinnabar))"
                        : "rgb(var(--rgb-ink-muted))"
                    }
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
                  onClick={() => setSelectedTimelineId(step.id)}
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
                  {lang === "zh" && activeTimelineZh
                    ? activeTimelineZh.era
                    : activeTimeline.era}
                </span>
                <span className="rounded-full border border-jade/40 bg-jade/12 px-3 py-0.5 text-xs font-medium text-jade">
                  {lang === "zh" && activeTimelineZh
                    ? activeTimelineZh.rank
                    : activeTimeline.rank}
                </span>
              </div>
              <h4 className="mt-2 font-cinzel text-xl font-bold text-ink">
                {lang === "zh" && activeTimelineZh
                  ? activeTimelineZh.title
                  : activeTimeline.title}
              </h4>
              <div className="mt-3">
                <p className="text-[15px] leading-relaxed text-ink-secondary">
                  {lang === "zh" && activeTimelineZh
                    ? activeTimelineZh.summary
                    : activeTimeline.summary}
                </p>
              </div>
            </m.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
