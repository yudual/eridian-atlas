"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { NOVEL_CATALOG, getNovelById } from "@/data/catalog";
import { LORE_GUIDES } from "@/data/guides";
import {
  CULTURE_ENTRIES,
  EPOCHS,
  ORTHODOX_DEITIES,
  PATHWAYS,
  RELATIONSHIP_NODES,
  SEFIROT,
  TAROT_CLUB,
} from "@/data/lotm";
import {
  FANG_YUAN_MOMENTS,
  FANG_YUAN_POEMS,
  FANG_YUAN_TIMELINE,
  FIVE_REGIONS,
  GU_RANKS,
  ICONIC_GU_WORMS,
  REN_ZU_PARABLES,
  RI_CULTURE_MEMES,
  VENERABLES,
} from "@/data/ri";
import {
  DAO_ARTIFACTS,
  DAO_CHARACTERS,
  DAO_MEMES,
  DAO_QUOTES,
  DAO_SECTS,
  DANUO_REGIONS,
  FOLKLORE_ORIGINS,
  LI_HUOWANG_TIMELINE,
  SIMING_PANTHEON,
} from "@/data/dao";
import {
  LOTM_CULTURE_ZH,
  LOTM_DEITIES_ZH,
  LOTM_EPOCHS_ZH,
  LOTM_PATHWAYS_ZH,
  LOTM_REL_NODES_ZH,
  LOTM_SEFIROT_ZH,
  LOTM_TAROT_ZH,
  RI_MEMES_ZH,
  RI_MOMENTS_ZH,
  RI_PARABLES_ZH,
  RI_RANKS_ZH,
  RI_REGIONS_ZH,
  RI_TIMELINE_ZH,
  RI_VENERABLES_ZH,
  TIER_ZH,
} from "@/data/zh-lore";
import type { SpoilerLevel } from "@/data/lotm";
import { useLanguage } from "@/context/LanguageContext";
import { type NovelThemeKey } from "@/lib/exhibition";
import { dispatchFocus, dispatchHashJump } from "@/lib/focusBus";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";

interface SearchEntry {
  id: string;
  title: string;
  zhTitle?: string;
  subtitle: string;
  zhSubtitle?: string;
  novelId: string;
  category: string;
  zhCategory?: string;
  accentColor: string;
  baseRoute: string;
  hash: string;
  focusSection: string;
  focusId: string;
  focusSub?: string;
  directHref?: string;
  keywords: string;
  spoilerLevel: SpoilerLevel;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  theme: NovelThemeKey;
}

const QUICK_CHIPS = [
  { query: "Fool", en: "Fool", zh: "愚者" },
  { query: "Amon", en: "Amon", zh: "阿蒙" },
  { query: "Fang Yuan", en: "Fang Yuan", zh: "方源" },
  { query: "Li Huowang", en: "Li Huowang", zh: "李火旺" },
  { query: "Siming", en: "Siming", zh: "司命" },
  { query: "Rank 9", en: "Rank 9", zh: "九转" },
];

const CURATED_IDS = new Set([
  "lotm-pathway-fool",
  "lotm-sefirah-sefirah-castle",
  "lotm-rel-amon",
  "ri-moment-cicada",
  "ri-region-central",
  "dao-char-li-huowang",
  "dao-sect-zuowang",
]);

function buildLotmSearchEntries(): SearchEntry[] {
  const items: SearchEntry[] = [];

  for (const p of PATHWAYS) {
    const pZh = LOTM_PATHWAYS_ZH[p.id];
    items.push({
      id: `lotm-pathway-${p.id}`,
      title: `${p.name} Pathway`,
      zhTitle: `${pZh?.name ?? p.zhName}途径`,
      subtitle: `${p.archetype} · ${p.shortRole}`,
      zhSubtitle: `${pZh?.archetype ?? p.archetype} · ${pZh?.shortRole ?? p.shortRole}`,
      novelId: "lotm",
      category: "Pathway",
      zhCategory: "途径",
      accentColor: p.color,
      baseRoute: "/novels/lord-of-the-mysteries",
      hash: "pathways",
      focusSection: "pathway",
      focusId: p.id,
      keywords: `${p.name} ${p.zhName} ${p.archetype} ${p.shortRole} ${p.sefirahId} lotm`,
      spoilerLevel: "safe",
    });

    for (const s of p.sequences) {
      items.push({
        id: `lotm-seq-${p.id}-${s.seq}`,
        title: `Seq ${s.seq}: ${s.name}`,
        zhTitle: `序列 ${s.seq} · ${s.zhName}`,
        subtitle: `${p.name} · ${s.tier}`,
        zhSubtitle: `${pZh?.name ?? p.zhName}途径 · ${TIER_ZH[s.tier]}`,
        novelId: "lotm",
        category: `Seq ${s.seq}`,
        zhCategory: `序列 ${s.seq}`,
        accentColor: p.color,
        baseRoute: "/novels/lord-of-the-mysteries",
        hash: "pathways",
        focusSection: "pathway",
        focusId: p.id,
        focusSub: String(s.seq),
        keywords: `sequence ${s.seq} seq ${s.seq} ${s.name} ${s.zhName} ${p.name} ${p.zhName} ${s.power} ${s.notableCharacter}`,
        spoilerLevel: s.characterSpoiler,
      });
    }
  }

  for (const s of SEFIROT) {
    const sZh = LOTM_SEFIROT_ZH[s.id];
    items.push({
      id: `lotm-sefirah-${s.id}`,
      title: s.name,
      zhTitle: sZh?.name ?? s.zhName,
      subtitle: `${s.domain} · ${s.pillarStatus}`,
      zhSubtitle: `${sZh?.domain ?? s.domain} · ${sZh?.pillarStatus ?? s.pillarStatus}`,
      novelId: "lotm",
      category: "Sefirah",
      zhCategory: "源质",
      accentColor: s.color,
      baseRoute: "/novels/lord-of-the-mysteries",
      hash: "sefirot",
      focusSection: "sefirah",
      focusId: s.id,
      keywords: `${s.name} ${s.zhName} ${s.domain} ${s.greatOldOne} sefirah sefirot 源质`,
      spoilerLevel: s.spoilerLevel,
    });
  }

  for (const e of EPOCHS) {
    const eZh = LOTM_EPOCHS_ZH[e.id];
    items.push({
      id: `lotm-epoch-${e.id}`,
      title: `${e.number}: ${e.name}`,
      zhTitle: `${eZh?.number ?? e.number} · ${eZh?.name ?? e.zhName}`,
      subtitle: e.keyEvent,
      zhSubtitle: eZh?.keyEvent ?? e.keyEvent,
      novelId: "lotm",
      category: "Epoch",
      zhCategory: "纪元",
      accentColor: "#DFC180",
      baseRoute: "/novels/lord-of-the-mysteries",
      hash: "epochs",
      focusSection: "epoch",
      focusId: e.id,
      keywords: `${e.number} ${e.name} ${e.zhName} ${e.keyEvent} 纪元`,
      spoilerLevel: e.spoilerLevel,
    });
  }

  for (const d of ORTHODOX_DEITIES) {
    const dZh = LOTM_DEITIES_ZH[d.name];
    items.push({
      id: `lotm-deity-${d.name}`,
      title: d.name,
      zhTitle: d.zhName,
      subtitle: `${d.pathway} Pathway`,
      zhSubtitle: dZh?.pathway ?? d.pathway,
      novelId: "lotm",
      category: "Deity",
      zhCategory: "神灵",
      accentColor: d.betrayedASG ? "#DFC180" : "#9DE2EE",
      baseRoute: "/novels/lord-of-the-mysteries",
      hash: "epochs",
      focusSection: "deity",
      focusId: d.name,
      keywords: `${d.name} ${d.zhName} ${d.pathway} ${d.note} 神`,
      spoilerLevel: d.betrayedASG ? "full" : "safe",
    });
  }

  for (const tItem of TAROT_CLUB) {
    const tZh = LOTM_TAROT_ZH[tItem.id];
    items.push({
      id: `lotm-tarot-${tItem.id}`,
      title: `${tItem.codename} — Tarot Club`,
      zhTitle: `${tItem.zhCodename} · 塔罗会`,
      subtitle: `${tItem.pathway} · ${tItem.faction}`,
      zhSubtitle: `${tZh?.pathway ?? tItem.pathway} · ${tZh?.faction ?? tItem.faction}`,
      novelId: "lotm",
      category: "Tarot",
      zhCategory: "塔罗会",
      accentColor: "#DFC180",
      baseRoute: "/novels/lord-of-the-mysteries",
      hash: "tarot-club",
      focusSection: "tarot",
      focusId: tItem.id,
      keywords: `${tItem.codename} ${tItem.zhCodename} ${tItem.pathway} ${tItem.hiddenIdentity} ${tItem.cnNickname} 塔罗会`,
      spoilerLevel: tItem.identitySpoiler,
    });
  }

  for (const r of RELATIONSHIP_NODES) {
    const rZh = LOTM_REL_NODES_ZH[r.id];
    items.push({
      id: `lotm-rel-${r.id}`,
      title: `${r.name} (${r.relationLabel})`,
      zhTitle: `${rZh?.name ?? r.zhName}（${rZh?.relationLabel ?? r.relationLabel}）`,
      subtitle: `${r.role} · ${r.pathway}`,
      zhSubtitle: `${rZh?.role ?? r.role} · ${rZh?.pathway ?? r.pathway}`,
      novelId: "lotm",
      category: "Character",
      zhCategory: "人物",
      accentColor:
        r.relationToKlein === "nemesis"
          ? "#E85D5D"
          : r.relationToKlein === "complex"
          ? "#B79AEF"
          : "#DFC180",
      baseRoute: "/novels/lord-of-the-mysteries",
      hash: "tarot-club",
      focusSection: "relationship",
      focusId: r.id,
      keywords: `${r.name} ${r.zhName} ${r.role} ${r.pathway} ${r.relationLabel} ${r.summary}`,
      spoilerLevel: r.spoilerLevel,
    });
  }

  for (const c of CULTURE_ENTRIES) {
    const cZh = LOTM_CULTURE_ZH[c.id];
    items.push({
      id: `lotm-culture-${c.id}`,
      title: c.title,
      zhTitle: cZh?.title ?? c.zhTerm,
      subtitle: `${c.tag} · ${c.sourceVol}`,
      zhSubtitle: `${cZh?.tag ?? c.tag} · ${cZh?.sourceVol ?? c.sourceVol}`,
      novelId: "lotm",
      category: "Culture",
      zhCategory: "圈内文化",
      accentColor: "#DFC180",
      baseRoute: "/novels/lord-of-the-mysteries",
      hash: "culture",
      focusSection: "lotm-culture",
      focusId: c.id,
      keywords: `${c.title} ${c.zhTerm} ${c.tag} ${c.summary}`,
      spoilerLevel: "safe",
    });
  }

  return items;
}

function buildRiSearchEntries(): SearchEntry[] {
  const items: SearchEntry[] = [];

  for (const r of GU_RANKS) {
    const rZh = RI_RANKS_ZH[r.rank];
    items.push({
      id: `ri-rank-${r.rank}`,
      title: `Rank ${r.rank} · ${r.title}`,
      zhTitle: r.zhTitle,
      subtitle: `${r.realm} · ${r.capacity}`,
      zhSubtitle: `${rZh?.realm ?? r.realm} · ${rZh?.capacity ?? r.capacity}`,
      novelId: "ri",
      category: `Rank ${r.rank}`,
      zhCategory: `${r.rank}转`,
      accentColor: r.essenceHex,
      baseRoute: "/novels/reverend-insanity",
      hash: "nine-ranks",
      focusSection: "ri-rank",
      focusId: String(r.rank),
      keywords: `rank ${r.rank} ${r.rank}转 ${r.title} ${r.zhTitle} ${r.essenceColor} ${r.capacity} 境界`,
      spoilerLevel: "safe",
    });
  }

  for (const v of VENERABLES) {
    const vZh = RI_VENERABLES_ZH[v.name];
    items.push({
      id: `ri-ven-${v.name}`,
      title: v.name,
      zhTitle: vZh?.name ?? v.zhName,
      subtitle: `${v.alignment} · ${v.path}`,
      zhSubtitle: `${vZh?.alignment ?? v.alignment} · ${vZh?.path ?? v.path}`,
      novelId: "ri",
      category: "Venerable",
      zhCategory: "尊者",
      accentColor: v.alignment === "Demonic" ? "#C84B43" : "#5BA890",
      baseRoute: "/novels/reverend-insanity",
      hash: "nine-ranks",
      focusSection: "ri-venerable",
      focusId: v.name,
      keywords: `${v.name} ${v.zhName} ${v.path} ${v.era} ${v.alignment} 尊者`,
      spoilerLevel: "mid",
    });
  }

  for (const gu of ICONIC_GU_WORMS) {
    items.push({
      id: `ri-gu-${gu.id}`,
      title: gu.name,
      zhTitle: gu.zhName,
      subtitle: `${gu.rank} · ${gu.path}`,
      zhSubtitle: `${gu.zhRank} · ${gu.zhPath}`,
      novelId: "ri",
      category: "Iconic Gu",
      zhCategory: "名蛊",
      accentColor: gu.accent,
      baseRoute: "/novels/reverend-insanity",
      hash: "gu-system",
      focusSection: "ri-gu",
      focusId: gu.id,
      keywords: `${gu.name} ${gu.zhName} ${gu.path} ${gu.zhPath} ${gu.ability} ${gu.zhAbility} 春秋蝉 定仙游 坚持蛊 宿命蛊 至尊仙胎`,
      spoilerLevel: gu.spoilerLevel,
    });
  }

  for (const poem of FANG_YUAN_POEMS) {
    items.push({
      id: `ri-poem-${poem.id}`,
      title: poem.title,
      zhTitle: poem.zhTitle,
      subtitle: poem.chapterRef,
      zhSubtitle: poem.zhChapterRef,
      novelId: "ri",
      category: "Poem",
      zhCategory: "诗词",
      accentColor: "#C83E37",
      baseRoute: "/novels/reverend-insanity",
      hash: "fang-yuan",
      focusSection: "ri-poem",
      focusId: poem.id,
      keywords: `${poem.title} ${poem.zhTitle} ${poem.lines.join(" ")} ${poem.zhLines.join(" ")} 诗词 定仙游 早岁已知世事艰 落魄谷 大爱仙尊`,
      spoilerLevel: poem.spoilerLevel,
    });
  }

  for (const m of FANG_YUAN_MOMENTS) {
    const mZh = RI_MOMENTS_ZH[m.id];
    items.push({
      id: `ri-moment-${m.id}`,
      title: m.title,
      zhTitle: mZh?.title ?? m.zhTitle,
      subtitle: m.guName,
      zhSubtitle: mZh?.guName ?? m.guName,
      novelId: "ri",
      category: "Fang Yuan",
      zhCategory: "方源",
      accentColor: "#C84B43",
      baseRoute: "/novels/reverend-insanity",
      hash: "fang-yuan",
      focusSection: "ri-moment",
      focusId: m.id,
      keywords: `${m.title} ${m.zhTitle} ${m.guName} ${m.summary} fang yuan 方源`,
      spoilerLevel: m.id === "perseverance" ? "mid" : "safe",
    });
  }

  for (const tl of FANG_YUAN_TIMELINE) {
    const tlZh = RI_TIMELINE_ZH[tl.id];
    items.push({
      id: `ri-tl-${tl.id}`,
      title: tl.title,
      zhTitle: tlZh?.title ?? tl.zhTitle,
      subtitle: `${tl.era} · ${tl.rank}`,
      zhSubtitle: `${tlZh?.era ?? tl.era} · ${tlZh?.rank ?? tl.rank}`,
      novelId: "ri",
      category: "Timeline",
      zhCategory: "编年史",
      accentColor: "#C84B43",
      baseRoute: "/novels/reverend-insanity",
      hash: "fang-yuan",
      focusSection: "ri-timeline",
      focusId: tl.id,
      keywords: `${tl.title} ${tl.zhTitle} ${tl.era} ${tl.rank} fang yuan 方源`,
      spoilerLevel: tl.spoilerLevel,
    });
  }

  for (const reg of FIVE_REGIONS) {
    const regZh = RI_REGIONS_ZH[reg.id];
    items.push({
      id: `ri-region-${reg.id}`,
      title: reg.name,
      zhTitle: reg.zhName,
      subtitle: `${reg.terrain} · ${reg.rulingPower}`,
      zhSubtitle: `${regZh?.terrain ?? reg.terrain} · ${regZh?.rulingPower ?? reg.rulingPower}`,
      novelId: "ri",
      category: "Region",
      zhCategory: "五域",
      accentColor: reg.color,
      baseRoute: "/novels/reverend-insanity",
      hash: "five-regions",
      focusSection: "ri-region",
      focusId: reg.id,
      keywords: `${reg.name} ${reg.zhName} ${reg.terrain} ${reg.rulingPower} 五域 region`,
      spoilerLevel: reg.spoilerLevel,
    });
  }

  for (const p of REN_ZU_PARABLES) {
    const pZh = RI_PARABLES_ZH[p.id];
    items.push({
      id: `ri-parable-${p.id}`,
      title: p.title,
      zhTitle: pZh?.title ?? p.zhTitle,
      subtitle: p.guFeatured,
      zhSubtitle: pZh?.guFeatured ?? p.guFeatured,
      novelId: "ri",
      category: "Ren Zu",
      zhCategory: "人祖传",
      accentColor: "#5BA890",
      baseRoute: "/novels/reverend-insanity",
      hash: "ren-zu",
      focusSection: "ri-parable",
      focusId: p.id,
      keywords: `${p.title} ${p.zhTitle} ${p.guFeatured} 人祖传`,
      spoilerLevel: "safe",
    });
  }

  for (const rm of RI_CULTURE_MEMES) {
    const rmZh = RI_MEMES_ZH[rm.id];
    items.push({
      id: `ri-culture-${rm.id}`,
      title: rm.title,
      zhTitle: rmZh?.title ?? rm.zhTerm,
      subtitle: rm.tag,
      zhSubtitle: rmZh?.tag ?? rm.tag,
      novelId: "ri",
      category: "Culture",
      zhCategory: "读者文化",
      accentColor: "#C84B43",
      baseRoute: "/novels/reverend-insanity",
      hash: "culture",
      focusSection: "ri-culture",
      focusId: rm.id,
      keywords: `${rm.title} ${rm.zhTerm} ${rm.tag}`,
      spoilerLevel: "safe",
    });
  }

  return items;
}

function buildDaoSearchEntries(): SearchEntry[] {
  const items: SearchEntry[] = [];
  const route = "/novels/dao-of-the-bizarre-immortal";

  for (const s of SIMING_PANTHEON) {
    items.push({
      id: `dao-siming-${s.id}`,
      title: s.name.en,
      zhTitle: s.name.zh,
      subtitle: `${s.tierLabel.en} · ${s.daoConcept.en}`,
      zhSubtitle: `${s.tierLabel.zh} · ${s.daoConcept.zh}`,
      novelId: "dao-bizarre",
      category: "Siming",
      zhCategory: "司命",
      accentColor: s.accentColor,
      baseRoute: route,
      hash: "siming-pantheon",
      focusSection: "dao-siming",
      focusId: s.id,
      keywords: `${s.name.en} ${s.name.zh} ${s.daoConcept.en} ${s.daoConcept.zh} ${s.xinpan.en} ${s.xinpan.zh} ${s.modernProjection.en} ${s.modernProjection.zh} siming baiyu 司命 白玉京`,
      spoilerLevel: s.spoilerLevel,
    });
  }

  for (const sect of DAO_SECTS) {
    items.push({
      id: `dao-sect-${sect.id}`,
      title: sect.name.en,
      zhTitle: sect.name.zh,
      subtitle: `${sect.alignment.en} · ${sect.siming.en}`,
      zhSubtitle: `${sect.alignment.zh} · ${sect.siming.zh}`,
      novelId: "dao-bizarre",
      category: "Sect",
      zhCategory: "流派",
      accentColor: sect.accentColor,
      baseRoute: route,
      hash: "sects-artifacts",
      focusSection: "dao-sect",
      focusId: sect.id,
      keywords: `${sect.name.en} ${sect.name.zh} ${sect.tools.en} ${sect.tools.zh} ${sect.figures.en} ${sect.figures.zh} 心素 心蟠 心浊`,
      spoilerLevel: sect.spoilerLevel,
    });
  }

  for (const art of DAO_ARTIFACTS) {
    items.push({
      id: `dao-art-${art.id}`,
      title: art.name.en,
      zhTitle: art.name.zh,
      subtitle: art.originAndFunction.en,
      zhSubtitle: art.originAndFunction.zh,
      novelId: "dao-bizarre",
      category: "Relic",
      zhCategory: "器物",
      accentColor: "#D47A88",
      baseRoute: route,
      hash: "sects-artifacts",
      focusSection: "dao-artifact",
      focusId: art.id,
      keywords: `${art.name.en} ${art.name.zh} ${art.appearance.en} ${art.appearance.zh}`,
      spoilerLevel: art.spoilerLevel,
    });
  }

  for (const reg of DANUO_REGIONS) {
    items.push({
      id: `dao-reg-${reg.id}`,
      title: reg.name.en,
      zhTitle: reg.name.zh,
      subtitle: `${reg.layerLabel.en} · ${reg.powers.en}`,
      zhSubtitle: `${reg.layerLabel.zh} · ${reg.powers.zh}`,
      novelId: "dao-bizarre",
      category: "Region",
      zhCategory: "大傩舆图",
      accentColor: reg.color,
      baseRoute: route,
      hash: "danuo-geography",
      focusSection: "dao-region",
      focusId: reg.id,
      keywords: `${reg.name.en} ${reg.name.zh} ${reg.powers.en} ${reg.powers.zh} ${reg.folkHorror.zh} 白玉京 龙脉`,
      spoilerLevel: reg.spoilerLevel,
    });
  }

  for (const folk of FOLKLORE_ORIGINS) {
    items.push({
      id: `dao-folk-${folk.id}`,
      title: folk.title.en,
      zhTitle: folk.title.zh,
      subtitle: folk.tag.en,
      zhSubtitle: folk.tag.zh,
      novelId: "dao-bizarre",
      category: "Folklore",
      zhCategory: "民俗考据",
      accentColor: "#70B8B0",
      baseRoute: route,
      hash: "folklore-origins",
      focusSection: "dao-folklore",
      focusId: folk.id,
      keywords: `${folk.title.en} ${folk.title.zh} ${folk.tag.en} ${folk.tag.zh}`,
      spoilerLevel: "safe",
    });
  }

  for (const char of DAO_CHARACTERS) {
    items.push({
      id: `dao-char-${char.id}`,
      title: char.name.en,
      zhTitle: char.name.zh,
      subtitle: `${char.faction.en}${char.aliases ? ` · ${char.aliases.en}` : ""}`,
      zhSubtitle: `${char.faction.zh}${char.aliases ? ` · ${char.aliases.zh}` : ""}`,
      novelId: "dao-bizarre",
      category: "Character",
      zhCategory: "人物",
      accentColor: char.accentColor,
      baseRoute: route,
      hash: "li-huowang",
      focusSection: "dao-character",
      focusId: char.id,
      keywords: `${char.name.en} ${char.name.zh} ${char.aliases?.en ?? ""} ${char.aliases?.zh ?? ""} ${char.faction.en} ${char.faction.zh} 耳玖 红中 高志坚 高智坚`,
      spoilerLevel: char.spoilerLevel,
    });
  }

  for (const tl of LI_HUOWANG_TIMELINE) {
    items.push({
      id: `dao-tl-${tl.id}`,
      title: tl.phase.en,
      zhTitle: tl.phase.zh,
      subtitle: `${tl.chapters} · ${tl.identity.en}`,
      zhSubtitle: `${tl.chapters} · ${tl.identity.zh}`,
      novelId: "dao-bizarre",
      category: "Chronicle",
      zhCategory: "编年史",
      accentColor: "#D47A88",
      baseRoute: route,
      hash: "li-huowang",
      focusSection: "dao-timeline",
      focusId: tl.id,
      keywords: `${tl.phase.en} ${tl.phase.zh} ${tl.chapters} ${tl.identity.zh}`,
      spoilerLevel: tl.spoilerLevel,
    });
  }

  for (const q of DAO_QUOTES) {
    items.push({
      id: `dao-quote-${q.id}`,
      title: q.en.slice(0, 56),
      zhTitle: q.zh.slice(0, 32),
      subtitle: q.chapter.en,
      zhSubtitle: q.chapter.zh,
      novelId: "dao-bizarre",
      category: "Quote",
      zhCategory: "台词",
      accentColor: "#D47A88",
      baseRoute: route,
      hash: "li-huowang",
      focusSection: "dao-quote",
      focusId: q.id,
      keywords: `${q.en} ${q.zh} ${q.chapter.en} ${q.chapter.zh}`,
      spoilerLevel: q.spoilerLevel,
    });
  }

  for (const m of DAO_MEMES) {
    items.push({
      id: `dao-meme-${m.id}`,
      title: m.title.en,
      zhTitle: m.title.zh,
      subtitle: m.tag.en,
      zhSubtitle: m.tag.zh,
      novelId: "dao-bizarre",
      category: "Culture",
      zhCategory: "热梗",
      accentColor: "#D47A88",
      baseRoute: route,
      hash: "culture",
      focusSection: "dao-culture",
      focusId: m.id,
      keywords: `${m.title.en} ${m.title.zh} ${m.summary.en} ${m.summary.zh}`,
      spoilerLevel: m.spoilerLevel,
    });
  }

  return items;
}

function buildGuidesAndQuizzesEntries(): SearchEntry[] {
  const items: SearchEntry[] = LORE_GUIDES.map((g) => ({
    id: `guide-${g.slug}`,
    title: g.enTitle,
    zhTitle: g.zhTitle,
    subtitle: g.enSubtitle,
    zhSubtitle: g.zhSubtitle,
    novelId: "guides-quizzes",
    category: "Lore Guide",
    zhCategory: "深度导读",
    accentColor:
      g.novelId === "ri"
        ? "#D95850"
        : g.novelId === "dao-bizarre"
        ? "#D47A88"
        : "#DFC180",
    baseRoute: `/guides/${g.slug}`,
    hash: "",
    focusSection: "guide",
    focusId: g.slug,
    directHref: `/guides/${g.slug}`,
    keywords: `${g.enTitle} ${g.zhTitle} ${g.enCategoryLabel} ${g.zhCategoryLabel} ${g.keywords.join(" ")}`,
    spoilerLevel: "safe",
  }));

  items.push(
    {
      id: "quiz-lotm-pathway",
      title: "Lord of the Mysteries Pathway Quiz",
      zhTitle: "《诡秘之主》本命非凡途径测试",
      subtitle: "Four spoiler-free Backlund scenarios matching your Sequence 9 affinity.",
      zhSubtitle: "4 道无剧透贝克兰德情景抉择，测出你的序列 9 魔药途径。",
      novelId: "guides-quizzes",
      category: "Quiz",
      zhCategory: "互动测试",
      accentColor: "#DFC180",
      baseRoute: "/quiz/lotm-pathway",
      hash: "",
      focusSection: "quiz",
      focusId: "lotm-pathway",
      directHref: "/quiz/lotm-pathway",
      keywords: "lotm quiz pathway test personality sequence 9 诡秘 途径 测试",
      spoilerLevel: "safe",
    },
    {
      id: "quiz-dao-bizarre",
      title: "Dao of the Bizarre Immortal: Da Nuo Fate Quiz",
      zhTitle: "《道诡异仙》大傩命格抉择测试",
      subtitle: "Five Da Nuo survival dilemmas revealing your sect and Sitting Oblivion resistance.",
      zhSubtitle: "5 关大傩凶险抉择，测出归属道统、必付代价与抗坐忘道定力。",
      novelId: "guides-quizzes",
      category: "Quiz",
      zhCategory: "互动测试",
      accentColor: "#D47A88",
      baseRoute: "/quiz/dao-bizarre",
      hash: "",
      focusSection: "quiz",
      focusId: "dao-bizarre",
      directHref: "/quiz/dao-bizarre",
      keywords: "dao bizarre quiz da nuo fate sect test 道诡异仙 大傩 命格 测试 坐忘道",
      spoilerLevel: "safe",
    }
  );

  return items;
}

const SEARCH_INDEX_BUILDERS: Array<() => SearchEntry[]> = [
  buildLotmSearchEntries,
  buildRiSearchEntries,
  buildDaoSearchEntries,
  buildGuidesAndQuizzesEntries,
];

function HighlightMatch({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escaped})`, "ig");
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === q.toLowerCase() ? (
          <mark
            key={i}
            className="rounded-[2px] bg-gold/20 px-0.5 text-ink"
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { lang, t } = useLanguage();
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);

  const index = useMemo<SearchEntry[]>(
    () => SEARCH_INDEX_BUILDERS.flatMap((build) => build()),
    []
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return index.filter((item) => CURATED_IDS.has(item.id));
    }
    return index
      .filter((item) => {
        const novel = getNovelById(item.novelId);
        return (
          item.title.toLowerCase().includes(q) ||
          (item.zhTitle && item.zhTitle.toLowerCase().includes(q)) ||
          item.keywords.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          (novel &&
            (novel.title.toLowerCase().includes(q) ||
              novel.zhTitle.toLowerCase().includes(q)))
        );
      })
      .slice(0, 20);
  }, [index, query]);

  const groupedResults = useMemo(() => {
    const buckets = new Map<string, SearchEntry[]>();
    for (const item of results) {
      const list = buckets.get(item.novelId) ?? [];
      list.push(item);
      buckets.set(item.novelId, list);
    }

    const orderedGroups: {
      novelId: string;
      enTitle: string;
      zhTitle: string;
      entries: SearchEntry[];
    }[] = [];

    for (const novel of NOVEL_CATALOG) {
      const entries = buckets.get(novel.id);
      if (entries && entries.length > 0) {
        orderedGroups.push({
          novelId: novel.id,
          enTitle: novel.title,
          zhTitle: novel.zhTitle,
          entries,
        });
        buckets.delete(novel.id);
      }
    }

    for (const [novelId, entries] of buckets.entries()) {
      orderedGroups.push({
        novelId,
        enTitle:
          novelId === "guides-quizzes" ? "Lore Guides & Quizzes" : novelId,
        zhTitle:
          novelId === "guides-quizzes" ? "深度导读与互动测试" : novelId,
        entries,
      });
    }

    const flat: SearchEntry[] = [];
    const groupsWithOffset = orderedGroups.map((group) => {
      const startIndex = flat.length;
      flat.push(...group.entries);
      return { ...group, startIndex };
    });

    return { groups: groupsWithOffset, flat };
  }, [results]);

  const activeItem = groupedResults.flat[selectedIdx] ?? groupedResults.flat[0];

  useEffect(() => {
    setSelectedIdx(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let timer: number | undefined;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches
    ) {
      timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  const navigateToEntry = (item: SearchEntry) => {
    onClose();
    setQuery("");

    if (item.directHref) {
      router.push(item.directHref);
      return;
    }

    const params = new URLSearchParams({
      focusSection: item.focusSection,
      focusId: item.focusId,
    });
    if (item.focusSub) {
      params.set("focusSub", item.focusSub);
    }

    const fullUrl = `${item.baseRoute}?${params.toString()}#${item.hash}`;

    if (pathname === item.baseRoute) {
      window.history.replaceState(null, "", fullUrl);
      dispatchHashJump(item.hash);
      dispatchFocus({
        section: item.focusSection,
        id: item.focusId,
        subId: item.focusSub,
      });
      return;
    }

    router.push(fullUrl);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const list = groupedResults.flat;
    if (e.key === "ArrowDown" && list.length > 0) {
      e.preventDefault();
      setSelectedIdx((i) => (i + 1) % list.length);
    } else if (e.key === "ArrowUp" && list.length > 0) {
      e.preventDefault();
      setSelectedIdx((i) => (i - 1 + list.length) % list.length);
    } else if (e.key === "Enter" && activeItem) {
      e.preventDefault();
      navigateToEntry(activeItem);
    }
  };

  const renderRow = (item: SearchEntry, flatIndex: number) => {
    const active = flatIndex === selectedIdx;
    const primaryTitle =
      lang === "zh" && item.zhTitle ? item.zhTitle : item.title;
    const primarySubtitle =
      lang === "zh" && item.zhSubtitle ? item.zhSubtitle : item.subtitle;
    const primaryCategory =
      lang === "zh" && item.zhCategory ? item.zhCategory : item.category;

    return (
      <button
        key={item.id}
        type="button"
        onMouseEnter={() => setSelectedIdx(flatIndex)}
        onClick={() => navigateToEntry(item)}
        className={`group flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition ${
          active ? "bg-stage" : "hover:bg-stage/60"
        }`}
      >
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: item.accentColor }}
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2">
              <span className="truncate text-[15px] font-medium text-ink">
                <HighlightMatch text={primaryTitle} query={query} />
              </span>
            </div>
            <p className="mt-0.5 flex items-center gap-1.5 truncate text-[13px] text-ink-secondary">
              <HighlightMatch text={primarySubtitle} query={query} />
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-md border border-line/10 bg-surface px-2 py-0.5 text-xs text-ink-muted">
            {primaryCategory}
          </span>
          <ArrowUpRight className="h-4 w-4 text-ink-muted transition group-hover:text-ink" />
        </div>
      </button>
    );
  };

  return (
    <AnimatePresence>
      {open && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label={t("Search MERIDIAN Atlas", "搜索图鉴")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/50 px-3 pt-4 pb-4 backdrop-blur-sm dark:bg-black/75 sm:px-4 sm:pt-20"
          onClick={onClose}
        >
          <m.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="flex max-h-[82dvh] w-full max-w-[580px] flex-col overflow-hidden rounded-2xl border border-line/15 bg-surface text-ink shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Clean Search Input Header */}
            <div className="flex h-14 shrink-0 items-center gap-3 border-b border-line/10 px-4">
              <Search className="h-4 w-4 shrink-0 text-ink-muted" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder={t(
                  "Search pathways, characters, Gu ranks...",
                  "搜索途径、角色、源质、境界..."
                )}
                className="w-full bg-transparent text-base text-ink placeholder:text-ink-muted outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={t("Clear query", "清空")}
                  className="rounded-lg p-1 text-ink-muted hover:bg-stage hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label={t("Close search", "关闭搜索")}
                className="shrink-0 rounded-lg border border-line/15 bg-stage/70 px-2.5 py-1 text-xs font-medium text-ink-secondary hover:text-ink"
              >
                {t("Esc", "关闭")}
              </button>
            </div>

            {/* Quick Chips when Query Empty */}
            {!query.trim() && (
              <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-line/10 px-4 py-3">
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip.query}
                    type="button"
                    onClick={() => {
                      setQuery(lang === "zh" ? chip.zh : chip.query);
                    }}
                    className="rounded-lg border border-line/12 bg-stage/70 px-3 py-1.5 text-[13px] font-medium text-ink-secondary transition hover:border-line/25 hover:text-ink"
                  >
                    {t(chip.en, chip.zh)}
                  </button>
                ))}
              </div>
            )}

            {/* Dynamic Grouped Results */}
            <div className="min-h-0 flex-1 overflow-y-auto p-2.5">
              {groupedResults.flat.length === 0 ? (
                <div className="px-4 py-12 text-center text-sm text-ink-muted">
                  {t(
                    `No entries match “${query}”.`,
                    `未找到与“${query}”匹配的词条。`
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {groupedResults.groups.map((group) => (
                    <div key={group.novelId}>
                      <div className="mb-1.5 px-3.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                        {lang === "zh" ? group.zhTitle : group.enTitle}
                      </div>
                      <div className="space-y-1">
                        {group.entries.map((item, i) =>
                          renderRow(item, group.startIndex + i)
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Minimal 1-Line Status Footer */}
            <div className="flex shrink-0 items-center justify-between border-t border-line/10 bg-stage/40 px-4 py-2.5 text-xs text-ink-muted">
              <span>
                {t(
                  `${groupedResults.flat.length} result${
                    groupedResults.flat.length === 1 ? "" : "s"
                  }`,
                  `共 ${groupedResults.flat.length} 条结果`
                )}
              </span>
              <span className="hidden sm:inline">
                {t("Enter to jump · Esc to close", "回车跳转 · Esc 关闭")}
              </span>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
