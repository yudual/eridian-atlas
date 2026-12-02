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
import { CinnabarSealStamp, IconicGuArt } from "@/components/ri/RiArtwork";
import { useLanguage } from "@/context/LanguageContext";
import { useSound } from "@/context/SoundContext";
import { useFocusTarget } from "@/lib/focusBus";

export function GuCombatSystem() {
  const { lang, t } = useLanguage();
  const { playTick, playStone, playChime } = useSound();
  const [selectedGuId, setSelectedGuId] = useState<string>("cicada");
  const [guDisplayMode, setGuDisplayMode] = useState<"seal" | "art">("seal");
  const [selectedPillarId, setSelectedPillarId] = useState<string>("movement");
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
  const guSceneImage =
    activeGu.id === "cicada"
      ? "/images/ri/fang-yuan-cicada.jpg"
      : activeGu.id === "fixed-immortal-travel"
      ? "/images/ri/fang-yuan-fixed-travel.jpg"
      : null;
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
            <div className="flex w-full items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
              <span>{t("Iconic Gu Medallion", "传世仙蛊印图")}</span>
              <div className="flex items-center gap-2">
                {guSceneImage && (
                  <div className="flex rounded-full border border-line/15 bg-canvas/70 p-0.5 text-[10px]">
                    <button
                      type="button"
                      onClick={() => {
                        playTick();
                        setGuDisplayMode("seal");
                      }}
                      className={`rounded-full px-2 py-0.5 font-semibold transition ${
                        guDisplayMode === "seal"
                          ? "bg-cinnabar text-white"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      {t("Seal", "矢量印")}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playTick();
                        setGuDisplayMode("art");
                      }}
                      className={`rounded-full px-2 py-0.5 font-semibold transition ${
                        guDisplayMode === "art"
                          ? "bg-cinnabar text-white"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      {t("Art", "意境图")}
                    </button>
                  </div>
                )}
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
            </div>

            <AnimatePresence mode="wait">
              <m.div
                key={`${activeGu.id}-${guSceneImage && guDisplayMode === "art" ? "art" : "seal"}`}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                className="my-4 flex w-full items-center justify-center"
              >
                {guSceneImage && guDisplayMode === "art" ? (
                  <div className="relative h-56 w-full max-w-[260px] overflow-hidden rounded-xl border border-cinnabar/30 bg-[#141210]">
                    <img
                      src={guSceneImage}
                      alt={lang === "zh" ? activeGu.zhName : activeGu.name}
                      className="h-full w-full object-cover object-[center_22%]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  </div>
                ) : (
                  <IconicGuArt
                    id={activeGu.id}
                    className="h-44 w-44 animate-float-slow sm:h-52 sm:w-52"
                  />
                )}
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
                    onClick={() => {
                      playChime();
                      setSelectedGuId(gu.id);
                    }}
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
                      {lang === "zh" && (
                        <span className="ml-2 text-sm font-normal text-ink-muted">
                          ({activeGu.name})
                        </span>
                      )}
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
          {/* 6-Axis Killer Move Suite */}
          <div className="surface-plate rounded-2xl p-5 sm:p-6 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cinnabar">
                <Swords className="h-4 w-4" />
                {t("Killer Move Combat Matrix (1+1 > 2)", "杀招六维战斗体系（1+1 > 2）")}
              </div>
              <span className="text-xs text-ink-muted">
                {t("6 Axes", "缺一不可")}
              </span>
            </div>
            <p className="mt-2 text-sm text-ink-secondary">
              {t(
                "A Killer Move isn't blind stacking—it fuses multiple Gu worms to forge an entire combat system across six tactical axes (like Duke Long's Dragon Palace).",
                "杀招并非简单堆砌蛊虫，而是通过特定组合让多只蛊虫互相配合（如龙公拥有攻、防、移、疗、侦、控完整六维体系），毫无短板。"
              )}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {COMBAT_PILLARS.map((p) => {
                const active = p.id === activePillar.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      playTick();
                      setSelectedPillarId(p.id);
                    }}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                      active
                        ? "border-cinnabar bg-cinnabar/15 text-cinnabar"
                        : "border-line/12 bg-stage/55 text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {lang === "zh" ? p.zhRole : p.role}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl border border-line/12 bg-stage/65 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-cinzel text-base font-bold text-ink">
                  {lang === "zh" ? activePillar.zhRole : activePillar.role}
                </span>
                <span className="rounded-full border border-jade/35 bg-jade/10 px-2.5 py-0.5 text-[11px] font-semibold text-jade">
                  {lang === "zh"
                    ? activePillar.zhGuExample
                    : activePillar.guExample}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {lang === "zh" ? activePillar.zhDesc : activePillar.desc}
              </p>
              <div className="mt-2.5 text-xs font-medium text-cinnabar">
                {t("Signature Killer Move:", "代表仙道杀招：")}{" "}
                <span className="text-ink">
                  {lang === "zh"
                    ? activePillar.zhKillerMoveExample
                    : activePillar.killerMoveExample}
                </span>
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
            <div className="mt-4 grid grid-cols-7 gap-1.5">
              {ATTAINMENT_STAGES.map((st) => {
                const active = st.level === selectedAttainment;
                return (
                  <button
                    key={st.level}
                    type="button"
                    onClick={() => {
                      playStone();
                      setSelectedAttainment(st.level);
                    }}
                    className={`rounded-lg border py-2 text-center transition ${
                      active
                        ? "border-jade bg-jade/15 text-jade font-bold"
                        : "border-line/12 bg-stage/55 text-ink-muted hover:text-ink"
                    }`}
                  >
                    <div className="font-mono text-xs">L{st.level}</div>
                    <div className="mt-0.5 truncate px-1 text-[10px]">
                      {lang === "zh" ? st.zhTitle.slice(0, 3) : st.title.slice(0, 4)}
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
                    onClick={() => {
                      playTick();
                      setDaoMode("normal");
                    }}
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
                    onClick={() => {
                      playTick();
                      setDaoMode("sovereign");
                    }}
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

              <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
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
