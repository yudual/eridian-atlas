"use client";

import React, { useState } from "react";
import { CORE_RULES } from "@/data/lotm";
import { AmbientCanvas } from "@/components/AmbientCanvas";
import { AnalogyCard } from "@/components/AnalogyCard";
import { SpoilerGate } from "@/components/SpoilerGate";
import { SpoilerBanner } from "@/components/SpoilerBanner";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { LOTM_CORE_RULES_ZH } from "@/data/zh-lore";

interface StarNode {
  id: string;
  label: string;
  zhLabel: string;
  cx: number;
  cy: number;
  note: string;
  zhNote: string;
}

const STAR_NODES: StarNode[] = [
  {
    id: "crimson-moon",
    label: "Crimson Moon",
    zhLabel: "绯红之月",
    cx: 214,
    cy: 42,
    note: "Every transmigration and eldritch ritual echoes beneath Backlund's crimson moonlight.",
    zhNote: "每一次穿越、祈祷与神秘学仪式，都倒映在贝克兰德与廷根的绯红月色之下。",
  },
  {
    id: "sefirah-castle",
    label: "Grey Fog & Sefirah",
    zhLabel: "灰雾源堡",
    cx: 130,
    cy: 30,
    note: "A mysterious realm above the spirit world—the origin of Klein's Luck Enhancement Ritual.",
    zhNote: "悬于灵界之上的神秘空间——克莱恩因“转运仪式”开启塔罗会的核心之地。",
  },
  {
    id: "zhou",
    label: "Zhou Mingrui → Klein",
    zhLabel: "穿越者克莱恩",
    cx: 130,
    cy: 96,
    note: "Awakens in 1349 Iron Age with a bullet hole in his temple and a diary in Chinese.",
    zhNote: "1349 年黑铁纪元，周明瑞带着太阳穴上的弹孔与神秘日记在克莱恩体内苏醒。",
  },
];

const STORY_ACTS = [
  {
    act: "ACT I",
    zhAct: "第一幕",
    title: "Tingen Nighthawks",
    zhTitle: "廷根值夜者",
    sub: "Vol. 1 · Ch. 1–213",
    zhSub: "第一卷 · 1–213章",
    desc: "Detective mystery, bread prices, and learning the Acting Method as a mortal Seer.",
    zhDesc: "面包物价、侦探悬疑与廷根日常——作为凡人占卜家一步步领悟“扮演法”。",
    spoiler: "safe" as const,
  },
  {
    act: "ACT II",
    zhAct: "第二幕",
    title: "Grey Fog & Tarot Club",
    zhTitle: "灰雾与塔罗会",
    sub: "Vol. 2 · Backlund",
    zhSub: "第二卷 · 贝克兰德",
    desc: "Klein masquerades as 'The Fool' above the fog while surviving industrial class conspiracies.",
    zhDesc: "在灰雾之上端坐扮演“愚者”，同时在贝克兰德工业迷雾与阶级暗流中艰难求生。",
    spoiler: "safe" as const,
  },
  {
    act: "ACT III",
    zhAct: "第三幕",
    title: "High Seas & Demigod",
    zhTitle: "狂暴海与半神",
    sub: "Vol. 3–5 · Gehrman Sparrow",
    zhSub: "第三至五卷 · 格尔曼",
    desc: "Bounty hunting across treacherous oceans as Angel-level factions trigger continental war.",
    zhDesc: "化身疯狂冒险家“格尔曼·斯帕罗”横扫大海，随后卷入天使棋局与大陆战争。",
    spoiler: "mid" as const,
  },
  {
    act: "ACT IV",
    zhAct: "第四幕",
    title: "Apocalypse & Apotheosis",
    zhTitle: "末日真相与登神",
    sub: "Vol. 6–8 · Sequence 0",
    zhSub: "第六至八卷 · 序列0",
    desc: "Excavating Chernobyl's truth and racing Amon for the Lord of the Mysteries throne.",
    zhDesc: "揭开切尔诺贝利与现代地球的震撼真相，与阿蒙展开决定宇宙命运的诡秘之主争夺战。",
    spoiler: "full" as const,
  },
];

function RuleDiagram({ id }: { id: string }) {
  if (id === "acting") {
    return (
      <svg viewBox="0 0 120 44" className="h-10 w-28 shrink-0">
        <circle cx="38" cy="22" r="14" fill="none" stroke="#E8C476" strokeWidth="1.4" strokeDasharray="3 2" />
        <circle cx="54" cy="22" r="14" fill="none" stroke="#9DE2EE" strokeWidth="1.4" />
        <text x="76" y="25" fill="#E8C476" fontSize="8" fontFamily="monospace">
          SYNC 100%
        </text>
      </svg>
    );
  }
  if (id === "conservation") {
    return (
      <svg viewBox="0 0 120 44" className="h-10 w-28 shrink-0">
        <circle cx="30" cy="22" r="9" fill="none" stroke="#E8C476" strokeWidth="1.4" />
        <circle cx="86" cy="22" r="9" fill="none" stroke="#D3A6F4" strokeWidth="1.4" />
        <path d="M41 16 Q58 6 75 16" fill="none" stroke="#E8C476" strokeWidth="1.3" />
        <path d="M75 28 Q58 38 41 28" fill="none" stroke="#D3A6F4" strokeWidth="1.3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 44" className="h-10 w-28 shrink-0">
      <rect x="12" y="16" width="96" height="10" rx="5" fill="#141622" stroke="#555C73" strokeWidth="1" />
      <rect x="14" y="18" width="66" height="6" rx="3" fill="#D64545" />
      <line x1="84" y1="11" x2="84" y2="31" stroke="#E8C476" strokeWidth="1.5" />
    </svg>
  );
}

export function LotmHero() {
  const { playTick } = useSound();
  const { lang, t } = useLanguage();
  const [selectedRuleId, setSelectedRuleId] = useState<string>(CORE_RULES[0].id);
  const [selectedStarId, setSelectedStarId] = useState<string>(STAR_NODES[1].id);

  const activeStar =
    STAR_NODES.find((s) => s.id === selectedStarId) ?? STAR_NODES[1];

  return (
    <section
      id="overview"
      className="relative overflow-hidden bg-gradient-to-b from-[#07080D] via-[#0B0D16] to-[#08090D] pb-14 pt-8 sm:pb-24 sm:pt-20"
    >
      {/* Drifting Grey Fog Dust */}
      <div className="absolute inset-0 opacity-85">
        <AmbientCanvas accent="gold" density={55} />
      </div>

      {/* Crimson Moon Ambient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-crimson/[0.08] blur-3xl sm:right-12 sm:top-6 sm:h-96 sm:w-96"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Title + Hook + Stats */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-gold-bright sm:tracking-[0.22em]">
                {t("EXHIBITION NO. 01 · 诡秘之主", "01 号展厅 · 爱潜水的乌贼")}
              </div>
              <SpoilerBanner theme="lotm" />
            </div>

            <h1 className="mt-4 font-cinzel text-3xl font-bold leading-[1.15] tracking-wider text-metallic-gold text-glow-gold sm:mt-5 sm:text-5xl lg:text-6xl">
              {t("LORD OF THE MYSTERIES", "诡秘之主 · 设定交互图鉴")}
            </h1>

            <p className="mt-3.5 max-w-2xl font-cormorant text-lg italic leading-relaxed text-[#D8D3C8] sm:mt-4 sm:text-2xl">
              {t(
                "“A Chinese history graduate wakes up in a gaslamp Victorian world of steam engines, secret cults, and cosmic horror—and climbs from mortal Seer to the ruler above the Grey Fog.”",
                "“一位现代青年在蒸汽与机械的维多利亚风世界中苏醒，从凡人‘占卜家’起步，在神秘教会、外神凝视与疯狂失控的边缘一步步登临灰雾之上的王座。”"
              )}
            </p>

            {/* Quick Stat Strip */}
            <div className="mt-5 grid max-w-xl grid-cols-3 gap-2.5 border-y border-white/10 py-3.5 sm:mt-7 sm:gap-3 sm:py-4">
              <div>
                <div className="font-cinzel text-xl font-bold text-gold sm:text-2xl">
                  22
                </div>
                <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#8E93A4] sm:text-[10px]">
                  {t("Beyonder Pathways", "非凡途径")}
                </div>
              </div>
              <div>
                <div className="font-cinzel text-xl font-bold text-gold sm:text-2xl">
                  220
                </div>
                <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#8E93A4] sm:text-[10px]">
                  {t("Total Sequences", "完整序列")}
                </div>
              </div>
              <div>
                <div className="font-cinzel text-xl font-bold text-gold sm:text-2xl">
                  9
                </div>
                <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#8E93A4] sm:text-[10px]">
                  {t("Primordial Sefirot", "大源质")}
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:gap-3">
              <a
                href="#pathways"
                onClick={() => playTick()}
                className="btn-luxury-gold flex items-center justify-center rounded-full px-3.5 py-2.5 text-center text-[11px] font-semibold uppercase tracking-wider text-[#090A0E] sm:px-5 sm:text-xs sm:tracking-widest"
              >
                {t("Explore 22 Pathways", "探索 22 条途径")}
              </a>
              <a
                href="#tarot-club"
                onClick={() => playTick()}
                className="surface-plate flex items-center justify-center rounded-full px-3.5 py-2.5 text-center text-[11px] font-semibold uppercase tracking-wider text-[#E9E4D8] hover:border-gold/50 sm:px-5 sm:text-xs sm:tracking-widest"
              >
                {t("Enter Tarot Club", "进入塔罗会")}
              </a>
            </div>
          </div>

          {/* Right: Interactive Constellation Diorama + AnalogyCard */}
          <div className="flex flex-col items-center gap-4 sm:gap-5 lg:col-span-5">
            <div className="surface-stage relative flex w-full flex-col items-center justify-between rounded-2xl p-4 sm:p-5">
              <div className="flex w-full items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-[#8E93A4]">
                <span>{t("Interactive Constellation", "星象命运交互图")}</span>
                <span className="text-gold/80">{t("Tap nodes", "点击星点")}</span>
              </div>

              <svg viewBox="0 0 260 175" className="mt-2 h-40 w-full sm:h-44">
                <defs>
                  <filter id="starGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="2.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Three glowing pillars */}
                <line x1="80" y1="168" x2="80" y2="90" stroke="#F3D37A" strokeWidth="9" strokeOpacity="0.16" />
                <line x1="130" y1="168" x2="130" y2="72" stroke="#D3A6F4" strokeWidth="9" strokeOpacity="0.2" />
                <line x1="180" y1="168" x2="180" y2="90" stroke="#9DE2EE" strokeWidth="9" strokeOpacity="0.16" />

                {/* Crimson Moon orb */}
                <circle
                  cx="214"
                  cy="42"
                  r="14"
                  fill="#9B2C2C"
                  fillOpacity={selectedStarId === "crimson-moon" ? "0.7" : "0.35"}
                  stroke="#D64545"
                  strokeWidth={selectedStarId === "crimson-moon" ? "1.6" : "0.9"}
                />

                {/* Constellation Figure */}
                <g filter="url(#starGlow)" stroke="#F6DDA0" strokeWidth="1.7" fill="none">
                  <polygon points="130,18 140,30 130,42 120,30" />
                  <line x1="130" y1="42" x2="130" y2="96" />
                  <polyline points="92,76 112,56 130,54 148,56 168,76" />
                  <polyline points="108,144 120,114 130,96 140,114 152,144" />
                </g>

                {/* Connecting tether to moon */}
                <line
                  x1="140"
                  y1="30"
                  x2="200"
                  y2="40"
                  stroke="#D64545"
                  strokeOpacity="0.5"
                  strokeDasharray="3 3"
                />

                {/* Interactive Clickable Star Anchor Nodes */}
                {STAR_NODES.map((node) => {
                  const active = node.id === selectedStarId;
                  return (
                    <g
                      key={node.id}
                      className="cursor-pointer"
                      onClick={() => {
                        playTick();
                        setSelectedStarId(node.id);
                      }}
                    >
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r={22}
                        fill="transparent"
                      />
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r={active ? 6.5 : 4.5}
                        fill={
                          node.id === "crimson-moon"
                            ? "#F2877E"
                            : "#FFF4D1"
                        }
                        stroke={active ? "#E8C476" : "transparent"}
                        strokeWidth="2"
                        filter="url(#starGlow)"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Quick Touch Node Pills (Mobile-friendly selector) */}
              <div className="mt-2 flex w-full flex-wrap gap-1.5 sm:hidden">
                {STAR_NODES.map((node) => {
                  const active = node.id === selectedStarId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => {
                        playTick();
                        setSelectedStarId(node.id);
                      }}
                      className={`rounded-full border px-2.5 py-1 font-mono text-[10px] transition ${
                        active
                          ? "border-gold/60 bg-gold/15 text-gold-bright"
                          : "border-white/10 bg-white/[0.03] text-[#9AA0B4]"
                      }`}
                    >
                      {t(node.label, node.zhLabel)}
                    </button>
                  );
                })}
              </div>

              {/* Floating Annotation Bar */}
              <div className="mt-2 w-full rounded-xl border border-white/10 bg-[#0A0C12]/90 px-3.5 py-2.5 text-left">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-gold">
                    {t(activeStar.label, activeStar.zhLabel)}
                  </span>
                  <span className="font-mono text-[10px] text-[#7E8498]">
                    {t(activeStar.zhLabel, activeStar.label)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-[#C8C4BA]">
                  {t(activeStar.note, activeStar.zhNote)}
                </p>
              </div>
            </div>

            <AnalogyCard
              label={t("THE CORE PREMISE", "核心基调")}
              headline={t(
                "Steampunk Sherlock Holmes Meets Eldritch Lovecraft",
                "蒸汽朋克福尔摩斯 × 不可名状克苏鲁"
              )}
              subtext={t(
                "No mindless power-ups. Every step toward godhood risks losing your humanity to ancient remnant wills.",
                "没有无脑数值碾压——每一次晋升都在与残留精神印记和外神低语博弈，稍有不慎便会失控畸变。"
              )}
              className="w-full"
            />
          </div>
        </div>

        {/* 4-Act Story at a Glance Strip */}
        <div className="mt-10 sm:mt-14">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E93A4] sm:tracking-[0.22em]">
            <span>{t("Story at a Glance · 4 Acts", "全书四幕剧情总览")}</span>
            <span className="text-gold/75">
              {t("Acts III–IV Shielded", "第 3–4 幕默认防剧透")}
            </span>
          </div>
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {STORY_ACTS.map((item) => (
              <div
                key={item.act}
                className="surface-plate w-[76vw] max-w-[270px] shrink-0 snap-start rounded-xl p-4 sm:w-auto sm:max-w-none"
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-gold">{t(item.act, item.zhAct)}</span>
                  <span className="text-[#7E8498]">{t(item.sub, item.zhSub)}</span>
                </div>
                <div className="mt-1.5 font-cinzel text-sm font-bold text-[#F7F3EA]">
                  {t(item.title, item.zhTitle)}
                </div>
                <div className="mt-2">
                  <SpoilerGate
                    requiredLevel={item.spoiler}
                    label={`${t(item.act, item.zhAct)} ${t("Plot", "剧情")}`}
                  >
                    <p className="text-xs leading-relaxed text-[#A7ACB9]">
                      {t(item.desc, item.zhDesc)}
                    </p>
                  </SpoilerGate>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Clickable Core World Rules with Micro-Diagrams */}
        <div className="mt-9 sm:mt-12">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E93A4] sm:mb-4 sm:tracking-[0.22em]">
            {t(
              "Three Iron Laws (Tap to inspect diagram)",
              "非凡世界三大铁律（点击展开图解）"
            )}
          </div>
          <div className="grid gap-3 sm:gap-4 md:grid-cols-3">
            {CORE_RULES.map((rule) => {
              const active = rule.id === selectedRuleId;
              const zh = LOTM_CORE_RULES_ZH[rule.id];
              return (
                <button
                  key={rule.id}
                  type="button"
                  onClick={() => {
                    playTick();
                    setSelectedRuleId(rule.id);
                  }}
                  className={`rounded-xl p-4 text-left transition-all sm:p-5 ${
                    active
                      ? "surface-plate-gold"
                      : "surface-plate hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-cinzel text-base font-bold text-[#F7F3EA]">
                      {lang === "zh" && zh ? zh.title : rule.title}
                    </span>
                    <span className="font-mono text-[11px] text-gold/80">
                      {lang === "zh" ? rule.title : rule.zhTitle}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#B6BAC9]">
                    {lang === "zh" && zh ? zh.summary : rule.summary}
                  </p>
                  {active && (
                    <div className="mt-3 space-y-2.5 border-t border-white/10 pt-3">
                      <div className="flex items-center justify-between rounded-lg border border-white/10 bg-black/30 px-3 py-1.5">
                        <RuleDiagram id={rule.id} />
                        <span className="font-mono text-[9px] uppercase tracking-wider text-gold/80">
                          {t("Law Diagram", "法则示意图")}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-gold-bright/90">
                        {lang === "zh" && zh ? zh.detail : rule.detail}
                      </p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
