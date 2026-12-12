"use client";

import React from "react";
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
import { CinnabarSealStamp } from "@/components/ri/RiArtwork";
import { RI_CORE_PRINCIPLES } from "@/data/ri";
import { RI_PRINCIPLES_ZH } from "@/data/zh-lore";

const RI_HERO_PLATE: HeroPlateConfig = {
  title: { en: "Five Layers of the Gu World", zh: "蛊界五层架构图卷" },
  hint: { en: "Tap Seals", zh: "点击印章" },
  imageSrc: "/images/art/ri-hero.webp",
  imageAlt: {
    en: "The Gu World and River of Time",
    zh: "蛊界山川与光阴长河水墨画卷",
  },
  pinStyle: "seal",
  defaultNodeId: "fang-yuan",
  frameClass: "border-cinnabar/30 bg-[#181412] text-[#F5F0E8]",
  headerTextClass: "text-[#B8AFA3]",
  hintTextClass: "text-[#E87A72]",
  captionBgClass: "bg-[#110E0D]/90",
  gradientBottomClass: "from-[#181412] via-transparent to-black/20",
  pinActiveClass:
    "scale-110 border-[#F6ACA6] bg-[#AE2F29] text-[#FDFBF7] shadow-[0_0_16px_rgba(217,88,80,0.85)]",
  pinIdleClass:
    "border-[#E87A72]/60 bg-[#181412]/80 text-[#F2D5D2] hover:scale-110 hover:border-[#F6ACA6]",
  mobileActivePillClass: "border-[#D95850] bg-[#AE2F29]/25 text-[#F6ACA6]",
  mobileIdlePillClass: "border-white/15 bg-white/5 text-[#C8C0B4]",
  annotationTitleClass: "text-[#E87A72]",
  renderSealStamp: (node, lang) => {
    const char = node.seal
      ? lang === "zh"
        ? node.seal.zh
        : node.seal.en
      : "I";
    return <CinnabarSealStamp char={char} size="sm" />;
  },
  nodes: [
    {
      id: "heaven-earth",
      seal: { en: "I", zh: "天" },
      label: { en: "Nine Heavens → Two", zh: "天地 · 黑白两天" },
      left: "52%",
      top: "18%",
      note: {
        en: "Ren Zu's ten children shattered seven of the Nine Heavens—leaving only Black & White Two Heavens above.",
        zh: "古之九天塌毁七重，唯余黑白两天悬于五域之上。",
      },
    },
    {
      id: "nine-ranks",
      seal: { en: "II", zh: "转" },
      label: { en: "Nine Ranks & Calamities", zh: "九转 · 凡仙天堑" },
      left: "64%",
      top: "38%",
      note: {
        en: "Ranks 1–5 are mortal; Rank 6 shatters the aperture into a Blessed Land taxed by Tribulations.",
        zh: "五转皆凡，六转碎窍化福地；仙元百倍跃迁，却需硬扛天地浩劫。",
      },
    },
    {
      id: "gu-worms",
      seal: { en: "III", zh: "蛊" },
      label: { en: "Nurture · Refine · Use", zh: "蛊 · 养炼用三字" },
      left: "52%",
      top: "76%",
      note: {
        en: "Gu are fragments of Great Dao; Immortal Gu are strictly one-of-a-kind across the world.",
        zh: "蛊是大道碎片；仙蛊天地唯一，只认养、炼、用三字铁律。",
      },
    },
    {
      id: "venerables",
      seal: { en: "IV", zh: "尊" },
      label: { en: "Venerables & Fate", zh: "尊者 · 谁定规矩" },
      left: "82%",
      top: "52%",
      note: {
        en: "Ten Rank 9 Venerables ruled three million years—all beneath Fate Gu's weave until Fang Yuan.",
        zh: "三百万年仅出十位九转尊者，皆在宿命蛊织就的棋盘中落子。",
      },
    },
    {
      id: "fang-yuan",
      seal: { en: "V", zh: "人" },
      label: { en: "Gu Yue Fang Yuan", zh: "人 · 古月方源" },
      left: "22%",
      top: "38%",
      note: {
        en: "500 years of ruthless grit rewound via Spring Autumn Cicada—walking alone toward Eternal Life.",
        zh: "五百年血战自爆春秋蝉归来，唯求永生，绝不妥协。",
      },
    },
  ],
};

const RI_STORY_ARCS: StoryStripItem[] = [
  {
    id: "vol-1",
    tag: { en: "VOL. I", zh: "第一卷" },
    sub: { en: "Ch. 1–199 · Rank 1→3", zh: "1–199章 · 青铜至白银" },
    title: { en: "Qing Mao Mountain", zh: "青茅山少年魔头" },
    desc: {
      en: "Reborn via Spring Autumn Cicada into a C-grade body, Fang Yuan strips his clan's illusions and harvests the mountain.",
      zh: "催动春秋蝉逆流归来，以丙等残躯算计宗族与正道追兵，踏雪独行离开南疆青茅山。",
    },
  },
  {
    id: "vol-2",
    tag: { en: "VOL. II", zh: "第二卷" },
    sub: { en: "Ch. 200–405 · Rank 4", zh: "200–405章 · 绝境登仙路" },
    title: { en: "Fixed Immortal Travel", zh: "三王山定仙游" },
    desc: {
      en: "Surrounded on San Cha Mountain, mortal Fang Yuan refines Rank 6 Fixed Immortal Travel and flies straight into Hu Immortal Blessed Land.",
      zh: "四转之身群雄环伺，硬生生强炼六转仙蛊“定仙游”，长吟登仙诗直飞狐仙福地。",
    },
  },
  {
    id: "vol-3-4",
    tag: { en: "VOL. III–IV", zh: "第三至四卷" },
    sub: { en: "Ch. 406–1020 · Rank 6", zh: "406–1020章 · 仙僵截胡" },
    title: { en: "True Yang & Yi Tian", zh: "真阳楼与至尊仙胎" },
    desc: {
      en: "Topples Northern Plains' 88 True Yang Building, then snatches Sovereign Immortal Fetus Gu—eliminating Dao Mark conflict forever.",
      zh: "掀翻北原八十八角真阳楼，继而在义天山巅截胡十万年谋划的九转至尊仙胎蛊。",
    },
  },
  {
    id: "vol-5-6",
    tag: { en: "VOL. V–VI", zh: "第五至六卷" },
    sub: { en: "Ch. 1021–2334 · Rank 7→9", zh: "1021–2334章 · 炼天成尊" },
    title: { en: "Reverse Flow & Great Love", zh: "逆流河与大爱仙尊" },
    desc: {
      en: "Refines Perseverance Gu in Reverse Flow River, shatters Fate Gu, and ascends in Crazed Demon Cave as 'Great Love Immortal Venerable'.",
      zh: "逆流河上炼成坚持蛊，宿命大战粉碎宿命蛊，终在疯魔窟炼道成尊，自封“大爱仙尊”。",
    },
  },
];

const RI_RULE_FORMULAS: Record<string, { en: string; zh: string }> = {
  "gu-dao": { en: "Gu = Living Dao", zh: "蛊 = 大道碎片" },
  resources: { en: "Nurture · Refine · Use", zh: "养 · 炼 · 用" },
  "defy-fate": { en: "Otherworldly Demon ✕ Fate", zh: "天外之魔 ✕ 宿命蛊" },
};

const RI_CORE_LAWS: CoreLawItem[] = RI_CORE_PRINCIPLES.map((rule) => {
  const zh = RI_PRINCIPLES_ZH[rule.id];
  return {
    id: rule.id,
    formula: RI_RULE_FORMULAS[rule.id],
    title: { en: rule.title, zh: zh?.title ?? rule.title },
    summary: { en: rule.summary, zh: zh?.summary ?? rule.summary },
    detail: { en: rule.detail, zh: zh?.detail ?? rule.detail },
  };
});

export function RiHeroBanner() {
  return (
    <ExhibitionHero
      theme="cinnabar"
      ambientDensity={48}
      eyebrow={{
        en: "Exhibit 02 · Gu Zhen Ren",
        zh: "02 号展厅 · 蛊真人 著",
      }}
      title={{
        en: "REVEREND INSANITY",
        zh: "蛊真人 · 设定图鉴",
      }}
      pitch={{
        en: "One Scale Weighing Man & Gu Equally · Zero Plot Armor",
        zh: "天秤两端并立：无廉价光环，唯求永生",
      }}
      quote={{
        en: "“Man is the spirit of all living beings; Gu are the essence of heaven and earth.”",
        zh: "“人是万物之灵，蛊是天地真精。催动春秋蝉逆流归来，踏碎宿命，唯求永生。”",
      }}
      stats={[
        { value: 9, label: { en: "Gu Ranks", zh: "一至九转境界" } },
        { value: 10, label: { en: "Peak Venerables", zh: "古今十大尊者" } },
        { value: 2334, label: { en: "Chapters", zh: "已连载章数" } },
      ]}
      ctas={[
        {
          label: { en: "Explore 9 Ranks & Venerables", zh: "探索九转与尊者" },
          targetHash: "nine-ranks",
          variant: "primary",
        },
        {
          label: { en: "Fang Yuan & Iconic Poems", zh: "方源诗志与编年史" },
          targetHash: "fang-yuan",
          variant: "secondary",
        },
      ]}
      plate={RI_HERO_PLATE}
    />
  );
}

export function RiOverviewContent() {
  return (
    <section className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ExhibitionStoryStrip
          theme="cinnabar"
          heading={{
            en: "Story at a Glance · Six Books",
            zh: "全书六卷核心脉络总览",
          }}
          rangeLabel={{
            en: "Ch. 1 → Ch. 2,334",
            zh: "第 1 章 → 第 2334 章",
          }}
          items={RI_STORY_ARCS}
        />

        <ExhibitionCoreLaws
          theme="cinnabar"
          heading={{
            en: "Three Iron Laws of the Gu World (Tap to expand)",
            zh: "蛊世界三大生存铁律（点击展开详情）",
          }}
          items={RI_CORE_LAWS}
          defaultOpenFirst
        />
      </div>
    </section>
  );
}
