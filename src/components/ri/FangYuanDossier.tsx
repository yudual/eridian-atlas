"use client";

import React, { useCallback, useState } from "react";
import {
  ChevronDown,
  Compass,
  ExternalLink,
  MessageSquareQuote,
} from "lucide-react";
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
        className="relative bg-gradient-to-b from-[#0A0908] via-[#110D0C] to-[#0A0908] pb-14 sm:pb-24"
      >
        <div className="hairline-divider-cinnabar mb-12 sm:mb-24" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Spring Autumn Cicada + Fang Yuan Core Philosophy */}
          <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-12">
            <div className="surface-stage-ri flex flex-col items-center justify-center rounded-2xl p-5 text-center sm:p-8 lg:col-span-5">
              <svg
                viewBox="0 0 180 180"
                className="h-32 w-32 animate-float-slow sm:h-44 sm:w-44"
              >
                <circle
                  cx="90"
                  cy="90"
                  r="76"
                  fill="none"
                  stroke="#C83E37"
                  strokeWidth="1.2"
                  strokeDasharray="6 4"
                />
                <circle
                  cx="90"
                  cy="90"
                  r="60"
                  fill="none"
                  stroke="#5BA890"
                  strokeWidth="1"
                  opacity="0.6"
                />
                <ellipse
                  cx="90"
                  cy="92"
                  rx="14"
                  ry="34"
                  fill="#291513"
                  stroke="#C83E37"
                  strokeWidth="1.8"
                />
                <path
                  d="M78 72 C42 48, 34 86, 74 102 M102 72 C138 48, 146 86, 106 102"
                  fill="#5BA890"
                  fillOpacity="0.18"
                  stroke="#5BA890"
                  strokeWidth="1.6"
                />
                <path
                  d="M76 92 C48 92, 46 122, 78 118 M104 92 C132 92, 134 122, 102 118"
                  fill="none"
                  stroke="#E8C476"
                  strokeWidth="1.3"
                />
                <circle cx="84" cy="64" r="3" fill="#C83E37" />
                <circle cx="96" cy="64" r="3" fill="#C83E37" />
              </svg>
              <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.24em] text-cinnabar">
                {t("SPRING AUTUMN CICADA · 春秋蝉", "六转仙蛊 · 春秋蝉")}
              </span>
              <p className="mt-1.5 text-xs text-[#A8A096]">
                {t(
                  "Rank 6 Time Path Gu — Carry one’s will backward upstream along the River of Time.",
                  "六转宙道仙蛊 —— 携带个人意志逆着光阴长河上游穿梭五百年。"
                )}
              </p>
            </div>

            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-cinnabar">
                {t("03 · GU YUE FANG YUAN (古月方源)", "03 · 古月方源")}
              </span>
              <h2 className="mt-2 font-cinzel text-2xl font-bold tracking-wide text-metallic-ink sm:text-4xl">
                {t("The Unbending Demon of Eternal Life", "追寻永生、永不妥协的大魔头")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A8A096]">
                {t(
                  "Fang Yuan is arguably the most polarising protagonist in modern Chinese web fiction—free of plot armor morality, operating solely on cold calculation and terrifying perseverance.",
                  "方源是中国网文界最具辨识度的主角之一——没有廉价的圣母光环，只凭借极致冷酷的利益算计与令人敬畏的恐怖毅力一步步破局前行。"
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
                      className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition sm:px-4 ${
                        m.id === activeMoment.id
                          ? "border-cinnabar bg-cinnabar/20 text-red-100"
                          : "border-white/15 bg-white/[0.03] text-[#BFB8AC] hover:border-cinnabar/50"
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
                  <div className="surface-plate-cinnabar mt-4 rounded-2xl p-4 sm:mt-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-cinzel text-lg font-bold text-white sm:text-xl">
                        {lang === "zh" && mZh ? mZh.title : activeMoment.title}
                      </span>
                      <span className="font-mono text-[11px] text-jade sm:text-xs">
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
                          <p className="text-sm leading-relaxed text-[#CFC8BE]">
                            {lang === "zh" && mZh ? mZh.summary : activeMoment.summary}
                          </p>
                        </SpoilerGate>
                      ) : (
                        <p className="text-sm leading-relaxed text-[#CFC8BE]">
                          {lang === "zh" && mZh ? mZh.summary : activeMoment.summary}
                        </p>
                      )}
                    </div>
                    <blockquote className="mt-4 border-l-2 border-cinnabar pl-4 font-cormorant text-xl italic text-red-200">
                      {lang === "zh" && mZh ? mZh.quote : `“${activeMoment.quote}”`}
                    </blockquote>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Interactive 500-Year Regression Timeline */}
          <div className="surface-plate mt-10 rounded-2xl p-4 sm:mt-14 sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-cinnabar">
                  {t("CHRONICLE OF REGRESSION", "五百年逆流编年史")}
                </span>
                <h3 className="mt-1 font-cinzel text-xl font-bold text-[#F4EFE6] sm:text-2xl">
                  {t("Fang Yuan’s 500-Year March Timeline", "方源成尊之路关键节点")}
                </h3>
              </div>
              <span className="font-mono text-xs text-[#8E867B]">
                {t("Protected by Spoiler Shield", "中后期节点已设防剧透遮罩")}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-6 sm:grid-cols-3 lg:grid-cols-6">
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
                    className={`rounded-xl border p-3 text-left transition ${
                      active
                        ? "border-cinnabar bg-cinnabar/15 shadow-[0_0_18px_rgba(200,62,55,0.2)]"
                        : "border-white/10 bg-[#0B0A09] hover:border-cinnabar/40"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[9px] text-cinnabar">
                      <span>0{idx + 1}</span>
                      <span className="text-[#8E867B]">
                        {lang === "zh" && tZh ? tZh.rank : step.rank}
                      </span>
                    </div>
                    <div className="mt-1.5 font-cinzel text-xs font-bold leading-snug text-[#F4EFE6]">
                      {lang === "zh" && tZh ? tZh.title : step.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {(() => {
              const tZh = RI_TIMELINE_ZH[activeTimeline.id];
              return (
                <div className="mt-5 rounded-xl border border-cinnabar/35 bg-[#0C0A09] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cinnabar">
                      {lang === "zh" && tZh ? tZh.era : activeTimeline.era}
                    </span>
                    <span className="rounded-full border border-jade/40 bg-jade/10 px-2.5 py-0.5 font-mono text-[10px] text-jade-bright">
                      {lang === "zh" && tZh ? tZh.rank : activeTimeline.rank}
                    </span>
                  </div>
                  <h4 className="mt-2 font-cinzel text-xl font-bold text-white">
                    {lang === "zh" && tZh ? tZh.title : activeTimeline.title}{" "}
                    <span className="font-mono text-xs font-normal text-[#9E958A]">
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
                      <p className="text-sm leading-relaxed text-[#CFC8BE]">
                        {lang === "zh" && tZh ? tZh.summary : activeTimeline.summary}
                      </p>
                    </SpoilerGate>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Five Regions & Two Heavens Interactive Ink-Wash Map */}
          <div className="surface-plate mt-10 rounded-2xl p-4 sm:mt-12 sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-jade">
                  {t("INTERACTIVE COSMOGRAPHY · 五域两天", "地理格局交互图 · 五域两天")}
                </span>
                <h3 className="mt-1 font-cinzel text-xl font-bold text-[#F4EFE6] sm:text-2xl">
                  {t("The Five Regions & Two Heavens", "五域两天大地图")}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8E93A4]">
                <Compass className="h-3.5 w-3.5 text-cinnabar" />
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
                          fillOpacity={active ? 0.34 : 0.11}
                          stroke={reg.color}
                          strokeWidth={active ? 2.2 : 1.1}
                          strokeOpacity={active ? 1 : 0.55}
                        />
                        <text
                          x={reg.labelX}
                          y={reg.labelY}
                          textAnchor="middle"
                          fill={active ? "#FAF6EF" : "#B8B0A4"}
                          fontSize={reg.id === "two-heavens" ? "9.5" : "10"}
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
                <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto border-t border-white/10 pt-3 md:hidden">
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
                        className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] transition ${
                          active
                            ? "border-cinnabar bg-cinnabar/20 text-red-100"
                            : "border-white/10 bg-white/[0.03] text-[#BFB8AC]"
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
                  <div className="surface-plate-cinnabar rounded-2xl p-4 sm:p-6 lg:col-span-6">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-mono text-xs uppercase tracking-[0.2em]"
                        style={{ color: activeRegion.color }}
                      >
                        {lang === "zh" ? activeRegion.name : activeRegion.zhName}
                      </span>
                      <span className="font-mono text-[10px] text-[#9E958A]">
                        {lang === "zh" && regZh ? regZh.terrain : activeRegion.terrain}
                      </span>
                    </div>

                    <h4 className="mt-2 font-cinzel text-2xl font-bold text-white">
                      {lang === "zh" ? activeRegion.zhName : activeRegion.name}
                    </h4>

                    <div className="mt-4 rounded-lg border border-white/10 bg-[#0A0908]/80 p-3.5">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#8E867B]">
                        {t("Dominant Superpowers", "主导超级势力")}
                      </div>
                      <p className="mt-1 text-xs text-[#E7DDD0]">
                        {lang === "zh" && regZh
                          ? regZh.rulingPower
                          : activeRegion.rulingPower}
                      </p>
                    </div>

                    <div className="mt-4">
                      <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-cinnabar">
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
                        <div className="rounded-lg border border-cinnabar/30 bg-[#0A0908]/80 p-3.5 text-sm leading-relaxed text-[#CFC8BE]">
                          {lang === "zh" && regZh
                            ? regZh.fangYuanArc
                            : activeRegion.fangYuanArc}
                        </div>
                      </SpoilerGate>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Truly Expandable Legends of Ren Zu Parables */}
          <div className="surface-plate mt-10 rounded-2xl p-4 sm:mt-12 sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-jade">
                  {t("BOOK-WITHIN-A-BOOK PHILOSOPHY", "书中书 · 哲理史诗")}
                </span>
                <h3 className="mt-1 font-cinzel text-xl font-bold text-[#F4EFE6] sm:text-2xl">
                  {t("The Legends of Ren Zu (《人祖传》)", "《人祖传》核心寓言")}
                </h3>
              </div>
              <span className="font-mono text-xs text-[#8E867B]">
                {t("Tap any parable to read full allegory", "点击展开寓言全文与哲理")}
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
                    className={`rounded-xl border p-4 text-left transition ${
                      expanded
                        ? "border-jade bg-jade/10"
                        : "border-white/10 bg-[#0A0908]/80 hover:border-jade/40"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] text-jade">
                      <span>{lang === "zh" && pZh ? pZh.guFeatured : p.guFeatured}</span>
                      <span>{p.zhTitle}</span>
                    </div>
                    <div className="mt-1.5 font-cinzel text-base font-bold text-white">
                      {lang === "zh" && pZh ? pZh.title : p.title}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#BFB8AC]">
                      {expanded
                        ? lang === "zh" && pZh
                          ? pZh.parable
                          : p.parable
                        : lang === "zh" && pZh
                        ? pZh.teaser
                        : p.teaser}
                    </p>
                    {expanded ? (
                      <div className="mt-3 space-y-2 border-t border-white/10 pt-2.5">
                        <p className="text-[11px] text-emerald-200/90">
                          {t("Takeaway:", "深意：")}{" "}
                          {lang === "zh" && pZh ? pZh.meaning : p.meaning}
                        </p>
                        <div className="flex items-center justify-end gap-1 font-mono text-[10px] text-jade">
                          {t("Collapse", "收起")} <ChevronDown className="h-3 w-3 rotate-180" />
                        </div>
                      </div>
                    ) : (
                      <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-2.5 font-mono text-[10px] text-jade/85">
                        <span>{t("Read Parable", "阅读寓言")}</span>
                        <ChevronDown className="h-3.5 w-3.5" />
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
      <section id="culture" className="bg-[#0A0908] pb-14 sm:pb-24">
        <div className="hairline-divider-cinnabar mb-12 sm:mb-24" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-cinnabar">
            {t("04 · CHINESE READER CONTEXT", "04 · 读者文化与停更始末")}
          </span>
          <h2 className="mt-2 font-cinzel text-2xl font-bold text-metallic-ink sm:text-4xl">
            {t(
              "Why It Became a Cult Phenomenon—And Stopped at Ch. 2,334",
              "为什么它能封神出圈——以及 2334 章的遗憾"
            )}
          </h2>

          {/* Truly Expandable RI Culture Cards */}
          <div className="mt-6 grid items-start gap-3.5 sm:mt-8 sm:gap-4 md:grid-cols-2">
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
                  className={`rounded-2xl p-5 text-left transition ${
                    expanded
                      ? "surface-plate-cinnabar"
                      : "surface-plate hover:border-cinnabar/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cinnabar">
                      {lang === "zh" && mZh ? mZh.tag : item.tag}
                    </span>
                    <span className="font-mono text-xs text-[#8E867B]">
                      {item.zhTerm}
                    </span>
                  </div>
                  <h3 className="mt-2 font-cinzel text-lg font-bold text-[#F4EFE6]">
                    {lang === "zh" && mZh ? mZh.title : item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#BFB8AC]">
                    {lang === "zh" && mZh ? mZh.teaser : item.teaser}
                  </p>

                  {expanded ? (
                    <div className="mt-4 space-y-2.5 border-t border-white/10 pt-3.5">
                      <div className="flex items-start gap-2 text-xs leading-relaxed text-red-100/90">
                        <MessageSquareQuote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cinnabar" />
                        <span>{lang === "zh" && mZh ? mZh.deepDive : item.deepDive}</span>
                      </div>
                      <div className="rounded-lg border border-white/10 bg-[#0A0908]/80 px-3 py-2 font-cormorant text-sm italic text-[#E7DDD0]">
                        {lang === "zh" && mZh ? mZh.classicQuote : item.classicQuote}
                      </div>
                      <div className="flex justify-end font-mono text-[10px] text-cinnabar">
                        {t("Collapse ↑", "收起 ↑")}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3.5 flex items-center justify-between border-t border-white/5 pt-2.5 font-mono text-[10px] uppercase tracking-wider text-cinnabar/85">
                      <span>{t("Expand Chinese Reader Context", "展开读者文化解读")}</span>
                      <ChevronDown className="h-3.5 w-3.5" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-6 sm:mt-8">
            <a
              href="https://www.reddit.com/r/ReverendInsanity/"
              target="_blank"
              rel="noopener noreferrer"
              className="surface-plate-cinnabar group flex items-center justify-between gap-4 rounded-2xl p-4 transition hover:border-cinnabar sm:p-6"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-cinnabar">
                  {t("GLOBAL COMMUNITY", "海内外读者社区")}
                </span>
                <h3 className="mt-1 font-cinzel text-lg font-bold text-white">
                  {t(
                    "r/ReverendInsanity & International Reader Hub",
                    "r/ReverendInsanity 海外读者讨论区"
                  )}
                </h3>
                <p className="mt-1 text-xs text-[#BFB8AC]">
                  {t(
                    "Ren Zu memes, Venerable power rankings, and philosophical debates.",
                    "《人祖传》讨论、十大尊者战力分析与中外书友对方源哲学的长文解析。"
                  )}
                </p>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#8E867B] group-hover:text-cinnabar" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
