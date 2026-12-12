"use client";

import React, { useState } from "react";
import { FlaskConical, ShieldAlert, Sparkles } from "lucide-react";
import {
  ExhibitionHero,
  type HeroPlateConfig,
} from "@/components/exhibition/ExhibitionHero";
import {
  type CoreLawItem,
  ExhibitionCoreLaws,
  ExhibitionStoryStrip,
  type StoryStripItem,
} from "@/components/exhibition/ExhibitionOverviewBlocks";
import { Reveal } from "@/components/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { CORE_RULES } from "@/data/lotm";
import { LOTM_CORE_RULES_ZH } from "@/data/zh-lore";

const LOTM_HERO_PLATE: HeroPlateConfig = {
  title: { en: "Grey Fog Observatory", zh: "灰雾星象观测台" },
  hint: { en: "Tap Pins", zh: "点击光点" },
  imageSrc: "/images/art/lotm-hero.webp",
  imageAlt: {
    en: "Sefirah Castle above the Grey Fog",
    zh: "灰雾之上的源堡与绯红之月",
  },
  pinStyle: "orb",
  defaultNodeId: "sefirah-castle",
  annotationLabel: { en: "Observatory Pin", zh: "星象坐标" },
  frameClass: "border-gold/25 bg-[#121722] text-[#F5F0E8]",
  headerTextClass: "text-[#B8C0D0]",
  hintTextClass: "text-[#E8C476]",
  captionBgClass: "bg-[#0D111A]/90",
  gradientBottomClass: "from-[#121722] via-transparent to-black/25",
  pinActiveClass:
    "scale-110 border-[#FFF4D1] bg-[#E8C476]/35 shadow-[0_0_16px_rgba(232,196,118,0.85)]",
  pinIdleClass:
    "border-[#E8C476]/60 bg-[#121722]/75 hover:scale-110 hover:border-[#FFF4D1]",
  mobileActivePillClass:
    "border-[#E8C476]/60 bg-[#E8C476]/15 text-[#F6DDA0]",
  mobileIdlePillClass: "border-white/15 bg-white/5 text-[#C8CFDE]",
  annotationTitleClass: "text-[#E8C476]",
  nodes: [
    {
      id: "crimson-moon",
      label: { en: "Crimson Moon", zh: "绯红之月" },
      left: "52%",
      top: "17%",
      isAccentPin: true,
      labelPlacement: "right",
      note: {
        en: "Every transmigration and eldritch ritual echoes beneath Backlund's crimson moonlight.",
        zh: "每一次穿越、祈祷与神秘学仪式，都倒映在绯红月色之下。",
      },
    },
    {
      id: "sefirah-castle",
      label: { en: "Sefirah Castle", zh: "灰雾源堡" },
      left: "50%",
      top: "49%",
      note: {
        en: "A mysterious palace above the Grey Fog—origin of Klein's Luck Enhancement Ritual.",
        zh: "悬于灰雾之上的古老殿堂——克莱恩开启塔罗会的核心之地。",
      },
    },
    {
      id: "zhou",
      label: { en: "1349 Backlund", zh: "1349 · 廷根迷雾" },
      left: "26%",
      top: "74%",
      note: {
        en: "Zhou Mingrui wakes in the Iron Age with a bullet hole and a Chinese diary.",
        zh: "黑铁纪元 1349 年，周明瑞带着弹孔与日记在异世苏醒。",
      },
    },
  ],
};

const STORY_ACTS: StoryStripItem[] = [
  {
    id: "act-1",
    tag: { en: "ACT I", zh: "第一幕" },
    sub: { en: "Vol. 1 · Ch. 1–213", zh: "第一卷 · 1–213章" },
    title: { en: "Tingen Nighthawks", zh: "廷根值夜者" },
    desc: {
      en: "Detective mystery, bread prices, and learning the Acting Method as a mortal Seer.",
      zh: "面包物价、侦探悬疑与廷根日常——作为凡人占卜家一步步领悟“扮演法”。",
    },
  },
  {
    id: "act-2",
    tag: { en: "ACT II", zh: "第二幕" },
    sub: { en: "Vol. 2 · Backlund", zh: "第二卷 · 贝克兰德" },
    title: { en: "Grey Fog & Tarot Club", zh: "灰雾与塔罗会" },
    desc: {
      en: "Klein masquerades as 'The Fool' above the fog while surviving industrial conspiracies.",
      zh: "在灰雾之上端坐扮演“愚者”，同时在贝克兰德工业迷雾与阶级暗流中艰难求生。",
    },
  },
  {
    id: "act-3",
    tag: { en: "ACT III", zh: "第三幕" },
    sub: { en: "Vol. 3–5 · Gehrman Sparrow", zh: "第三至五卷 · 格尔曼" },
    title: { en: "High Seas & Demigod", zh: "狂暴海与半神" },
    desc: {
      en: "Bounty hunting across treacherous oceans as Angel-level factions trigger continental war.",
      zh: "化身疯狂冒险家“格尔曼·斯帕罗”横扫大海，随后卷入天使棋局与大陆战争。",
    },
  },
  {
    id: "act-4",
    tag: { en: "ACT IV", zh: "第四幕" },
    sub: { en: "Vol. 6–8 · Sequence 0", zh: "第六至八卷 · 序列0" },
    title: { en: "Apocalypse & Apotheosis", zh: "末日真相与登神" },
    desc: {
      en: "Excavating Chernobyl's truth and racing Amon for the Lord of the Mysteries throne.",
      zh: "揭开切尔诺贝利与现代地球的震撼真相，与阿蒙展开决定宇宙命运的诡秘之主争夺战。",
    },
  },
];

const RULE_FORMULAS: Record<string, { en: string; zh: string }> = {
  acting: { en: "Potion + Acting → Sanity", zh: "魔药 + 扮演 = 消化" },
  conservation: { en: "Fixed Pool · Zero Creation", zh: "特性守恒 · 聚合定律" },
  madness: { en: "Humanity ⚖ Divinity", zh: "人性锚点 ⚖ 神性失控" },
};

const LOTM_CORE_LAWS: CoreLawItem[] = CORE_RULES.map((rule) => {
  const zh = LOTM_CORE_RULES_ZH[rule.id];
  return {
    id: rule.id,
    formula: RULE_FORMULAS[rule.id],
    title: { en: rule.title, zh: zh?.title ?? rule.title },
    summary: { en: rule.summary, zh: zh?.summary ?? rule.summary },
    detail: { en: rule.detail, zh: zh?.detail ?? rule.detail },
  };
});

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
  return (
    <ExhibitionHero
      theme="gold"
      ambientDensity={55}
      eyebrow={{
        en: "Exhibit 01 · Cuttlefish",
        zh: "01 号展厅 · 爱潜水的乌贼",
      }}
      title={{
        en: "LORD OF THE MYSTERIES",
        zh: "诡秘之主 · 设定图鉴",
      }}
      pitch={{
        en: "Steampunk Sherlock Holmes × Eldritch Lovecraft",
        zh: "蒸汽朋克福尔摩斯 × 不可名状克苏鲁",
      }}
      quote={{
        en: "“From a mortal Seer in misty Tingen to the throne above the Grey Fog.”",
        zh: "“从廷根迷雾中的凡人占卜家，步步登临灰雾之上的古老王座。”",
      }}
      stats={[
        { value: 22, label: { en: "Beyonder Pathways", zh: "非凡途径" } },
        { value: 220, label: { en: "Total Sequences", zh: "完整序列" } },
        { value: 9, label: { en: "Primordial Sefirot", zh: "大源质" } },
      ]}
      ctas={[
        {
          label: { en: "Explore 22 Pathways", zh: "探索 22 条途径" },
          targetHash: "pathways",
          variant: "primary",
        },
        {
          label: { en: "Enter Tarot Club", zh: "进入塔罗会" },
          targetHash: "tarot-club",
          variant: "secondary",
        },
      ]}
      plate={LOTM_HERO_PLATE}
    />
  );
}

export function LotmOverviewContent() {
  return (
    <section className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ExhibitionStoryStrip
          theme="gold"
          heading={{
            en: "Story at a Glance · 4 Acts",
            zh: "全书四幕剧情总览",
          }}
          rangeLabel={{
            en: "Vol. 1 → Vol. 8",
            zh: "第一卷 → 第八卷",
          }}
          items={STORY_ACTS}
        />

        <ExhibitionCoreLaws
          theme="gold"
          heading={{
            en: "Three Iron Laws of the Beyonder World (Tap to expand)",
            zh: "非凡世界三大铁律（点击展开详情）",
          }}
          items={LOTM_CORE_LAWS}
          defaultOpenFirst
        />

        <Reveal delay={0.1}>
          <PotionActingLab />
        </Reveal>
      </div>
    </section>
  );
}
