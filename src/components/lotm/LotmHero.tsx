"use client";

import React, { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { CORE_RULES } from "@/data/lotm";
import { AmbientCanvas } from "@/components/AmbientCanvas";
import { AnalogyCard } from "@/components/AnalogyCard";
import {
  AtmosphericWash,
  CountUpNumber,
  EASE_EDITORIAL,
  Reveal,
} from "@/components/MotionPrimitives";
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
    desc: "Klein masquerades as 'The Fool' above the fog while surviving industrial conspiracies.",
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
        <circle cx="38" cy="22" r="14" fill="none" stroke="rgb(var(--rgb-gold))" strokeWidth="1.5" strokeDasharray="3 2" />
        <circle cx="54" cy="22" r="14" fill="none" stroke="#4F8FA3" strokeWidth="1.5" />
        <text x="74" y="25" fill="rgb(var(--rgb-gold))" fontSize="9" fontFamily="monospace" fontWeight="600">
          SYNC 100%
        </text>
      </svg>
    );
  }
  if (id === "conservation") {
    return (
      <svg viewBox="0 0 120 44" className="h-10 w-28 shrink-0">
        <circle cx="30" cy="22" r="9" fill="none" stroke="rgb(var(--rgb-gold))" strokeWidth="1.5" />
        <circle cx="86" cy="22" r="9" fill="none" stroke="#8C62B5" strokeWidth="1.5" />
        <path d="M41 16 Q58 6 75 16" fill="none" stroke="rgb(var(--rgb-gold))" strokeWidth="1.4" />
        <path d="M75 28 Q58 38 41 28" fill="none" stroke="#8C62B5" strokeWidth="1.4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 44" className="h-10 w-28 shrink-0">
      <rect x="12" y="16" width="96" height="10" rx="5" fill="rgb(var(--rgb-stage))" stroke="rgb(var(--rgb-ink-muted))" strokeWidth="1" />
      <rect x="14" y="18" width="66" height="6" rx="3" fill="rgb(var(--rgb-cinnabar))" />
      <line x1="84" y1="11" x2="84" y2="31" stroke="rgb(var(--rgb-gold))" strokeWidth="1.6" />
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
      className="relative overflow-hidden border-b border-line/10 bg-canvas pb-14 pt-10 sm:pb-20 sm:pt-16"
    >
      <AtmosphericWash variant="lotm" />
      {/* Drifting Grey Fog Dust (dark mode only) */}
      <div className="absolute inset-0 opacity-85">
        <AmbientCanvas accent="gold" density={55} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Title + Hook + Stats */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                {t("Exhibit 01 · Cuttlefish", "01 号展厅 · 爱潜水的乌贼")}
              </div>
              <SpoilerBanner theme="lotm" />
            </div>

            <h1 className="mt-5 font-cinzel text-3xl font-bold leading-[1.15] tracking-wide text-ink sm:text-5xl lg:text-6xl">
              {t("LORD OF THE MYSTERIES", "诡秘之主 · 设定图鉴")}
            </h1>

            <p className="mt-4 max-w-2xl font-cormorant text-xl italic leading-relaxed text-ink-secondary sm:text-2xl">
              {t(
                "“A Chinese history graduate wakes up in a Victorian world of steam, secret cults, and cosmic horror—climbing from mortal Seer to the throne above the Grey Fog.”",
                "“现代青年在蒸汽与机械的维多利亚世界中苏醒，从凡人‘占卜家’起步，步步登临灰雾之上的王座。”"
              )}
            </p>

            {/* Quick Stat Strip */}
            <div className="mt-6 grid max-w-xl grid-cols-3 gap-4 border-y border-line/12 py-4 sm:mt-8">
              <div>
                <div className="font-cinzel text-2xl font-bold text-gold sm:text-3xl">
                  <CountUpNumber value={22} />
                </div>
                <div className="mt-0.5 text-xs font-medium text-ink-muted sm:text-[13px]">
                  {t("Beyonder Pathways", "非凡途径")}
                </div>
              </div>
              <div>
                <div className="font-cinzel text-2xl font-bold text-gold sm:text-3xl">
                  <CountUpNumber value={220} />
                </div>
                <div className="mt-0.5 text-xs font-medium text-ink-muted sm:text-[13px]">
                  {t("Total Sequences", "完整序列")}
                </div>
              </div>
              <div>
                <div className="font-cinzel text-2xl font-bold text-gold sm:text-3xl">
                  <CountUpNumber value={9} />
                </div>
                <div className="mt-0.5 text-xs font-medium text-ink-muted sm:text-[13px]">
                  {t("Primordial Sefirot", "大源质")}
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3.5">
              <a
                href="#pathways"
                onClick={() => playTick()}
                className="btn-luxury-gold flex items-center justify-center rounded-xl px-4 py-3 text-center text-sm font-semibold sm:px-6"
              >
                {t("Explore 22 Pathways", "探索 22 条途径")}
              </a>
              <a
                href="#tarot-club"
                onClick={() => playTick()}
                className="surface-plate flex items-center justify-center rounded-xl px-4 py-3 text-center text-sm font-semibold text-ink hover:border-gold/50 sm:px-6"
              >
                {t("Enter Tarot Club", "进入塔罗会")}
              </a>
            </div>
          </div>

          {/* Right: Observatory Star Chart + AnalogyCard */}
          <div className="flex flex-col items-center gap-5 lg:col-span-5">
            <div className="relative flex w-full flex-col items-center justify-between rounded-2xl border border-line/15 bg-[#19202D] p-5 text-[#F5F0E8] shadow-md dark:bg-[#11131A]">
              <div className="flex w-full items-center justify-between text-xs font-medium uppercase tracking-[0.16em] text-[#B8C0D0]">
                <span>{t("Interactive Constellation", "星象命运交互图")}</span>
                <span className="text-[#E8C476]">{t("Tap nodes", "点击星点")}</span>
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

                <line x1="80" y1="168" x2="80" y2="90" stroke="#F3D37A" strokeWidth="9" strokeOpacity="0.18" />
                <line x1="130" y1="168" x2="130" y2="72" stroke="#D3A6F4" strokeWidth="9" strokeOpacity="0.22" />
                <line x1="180" y1="168" x2="180" y2="90" stroke="#9DE2EE" strokeWidth="9" strokeOpacity="0.18" />

                <circle
                  cx="214"
                  cy="42"
                  r="14"
                  fill="#9B2C2C"
                  fillOpacity={selectedStarId === "crimson-moon" ? "0.75" : "0.4"}
                  stroke="#E86A65"
                  strokeWidth={selectedStarId === "crimson-moon" ? "1.6" : "0.9"}
                />

                <g filter="url(#starGlow)" stroke="#F6DDA0" strokeWidth="1.7" fill="none">
                  <polygon points="130,18 140,30 130,42 120,30" />
                  <line x1="130" y1="42" x2="130" y2="96" />
                  <polyline points="92,76 112,56 130,54 148,56 168,76" />
                  <polyline points="108,144 120,114 130,96 140,114 152,144" />
                </g>

                <line
                  x1="140"
                  y1="30"
                  x2="200"
                  y2="40"
                  stroke="#E86A65"
                  strokeOpacity="0.55"
                  strokeDasharray="3 3"
                />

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
                      <circle cx={node.cx} cy={node.cy} r={22} fill="transparent" />
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r={active ? 6.5 : 4.5}
                        fill={node.id === "crimson-moon" ? "#F2877E" : "#FFF4D1"}
                        stroke={active ? "#E8C476" : "transparent"}
                        strokeWidth="2"
                        filter="url(#starGlow)"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Quick Touch Node Pills (Mobile-friendly selector) */}
              <div className="mt-2 flex w-full flex-wrap gap-2 sm:hidden">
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
                      className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                        active
                          ? "border-[#E8C476]/60 bg-[#E8C476]/15 text-[#F6DDA0]"
                          : "border-white/15 bg-white/5 text-[#C8CFDE]"
                      }`}
                    >
                      {t(node.label, node.zhLabel)}
                    </button>
                  );
                })}
              </div>

              {/* Floating Annotation Bar */}
              <div className="mt-3 w-full rounded-xl border border-white/10 bg-[#111620] px-4 py-3 text-left">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#E8C476]">
                    {t(activeStar.label, activeStar.zhLabel)}
                  </span>
                  {lang === "zh" && (
                    <span className="text-xs text-[#9AA2B5]">
                      {activeStar.label}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#E3DFD6]">
                  {t(activeStar.note, activeStar.zhNote)}
                </p>
              </div>
            </div>

            <AnalogyCard
              label={t("The Core Premise", "核心基调")}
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
        <Reveal className="mt-12 sm:mt-16">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
            <span>{t("Story at a Glance · 4 Acts", "全书四幕剧情总览")}</span>
            <span className="text-gold">
              {t("Acts III–IV Shielded", "第 3–4 幕默认防剧透")}
            </span>
          </div>
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {STORY_ACTS.map((item) => (
              <div
                key={item.act}
                className="surface-plate w-[78vw] max-w-[290px] shrink-0 snap-start rounded-2xl p-5 sm:w-auto sm:max-w-none"
              >
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-gold">{t(item.act, item.zhAct)}</span>
                  <span className="text-ink-muted">{t(item.sub, item.zhSub)}</span>
                </div>
                <div className="mt-2 font-cinzel text-base font-bold text-ink">
                  {t(item.title, item.zhTitle)}
                </div>
                <div className="mt-2.5">
                  <SpoilerGate
                    requiredLevel={item.spoiler}
                    label={`${t(item.act, item.zhAct)} ${t("Plot", "剧情")}`}
                  >
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {t(item.desc, item.zhDesc)}
                    </p>
                  </SpoilerGate>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* 3 Clickable Core World Rules */}
        <Reveal delay={0.08} className="mt-12 sm:mt-14">
          <div className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
            {t(
              "Three Iron Laws (Tap to inspect diagram)",
              "非凡世界三大铁律（点击展开图解）"
            )}
          </div>
          <div className="grid gap-4 md:grid-cols-3">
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
                  className={`rounded-2xl p-5 text-left transition-all sm:p-6 ${
                    active
                      ? "surface-plate-gold"
                      : "surface-plate hover:border-line/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-cinzel text-lg font-bold text-ink">
                      {lang === "zh" && zh ? zh.title : rule.title}
                    </span>
                    {lang === "zh" && (
                      <span className="text-xs font-medium text-gold">
                        {rule.title}
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-secondary">
                    {lang === "zh" && zh ? zh.summary : rule.summary}
                  </p>
                  <AnimatePresence initial={false}>
                    {active && (
                      <m.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 space-y-3 border-t border-line/10 pt-3.5">
                          <div className="flex items-center justify-between rounded-xl border border-line/10 bg-stage/70 px-3.5 py-2">
                            <RuleDiagram id={rule.id} />
                            <span className="text-xs font-medium text-gold">
                              {t("Law Diagram", "法则示意")}
                            </span>
                          </div>
                          <p className="text-[14px] leading-relaxed text-ink">
                            {lang === "zh" && zh ? zh.detail : rule.detail}
                          </p>
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
