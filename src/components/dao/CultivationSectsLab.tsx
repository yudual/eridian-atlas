"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Flame, ScrollText } from "lucide-react";
import { ExhibitionSectionHeader } from "@/components/exhibition/ExhibitionSectionHeader";
import { EASE_EDITORIAL, Reveal } from "@/components/MotionPrimitives";
import {
  CangQiangLadderSvg,
  DaoArtifactArt,
  TalismanSealStamp,
} from "@/components/dao/DaoArtwork";
import { useLanguage } from "@/context/LanguageContext";
import {
  CANGQIANG_STEPS,
  DAO_ARTIFACTS,
  DAO_SECTS,
  THREE_HEARTS,
} from "@/data/dao";
import { useFocusTarget } from "@/lib/focusBus";

export function CultivationSectsLab() {
  const { lang, t } = useLanguage();
  const [selectedSectId, setSelectedSectId] = useState<string>(DAO_SECTS[0].id);
  const [selectedArtifactId, setSelectedArtifactId] = useState<string>(
    DAO_ARTIFACTS[0].id
  );
  const [activeAscStep, setActiveAscStep] = useState<number>(3);

  const handleSectFocus = useCallback((id: string) => {
    if (DAO_SECTS.some((s) => s.id === id)) setSelectedSectId(id);
  }, []);
  const handleArtifactFocus = useCallback((id: string) => {
    if (DAO_ARTIFACTS.some((a) => a.id === id)) setSelectedArtifactId(id);
  }, []);

  useFocusTarget("dao-sect", handleSectFocus);
  useFocusTarget("dao-artifact", handleArtifactFocus);

  const activeSect =
    DAO_SECTS.find((s) => s.id === selectedSectId) ?? DAO_SECTS[0];
  const majorArtifacts = DAO_ARTIFACTS.filter((a) => a.category === "major");
  const minorArtifacts = DAO_ARTIFACTS.filter((a) => a.category === "minor");
  const activeArtifact =
    DAO_ARTIFACTS.find((a) => a.id === selectedArtifactId) ?? DAO_ARTIFACTS[0];

  const exactStepInfo =
    CANGQIANG_STEPS.find((item) => item.step === activeAscStep) ??
    CANGQIANG_STEPS[0];

  return (
    <section
      id="sects-artifacts"
      className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ExhibitionSectionHeader
          theme="talisman"
          eyebrow={{
            en: "02B · Constitutions, Sects & Relics",
            zh: "02B · 三心体质、八大流派与标志器物",
          }}
          title={{
            en: "Xinsu, Xinpan & Xinzhuo — Sects, Pain Steps & Relics",
            zh: "心素、心蟠与心浊——流派代价、苍蜣登阶与传世法器",
          }}
          description={{
            en: "Compare the three karmic constitutions, inspect eight sects' grim costs, climb the ten Cang-Qiang Steps, and examine canon relics.",
            zh: "厘清心素、心蟠、心浊三种截然不同的因果体质，盘点八大门派的修行代价与五大原著器物。",
          }}
        />

        {/* Three Hearts Comparison */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {THREE_HEARTS.map((item) => (
            <div
              key={item.id}
              className="surface-plate flex flex-col justify-between rounded-2xl p-5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-talisman">
                    {item.wuxiaworldTerm}
                  </span>
                  <span className="rounded-full border border-line/15 bg-stage px-2.5 py-0.5 text-xs font-medium text-ink-secondary">
                    {item.name.zh}
                  </span>
                </div>
                <h3 className="mt-2.5 font-cinzel text-lg font-bold text-ink sm:text-xl">
                  {lang === "zh"
                    ? `${item.name.zh}（${item.wuxiaworldTerm}）`
                    : `${item.name.en} · ${item.wuxiaworldTerm}`}
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-ink">
                  {lang === "zh" ? item.origin.zh : item.origin.en}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {lang === "zh" ? item.mechanism.zh : item.mechanism.en}
                </p>
              </div>

              <div className="mt-4 border-t border-line/10 pt-3 text-xs font-medium text-ink-muted">
                <span className="font-semibold text-talisman">
                  {t("Key Figures: ", "代表人物：")}
                </span>
                {lang === "zh"
                  ? item.representatives.zh
                  : item.representatives.en}
              </div>
            </div>
          ))}
        </div>

        {/* Eight Sects + Cang-Qiang Interactive Staircase */}
        <Reveal delay={0.08} className="mt-8">
          <div className="surface-plate rounded-2xl p-5 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Left: 8 Sects Matrix */}
              <div className="min-w-0 lg:col-span-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-talisman">
                    {t("Eight Core Sects & Schools", "八大代表性流派与势力")}
                  </span>
                  <span className="text-xs text-ink-muted">
                    {t("Tap a sect", "点击切换流派")}
                  </span>
                </div>

                <div className="no-scrollbar -mx-2 mt-3 flex snap-x snap-mandatory gap-2 overflow-x-auto px-2 pb-1 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 sm:pb-0">
                  {DAO_SECTS.map((sect) => {
                    const active = sect.id === activeSect.id;
                    return (
                      <button
                        key={sect.id}
                        type="button"
                        onClick={() => setSelectedSectId(sect.id)}
                        className={`w-[155px] shrink-0 snap-start rounded-xl border px-3 py-2.5 text-left transition sm:w-auto ${
                          active
                            ? "border-talisman/55 bg-talisman/12 text-ink"
                            : "border-line/12 bg-surface text-ink-secondary hover:border-talisman/30 hover:text-ink"
                        }`}
                      >
                        <div className="flex items-start gap-1.5">
                          <span
                            className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: sect.accentColor }}
                          />
                          <span className="text-xs font-bold leading-snug sm:text-[13px]">
                            {lang === "zh" ? sect.name.zh : sect.name.en}
                          </span>
                        </div>
                        <div className="mt-1 line-clamp-1 text-[11px] text-ink-muted">
                          {lang === "zh"
                            ? sect.alignment.zh
                            : sect.alignment.en}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <m.div
                    key={activeSect.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                    className="surface-plate-talisman mt-4 rounded-2xl p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/12 pb-3.5">
                      <div>
                        <span className="text-xs font-semibold text-talisman">
                          {lang === "zh"
                            ? activeSect.alignment.zh
                            : activeSect.alignment.en}
                        </span>
                        <h4 className="mt-0.5 font-cinzel text-xl font-bold text-ink sm:text-2xl">
                          {lang === "zh"
                            ? activeSect.name.zh
                            : activeSect.name.en}
                        </h4>
                      </div>
                      <span className="rounded-lg border border-line/15 bg-stage px-3 py-1 text-xs font-medium text-ink-secondary">
                        {lang === "zh"
                          ? activeSect.siming.zh
                          : activeSect.siming.en}
                      </span>
                    </div>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-ether">
                          {t("Cultivation Method", "修炼法门")}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink">
                          {lang === "zh"
                            ? activeSect.method.zh
                            : activeSect.method.en}
                        </p>
                      </div>
                      <div className="rounded-xl border border-talisman/25 bg-talisman/5 p-3.5">
                        <div className="text-xs font-semibold uppercase tracking-wider text-talisman">
                          {t("Cost & Distortion", "代价与反噬")}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink">
                          {lang === "zh"
                            ? activeSect.price.zh
                            : activeSect.price.en}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-col gap-2 border-t border-line/10 pt-3.5 text-sm sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-ink-secondary">
                        <strong className="text-ink">
                          {t("Arts & Tools: ", "核心器物：")}
                        </strong>
                        {lang === "zh" ? activeSect.tools.zh : activeSect.tools.en}
                      </span>
                      <span className="text-xs font-medium text-ink-muted">
                        {lang === "zh"
                          ? activeSect.figures.zh
                          : activeSect.figures.en}
                      </span>
                    </div>
                  </m.div>
                </AnimatePresence>
              </div>

              {/* Right: Cang-Qiang Ascension Staircase + Bureau Bounty Notice */}
              <div className="min-w-0 space-y-4 lg:col-span-5">
                <div className="surface-stage-dao rounded-2xl p-4 sm:p-5">
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-talisman">
                      <Flame className="h-4 w-4" />
                      {t("Cang-Qiang Ascension", "苍蜣登阶十阶图")}
                    </span>
                    <span className="font-mono text-xs font-bold text-ink">
                      {t(`Step ${activeAscStep}/10`, `第 ${activeAscStep} 阶`)}
                    </span>
                  </div>

                  <CangQiangLadderSvg
                    activeStep={activeAscStep}
                    onSelectStep={setActiveAscStep}
                    lang={lang}
                  />

                  <div className="mt-3.5 rounded-xl border border-line/10 bg-surface p-3.5">
                    <div className="text-sm font-bold text-talisman">
                      {lang === "zh"
                        ? exactStepInfo.title.zh
                        : exactStepInfo.title.en}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-ink">
                      {lang === "zh"
                        ? exactStepInfo.toll.zh
                        : exactStepInfo.toll.en}
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">
                      {lang === "zh"
                        ? exactStepInfo.milestone.zh
                        : exactStepInfo.milestone.en}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#B38A58]/40 bg-[#F4EAD8] p-4 text-[#2C2117] dark:bg-[#221A14] dark:text-[#EADCC9]">
                  <div className="flex items-center justify-between border-b border-[#B38A58]/30 pb-2">
                    <span className="inline-flex items-center gap-1.5 font-serif text-xs font-bold tracking-widest">
                      <ScrollText className="h-4 w-4" />
                      {t(
                        "SURVEILLANCE BUREAU BOUNTY",
                        "监天司悬赏令 · 缉拿坐忘道"
                      )}
                    </span>
                    <span className="rounded border border-[#AE2F29] px-2 py-0.5 font-serif text-[11px] font-bold text-[#AE2F29] dark:text-[#E87A72]">
                      {t("50 YRS", "五十年寿")}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed opacity-90">
                    {t(
                      "One Sitting Oblivion head trades for one 50-year Lifespan Pill—cultivation's hardest currency across Great Liang.",
                      "一颗坐忘道脑袋，换一颗五十年阳寿丹——这便是大傩修士最硬的通货。"
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Artifact Medallion Gallery — aligned to GuCombatSystem layout */}
        <div className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-talisman">
                {t("Signature Artifacts & Relics", "标志器物与传世法宝展柜")}
              </span>
              <h3 className="mt-1 font-cinzel text-xl font-bold text-ink sm:text-2xl">
                {t(
                  "Five Illustrated Relics & Three Signature Charms",
                  "五大配图器物与三件随身奇物"
                )}
              </h3>
            </div>
          </div>

          {/* Horizontal Selector Chips above showcase */}
          <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {majorArtifacts.map((art) => {
              const active = activeArtifact.id === art.id;
              return (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => setSelectedArtifactId(art.id)}
                  className={`flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition sm:text-sm ${
                    active
                      ? "border-talisman bg-talisman/15 font-semibold text-talisman"
                      : "border-line/12 bg-surface text-ink-secondary hover:border-talisman/45 hover:text-ink"
                  }`}
                >
                  <TalismanSealStamp char={art.sealChar} size="sm" />
                  <span>{lang === "zh" ? art.name.zh : art.name.en}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid items-stretch gap-6 lg:grid-cols-12">
            {/* Left Gallery Plate with Gold Corner Mounts */}
            <div className="surface-stage-dao flex flex-col items-center justify-between rounded-2xl p-5 text-center sm:p-6 lg:col-span-5">
              <div className="flex w-full items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                <span>{t("Relic Specimen", "器物标本图鉴")}</span>
                <TalismanSealStamp char={activeArtifact.sealChar} size="sm" />
              </div>

              <AnimatePresence mode="wait">
                <m.div
                  key={activeArtifact.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                  className="relative my-4 flex h-52 w-52 items-center justify-center overflow-hidden rounded-2xl border border-gold/25 bg-[#151013] shadow-lg sm:h-64 sm:w-64"
                >
                  {activeArtifact.imageSrc ? (
                    <DaoArtifactArt
                      id={activeArtifact.id}
                      lang={lang}
                      className="h-full w-full border-0 shadow-none"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 px-4 text-center">
                      <TalismanSealStamp
                        char={activeArtifact.sealChar}
                        size="lg"
                      />
                      <span className="font-cinzel text-base font-bold text-[#F5EDE9]">
                        {lang === "zh"
                          ? activeArtifact.name.zh
                          : activeArtifact.name.en}
                      </span>
                    </div>
                  )}
                  <span aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l border-t border-gold/55" />
                  <span aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3 w-3 border-r border-t border-gold/55" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b border-l border-gold/55" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b border-r border-gold/55" />
                </m.div>
              </AnimatePresence>

              <div className="w-full rounded-xl border border-talisman/20 bg-canvas/75 px-4 py-3 text-left">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-talisman">
                  {t("Material & Craft", "材质与形制")}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  {lang === "zh"
                    ? activeArtifact.appearance.zh
                    : activeArtifact.appearance.en}
                </p>
              </div>
            </div>

            {/* Right Detail Card */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-7">
              <AnimatePresence mode="wait">
                <m.div
                  key={activeArtifact.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                  className="surface-plate-talisman flex-1 rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-cinzel text-2xl font-bold text-ink">
                      {lang === "zh"
                        ? activeArtifact.name.zh
                        : activeArtifact.name.en}
                    </h4>
                    <TalismanSealStamp
                      char={activeArtifact.sealChar}
                      size="md"
                    />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ink sm:text-[15px]">
                    {lang === "zh"
                      ? activeArtifact.originAndFunction.zh
                      : activeArtifact.originAndFunction.en}
                  </p>

                  <div className="mt-5 rounded-xl border border-line/12 bg-stage/70 p-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-talisman">
                      {t("Defining Scene", "名场面档案")}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {lang === "zh"
                        ? activeArtifact.iconicScene.zh
                        : activeArtifact.iconicScene.en}
                    </p>
                  </div>
                </m.div>
              </AnimatePresence>

              {/* Three Minor Charms */}
              <div className="grid gap-3 sm:grid-cols-3">
                {minorArtifacts.map((art) => {
                  const selected = activeArtifact.id === art.id;
                  return (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => setSelectedArtifactId(art.id)}
                      className={`rounded-2xl border p-4 text-left transition ${
                        selected
                          ? "border-talisman/55 bg-talisman/12"
                          : "border-line/12 bg-surface hover:border-talisman/35"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-cinzel text-sm font-bold text-ink">
                          {lang === "zh" ? art.name.zh : art.name.en}
                        </span>
                        <TalismanSealStamp char={art.sealChar} size="sm" />
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                        {lang === "zh"
                          ? art.originAndFunction.zh
                          : art.originAndFunction.en}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
