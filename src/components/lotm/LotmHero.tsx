"use client";

import React, { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { FlaskConical, ShieldAlert, Sparkles } from "lucide-react";
import { CORE_RULES } from "@/data/lotm";
import { AmbientCanvas } from "@/components/AmbientCanvas";
import {
  AtmosphericWash,
  CountUpNumber,
  EASE_EDITORIAL,
  Reveal,
} from "@/components/MotionPrimitives";
import { SpoilerGate } from "@/components/SpoilerGate";
import { SpoilerBanner } from "@/components/SpoilerBanner";
import { useLanguage } from "@/context/LanguageContext";
import { dispatchHashJump } from "@/lib/focusBus";
import { LOTM_CORE_RULES_ZH } from "@/data/zh-lore";

interface StarNode {
  id: string;
  label: string;
  zhLabel: string;
  left: string;
  top: string;
  note: string;
  zhNote: string;
}

const STAR_NODES: StarNode[] = [
  {
    id: "crimson-moon",
    label: "Crimson Moon",
    zhLabel: "绯红之月",
    left: "52%",
    top: "17%",
    note: "Every transmigration and eldritch ritual echoes beneath Backlund's crimson moonlight.",
    zhNote: "每一次穿越、祈祷与神秘学仪式，都倒映在绯红月色之下。",
  },
  {
    id: "sefirah-castle",
    label: "Sefirah Castle",
    zhLabel: "灰雾源堡",
    left: "50%",
    top: "49%",
    note: "A mysterious palace above the Grey Fog—origin of Klein's Luck Enhancement Ritual.",
    zhNote: "悬于灰雾之上的古老殿堂——克莱恩开启塔罗会的核心之地。",
  },
  {
    id: "zhou",
    label: "1349 Backlund",
    zhLabel: "1349 · 廷根迷雾",
    left: "26%",
    top: "74%",
    note: "Zhou Mingrui wakes in the Iron Age with a bullet hole and a Chinese diary.",
    zhNote: "黑铁纪元 1349 年，周明瑞带着弹孔与日记在异世苏醒。",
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

const RULE_FORMULAS: Record<string, { en: string; zh: string }> = {
  acting: { en: "Potion + Acting → Sanity", zh: "魔药 + 扮演 = 消化" },
  conservation: { en: "Fixed Pool · Zero Creation", zh: "特性守恒 · 聚合定律" },
  corruption: { en: "Humanity ⚖ Divinity", zh: "人性锚点 ⚖ 神性失控" },
};

const ACTING_SIM_POTIONS = [
  {
    id: "seer",
    enName: "Seq 9 · Seer",
    zhName: "序列 9 · 占卜家",
    pathway: "Fool Pathway",
    zhPathway: "愚者途径",
    color: "#E8C476",
    enPrinciple: "Reveal mysteries carefully; never claim to be omniscient or omnipotent.",
    zhPrinciple: "只做指引与揭示，切忌自诩全知全能。",
  },
  {
    id: "spectator",
    enName: "Seq 9 · Spectator",
    zhName: "序列 9 · 观众",
    pathway: "Visionary Pathway",
    zhPathway: "空想家途径",
    color: "#7BAEEB",
    enPrinciple: "Observe human nature quietly from the balcony without stealing the spotlight.",
    zhPrinciple: "永远隐于幕后冷静旁观，不要抢走舞台主角的戏份。",
  },
  {
    id: "marauder",
    enName: "Seq 9 · Marauder",
    zhName: "序列 9 · 偷盗者",
    pathway: "Error Pathway",
    zhPathway: "错误途径",
    color: "#80C7B5",
    enPrinciple: "Steal not just purses—exploit loopholes in rules, rituals, and fates.",
    zhPrinciple: "不止窃取财物，更要寻找并利用规则与契约的漏洞。",
  },
  {
    id: "sleepless",
    enName: "Seq 9 · Sleepless",
    zhName: "序列 9 · 不眠者",
    pathway: "Darkness Pathway",
    zhPathway: "黑暗途径",
    color: "#9A74C8",
    enPrinciple: "Keep silent vigil through the night so ordinary people can sleep undisturbed.",
    zhPrinciple: "替沉睡的世人在黑夜中静默守望，承受孤寂。",
  },
];

function PotionActingLab() {
  const { lang, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>("seer");
  const [actingPct, setActingPct] = useState<number>(35);

  const activePotion =
    ACTING_SIM_POTIONS.find((p) => p.id === selectedId) ?? ACTING_SIM_POTIONS[0];

  const riskPct = Math.max(6, Math.round(96 - actingPct * 0.9));
  const status =
    actingPct >= 85
      ? {
          en: "Fully Digested · Safe to Advance",
          zh: "魔药彻底消化 · 可安全晋升",
          tone: "border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
          bar: "bg-emerald-500",
        }
      : actingPct >= 40
      ? {
          en: "Digesting · Keep Acting",
          zh: "消化进行中 · 继续践行守则",
          tone: "border-gold/45 bg-gold/12 text-gold",
          bar: "bg-gold",
        }
      : {
          en: "High Loss-of-Control Risk",
          zh: "高失控畸变风险 · 切勿强行晋升",
          tone: "border-cinnabar/45 bg-cinnabar/12 text-cinnabar",
          bar: "bg-cinnabar",
        };

  return (
    <div className="surface-plate-gold mt-10 rounded-2xl p-5 sm:p-7">
      <div className="flex flex-col justify-between gap-3 border-b border-line/10 pb-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            <FlaskConical className="h-3.5 w-3.5" />
            {t("Interactive Lab · Acting Method Simulator", "交互实验 · 扮演法与失控模拟器")}
          </span>
          <h3 className="mt-1 font-cinzel text-xl font-bold text-ink">
            {t("Why Beyonders Must ‘Act’ Before Drinking the Next Potion", "为什么晋升前必须先“扮演”消化魔药？")}
          </h3>
        </div>
        <span className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${status.tone}`}>
          <ShieldAlert className="h-3.5 w-3.5" />
          {t(status.en, status.zh)}
        </span>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-12">
        {/* Left: Choose Potion + Acting Principle */}
        <div className="space-y-4 lg:col-span-6">
          <div className="flex flex-wrap gap-2">
            {ACTING_SIM_POTIONS.map((p) => {
              const active = p.id === activePotion.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? "border-gold bg-gold/15 text-ink shadow-sm"
                      : "border-line/12 bg-stage/60 text-ink-secondary hover:border-gold/45 hover:text-ink"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: p.color }}
                  />
                  {lang === "zh" ? p.zhName : p.enName}
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-line/12 bg-stage/65 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold uppercase tracking-wider text-gold">
                {t("Acting Principle", "核心扮演守则")}
              </span>
              <span className="text-ink-muted">
                {lang === "zh" ? activePotion.zhPathway : activePotion.pathway}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink">
              “{lang === "zh" ? activePotion.zhPrinciple : activePotion.enPrinciple}”
            </p>
          </div>
        </div>

        {/* Right: Digestion Slider + Live Risk Gauges */}
        <div className="flex flex-col justify-between rounded-xl border border-line/12 bg-stage/55 p-4 sm:p-5 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold">
              <label htmlFor="acting-slider" className="uppercase tracking-wider text-ink-secondary">
                {t("Drag Acting Digestion Progress", "拖动模拟“扮演法”消化进度")}
              </label>
              <span className="font-mono text-sm text-gold">{actingPct}%</span>
            </div>
            <input
              id="acting-slider"
              type="range"
              min={0}
              max={100}
              value={actingPct}
              onChange={(e) => setActingPct(Number(e.target.value))}
              className="mt-3 h-2 w-full cursor-pointer accent-[#94681E] dark:accent-[#DFC180]"
            />
          </div>

          <div className="mt-5 space-y-3">
            <div>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-medium text-ink-secondary">
                  {t("Remnant Will Harmonized", "残留精神印记消化度")}
                </span>
                <span className="font-mono font-semibold text-gold">{actingPct}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-line/10">
                <div
                  className="h-full rounded-full bg-gold transition-all duration-150"
                  style={{ width: `${actingPct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-medium text-ink-secondary">
                  {t("Madness / Rampager Risk", "失控畸变风险")}
                </span>
                <span className="font-mono font-semibold text-ink">{riskPct}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-line/10">
                <div
                  className={`h-full rounded-full transition-all duration-150 ${status.bar}`}
                  style={{ width: `${riskPct}%` }}
                />
              </div>
            </div>
          </div>

          <p className="mt-3.5 flex items-start gap-1.5 text-xs leading-relaxed text-ink-muted">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
            <span>
              {t(
                "Drinking the next sequence potion while remnant wills remain undigested compounds madness exponentially.",
                "若在残余精神印记未消化完全时强行服食下一序列魔药，两股意志叠加将直接导致失控变成怪物。"
              )}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export function LotmHeroBanner() {
  const { lang, t } = useLanguage();
  const [selectedStarId, setSelectedStarId] = useState<string>(STAR_NODES[1].id);

  const activeStar =
    STAR_NODES.find((s) => s.id === selectedStarId) ?? STAR_NODES[1];

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-line/10 bg-canvas pb-12 pt-10 sm:pb-16 sm:pt-14"
    >
      <AtmosphericWash variant="lotm" />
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

            <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-gold/25 bg-surface px-3 py-1 text-xs font-medium text-ink-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {t(
                "Steampunk Sherlock Holmes × Eldritch Lovecraft",
                "蒸汽朋克福尔摩斯 × 不可名状克苏鲁"
              )}
            </div>

            <p className="mt-3.5 max-w-2xl font-cormorant text-xl italic leading-relaxed text-ink-secondary sm:text-2xl">
              {t(
                "“From a mortal Seer in misty Tingen to the throne above the Grey Fog.”",
                "“从廷根迷雾中的凡人占卜家，步步登临灰雾之上的古老王座。”"
              )}
            </p>

            {/* Quick Stat Strip */}
            <div className="mt-6 grid max-w-xl grid-cols-3 gap-4 border-y border-line/12 py-4 sm:mt-7">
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
              <button
                type="button"
                onClick={() => dispatchHashJump("pathways")}
                className="btn-luxury-gold flex items-center justify-center rounded-xl px-4 py-3 text-center text-sm font-semibold sm:px-6"
              >
                {t("Explore 22 Pathways", "探索 22 条途径")}
              </button>
              <button
                type="button"
                onClick={() => dispatchHashJump("tarot-club")}
                className="surface-plate flex items-center justify-center rounded-xl px-4 py-3 text-center text-sm font-semibold text-ink hover:border-gold/50 sm:px-6"
              >
                {t("Enter Tarot Club", "进入塔罗会")}
              </button>
            </div>
          </div>

          {/* Right: Illustrated Observatory Focal Canvas */}
          <div className="lg:col-span-5">
            <div className="relative w-full overflow-hidden rounded-2xl border border-gold/25 bg-[#121722] text-[#F5F0E8] shadow-lg">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B8C0D0]">
                <span>{t("Grey Fog Observatory", "灰雾星象观测台")}</span>
                <span className="text-[#E8C476]">{t("Tap Pins", "点击光点")}</span>
              </div>

              <div className="relative h-56 w-full overflow-hidden sm:h-64">
                <img
                  src="/images/art/lotm-hero.png"
                  alt={t("Sefirah Castle above the Grey Fog", "灰雾之上的源堡与绯红之月")}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121722] via-transparent to-black/25"
                />

                {STAR_NODES.map((node) => {
                  const active = node.id === selectedStarId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedStarId(node.id)}
                      style={{ left: node.left, top: node.top }}
                      aria-label={t(node.label, node.zhLabel)}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                    >
                      <span
                        className={`relative flex h-6 w-6 items-center justify-center rounded-full border transition ${
                          active
                            ? "scale-110 border-[#FFF4D1] bg-[#E8C476]/35 shadow-[0_0_16px_rgba(232,196,118,0.85)]"
                            : "border-[#E8C476]/60 bg-[#121722]/75 hover:scale-110 hover:border-[#FFF4D1]"
                        }`}
                      >
                        {active && (
                          <span className="absolute inset-0 animate-ping rounded-full bg-[#E8C476]/45" />
                        )}
                        <span
                          className={`h-2 w-2 rounded-full ${
                            node.id === "crimson-moon" ? "bg-[#F2877E]" : "bg-[#FFF4D1]"
                          }`}
                        />
                      </span>
                      <span
                        className={`hidden whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold backdrop-blur-sm sm:inline-block ${
                          node.id === "crimson-moon"
                            ? "absolute left-7 top-1/2 -translate-y-1/2"
                            : "mt-1"
                        } ${
                          active
                            ? "border-[#E8C476]/70 bg-[#121722]/90 text-[#F6DDA0]"
                            : "border-white/15 bg-[#121722]/70 text-[#D4D9E3]"
                        }`}
                      >
                        {t(node.label, node.zhLabel)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Quick Touch Node Pills (Mobile) */}
              <div className="flex flex-wrap gap-1.5 px-4 pt-3 sm:hidden">
                {STAR_NODES.map((node) => {
                  const active = node.id === selectedStarId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedStarId(node.id)}
                      className={`rounded-full border px-2.5 py-1 text-xs font-medium transition ${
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
              <div className="m-3.5 rounded-xl border border-white/10 bg-[#0D111A]/90 px-4 py-3 text-left">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#E8C476]">
                    {t(activeStar.label, activeStar.zhLabel)}
                  </span>
                  <span className="text-[11px] text-[#9AA2B5]">
                    {t("Observatory Pin", "星象坐标")}
                  </span>
                </div>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#E3DFD6]">
                  {t(activeStar.note, activeStar.zhNote)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LotmOverviewContent() {
  const { lang, t } = useLanguage();
  const [selectedRuleId, setSelectedRuleId] = useState<string | null>(
    CORE_RULES[0].id
  );

  return (
    <section className="relative border-b border-line/10 bg-canvas pb-14 pt-10 sm:pb-20 sm:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* 4-Act Story at a Glance Strip */}
        <Reveal>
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

        {/* Interactive Acting Method & Sanity Simulator */}
        <Reveal delay={0.05}>
          <PotionActingLab />
        </Reveal>

        {/* 3 Clickable Core World Rules */}
        <Reveal delay={0.08} className="mt-10 sm:mt-12">
          <div className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
            {t(
              "Three Iron Laws of the Beyonder World (Tap to expand)",
              "非凡世界三大铁律（点击展开详情）"
            )}
          </div>
          <div className="grid items-start gap-4 md:grid-cols-3">
            {CORE_RULES.map((rule) => {
              const active = rule.id === selectedRuleId;
              const zh = LOTM_CORE_RULES_ZH[rule.id];
              const formula = RULE_FORMULAS[rule.id];
              return (
                <button
                  key={rule.id}
                  type="button"
                  onClick={() => setSelectedRuleId(active ? null : rule.id)}
                  className={`rounded-2xl p-5 text-left transition-all sm:p-6 ${
                    active
                      ? "surface-plate-gold"
                      : "surface-plate hover:border-line/25"
                  }`}
                >
                  {formula && (
                    <span className="inline-flex rounded-lg border border-gold/30 bg-gold/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-gold">
                      {lang === "zh" ? formula.zh : formula.en}
                    </span>
                  )}
                  <div className="mt-3 font-cinzel text-lg font-bold text-ink">
                    {lang === "zh" && zh ? zh.title : rule.title}
                  </div>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-ink-secondary">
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
                        <div className="mt-3.5 border-t border-line/10 pt-3">
                          <p className="text-[14px] leading-[1.7] text-ink">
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
