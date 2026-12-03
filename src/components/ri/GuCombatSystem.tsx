"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Layers, Sparkles, Swords } from "lucide-react";
import {
  ATTAINMENT_STAGES,
  COMBAT_PILLARS,
  ICONIC_GU_WORMS,
} from "@/data/ri";
import { EASE_EDITORIAL, Reveal } from "@/components/MotionPrimitives";
import { SpoilerGate } from "@/components/SpoilerGate";
import { CinnabarSealStamp } from "@/components/ri/RiArtwork";
import { useLanguage } from "@/context/LanguageContext";
import { useFocusTarget } from "@/lib/focusBus";

const GU_ART_IMAGES: Record<string, string> = {
  cicada: "/images/art/gu-cicada.png",
  "fixed-immortal-travel": "/images/art/gu-fixed-travel.png",
  perseverance: "/images/art/gu-perseverance.png",
  "sovereign-fetus": "/images/art/gu-sovereign.png",
  "fate-gu": "/images/art/gu-fate.png",
};

const ATTAINMENT_SHORT_EN: Record<number, string> = {
  1: "Ord.",
  2: "Master",
  3: "GM",
  4: "GGM",
  5: "Quasi",
  6: "Supreme",
  7: "Dao Lord",
};

const ATTAINMENT_SHORT_ZH: Record<number, string> = {
  1: "普通",
  2: "大师",
  3: "宗师",
  4: "大宗师",
  5: "准无上",
  6: "无上",
  7: "道主",
};

const RADAR_PRESETS = [
  {
    id: "duke-long",
    en: "Duke Long (Complete)",
    zh: "龙公 · 完整六维",
    scores: [95, 95, 88, 84, 86, 92],
  },
  {
    id: "fang-yuan",
    en: "Fang Yuan (Sovereign)",
    zh: "方源 · 至尊全修",
    scores: [92, 90, 98, 88, 94, 90],
  },
  {
    id: "glass-cannon",
    en: "Off-Balance Specialist",
    zh: "偏科玻璃大炮",
    scores: [98, 42, 60, 28, 45, 50],
  },
] as const;

const RADAR_SHORT_LABELS: { en: string; zh: string }[] = [
  { en: "ATK", zh: "攻" },
  { en: "DEF", zh: "防" },
  { en: "MOV", zh: "移" },
  { en: "HEAL", zh: "疗" },
  { en: "INV", zh: "侦" },
  { en: "CTRL", zh: "控" },
];

export function GuCombatSystem() {
  const { lang, t } = useLanguage();
  const [selectedGuId, setSelectedGuId] = useState<string>("cicada");
  const [selectedPillarId, setSelectedPillarId] = useState<string>("movement");
  const [selectedPresetId, setSelectedPresetId] = useState<string>("duke-long");
  const [selectedAttainment, setSelectedAttainment] = useState<number>(7);
  const [daoMode, setDaoMode] = useState<"normal" | "sovereign">("normal");

  const handleGuFocus = useCallback((id: string) => {
    if (ICONIC_GU_WORMS.some((g) => g.id === id)) {
      setSelectedGuId(id);
    }
  }, []);

  useFocusTarget("ri-gu", handleGuFocus);

  const activeGu =
    ICONIC_GU_WORMS.find((g) => g.id === selectedGuId) ?? ICONIC_GU_WORMS[0];
  const activePillar =
    COMBAT_PILLARS.find((p) => p.id === selectedPillarId) ?? COMBAT_PILLARS[0];
  const activeStage =
    ATTAINMENT_STAGES.find((s) => s.level === selectedAttainment) ??
    ATTAINMENT_STAGES[6];

  return (
    <section
      id="gu-system"
      className="relative border-b border-line/10 bg-canvas pb-14 pt-12 sm:pb-24 sm:pt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cinnabar">
              {t("03 · Gu Worms, Killer Moves & Dao Marks", "03 · 名蛊图鉴与流派杀招战力体系")}
            </span>
            <h2 className="mt-2 font-cinzel text-2xl font-bold tracking-wide text-ink sm:text-4xl">
              {t(
                "Why Rank Alone Never Decides a Fight",
                "境界只是门票：蛊虫、杀招、道痕与流派境界"
              )}
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
            {t(
              "A Rank 6 Immortal with a complete Killer Move suite and matching Dao Marks can ambush a bare-handed Rank 8. Every Immortal Gu is strictly one-of-a-kind across the world.",
              "境界只决定能否催动同转蛊虫，真正的战力核心在于“养·炼·用”蛊虫、六维杀招体系，以及“同流派增幅、异流派互斥”的道痕铁律。"
            )}
          </p>
        </Reveal>

        {/* Iconic Gu Worms Showcase */}
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
          <div className="surface-stage-ri flex flex-col items-center justify-between rounded-2xl p-6 text-center lg:col-span-5">
            <div className="flex w-full items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
              <span>{t("Iconic Gu Medallion", "传世仙蛊印图")}</span>
              <CinnabarSealStamp
                char={
                  lang === "zh"
                    ? activeGu.sealChar
                    : activeGu.name
                        .split(" ")
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join("")
                }
                size="sm"
              />
            </div>

            <AnimatePresence mode="wait">
              <m.div
                key={activeGu.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                className="relative my-4 flex h-56 w-56 items-center justify-center overflow-hidden rounded-2xl border border-gold/25 bg-[#161312] shadow-lg sm:h-64 sm:w-64"
              >
                <img
                  src={GU_ART_IMAGES[activeGu.id] ?? GU_ART_IMAGES.cicada}
                  alt={lang === "zh" ? activeGu.zhName : activeGu.name}
                  className="h-full w-full object-cover"
                />
                <span aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l border-t border-gold/55" />
                <span aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3 w-3 border-r border-t border-gold/55" />
                <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b border-l border-gold/55" />
                <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b border-r border-gold/55" />
              </m.div>
            </AnimatePresence>

            <div className="w-full rounded-xl border border-cinnabar/20 bg-canvas/75 px-4 py-3 text-left">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-cinnabar">
                {t("Nurture Cost", "喂养代价 · 养")}
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                {lang === "zh" ? activeGu.zhNurtureCost : activeGu.nurtureCost}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            {/* Selector Chips */}
            <div className="flex flex-wrap gap-2">
              {ICONIC_GU_WORMS.map((gu) => {
                const active = gu.id === activeGu.id;
                return (
                  <button
                    key={gu.id}
                    type="button"
                    onClick={() => setSelectedGuId(gu.id)}
                    className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                      active
                        ? "border-cinnabar bg-cinnabar/15 text-cinnabar font-semibold"
                        : "border-line/12 bg-surface text-ink-secondary hover:border-cinnabar/45 hover:text-ink"
                    }`}
                  >
                    <CinnabarSealStamp
                      char={
                        lang === "zh"
                          ? gu.sealChar
                          : gu.name
                              .split(" ")
                              .slice(0, 2)
                              .map((w) => w[0])
                              .join("")
                      }
                      size="sm"
                    />
                    <span>{lang === "zh" ? gu.zhName : gu.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Gu Detail Card */}
            <AnimatePresence mode="wait">
              <m.div
                key={activeGu.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                className="surface-plate-cinnabar flex-1 rounded-2xl p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-jade">
                      {lang === "zh" ? activeGu.zhPath : activeGu.path}
                    </span>
                    <h3 className="mt-1 font-cinzel text-2xl font-bold text-ink">
                      {lang === "zh" ? activeGu.zhName : activeGu.name}
                    </h3>
                  </div>
                  <span className="rounded-full border border-cinnabar/35 bg-cinnabar/10 px-3 py-1 text-xs font-semibold text-cinnabar">
                    {lang === "zh" ? activeGu.zhRank : activeGu.rank}
                  </span>
                </div>

                <p className="mt-4 text-[15px] leading-relaxed text-ink">
                  {lang === "zh" ? activeGu.zhAbility : activeGu.ability}
                </p>

                <div className="mt-4">
                  <SpoilerGate
                    requiredLevel={activeGu.spoilerLevel}
                    theme="ri"
                    label={t(
                      `${activeGu.name} Moment`,
                      `${activeGu.zhName}高光名场面`
                    )}
                  >
                    <div className="rounded-xl border border-line/12 bg-stage/70 p-4">
                      <div className="text-xs font-semibold uppercase tracking-wider text-cinnabar">
                        {t("Defining Moment", "名场面档案")}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                        {lang === "zh" ? activeGu.zhIconicScene : activeGu.iconicScene}
                      </p>
                    </div>
                  </SpoilerGate>
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Lower Split: 6-Axis Killer Moves + 7 Attainment Levels & Dao Marks */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* 6-Axis Killer Move Suite with Interactive Radar Chart */}
          <div className="surface-plate rounded-2xl p-5 sm:p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cinnabar">
                <Swords className="h-4 w-4" />
                {t("Killer Move Combat Matrix (1+1 > 2)", "杀招六维战斗体系（1+1 > 2）")}
              </div>
              <span className="text-xs text-ink-muted">
                {t("Tap Radar Vertices", "点击六维顶点切换")}
              </span>
            </div>

            {/* Build Presets */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {RADAR_PRESETS.map((preset) => {
                const active = preset.id === selectedPresetId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setSelectedPresetId(preset.id)}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                      active
                        ? "border-cinnabar bg-cinnabar/15 text-cinnabar"
                        : "border-line/12 bg-stage/60 text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {lang === "zh" ? preset.zh : preset.en}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 grid items-center gap-4 sm:grid-cols-12">
              {/* Hexagonal Radar Chart */}
              <div className="flex justify-center sm:col-span-6">
                {(() => {
                  const activePreset =
                    RADAR_PRESETS.find((p) => p.id === selectedPresetId) ??
                    RADAR_PRESETS[0];
                  const cx = 130;
                  const cy = 114;
                  const maxR = 76;
                  const pointAt = (idx: number, pct: number) => {
                    const angle = ((idx * 60 - 90) * Math.PI) / 180;
                    const r = (pct / 100) * maxR;
                    return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r] as const;
                  };
                  const polyPoints = activePreset.scores
                    .map((val, idx) => pointAt(idx, val).join(","))
                    .join(" ");

                  return (
                    <svg viewBox="0 0 260 228" className="h-52 w-full max-w-[260px] select-none">
                      {/* Concentric Hex Rings */}
                      {[33, 66, 100].map((ring) => (
                        <polygon
                          key={ring}
                          points={COMBAT_PILLARS.map((_, idx) =>
                            pointAt(idx, ring).join(",")
                          ).join(" ")}
                          fill="none"
                          stroke="rgb(var(--rgb-line))"
                          strokeOpacity={ring === 100 ? 0.24 : 0.12}
                          strokeWidth="1"
                        />
                      ))}

                      {/* Axis Spokes */}
                      {COMBAT_PILLARS.map((p, idx) => {
                        const [vx, vy] = pointAt(idx, 100);
                        return (
                          <line
                            key={p.id}
                            x1={cx}
                            y1={cy}
                            x2={vx}
                            y2={vy}
                            stroke="rgb(var(--rgb-line))"
                            strokeOpacity="0.16"
                            strokeWidth="1"
                          />
                        );
                      })}

                      {/* Filled Radar Polygon */}
                      <polygon
                        points={polyPoints}
                        fill="rgb(var(--rgb-cinnabar))"
                        fillOpacity="0.24"
                        stroke="rgb(var(--rgb-cinnabar))"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />

                      {/* Interactive Vertices & Labels */}
                      {COMBAT_PILLARS.map((p, idx) => {
                        const [px, py] = pointAt(idx, activePreset.scores[idx]);
                        const [lx, ly] = pointAt(idx, 124);
                        const isSelected = p.id === activePillar.id;
                        return (
                          <g
                            key={p.id}
                            onClick={() => setSelectedPillarId(p.id)}
                            className="cursor-pointer"
                          >
                            <circle cx={lx} cy={ly} r="18" fill="transparent" />
                            <circle
                              cx={px}
                              cy={py}
                              r={isSelected ? 5.5 : 3.8}
                              fill={isSelected ? "rgb(var(--rgb-gold))" : "rgb(var(--rgb-cinnabar))"}
                              stroke="rgb(var(--rgb-canvas))"
                              strokeWidth="1.5"
                            />
                            <text
                              x={lx}
                              y={ly + 3}
                              textAnchor="middle"
                              fill={isSelected ? "rgb(var(--rgb-cinnabar))" : "rgb(var(--rgb-ink-secondary))"}
                              fontSize="10"
                              fontWeight={isSelected ? "700" : "600"}
                            >
                              {lang === "zh"
                                ? RADAR_SHORT_LABELS[idx].zh
                                : RADAR_SHORT_LABELS[idx].en}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  );
                })()}
              </div>

              {/* 6 Axis Selector Pills + Selected Pillar Lore */}
              <div className="space-y-3 sm:col-span-6">
                <div className="grid grid-cols-2 gap-1.5">
                  {COMBAT_PILLARS.map((p) => {
                    const active = p.id === activePillar.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedPillarId(p.id)}
                        className={`rounded-lg border px-2.5 py-1.5 text-left text-xs font-semibold transition ${
                          active
                            ? "border-cinnabar bg-cinnabar/15 text-cinnabar"
                            : "border-line/12 bg-stage/55 text-ink-secondary hover:text-ink"
                        }`}
                      >
                        <span className="block truncate">
                          {lang === "zh" ? p.zhRole : p.role}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-xl border border-line/12 bg-stage/65 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-cinzel text-sm font-bold text-ink">
                      {lang === "zh" ? activePillar.zhRole : activePillar.role}
                    </span>
                    <span className="rounded-full border border-jade/35 bg-jade/10 px-2 py-0.5 text-[10px] font-semibold text-jade">
                      {lang === "zh" ? activePillar.zhGuExample : activePillar.guExample}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-[1.6] text-ink-secondary">
                    {lang === "zh" ? activePillar.zhDesc : activePillar.desc}
                  </p>
                  <div className="mt-2 text-[11px] font-medium text-cinnabar">
                    {t("Killer Move:", "代表杀招：")}{" "}
                    <span className="text-ink">
                      {lang === "zh"
                        ? activePillar.zhKillerMoveExample
                        : activePillar.killerMoveExample}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 7 Attainment Levels + Dao Marks Simulator */}
          <div className="surface-plate rounded-2xl p-5 sm:p-6 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-jade">
                <Layers className="h-4 w-4" />
                {t("7 Attainment Levels & Dao Marks", "七大流派境界与道痕铁律")}
              </div>
              <span className="text-xs text-ink-muted">
                {t("Natural & Special Paths", "自然流派 · 特殊流派")}
              </span>
            </div>

            {/* 7-Stage Stepper */}
            <div className="mt-4 grid grid-cols-4 gap-1.5 sm:grid-cols-7">
              {ATTAINMENT_STAGES.map((st) => {
                const active = st.level === selectedAttainment;
                return (
                  <button
                    key={st.level}
                    type="button"
                    onClick={() => setSelectedAttainment(st.level)}
                    className={`rounded-lg border px-1 py-2 text-center transition ${
                      active
                        ? "border-jade bg-jade/15 text-jade font-bold"
                        : "border-line/12 bg-stage/55 text-ink-muted hover:text-ink"
                    }`}
                  >
                    <div className="font-mono text-[11px]">
                      {lang === "zh" ? `第${st.level}境` : `L${st.level}`}
                    </div>
                    <div className="mt-0.5 text-[11px] leading-tight">
                      {lang === "zh"
                        ? ATTAINMENT_SHORT_ZH[st.level]
                        : ATTAINMENT_SHORT_EN[st.level]}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 rounded-xl border border-jade/25 bg-stage/65 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-cinzel text-base font-bold text-ink">
                  {lang === "zh" ? activeStage.zhTitle : activeStage.title}
                </span>
                <span className="text-xs font-medium text-jade">
                  {lang === "zh" ? activeStage.zhExample : activeStage.example}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                {lang === "zh" ? activeStage.zhSummary : activeStage.summary}
              </p>
            </div>

            {/* Dao Marks Conflict vs Sovereign Fetus Toggle */}
            <div className="mt-4 rounded-xl border border-cinnabar/25 bg-cinnabar/5 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-cinnabar">
                  <Sparkles className="h-3.5 w-3.5" />
                  {t("Dao Mark Law · Same Amplifies, Different Conflicts", "道痕法则：同流派增幅 · 异流派互斥")}
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setDaoMode("normal")}
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                      daoMode === "normal"
                        ? "bg-cinnabar text-white"
                        : "bg-stage text-ink-muted"
                    }`}
                  >
                    {t("Normal Immortal", "常规蛊仙")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDaoMode("sovereign")}
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                      daoMode === "sovereign"
                        ? "bg-gold text-black"
                        : "bg-stage text-ink-muted"
                    }`}
                  >
                    {t("Sovereign Fetus", "至尊仙胎")}
                  </button>
                </div>
              </div>

              {/* Visual Dao Mark Resonance vs Conflict Gauge */}
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-3 text-[11px]">
                  <span className="w-24 shrink-0 font-medium text-ink-muted">
                    {t("Main Path", "主修流派")}
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-line/10">
                    <div className="h-full w-full rounded-full bg-jade" />
                  </div>
                  <span className="w-10 text-right font-mono font-semibold text-jade">100%</span>
                </div>
                <div className="flex items-center gap-3 text-[11px]">
                  <span className="w-24 shrink-0 font-medium text-ink-muted">
                    {t("Cross-Path", "兼修异道")}
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-line/10">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        daoMode === "sovereign" ? "w-full bg-gold" : "w-[32%] bg-cinnabar"
                      }`}
                    />
                  </div>
                  <span
                    className={`w-10 text-right font-mono font-semibold ${
                      daoMode === "sovereign" ? "text-gold" : "text-cinnabar"
                    }`}
                  >
                    {daoMode === "sovereign" ? "100%" : "-68%"}
                  </span>
                </div>
              </div>

              <p className="mt-2.5 text-xs leading-[1.65] text-ink-secondary">
                {daoMode === "normal"
                  ? t(
                      "Normal Gu Immortals suffer severe mutual suppression when mixing different paths—forcing them to specialize in one primary path (e.g., Sword or Qi). Even a Rank 8 can lose to a specialist if caught off-path.",
                      "常规蛊仙兼修多流派会导致道痕互相排斥削弱，因此被迫专精一道。若身怀数万条异流派道痕却强催他道杀招，威力会大打折扣——这也是“尊者之下八转也可能吃瘪”的根源。"
                    )
                  : t(
                      "Fang Yuan's Rank 9 Sovereign Immortal Fetus body breaks Heaven's rule: Dao Marks of Time, Space, Refinement, Wisdom, Soul, and Luck coexist with zero conflict—multiplying instead of cancelling.",
                      "方源夺得的九转至尊仙胎打破天地铁律：炼道、宙道、魂道、智道、运道等全流派道痕互不排斥，既可同道增幅，又能多道融合杀招，彻底颠覆传统战力体系。"
                    )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
