"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight, Lock, Search, X } from "lucide-react";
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
import { SpoilerLevel, useSpoiler } from "@/context/SpoilerContext";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { dispatchFocus, pulseSectionHighlight } from "@/lib/focusBus";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";

interface SearchEntry {
  id: string;
  title: string;
  zhTitle?: string;
  subtitle: string;
  zhSubtitle?: string;
  novel: "Lord of the Mysteries" | "Reverend Insanity";
  category: string;
  zhCategory?: string;
  accentColor: string;
  baseRoute: string;
  hash: string;
  focusSection: string;
  focusId: string;
  focusSub?: string;
  keywords: string;
  spoilerLevel: SpoilerLevel;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  theme: "gold" | "cinnabar";
}

const QUICK_CHIPS = [
  { query: "Fool", en: "Fool", zh: "愚者" },
  { query: "Amon", en: "Amon", zh: "阿蒙" },
  { query: "Sefirah", en: "Sefirot", zh: "源质" },
  { query: "Fang Yuan", en: "Fang Yuan", zh: "方源" },
  { query: "Rank 9", en: "Rank 9", zh: "九转" },
  { query: "Region", en: "Five Regions", zh: "五域" },
];

const CURATED_IDS = new Set([
  "lotm-pathway-fool",
  "lotm-sefirah-sefirah-castle",
  "lotm-rel-amon",
  "lotm-tarot-fool-seat",
  "ri-moment-cicada",
  "ri-region-central",
]);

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
  const { isRevealed } = useSpoiler();
  const { lang, t } = useLanguage();
  const { playTick, playChime } = useSound();
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);

  const index = useMemo<SearchEntry[]>(() => {
    const items: SearchEntry[] = [];

    for (const p of PATHWAYS) {
      const pZh = LOTM_PATHWAYS_ZH[p.id];
      items.push({
        id: `lotm-pathway-${p.id}`,
        title: `${p.name} Pathway`,
        zhTitle: `${pZh?.name ?? p.zhName}途径`,
        subtitle: `${p.archetype} · ${p.shortRole}`,
        zhSubtitle: `${pZh?.archetype ?? p.archetype} · ${pZh?.shortRole ?? p.shortRole}`,
        novel: "Lord of the Mysteries",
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
          novel: "Lord of the Mysteries",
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
        novel: "Lord of the Mysteries",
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
        novel: "Lord of the Mysteries",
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
        novel: "Lord of the Mysteries",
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
        novel: "Lord of the Mysteries",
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
        novel: "Lord of the Mysteries",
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
        novel: "Lord of the Mysteries",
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

    for (const r of GU_RANKS) {
      const rZh = RI_RANKS_ZH[r.rank];
      items.push({
        id: `ri-rank-${r.rank}`,
        title: `Rank ${r.rank} · ${r.title}`,
        zhTitle: r.zhTitle,
        subtitle: `${r.realm} · ${r.capacity}`,
        zhSubtitle: `${rZh?.realm ?? r.realm} · ${rZh?.capacity ?? r.capacity}`,
        novel: "Reverend Insanity",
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
        novel: "Reverend Insanity",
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
        novel: "Reverend Insanity",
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
        novel: "Reverend Insanity",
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
        novel: "Reverend Insanity",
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
        novel: "Reverend Insanity",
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
        novel: "Reverend Insanity",
        category: "Region",
        zhCategory: "五域",
        accentColor: reg.color,
        baseRoute: "/novels/reverend-insanity",
        hash: "fang-yuan",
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
        novel: "Reverend Insanity",
        category: "Ren Zu",
        zhCategory: "人祖传",
        accentColor: "#5BA890",
        baseRoute: "/novels/reverend-insanity",
        hash: "fang-yuan",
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
        novel: "Reverend Insanity",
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
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return index.filter((item) => CURATED_IDS.has(item.id));
    }
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          (item.zhTitle && item.zhTitle.toLowerCase().includes(q)) ||
          item.keywords.toLowerCase().includes(q) ||
          item.novel.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 20);
  }, [index, query]);

  const groupedResults = useMemo(() => {
    const lotm = results.filter((r) => r.novel === "Lord of the Mysteries");
    const ri = results.filter((r) => r.novel === "Reverend Insanity");
    return { lotm, ri, flat: [...lotm, ...ri] };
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
    playChime();
    onClose();
    setQuery("");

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
      dispatchFocus({
        section: item.focusSection,
        id: item.focusId,
        subId: item.focusSub,
      });
      const el = document.getElementById(item.hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        pulseSectionHighlight(item.hash);
      }
      return;
    }

    router.push(fullUrl);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const list = groupedResults.flat;
    if (e.key === "ArrowDown" && list.length > 0) {
      e.preventDefault();
      playTick();
      setSelectedIdx((i) => (i + 1) % list.length);
    } else if (e.key === "ArrowUp" && list.length > 0) {
      e.preventDefault();
      playTick();
      setSelectedIdx((i) => (i - 1 + list.length) % list.length);
    } else if (e.key === "Enter" && activeItem) {
      e.preventDefault();
      navigateToEntry(activeItem);
    }
  };

  const renderRow = (item: SearchEntry, flatIndex: number) => {
    const active = flatIndex === selectedIdx;
    const locked = !isRevealed(item.spoilerLevel);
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
              {locked ? (
                <>
                  <Lock className="h-3 w-3 shrink-0 text-gold" />
                  <span>{t("Spoiler shielded", "防剧透已遮罩")}</span>
                </>
              ) : (
                <HighlightMatch text={primarySubtitle} query={query} />
              )}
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
                  playTick();
                  setQuery(lang === "zh" ? chip.zh : chip.query);
                }}
                className="rounded-lg border border-line/12 bg-stage/70 px-3 py-1.5 text-[13px] font-medium text-ink-secondary transition hover:border-line/25 hover:text-ink"
              >
                {t(chip.en, chip.zh)}
              </button>
            ))}
          </div>
        )}

        {/* Single-Column Scrollable Results */}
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
              {groupedResults.lotm.length > 0 && (
                <div>
                  <div className="mb-1.5 px-3.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {t("Lord of the Mysteries", "诡秘之主")}
                  </div>
                  <div className="space-y-1">
                    {groupedResults.lotm.map((item, i) => renderRow(item, i))}
                  </div>
                </div>
              )}

              {groupedResults.ri.length > 0 && (
                <div>
                  <div className="mb-1.5 px-3.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {t("Reverend Insanity", "蛊真人")}
                  </div>
                  <div className="space-y-1">
                    {groupedResults.ri.map((item, i) =>
                      renderRow(item, groupedResults.lotm.length + i)
                    )}
                  </div>
                </div>
              )}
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
