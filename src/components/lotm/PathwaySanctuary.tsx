"use client";

import React, { useCallback, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { PATHWAYS, SEFIROT, SequenceTier } from "@/data/lotm";
import { AnalogyCard } from "@/components/AnalogyCard";
import { SpoilerGate } from "@/components/SpoilerGate";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { useFocusTarget } from "@/lib/focusBus";
import {
  LOTM_PATHWAYS_ZH,
  LOTM_SEFIROT_ZH,
  SEFIRAH_GROUP_ZH,
  TIER_ZH,
} from "@/data/zh-lore";

type TierFilter = "all" | "mortal" | "high" | "god";

const TIER_STYLES: Record<SequenceTier, string> = {
  Low: "border-slate-500/40 bg-slate-800/40 text-slate-200",
  Mid: "border-sky-400/40 bg-sky-950/40 text-sky-200",
  Demigod: "border-purple-400/40 bg-purple-950/40 text-purple-200",
  Angel: "border-gold/50 bg-gold/15 text-gold-bright",
  "True God": "border-amber-300/80 bg-amber-500/20 text-amber-200",
};

// Sefirot column spans matching PATHWAYS array order (total = 22 columns)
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
  const { playTick, playChime } = useSound();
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
        playChime();
        setCompareId(pathwayId);
      }
      return;
    }
    playTick();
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
        label: t("PATHWAY SWITCH SIMULATION", "相邻途径转职模拟"),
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
        label: t("PATHWAY SWITCH WARNING", "非相邻转职警告"),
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
      label: t("THINK OF IT AS", "通俗类比"),
      headline: t(
        "22 Pathways ≈ 22 Majors Grouped Into 9 Colleges",
        "22 条非凡途径 ≈ 分属 9 所学院的 22 个专业"
      ),
      subtext: t(
        "Click any individual segment on a pillar (bottom = Seq 9, top = Seq 0) to inspect that exact Sequence.",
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
    <section id="pathways" className="relative bg-[#08090D] pb-14 sm:pb-24">
      <div className="hairline-divider mb-12 sm:mb-24" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header + Video-style Analogy Card */}
        <div className="grid items-start gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
              {t("02 · THE BEYONDER SYSTEM", "02 · 非凡途径体系")}
            </span>
            <h2 className="mt-2 font-cinzel text-2xl font-bold tracking-wide text-metallic-gold sm:text-4xl">
              {t("The 22 Luminous Pathways", "二十二条神之途径全图谱")}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A3A7B8] sm:text-base">
              {t(
                "Every road toward divinity climbs ten rungs—from mortal Sequence 9 up to Sequence 0 True God. Click any pillar segment to jump straight to that Sequence, or test switching pathways.",
                "每一条成神之路都要攀登十级阶梯——从凡人序列 9 一路晋升至序列 0 真神。点击任意途径与序列节点，或开启“测试途径互换”查看相邻途径规则。"
              )}
            </p>

            {/* Interactive Controls + Unified Dual-Slot Switch Bar */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  playTick();
                  setCompareMode((v) => !v);
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition ${
                  compareMode
                    ? "border-gold bg-gold/20 text-gold-bright shadow-[0_0_20px_rgba(232,196,118,0.25)]"
                    : "border-white/15 bg-white/[0.03] text-[#D5D1C8] hover:border-gold/50 hover:text-white"
                }`}
              >
                <ArrowLeftRight className="h-3.5 w-3.5" />
                {compareMode
                  ? t("Exit Switch Test", "退出转职测试")
                  : t("Test Pathway Switch", "测试途径互换")}
              </button>

              {compareMode && (
                <div className="flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-[#0D0F16] px-3.5 py-1.5 text-xs">
                  <span className="font-mono text-[11px] text-gold-bright">
                    {lang === "zh" ? selectedPathway.zhName : selectedPathway.name}
                  </span>
                  <ArrowRight className="h-3 w-3 text-[#8E93A4]" />
                  <span className="font-mono text-[11px] text-[#E9E4D8]">
                    {comparePathway.id === selectedPathway.id
                      ? t("Pick 2nd pillar", "请选择第 2 条途径")
                      : lang === "zh"
                      ? comparePathway.zhName
                      : comparePathway.name}
                  </span>
                  {isCompatibleSwitch && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-950/60 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" /> {t("COMPATIBLE", "相邻可换")}
                    </span>
                  )}
                  {isIncompatibleSwitch && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-crimson/30 px-2 py-0.5 font-mono text-[10px] text-red-200">
                      <AlertTriangle className="h-3 w-3" /> {t("MADNESS", "跨组必疯")}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <AnalogyCard
              label={analogyProps.label}
              headline={analogyProps.headline}
              subtext={analogyProps.subtext}
            />
          </div>
        </div>

        {/* Curved 22-Pillar Interactive Amphitheater */}
        <div className="surface-stage relative mt-8 overflow-hidden rounded-2xl p-3.5 sm:mt-10 sm:p-8">
          {/* Full Bilingual Floating Nameplate Bar (Zero truncation!) */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#07080D]/80 px-3 py-2 sm:px-4 sm:py-2.5">
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{
                  backgroundColor: displayNameplate.color,
                  boxShadow: `0 0 12px ${displayNameplate.color}`,
                }}
              />
              <span className="font-cinzel text-sm font-bold text-[#F7F3EA]">
                {lang === "zh" ? displayNameplate.zhName : displayNameplate.name}
              </span>
              <span className="font-mono text-xs text-gold/85">
                {lang === "zh" ? displayNameplate.name : displayNameplate.zhName}
              </span>
              <span className="hidden text-xs text-[#8E93A4] sm:inline">
                ·{" "}
                {lang === "zh"
                  ? LOTM_PATHWAYS_ZH[displayNameplate.id]?.archetype ?? displayNameplate.archetype
                  : displayNameplate.archetype}
              </span>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#9AA0B4]">
              {t("College", "所属源质")}:{" "}
              <span className="text-gold">
                {lang === "zh"
                  ? displayNameplateSefirah.zhName
                  : displayNameplateSefirah.name}
              </span>{" "}
              · {t("Seq", "序列")} {activeSeq}
            </div>
          </div>

          {/* Mobile Mode Toggle: Touch Selector vs 22-Pillar Panorama */}
          <div className="relative z-10 mb-3 flex items-center justify-between gap-2 md:hidden">
            <div className="inline-flex w-full rounded-xl border border-white/10 bg-black/40 p-1">
              <button
                type="button"
                onClick={() => {
                  playTick();
                  setMobileStageView("selector");
                }}
                className={`flex-1 rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition ${
                  mobileStageView === "selector"
                    ? "bg-gold/20 text-gold-bright"
                    : "text-[#8E93A4]"
                }`}
              >
                {t("Touch Selector", "触控选择器")}
              </button>
              <button
                type="button"
                onClick={() => {
                  playTick();
                  setMobileStageView("panorama");
                }}
                className={`flex-1 rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition ${
                  mobileStageView === "panorama"
                    ? "bg-gold/20 text-gold-bright"
                    : "text-[#8E93A4]"
                }`}
              >
                {t("22-Pillar Panorama ↔", "22光柱全景 ↔")}
              </button>
            </div>
          </div>

          {/* Mobile Touch-First Pathway & Sequence Picker */}
          {mobileStageView === "selector" && (
            <div className="relative z-10 space-y-3 md:hidden">
              {/* 9 Colleges Strip */}
              <div>
                <div className="mb-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#8E93A4]">
                  {t("1. Sefirot Colleges (9)", "1. 九大源质分组")}
                </div>
                <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
                  {SEFIRAH_GROUPS.map((grp) => {
                    const isGrpActive = selectedSefirah.id === grp.id;
                    return (
                      <button
                        key={grp.id}
                        type="button"
                        onClick={() => {
                          playChime();
                          if (compareMode) {
                            if (grp.leadId !== selectedId) setCompareId(grp.leadId);
                          } else {
                            setSelectedId(grp.leadId);
                            setActiveSeq(9);
                          }
                        }}
                        className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] transition ${
                          isGrpActive
                            ? "border-gold/70 bg-gold/15 text-gold-bright"
                            : "border-white/10 bg-white/[0.03] text-[#9AA0B4]"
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
                <div className="mb-1.5 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#8E93A4]">
                  <span>
                    {compareMode
                      ? t("Pick 2nd Pathway", "选择第 2 条对照途径")
                      : t("2. 22 Pathways (Swipe ↔)", "2. 22 条途径（左右滑动 ↔）")}
                  </span>
                  <span className="text-gold/80">
                    #{String(selectedPathway.pillarIndex + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="no-scrollbar grid grid-flow-col grid-rows-2 gap-1.5 overflow-x-auto pb-1">
                  {PATHWAYS.map((pathway, idx) => {
                    const isSelected = pathway.id === selectedId;
                    const isCompare = compareMode && pathway.id === compareId;
                    const isNeighbor = neighborIds.includes(pathway.id);
                    return (
                      <button
                        key={pathway.id}
                        type="button"
                        onClick={() => handleSegmentClick(pathway.id, activeSeq)}
                        className={`flex w-[142px] items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition ${
                          isSelected
                            ? "border-gold bg-gold/15 text-gold-bright shadow-[0_0_16px_rgba(232,196,118,0.2)]"
                            : isCompare
                            ? isCompatibleSwitch
                              ? "border-emerald-400 bg-emerald-950/70 text-emerald-200"
                              : "border-crimson-bright bg-crimson/35 text-red-200"
                            : isNeighbor && !compareMode
                            ? "border-white/25 bg-[#131622] text-[#F4F1EA]"
                            : "border-white/10 bg-[#0B0D14]/85 text-[#B8B4AA]"
                        }`}
                      >
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{
                            backgroundColor: pathway.color,
                            boxShadow: isSelected ? `0 0 10px ${pathway.color}` : "none",
                          }}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[11px] font-semibold leading-tight">
                            {String(idx + 1).padStart(2, "0")} ·{" "}
                            {lang === "zh"
                              ? LOTM_PATHWAYS_ZH[pathway.id]?.name ?? pathway.zhName
                              : pathway.name}
                          </div>
                          <div className="truncate font-mono text-[9px] text-[#8E93A4]">
                            {lang === "zh" ? pathway.name : pathway.zhName}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 10-Rung Tappable Sequence Pad (Seq 9 -> Seq 0) */}
              <div>
                <div className="mb-1.5 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#8E93A4]">
                  <span>{t("3. Select Sequence Rung", "3. 点击选择序列")}</span>
                  <span className="text-gold/80">
                    {t("Seq 9 (Base) → Seq 0 (God)", "序列 9 起点 → 序列 0 真神")}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {selectedPathway.sequences.map((s) => {
                    const active = s.seq === activeSeq;
                    return (
                      <button
                        key={s.seq}
                        type="button"
                        onClick={() => {
                          playTick();
                          setActiveSeq(s.seq);
                          setTierFilter("all");
                        }}
                        className={`flex flex-col items-center justify-center rounded-lg border py-2 text-center transition active:scale-95 ${
                          active
                            ? "border-gold bg-gold/20 text-gold-bright shadow-[0_0_16px_rgba(232,196,118,0.28)]"
                            : "border-white/10 bg-[#0B0D14]/85 text-[#C8C4BA]"
                        }`}
                      >
                        <span
                          className="mb-1 h-1.5 w-6 rounded-full"
                          style={{
                            backgroundColor: active ? "#FFFFFF" : selectedPathway.color,
                            opacity: active ? 1 : s.seq <= 4 ? 0.85 : 0.5,
                          }}
                        />
                        <span className="font-mono text-[10px] font-bold">
                          S{s.seq}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Drifting grey fog floor glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[radial-gradient(ellipse_at_bottom,rgba(232,196,118,0.12),transparent_70%)]"
          />

          <div
            className={`overflow-x-auto pb-2 ${
              mobileStageView === "panorama" ? "block" : "hidden md:block"
            }`}
          >
            <div className="relative mx-auto min-w-[780px] max-w-[1100px] pt-6">
              {/* SVG Energy Arc Overlay */}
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

              {/* 22 Luminous Pillars with Individual Segment Clicking */}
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
                          : "opacity-45 hover:opacity-90"
                      }`}
                    >
                      {/* Clean Index Plaque (no awkward word cutoffs) */}
                      <button
                        type="button"
                        onClick={() => handleSegmentClick(pathway.id, 9)}
                        title={`${pathway.name} (${pathway.zhName})`}
                        className={`mb-2 rounded-sm border px-1.5 py-0.5 font-mono text-[9px] leading-none transition-all ${
                          isSelected
                            ? "border-gold bg-[#141722] text-gold-bright shadow-[0_0_12px_rgba(232,196,118,0.35)]"
                            : isCompare
                            ? isCompatibleSwitch
                              ? "border-emerald-400 bg-emerald-950/80 text-emerald-200"
                              : "border-crimson-bright bg-crimson/40 text-red-200"
                            : isNeighbor
                            ? "border-white/25 bg-[#12141E] text-[#E9E4D8]"
                            : "border-transparent bg-transparent text-[#6E7387] group-hover:border-white/20 group-hover:bg-[#11131D] group-hover:text-[#F4F1EA]"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </button>

                      {/* 10 Individually Clickable Segments (Seq 0 top -> Seq 9 base) */}
                      <div
                        className="relative flex w-full max-w-[30px] flex-col gap-[2px] rounded-t-sm p-[2px] transition-all duration-300"
                        style={{
                          boxShadow: isSelected
                            ? `0 0 28px ${pathway.color}66`
                            : highlighted
                            ? `0 0 14px ${pathway.color}33`
                            : "none",
                        }}
                      >
                        {Array.from({ length: 10 }, (_, segIdx) => {
                          const seqNum = segIdx; // 0 at top -> 9 at bottom
                          const isTopHalf = seqNum <= 4;
                          const isActiveSeq = isSelected && activeSeq === seqNum;
                          return (
                            <button
                              key={seqNum}
                              type="button"
                              aria-label={`${pathway.name} Sequence ${seqNum}`}
                              title={`${pathway.name} · Seq ${seqNum}`}
                              onClick={() => handleSegmentClick(pathway.id, seqNum)}
                              className={`h-3.5 w-full rounded-[1px] transition-all duration-200 hover:brightness-125 sm:h-4 ${
                                isActiveSeq ? "ring-1 ring-white scale-x-110" : ""
                              }`}
                              style={{
                                backgroundColor: isActiveSeq
                                  ? "#FFFFFF"
                                  : pathway.color,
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
                                  : 0.35,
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
                className="mt-3 grid gap-1 sm:gap-1.5"
                style={{ gridTemplateColumns: "repeat(22, minmax(0, 1fr))" }}
              >
                {SEFIRAH_GROUPS.map((grp) => {
                  const isGrpActive = selectedSefirah.id === grp.id;
                  return (
                    <button
                      key={grp.id}
                      type="button"
                      onClick={() => {
                        playChime();
                        if (compareMode) {
                          if (grp.leadId !== selectedId) setCompareId(grp.leadId);
                        } else {
                          setSelectedId(grp.leadId);
                          setActiveSeq(9);
                        }
                      }}
                      style={{ gridColumn: `span ${grp.span} / span ${grp.span}` }}
                      className={`truncate rounded-b-md border-t-2 px-1 py-1.5 text-center font-mono text-[9px] transition ${
                        isGrpActive
                          ? "border-gold bg-gold/10 text-gold-bright"
                          : "border-white/15 bg-white/[0.02] text-[#7D8296] hover:border-white/35 hover:text-[#D5D1C8]"
                      }`}
                      title={`Select ${grp.label} College`}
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
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E93A4]">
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
                    className={`rounded-full border px-3 py-1 text-xs transition ${
                      isSelected
                        ? "border-gold bg-gold/15 text-gold-bright"
                        : isComp
                        ? "border-emerald-400 bg-emerald-950/60 text-emerald-200"
                        : "border-white/10 bg-white/[0.03] text-[#C8C4BA] hover:border-white/30"
                    }`}
                  >
                    {lang === "zh" ? p.zhName : `${p.name} (${p.zhName})`}
                  </button>
                );
              })}
            </div>
            <span className="hidden font-mono text-[11px] text-[#7D8296] md:inline">
              {t(
                "Tip: Click top segments for Seq 0–4, bottom for Seq 5–9",
                "提示：光柱顶端为序列 0–4，底端为序列 5–9"
              )}
            </span>
          </div>
        </div>

        {/* 10-Sequence Ladder Inspector */}
        <div className="mt-6 grid gap-5 sm:mt-8 sm:gap-6 lg:grid-cols-12">
          {/* Pathway Dossier Summary */}
          <div className="surface-plate-gold flex flex-col justify-between rounded-2xl p-4 sm:p-6 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor: selectedPathway.color,
                    boxShadow: `0 0 12px ${selectedPathway.color}`,
                  }}
                />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E93A4]">
                  {lang === "zh"
                    ? LOTM_PATHWAYS_ZH[selectedPathway.id]?.archetype ?? selectedPathway.archetype
                    : selectedPathway.archetype}
                </span>
              </div>

              <h3 className="mt-3 font-cinzel text-2xl font-bold text-[#F7F3EA]">
                {lang === "zh"
                  ? selectedPathway.zhName
                  : `${selectedPathway.name} Pathway`}
              </h3>
              <p className="font-mono text-xs text-gold/80">
                {lang === "zh"
                  ? `${selectedPathway.name} · 源质：${selectedSefirah.zhName}`
                  : `${selectedPathway.zhName} · Sefirah: ${selectedSefirah.name}`}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#B6BAC9] sm:mt-4">
                {lang === "zh"
                  ? `${LOTM_PATHWAYS_ZH[selectedPathway.id]?.shortRole ?? selectedPathway.shortRole}。`
                  : `${selectedPathway.shortRole}.`}
              </p>

              {/* Quick Seq Stepper on mobile/tablet inside Dossier */}
              <div className="mt-4 flex flex-wrap gap-1.5 lg:hidden">
                {selectedPathway.sequences.map((s) => (
                  <button
                    key={s.seq}
                    type="button"
                    onClick={() => {
                      playTick();
                      setActiveSeq(s.seq);
                    }}
                    className={`rounded-md border px-2 py-1 font-mono text-[10px] transition ${
                      s.seq === activeSeq
                        ? "border-gold bg-gold/20 text-gold-bright"
                        : "border-white/10 bg-white/[0.03] text-[#9AA0B4]"
                    }`}
                  >
                    S{s.seq}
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
                  <div className="mt-6 rounded-lg border border-gold/30 bg-[#08090D]/80 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-gold">
                        {t(`SEQUENCE ${seqObj.seq}`, `序列 ${seqObj.seq}`)}
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${
                          TIER_STYLES[seqObj.tier]
                        }`}
                      >
                        {lang === "zh" ? TIER_ZH[seqObj.tier] : seqObj.tier}
                      </span>
                    </div>
                    <div className="mt-1.5 font-cormorant text-2xl font-semibold text-white">
                      {lang === "zh" ? seqObj.zhName : seqObj.name}{" "}
                      <span className="text-base font-normal text-[#9AA0B4]">
                        ({lang === "zh" ? seqObj.name : seqObj.zhName})
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#C9C5BB]">
                      {lang === "zh" && zhPower ? zhPower : seqObj.power}
                    </p>
                    {seqObj.actingTip && (
                      <div className="mt-3 rounded border border-gold/20 bg-gold/5 px-2.5 py-2 text-[11px] text-gold-bright">
                        <Sparkles className="mr-1 inline h-3 w-3" />
                        {t("Acting Rule:", "扮演法则：")}{" "}
                        {lang === "zh" && zhTip ? zhTip : seqObj.actingTip}
                      </div>
                    )}
                    <div className="mt-3 border-t border-white/10 pt-2.5 text-[11px] text-[#8E93A4]">
                      {t("Representative:", "代表人物：")}{" "}
                      <SpoilerGate
                        requiredLevel={seqObj.characterSpoiler}
                        inline
                        label={
                          seqObj.characterSpoiler === "mid"
                            ? t("Mid Lore", "中期剧透")
                            : t("Late Lore", "后期剧透")
                        }
                      >
                        <span className="font-medium text-[#F4F1EA]">
                          {seqObj.notableCharacter}
                        </span>
                      </SpoilerGate>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Interactive 10-Rung Sequence Grid with Tier Filter */}
          <div className="surface-plate rounded-2xl p-4 sm:p-6 lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8E93A4]">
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
                    onClick={() => {
                      playTick();
                      setTierFilter(tItem.id);
                    }}
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition ${
                      tierFilter === tItem.id
                        ? "border-gold/70 bg-gold/15 text-gold-bright"
                        : "border-white/10 bg-white/[0.02] text-[#8E93A4] hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {tItem.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {filteredSequences.map((seq) => {
                const active = seq.seq === activeSeq;
                const zhPower = LOTM_PATHWAYS_ZH[selectedPathway.id]?.powers[seq.seq];
                return (
                  <button
                    key={seq.seq}
                    type="button"
                    onClick={() => {
                      playTick();
                      setActiveSeq(seq.seq);
                    }}
                    className={`flex flex-col justify-between rounded-xl p-3.5 text-left transition ${
                      active
                        ? "surface-plate-gold"
                        : "surface-plate hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-gold">
                        {lang === "zh"
                          ? `序列 ${seq.seq} · ${seq.zhName}`
                          : `SEQ ${seq.seq} · ${seq.name}`}
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase ${
                          TIER_STYLES[seq.tier]
                        }`}
                      >
                        {lang === "zh" ? TIER_ZH[seq.tier] : seq.tier}
                      </span>
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#A7ACB9]">
                      {lang === "zh" && zhPower ? zhPower : seq.power}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
