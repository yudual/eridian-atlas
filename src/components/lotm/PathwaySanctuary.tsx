"use client";

import React, { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { PATHWAYS, SEFIROT, SequenceTier } from "@/data/lotm";
import { AnalogyCard } from "@/components/AnalogyCard";
import { ExhibitionSectionHeader } from "@/components/exhibition/ExhibitionSectionHeader";
import { EASE_EDITORIAL, Reveal, SPRING_SNAPPY } from "@/components/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { useFocusTarget } from "@/lib/focusBus";
import {
  LOTM_CHARACTERS_ZH,
  LOTM_PATHWAYS_ZH,
  LOTM_SEFIROT_ZH,
  SEFIRAH_GROUP_ZH,
  TIER_ZH,
} from "@/data/zh-lore";

type TierFilter = "all" | "mortal" | "high" | "god";

const TIER_STYLES: Record<SequenceTier, string> = {
  Low: "border-slate-500/35 bg-slate-500/10 text-slate-700 dark:text-slate-200",
  Mid: "border-sky-600/35 bg-sky-500/10 text-sky-800 dark:text-sky-200",
  Demigod: "border-purple-600/35 bg-purple-500/10 text-purple-800 dark:text-purple-200",
  Angel: "border-gold/45 bg-gold/12 text-gold",
  "True God": "border-amber-600/45 bg-amber-500/15 text-amber-900 dark:text-amber-200",
};

const SEFIRAH_GROUPS = [
  { id: "sefirah-castle", label: "Sefirah Castle", span: 3, leadId: "fool" },
  { id: "chaos-sea", label: "Chaos Sea", span: 5, leadId: "visionary" },
  { id: "eternal-darkness", label: "Eternal Darkness", span: 3, leadId: "darkness" },
  { id: "city-of-calamity", label: "Calamity", span: 2, leadId: "demoness" },
  { id: "knowledge-moor", label: "Knowledge", span: 2, leadId: "hermit" },
  { id: "key-of-light", label: "Key", span: 1, leadId: "wheel-of-fortune" },
  { id: "brood-hive", label: "Brood", span: 2, leadId: "mother" },
  { id: "tenebrous-world", label: "Tenebrous", span: 2, leadId: "abyss" },
  { id: "nation-of-disorder", label: "Disorder", span: 2, leadId: "black-emperor" },
];

export function PathwaySanctuary() {
  const { lang, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>("fool");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [compareMode, setCompareMode] = useState<boolean>(false);
  const [compareId, setCompareId] = useState<string>("error");
  const [activeSeq, setActiveSeq] = useState<number>(9);
  const [tierFilter, setTierFilter] = useState<TierFilter>("all");
  const [mobileStageView, setMobileStageView] = useState<"selector" | "panorama">("selector");

  const handleFocus = useCallback((id: string, subId?: string) => {
    if (PATHWAYS.some((p) => p.id === id)) {
      setCompareMode(false);
      setSelectedId(id);
      if (subId !== undefined) {
        const parsed = Number(subId);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 9) {
          setActiveSeq(parsed);
          setTierFilter("all");
        }
      }
    }
  }, []);

  useFocusTarget("pathway", handleFocus);

  const selectedPathway = useMemo(
    () => PATHWAYS.find((p) => p.id === selectedId) ?? PATHWAYS[0],
    [selectedId]
  );

  const hoveredPathway = useMemo(
    () => (hoveredId ? PATHWAYS.find((p) => p.id === hoveredId) ?? null : null),
    [hoveredId]
  );

  const comparePathway = useMemo(
    () => PATHWAYS.find((p) => p.id === compareId) ?? PATHWAYS[1],
    [compareId]
  );

  const selectedSefirah = useMemo(
    () => SEFIROT.find((s) => s.id === selectedPathway.sefirahId) ?? SEFIROT[0],
    [selectedPathway]
  );

  const displayNameplate = hoveredPathway ?? selectedPathway;
  const displayNameplateSefirah =
    SEFIROT.find((s) => s.id === displayNameplate.sefirahId) ?? SEFIROT[0];

  const neighborIds = selectedSefirah.pathwayIds;
  const isCompatibleSwitch =
    compareMode &&
    comparePathway.id !== selectedPathway.id &&
    comparePathway.sefirahId === selectedPathway.sefirahId;

  const isIncompatibleSwitch =
    compareMode &&
    comparePathway.id !== selectedPathway.id &&
    comparePathway.sefirahId !== selectedPathway.sefirahId;

  const handleSegmentClick = (pathwayId: string, seqNum: number) => {
    if (compareMode) {
      if (pathwayId !== selectedId) {
        setCompareId(pathwayId);
      }
      return;
    }
    setSelectedId(pathwayId);
    setActiveSeq(seqNum);
    setTierFilter("all");
  };

  const filteredSequences = useMemo(() => {
    return selectedPathway.sequences.filter((s) => {
      if (tierFilter === "mortal") return s.seq >= 5;
      if (tierFilter === "high") return s.seq >= 1 && s.seq <= 4;
      if (tierFilter === "god") return s.seq === 0;
      return true;
    });
  }, [selectedPathway, tierFilter]);

  const getPillarCenterX = (index: number) => 28 + index * 49.7;
  const getPillarArcOffsetY = (index: number) => {
    const norm = (index - 10.5) / 10.5;
    return Math.round(norm * norm * 26);
  };

  const analogyProps = useMemo(() => {
    const selZh = LOTM_PATHWAYS_ZH[selectedPathway.id]?.name ?? selectedPathway.zhName;
    const cmpZh = LOTM_PATHWAYS_ZH[comparePathway.id]?.name ?? comparePathway.zhName;
    const sefZh = LOTM_SEFIROT_ZH[selectedSefirah.id]?.name ?? selectedSefirah.zhName;

    if (isCompatibleSwitch) {
      return {
        label: t("Pathway Switch Simulation", "相邻途径转职模拟"),
        headline: t(
          "Neighboring Pathways ≈ Switching Majors Within One College",
          "相邻途径互换 ≈ 同一学院内部转专业"
        ),
        subtext: t(
          `${selectedPathway.name} ↔ ${comparePathway.name} share ${selectedSefirah.name}. Safe switch opens at Sequence 4 (Demigod) or Sequence 2 (Angel).`,
          `${selZh}与${cmpZh}同属“${sefZh}”源质组，可在序列 4（半神）或序列 2（天使）阶段安全互换途径。`
        ),
      };
    }
    if (isIncompatibleSwitch) {
      return {
        label: t("Pathway Switch Warning", "非相邻转职警告"),
        headline: t(
          "Non-Neighboring Switch ≈ Jumping Colleges With Zero Credits",
          "跨源质换途 ≈ 零学分强行跨院转专业，必疯无疑"
        ),
        subtext: t(
          `${selectedPathway.name} and ${comparePathway.name} belong to different Sefirot. Mixing across colleges triggers instant madness.`,
          `${selZh}与${cmpZh}分属不同源质，强行混合服用会引发特性剧烈冲突，当场失控变成怪物。`
        ),
      };
    }
    return {
      label: t("Think of It As", "通俗类比"),
      headline: t(
        "22 Pathways ≈ 22 Majors Grouped Into 9 Colleges",
        "22 条非凡途径 ≈ 分属 9 所学院的 22 个专业"
      ),
      subtext: t(
        "Click any segment on a pillar (bottom = Seq 9, top = Seq 0) to inspect that Sequence, or test switching pathways.",
        "选择任意途径与序列（从序列 9 凡人到序列 0 真神），或点击“测试途径互换”体验相邻规则。"
      ),
    };
  }, [
    isCompatibleSwitch,
    isIncompatibleSwitch,
    selectedPathway,
    comparePathway,
    selectedSefirah,
    t,
  ]);

  return (
    <section
      id="pathways"
      className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ExhibitionSectionHeader
          theme="gold"
          eyebrow={{
            en: "02A · The Beyonder System",
            zh: "02A · 非凡途径体系",
          }}
          title={{
            en: "The 22 Luminous Pathways",
            zh: "二十二条神之途径全图谱",
          }}
          description={{
            en: "22 Pathways grouped under 9 Sefirot. Click any pillar segment (bottom = Seq 9, top = Seq 0) or test safe pathway switching.",
            zh: "22 条途径分属 9 大源质（底部序列 9 → 顶部序列 0）。点击任意光柱切片查看详情，或测试高序列相邻互换规则。",
          }}
          rightSlot={
            <div className="flex flex-wrap items-center gap-3">
              {!compareMode && (
                <span className="rounded-xl border border-line/12 bg-surface px-3.5 py-2 text-xs font-medium text-ink-secondary">
                  {t("22 Majors · 9 Colleges", "22 专业 · 9 所学院")}
                </span>
              )}
              <button
                type="button"
                onClick={() => setCompareMode((v) => !v)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition ${
                  compareMode
                    ? "border-gold bg-gold/15 text-ink"
                    : "border-line/15 bg-surface text-ink-secondary hover:border-gold/50 hover:text-ink"
                }`}
              >
                <ArrowLeftRight className="h-4 w-4 text-gold" />
                {compareMode
                  ? t("Exit Switch Test", "退出转职测试")
                  : t("Test Pathway Switch", "测试途径互换")}
              </button>
            </div>
          }
        />

        {compareMode && (
          <div className="mt-5 grid items-center gap-4 lg:grid-cols-12">
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-line/15 bg-surface px-4 py-3 text-xs font-medium lg:col-span-5">
              <span className="font-semibold text-gold">
                {lang === "zh" ? selectedPathway.zhName : selectedPathway.name}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-ink-muted" />
              <span className="text-ink">
                {comparePathway.id === selectedPathway.id
                  ? t("Pick 2nd pillar below", "请在下方点击第 2 条途径")
                  : lang === "zh"
                  ? comparePathway.zhName
                  : comparePathway.name}
              </span>
              {isCompatibleSwitch && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" /> {t("Compatible", "相邻可换")}
                </span>
              )}
              {isIncompatibleSwitch && (
                <span className="inline-flex items-center gap-1 rounded-full bg-cinnabar/15 px-2.5 py-0.5 text-xs font-semibold text-cinnabar">
                  <AlertTriangle className="h-3.5 w-3.5" /> {t("Madness", "跨组必疯")}
                </span>
              )}
            </div>
            <div className="lg:col-span-7">
              <AnalogyCard
                label={analogyProps.label}
                headline={analogyProps.headline}
                subtext={analogyProps.subtext}
              />
            </div>
          </div>
        )}

        {/* 22-Pillar Interactive Stage */}
        <div className="surface-stage relative mt-8 overflow-hidden rounded-2xl p-4 sm:mt-10 sm:p-7">
          {/* Full Bilingual Floating Nameplate Bar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line/12 bg-surface px-4 py-3 shadow-sm">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="h-3 w-3 shrink-0 rounded-full border border-line/20"
                style={{ backgroundColor: displayNameplate.color }}
              />
              <span className="font-cinzel text-base font-bold text-ink">
                {lang === "zh" ? displayNameplate.zhName : displayNameplate.name}
              </span>
              <span className="hidden text-sm text-ink-muted sm:inline">
                ·{" "}
                {lang === "zh"
                  ? LOTM_PATHWAYS_ZH[displayNameplate.id]?.archetype ?? displayNameplate.archetype
                  : displayNameplate.archetype}
              </span>
            </div>
            <div className="text-xs font-medium text-ink-muted">
              {t("College", "所属源质")}:{" "}
              <span className="font-semibold text-gold">
                {lang === "zh"
                  ? displayNameplateSefirah.zhName
                  : displayNameplateSefirah.name}
              </span>{" "}
              · {t("Seq", "序列")} {activeSeq}
            </div>
          </div>

          {/* Mobile Mode Toggle: Touch Selector vs 22-Pillar Panorama */}
          <div className="relative z-10 mb-4 flex items-center justify-between gap-2 md:hidden">
            <div className="inline-flex w-full rounded-xl border border-line/12 bg-surface p-1">
              <button
                type="button"
                onClick={() => setMobileStageView("selector")}
                className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  mobileStageView === "selector"
                    ? "bg-gold/15 text-ink"
                    : "text-ink-muted"
                }`}
              >
                {t("Touch Selector", "触控选择器")}
              </button>
              <button
                type="button"
                onClick={() => setMobileStageView("panorama")}
                className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  mobileStageView === "panorama"
                    ? "bg-gold/15 text-ink"
                    : "text-ink-muted"
                }`}
              >
                {t("22-Pillar Panorama ↔", "22光柱全景 ↔")}
              </button>
            </div>
          </div>

          {/* Mobile Touch-First Pathway & Sequence Picker */}
          {mobileStageView === "selector" && (
            <div className="relative z-10 space-y-4 md:hidden">
              {/* 9 Colleges Strip */}
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {t("1. Sefirot Colleges (9)", "1. 九大源质分组")}
                </div>
                <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
                  {SEFIRAH_GROUPS.map((grp) => {
                    const isGrpActive = selectedSefirah.id === grp.id;
                    return (
                      <button
                        key={grp.id}
                        type="button"
                        onClick={() => {
                          if (compareMode) {
                            if (grp.leadId !== selectedId) setCompareId(grp.leadId);
                          } else {
                            setSelectedId(grp.leadId);
                            setActiveSeq(9);
                          }
                        }}
                        className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                          isGrpActive
                            ? "border-gold bg-gold/15 text-ink font-semibold"
                            : "border-line/12 bg-surface text-ink-secondary"
                        }`}
                      >
                        {lang === "zh" ? SEFIRAH_GROUP_ZH[grp.id] ?? grp.label : grp.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 22 Pathways 2-Row Swipeable Grid */}
              <div>
                <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  <span>
                    {compareMode
                      ? t("Pick 2nd Pathway", "选择第 2 条对照途径")
                      : t("2. 22 Pathways (Swipe ↔)", "2. 22 条途径（左右滑动 ↔）")}
                  </span>
                  <span className="text-gold">
                    #{String(selectedPathway.pillarIndex + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="no-scrollbar grid grid-flow-col grid-rows-2 gap-2 overflow-x-auto pb-1">
                  {PATHWAYS.map((pathway, idx) => {
                    const isSelected = pathway.id === selectedId;
                    const isCompare = compareMode && pathway.id === compareId;
                    const isNeighbor = neighborIds.includes(pathway.id);
                    return (
                      <button
                        key={pathway.id}
                        type="button"
                        onClick={() => handleSegmentClick(pathway.id, activeSeq)}
                        className={`flex w-[156px] items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition ${
                          isSelected
                            ? "border-gold bg-gold/15 text-ink shadow-sm"
                            : isCompare
                            ? isCompatibleSwitch
                              ? "border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200"
                              : "border-cinnabar bg-cinnabar/15 text-cinnabar"
                            : isNeighbor && !compareMode
                            ? "border-line/25 bg-surface text-ink"
                            : "border-line/10 bg-surface/80 text-ink-secondary"
                        }`}
                      >
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full border border-line/15"
                          style={{ backgroundColor: pathway.color }}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[13px] font-semibold leading-tight text-ink">
                            {String(idx + 1).padStart(2, "0")} ·{" "}
                            {lang === "zh"
                              ? LOTM_PATHWAYS_ZH[pathway.id]?.name ?? pathway.zhName
                              : pathway.name}
                          </div>
                          <div className="truncate text-xs text-ink-muted">
                            {lang === "zh"
                              ? LOTM_PATHWAYS_ZH[pathway.id]?.archetype ??
                                pathway.archetype
                              : pathway.archetype}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 10-Rung Tappable Sequence Pad */}
              <div>
                <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  <span>{t("3. Select Sequence", "3. 点击选择序列")}</span>
                  <span className="text-gold">
                    {t("Seq 9 → Seq 0", "序列 9 → 序列 0")}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {selectedPathway.sequences.map((s) => {
                    const active = s.seq === activeSeq;
                    return (
                      <button
                        key={s.seq}
                        type="button"
                        onClick={() => {
                          setActiveSeq(s.seq);
                          setTierFilter("all");
                        }}
                        className={`flex flex-col items-center justify-center rounded-xl border py-2.5 text-center transition active:scale-95 ${
                          active
                            ? "border-gold bg-gold/18 text-ink font-semibold shadow-sm"
                            : "border-line/12 bg-surface text-ink-secondary"
                        }`}
                      >
                        <span
                          className="mb-1.5 h-1.5 w-7 rounded-full border border-line/10"
                          style={{
                            backgroundColor: active ? "rgb(var(--rgb-gold))" : selectedPathway.color,
                            opacity: active ? 1 : s.seq <= 4 ? 0.85 : 0.55,
                          }}
                        />
                        <span className="font-mono text-xs font-bold">
                          {lang === "zh" ? `序${s.seq}` : `S${s.seq}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Panorama Light-Pillar Theater (mounted on crisp observatory slate for optical luminous pillars) */}
          <div
            className={`overflow-x-auto rounded-2xl border border-line/15 bg-[#171C28] p-4 text-[#F5F0E8] dark:bg-[#101218] sm:p-6 ${
              mobileStageView === "panorama" ? "block" : "hidden md:block"
            }`}
          >
            <div className="relative mx-auto min-w-[780px] max-w-[1100px] pt-6">
              <svg
                viewBox="0 0 1100 280"
                className="pointer-events-none absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
              >
                <defs>
                  <filter id="arcGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {!compareMode &&
                  neighborIds.map((nId) => {
                    if (nId === selectedPathway.id) return null;
                    const target = PATHWAYS.find((p) => p.id === nId);
                    if (!target) return null;
                    const x1 = getPillarCenterX(selectedPathway.pillarIndex);
                    const y1 = 92 + getPillarArcOffsetY(selectedPathway.pillarIndex);
                    const x2 = getPillarCenterX(target.pillarIndex);
                    const y2 = 92 + getPillarArcOffsetY(target.pillarIndex);
                    const cx = (x1 + x2) / 2;
                    const cy = Math.min(y1, y2) - 54;
                    return (
                      <path
                        key={nId}
                        d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
                        fill="none"
                        stroke={selectedPathway.color}
                        strokeWidth="2.2"
                        strokeOpacity="0.8"
                        filter="url(#arcGlow)"
                      />
                    );
                  })}

                {compareMode &&
                  comparePathway.id !== selectedPathway.id && (() => {
                    const x1 = getPillarCenterX(selectedPathway.pillarIndex);
                    const y1 = 84 + getPillarArcOffsetY(selectedPathway.pillarIndex);
                    const x2 = getPillarCenterX(comparePathway.pillarIndex);
                    const y2 = 84 + getPillarArcOffsetY(comparePathway.pillarIndex);
                    const cx = (x1 + x2) / 2;
                    const cy = Math.min(y1, y2) - 70;
                    return (
                      <path
                        d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
                        fill="none"
                        stroke={isCompatibleSwitch ? "#E8C476" : "#E85D5D"}
                        strokeWidth="2.8"
                        strokeDasharray={isCompatibleSwitch ? undefined : "7 6"}
                        className={isCompatibleSwitch ? "" : "animate-dash-flow"}
                        filter="url(#arcGlow)"
                      />
                    );
                  })()}
              </svg>

              {/* 22 Pillars */}
              <div
                className="relative z-10 grid gap-1 sm:gap-1.5"
                style={{ gridTemplateColumns: "repeat(22, minmax(0, 1fr))" }}
              >
                {PATHWAYS.map((pathway, idx) => {
                  const isSelected = pathway.id === selectedId;
                  const isCompare = compareMode && pathway.id === compareId;
                  const isNeighbor = neighborIds.includes(pathway.id);
                  const arcDrop = getPillarArcOffsetY(idx);
                  const highlighted =
                    isSelected || isCompare || (!compareMode && isNeighbor);

                  return (
                    <div
                      key={pathway.id}
                      onMouseEnter={() => setHoveredId(pathway.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      style={{ marginTop: `${arcDrop}px` }}
                      className={`group relative flex flex-col items-center transition-all duration-300 ${
                        isSelected
                          ? "-translate-y-2 scale-[1.03]"
                          : isCompare
                          ? "-translate-y-1.5"
                          : highlighted
                          ? "opacity-95"
                          : "opacity-55 hover:opacity-95"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleSegmentClick(pathway.id, 9)}
                        title={lang === "zh" ? pathway.zhName : pathway.name}
                        className={`mb-2 rounded-md border px-1.5 py-1 font-mono text-xs leading-none transition-all ${
                          isSelected
                            ? "border-[#E8C476] bg-[#141722] text-[#F6DDA0]"
                            : isCompare
                            ? isCompatibleSwitch
                              ? "border-emerald-400 bg-emerald-950/80 text-emerald-200"
                              : "border-[#E85D5D] bg-[#3A1717] text-red-200"
                            : isNeighbor
                            ? "border-white/25 bg-[#12141E] text-[#E9E4D8]"
                            : "border-transparent bg-transparent text-[#A0A8BD] group-hover:border-white/20 group-hover:bg-[#11131D] group-hover:text-white"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </button>

                      <div
                        className="relative flex w-full max-w-[30px] flex-col gap-[2px] rounded-t-sm p-[2px] transition-all duration-300"
                        style={{
                          boxShadow: isSelected
                            ? `0 0 24px ${pathway.color}66`
                            : highlighted
                            ? `0 0 12px ${pathway.color}33`
                            : "none",
                        }}
                      >
                        {Array.from({ length: 10 }, (_, segIdx) => {
                          const seqNum = segIdx;
                          const isTopHalf = seqNum <= 4;
                          const isActiveSeq = isSelected && activeSeq === seqNum;
                          return (
                            <button
                              key={seqNum}
                              type="button"
                              aria-label={
                                lang === "zh"
                                  ? `${pathway.zhName} 序列 ${seqNum}`
                                  : `${pathway.name} Sequence ${seqNum}`
                              }
                              title={
                                lang === "zh"
                                  ? `${pathway.zhName} · 序列 ${seqNum}`
                                  : `${pathway.name} · Seq ${seqNum}`
                              }
                              onClick={() => handleSegmentClick(pathway.id, seqNum)}
                              className={`h-3.5 w-full rounded-[2px] transition-all duration-200 hover:brightness-125 sm:h-4 ${
                                isActiveSeq ? "ring-1 ring-white scale-x-110" : ""
                              }`}
                              style={{
                                backgroundColor: isActiveSeq ? "#FFFFFF" : pathway.color,
                                opacity: isActiveSeq
                                  ? 1
                                  : isSelected
                                  ? isTopHalf
                                    ? 0.94
                                    : 0.72
                                  : highlighted
                                  ? isTopHalf
                                    ? 0.75
                                    : 0.45
                                  : 0.4,
                              }}
                            />
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 9 Sefirot Grouping Base Rail */}
              <div
                className="mt-3.5 grid gap-1 sm:gap-1.5"
                style={{ gridTemplateColumns: "repeat(22, minmax(0, 1fr))" }}
              >
                {SEFIRAH_GROUPS.map((grp) => {
                  const isGrpActive = selectedSefirah.id === grp.id;
                  return (
                    <button
                      key={grp.id}
                      type="button"
                      onClick={() => {
                        if (compareMode) {
                          if (grp.leadId !== selectedId) setCompareId(grp.leadId);
                        } else {
                          setSelectedId(grp.leadId);
                          setActiveSeq(9);
                        }
                      }}
                      style={{ gridColumn: `span ${grp.span} / span ${grp.span}` }}
                      className={`rounded-b-lg border-t-2 px-0.5 py-2 text-center font-medium transition ${
                        grp.span === 1 ? "text-[11px]" : "truncate px-1.5 text-xs"
                      } ${
                        isGrpActive
                          ? "border-[#E8C476] bg-[#E8C476]/15 text-[#F6DDA0]"
                          : "border-white/20 bg-white/[0.04] text-[#9EA7BC] hover:border-white/40 hover:text-white"
                      }`}
                      title={
                        lang === "zh"
                          ? `选择${grp.id === "key-of-light" ? "光之钥" : SEFIRAH_GROUP_ZH[grp.id] ?? grp.label}组`
                          : `Select ${grp.label} College`
                      }
                    >
                      {lang === "zh"
                        ? SEFIRAH_GROUP_ZH[grp.id] ?? grp.label
                        : grp.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Neighbor Pills under the stage */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line/12 pt-4 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold uppercase tracking-wider text-ink-muted">
                {lang === "zh"
                  ? `${selectedSefirah.zhName} 源质同组:`
                  : `${selectedSefirah.name} College:`}
              </span>
              {neighborIds.map((nid) => {
                const p = PATHWAYS.find((item) => item.id === nid);
                if (!p) return null;
                const isSelected = p.id === selectedId;
                const isComp = compareMode && p.id === compareId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleSegmentClick(p.id, 9)}
                    className={`rounded-full border px-3.5 py-1 text-xs font-medium transition ${
                      isSelected
                        ? "border-gold bg-gold/15 text-ink font-semibold"
                        : isComp
                        ? "border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200"
                        : "border-line/12 bg-surface text-ink-secondary hover:border-line/30 hover:text-ink"
                    }`}
                  >
                    {lang === "zh" ? p.zhName : p.name}
                  </button>
                );
              })}
            </div>
            <span className="hidden text-xs text-ink-muted md:inline">
              {t(
                "Tip: Click top segments for Seq 0–4, bottom for Seq 5–9",
                "提示：光柱顶端为序列 0–4，底端为序列 5–9"
              )}
            </span>
          </div>
        </div>

        {/* 10-Sequence Ladder Inspector */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Pathway Dossier Summary */}
          <div className="surface-plate-gold flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-block h-3 w-3 rounded-full border border-line/20"
                  style={{ backgroundColor: selectedPathway.color }}
                />
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {lang === "zh"
                    ? LOTM_PATHWAYS_ZH[selectedPathway.id]?.archetype ?? selectedPathway.archetype
                    : selectedPathway.archetype}
                </span>
              </div>

              <h3 className="mt-3 font-cinzel text-2xl font-bold text-ink">
                {lang === "zh"
                  ? `${LOTM_PATHWAYS_ZH[selectedPathway.id]?.name ?? selectedPathway.zhName}途径`
                  : `${selectedPathway.name} Pathway`}
              </h3>
              <p className="mt-1 text-xs font-medium text-gold">
                {lang === "zh"
                  ? `所属源质：${LOTM_SEFIROT_ZH[selectedSefirah.id]?.name ?? selectedSefirah.zhName}`
                  : `Sefirah: ${selectedSefirah.name}`}
              </p>

              <p className="mt-3.5 text-[15px] leading-relaxed text-ink-secondary">
                {lang === "zh"
                  ? `${LOTM_PATHWAYS_ZH[selectedPathway.id]?.shortRole ?? selectedPathway.shortRole}。`
                  : `${selectedPathway.shortRole}.`}
              </p>

              {/* Quick Seq Stepper on mobile/tablet */}
              <div className="mt-4 flex flex-wrap gap-1.5 lg:hidden">
                {selectedPathway.sequences.map((s) => (
                  <button
                    key={s.seq}
                    type="button"
                    onClick={() => setActiveSeq(s.seq)}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-medium transition ${
                      s.seq === activeSeq
                        ? "border-gold bg-gold/18 text-ink font-semibold"
                        : "border-line/12 bg-stage/60 text-ink-secondary"
                    }`}
                  >
                    <span className="font-mono text-xs font-medium">
                      {lang === "zh" ? `序${s.seq}` : `S${s.seq}`}
                    </span>
                  </button>
                ))}
              </div>

              {(() => {
                const seqObj =
                  selectedPathway.sequences.find((s) => s.seq === activeSeq) ??
                  selectedPathway.sequences[0];
                const pwZh = LOTM_PATHWAYS_ZH[selectedPathway.id];
                const zhPower = pwZh?.powers[seqObj.seq];
                const zhTip = pwZh?.actingTips?.[seqObj.seq];
                return (
                  <div className="mt-6">
                    <AnimatePresence mode="wait">
                      <m.div
                        key={`${selectedPathway.id}-${seqObj.seq}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                        className="rounded-xl border border-gold/25 bg-stage/65 p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                            {t(`Sequence ${seqObj.seq}`, `序列 ${seqObj.seq}`)}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                              TIER_STYLES[seqObj.tier]
                            }`}
                          >
                            {lang === "zh" ? TIER_ZH[seqObj.tier] : seqObj.tier}
                          </span>
                        </div>
                        <div className="mt-2 font-cormorant text-2xl font-bold text-ink">
                          {lang === "zh" ? seqObj.zhName : seqObj.name}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                          {lang === "zh" && zhPower ? zhPower : seqObj.power}
                        </p>
                        {seqObj.actingTip && (
                          <div className="mt-3 rounded-lg border border-gold/25 bg-gold/10 px-3 py-2.5 text-[13.5px] leading-relaxed text-ink">
                            <Sparkles className="mr-1.5 inline h-3.5 w-3.5 text-gold" />
                            <span className="font-semibold text-gold">
                              {t("Acting Rule:", "扮演法则：")}{" "}
                            </span>
                            {lang === "zh" && zhTip ? zhTip : seqObj.actingTip}
                          </div>
                        )}
                        <div className="mt-3.5 border-t border-line/12 pt-3 text-sm text-ink-muted">
                          {t("Representative:", "代表人物：")}{" "}
                          <span className="font-semibold text-ink">
                            {lang === "zh"
                              ? LOTM_CHARACTERS_ZH[seqObj.notableCharacter] ??
                                seqObj.notableCharacter
                              : seqObj.notableCharacter}
                          </span>
                        </div>
                      </m.div>
                    </AnimatePresence>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Interactive 10-Rung Sequence Grid */}
          <div className="surface-plate rounded-2xl p-5 sm:p-6 lg:col-span-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                {t("Sequence Ladder", "十级序列阶梯")}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "all", label: t("All (10)", "全部 (10)") },
                    { id: "mortal", label: t("Low–Mid (9–5)", "中低序列 (9–5)") },
                    { id: "high", label: t("Demigod–Angel (4–1)", "半神与天使 (4–1)") },
                    { id: "god", label: t("True God (0)", "真神 (0)") },
                  ] as { id: TierFilter; label: string }[]
                ).map((tItem) => (
                  <button
                    key={tItem.id}
                    type="button"
                    onClick={() => setTierFilter(tItem.id)}
                    className={`relative rounded-full px-3.5 py-1 text-xs font-medium transition ${
                      tierFilter === tItem.id
                        ? "text-ink font-semibold"
                        : "border border-line/12 bg-stage/55 text-ink-secondary hover:border-line/25 hover:text-ink"
                    }`}
                  >
                    {tierFilter === tItem.id && (
                      <m.span
                        layoutId="seq-tier-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-full border border-gold bg-gold/15"
                      />
                    )}
                    <span className="relative z-10">{tItem.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {filteredSequences.map((seq) => {
                const active = seq.seq === activeSeq;
                const zhPower = LOTM_PATHWAYS_ZH[selectedPathway.id]?.powers[seq.seq];
                return (
                  <button
                    key={seq.seq}
                    type="button"
                    onClick={() => setActiveSeq(seq.seq)}
                    className={`flex flex-col justify-between rounded-xl px-4 py-3 text-left transition ${
                      active
                        ? "surface-plate-gold"
                        : "surface-plate hover:border-line/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-gold">
                        {lang === "zh"
                          ? `序列 ${seq.seq} · ${seq.zhName}`
                          : `SEQ ${seq.seq} · ${seq.name}`}
                      </span>
                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                          TIER_STYLES[seq.tier]
                        }`}
                      >
                        {lang === "zh" ? TIER_ZH[seq.tier] : seq.tier}
                      </span>
                    </div>
                    <p className="mt-1.5 line-clamp-1 text-xs text-ink-secondary">
                      {lang === "zh" && zhPower ? zhPower : seq.power}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Crawl-Friendly Complete 22 Pathways Quick Directory */}
        <div className="surface-plate mt-8 overflow-hidden rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/10 bg-stage/60 px-5 py-3.5">
            <div>
              <h3 className="font-cinzel text-base font-bold text-ink sm:text-lg">
                {t(
                  "Complete 22 Beyonder Pathways Directory (Grouped by 9 Sefirot)",
                  "22 条非凡途径速查总表（按九大源质分组）"
                )}
              </h3>
              <p className="mt-0.5 text-xs text-ink-muted">
                {t(
                  "Click any row to inspect its 10-sequence ladder above, or open its Sefirah dossier for full Sequence 9–0 tables.",
                  "点击任意行可在上方实验台联动查看，或点击右侧源质进入该组完整序列 9–0 独立档案。"
                )}
              </p>
            </div>
            <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 font-mono text-xs font-semibold text-gold">
              22 Pathways · 220 Sequences
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-line/12 bg-stage/35 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  <th className="px-4 py-2.5 sm:px-5">{t("Pathway", "途径")}</th>
                  <th className="px-4 py-2.5 sm:px-5">{t("Seq 9 Start", "序列 9 起点")}</th>
                  <th className="px-4 py-2.5 sm:px-5">{t("Seq 0 Pinnacle", "序列 0 真神")}</th>
                  <th className="px-4 py-2.5 sm:px-5">{t("Archetype & Role", "定位与核心特色")}</th>
                  <th className="px-4 py-2.5 sm:px-5">{t("Sefirah Dossier", "所属源质档案")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/10">
                {PATHWAYS.map((pw) => {
                  const seq9 = pw.sequences.find((s) => s.seq === 9);
                  const seq0 = pw.sequences.find((s) => s.seq === 0);
                  const sef = SEFIROT.find((s) => s.id === pw.sefirahId);
                  const pwZh = LOTM_PATHWAYS_ZH[pw.id];
                  const isActive = pw.id === selectedId;
                  return (
                    <tr
                      key={pw.id}
                      className={`transition hover:bg-stage/35 ${
                        isActive ? "bg-gold/5" : ""
                      }`}
                    >
                      <td className="px-4 py-2.5 sm:px-5 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleSegmentClick(pw.id, 9)}
                          className="inline-flex items-center gap-2 font-semibold text-ink hover:text-gold"
                        >
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: pw.color }}
                          />
                          <span>
                            {lang === "zh"
                              ? `${pwZh?.name ?? pw.zhName}`
                              : pw.name}
                          </span>
                        </button>
                      </td>
                      <td className="px-4 py-2.5 text-ink-secondary sm:px-5 whitespace-nowrap">
                        {seq9
                          ? lang === "zh"
                            ? seq9.zhName
                            : seq9.name
                          : "—"}
                      </td>
                      <td className="px-4 py-2.5 font-medium text-gold sm:px-5 whitespace-nowrap">
                        {seq0
                          ? lang === "zh"
                            ? seq0.zhName
                            : seq0.name
                          : "—"}
                      </td>
                      <td className="px-4 py-2.5 text-ink-secondary sm:px-5">
                        {lang === "zh"
                          ? pwZh?.shortRole ?? pw.shortRole
                          : pw.shortRole}
                      </td>
                      <td className="px-4 py-2.5 sm:px-5 whitespace-nowrap">
                        {sef ? (
                          <Link
                            href={`/novels/lord-of-the-mysteries/sefirot/${sef.id}`}
                            className="font-medium text-gold hover:underline"
                          >
                            {lang === "zh" ? sef.zhName : sef.name} →
                          </Link>
                        ) : null}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
