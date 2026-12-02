"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, Compass, Lock, Search, X } from "lucide-react";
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
  FANG_YUAN_TIMELINE,
  FIVE_REGIONS,
  GU_RANKS,
  REN_ZU_PARABLES,
  RI_CULTURE_MEMES,
  VENERABLES,
} from "@/data/ri";
import { SpoilerLevel, useSpoiler } from "@/context/SpoilerContext";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { dispatchFocus } from "@/lib/focusBus";

type FilterCat =
  | "All"
  | "Pathways & Seq"
  | "Characters"
  | "World & Lore"
  | "Gu & Venerables";

interface SearchEntry {
  id: string;
  title: string;
  zhTitle?: string;
  subtitle: string;
  detail: string;
  novel: "Lord of the Mysteries" | "Reverend Insanity";
  category: string;
  filterGroup: Exclude<FilterCat, "All">;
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

const FILTER_TABS: { id: FilterCat; zh: string }[] = [
  { id: "All", zh: "全部" },
  { id: "Pathways & Seq", zh: "途径与序列" },
  { id: "Characters", zh: "角色" },
  { id: "World & Lore", zh: "世界观与文化" },
  { id: "Gu & Venerables", zh: "蛊界与尊者" },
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
            className="rounded-[3px] bg-gold/20 px-0.5 text-gold-bright"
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

export function SearchModal({ open, onClose, theme }: SearchModalProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { isRevealed } = useSpoiler();
  const { lang, t } = useLanguage();
  const { playTick, playChime } = useSound();
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [filterCat, setFilterCat] = useState<FilterCat>("All");
  const [selectedIdx, setSelectedIdx] = useState(0);

  const index = useMemo<SearchEntry[]>(() => {
    const items: SearchEntry[] = [];

    for (const p of PATHWAYS) {
      items.push({
        id: `lotm-pathway-${p.id}`,
        title: `${p.name} Pathway`,
        zhTitle: p.zhName,
        subtitle: `${p.archetype} — ${p.shortRole}`,
        detail: `Belongs to the ${p.sefirahId.replace(/-/g, " ")} group. Climbs from Sequence 9 (${p.sequences[0].name}) to Sequence 0 (${p.sequences[9].name}).`,
        novel: "Lord of the Mysteries",
        category: "Pathway",
        filterGroup: "Pathways & Seq",
        accentColor: p.color,
        baseRoute: "/novels/lord-of-the-mysteries",
        hash: "pathways",
        focusSection: "pathway",
        focusId: p.id,
        keywords: `${p.name} ${p.zhName} ${p.archetype} ${p.shortRole} ${p.sefirahId} lotm xuanhuan`,
        spoilerLevel: "safe",
      });

      for (const s of p.sequences) {
        items.push({
          id: `lotm-seq-${p.id}-${s.seq}`,
          title: `Seq ${s.seq}: ${s.name}`,
          zhTitle: s.zhName,
          subtitle: `${p.name} Pathway · ${s.tier} Tier`,
          detail: `${s.power} Notable Beyonder: ${s.notableCharacter}.`,
          novel: "Lord of the Mysteries",
          category: `Seq ${s.seq}`,
          filterGroup: "Pathways & Seq",
          accentColor: p.color,
          baseRoute: "/novels/lord-of-the-mysteries",
          hash: "pathways",
          focusSection: "pathway",
          focusId: p.id,
          focusSub: String(s.seq),
          keywords: `sequence ${s.seq} seq ${s.seq} ${s.name} ${s.zhName} ${p.name} ${s.tier} ${s.power} ${s.notableCharacter}`,
          spoilerLevel: s.characterSpoiler,
        });
      }
    }

    for (const s of SEFIROT) {
      items.push({
        id: `lotm-sefirah-${s.id}`,
        title: s.name,
        zhTitle: s.zhName,
        subtitle: `${s.domain} · ${s.pillarStatus}`,
        detail: `${s.description} Above the Sequence: ${s.greatOldOne}.`,
        novel: "Lord of the Mysteries",
        category: "Sefirah",
        filterGroup: "World & Lore",
        accentColor: s.color,
        baseRoute: "/novels/lord-of-the-mysteries",
        hash: "sefirot",
        focusSection: "sefirah",
        focusId: s.id,
        keywords: `${s.name} ${s.zhName} ${s.domain} ${s.greatOldOne} ${s.pillarStatus} ${s.description}`,
        spoilerLevel: s.spoilerLevel,
      });
    }

    for (const e of EPOCHS) {
      items.push({
        id: `lotm-epoch-${e.id}`,
        title: `${e.number}: ${e.name}`,
        zhTitle: e.zhName,
        subtitle: e.keyEvent,
        detail: e.buriedTruth,
        novel: "Lord of the Mysteries",
        category: "Epoch",
        filterGroup: "World & Lore",
        accentColor: "#E8C476",
        baseRoute: "/novels/lord-of-the-mysteries",
        hash: "epochs",
        focusSection: "epoch",
        focusId: e.id,
        keywords: `${e.number} ${e.name} ${e.zhName} ${e.keyEvent} ${e.officialScripture} ${e.buriedTruth}`,
        spoilerLevel: e.spoilerLevel,
      });
    }

    for (const d of ORTHODOX_DEITIES) {
      items.push({
        id: `lotm-deity-${d.name}`,
        title: d.name,
        zhTitle: d.zhName,
        subtitle: `Orthodox Deity · ${d.pathway} Pathway`,
        detail: d.note,
        novel: "Lord of the Mysteries",
        category: "Deity",
        filterGroup: "World & Lore",
        accentColor: d.betrayedASG ? "#E8C476" : "#9DE2EE",
        baseRoute: "/novels/lord-of-the-mysteries",
        hash: "epochs",
        focusSection: "deity",
        focusId: d.name,
        keywords: `${d.name} ${d.zhName} ${d.pathway} ${d.note} orthodox god`,
        spoilerLevel: d.betrayedASG ? "full" : "safe",
      });
    }

    for (const t of TAROT_CLUB) {
      items.push({
        id: `lotm-tarot-${t.id}`,
        title: `${t.codename} — Tarot Club`,
        zhTitle: t.zhCodename,
        subtitle: `${t.pathway} · ${t.faction}`,
        detail: `${t.hiddenIdentity} (${t.cnNickname})`,
        novel: "Lord of the Mysteries",
        category: "Tarot Seat",
        filterGroup: "Characters",
        accentColor: "#E8C476",
        baseRoute: "/novels/lord-of-the-mysteries",
        hash: "tarot-club",
        focusSection: "tarot",
        focusId: t.id,
        keywords: `${t.codename} ${t.zhCodename} ${t.pathway} ${t.hiddenIdentity} ${t.cnNickname} ${t.publicPersona}`,
        spoilerLevel: t.identitySpoiler,
      });
    }

    for (const r of RELATIONSHIP_NODES) {
      items.push({
        id: `lotm-rel-${r.id}`,
        title: `${r.name} (${r.relationLabel})`,
        zhTitle: r.zhName,
        subtitle: `${r.role} · ${r.pathway}`,
        detail: r.summary,
        novel: "Lord of the Mysteries",
        category: "Constellation",
        filterGroup: "Characters",
        accentColor:
          r.relationToKlein === "nemesis"
            ? "#E85D5D"
            : r.relationToKlein === "complex"
            ? "#B79AEF"
            : "#E8C476",
        baseRoute: "/novels/lord-of-the-mysteries",
        hash: "tarot-club",
        focusSection: "relationship",
        focusId: r.id,
        keywords: `${r.name} ${r.zhName} ${r.role} ${r.pathway} ${r.relationLabel} ${r.summary}`,
        spoilerLevel: r.spoilerLevel,
      });
    }

    for (const c of CULTURE_ENTRIES) {
      items.push({
        id: `lotm-culture-${c.id}`,
        title: c.title,
        zhTitle: c.zhTerm,
        subtitle: `${c.tag} · ${c.sourceVol}`,
        detail: `${c.summary} ${c.insight}`,
        novel: "Lord of the Mysteries",
        category: "Fandom",
        filterGroup: "World & Lore",
        accentColor: "#E8C476",
        baseRoute: "/novels/lord-of-the-mysteries",
        hash: "culture",
        focusSection: "lotm-culture",
        focusId: c.id,
        keywords: `${c.title} ${c.zhTerm} ${c.tag} ${c.summary} ${c.insight} lotm meme`,
        spoilerLevel: "safe",
      });
    }

    for (const r of GU_RANKS) {
      items.push({
        id: `ri-rank-${r.rank}`,
        title: `Rank ${r.rank} · ${r.title}`,
        zhTitle: r.zhTitle,
        subtitle: `${r.realm} Tier · ${r.capacity}`,
        detail: r.description,
        novel: "Reverend Insanity",
        category: `Rank ${r.rank}`,
        filterGroup: "Gu & Venerables",
        accentColor: r.essenceHex,
        baseRoute: "/novels/reverend-insanity",
        hash: "nine-ranks",
        focusSection: "ri-rank",
        focusId: String(r.rank),
        keywords: `rank ${r.rank} ${r.title} ${r.zhTitle} ${r.essenceColor} ${r.capacity} ${r.description} xianxia cultivation`,
        spoilerLevel: "safe",
      });
    }

    for (const v of VENERABLES) {
      items.push({
        id: `ri-ven-${v.name}`,
        title: v.name,
        zhTitle: v.zhName,
        subtitle: `${v.alignment} · ${v.path}`,
        detail: `${v.era} — ${v.signature}`,
        novel: "Reverend Insanity",
        category: "Venerable",
        filterGroup: "Gu & Venerables",
        accentColor: v.alignment === "Demonic" ? "#C83E37" : "#5BA890",
        baseRoute: "/novels/reverend-insanity",
        hash: "nine-ranks",
        focusSection: "ri-venerable",
        focusId: v.name,
        keywords: `${v.name} ${v.zhName} ${v.path} ${v.era} ${v.alignment} ${v.signature}`,
        spoilerLevel: "mid",
      });
    }

    for (const m of FANG_YUAN_MOMENTS) {
      items.push({
        id: `ri-moment-${m.id}`,
        title: m.title,
        zhTitle: m.zhTitle,
        subtitle: m.guName,
        detail: m.summary,
        novel: "Reverend Insanity",
        category: "Fang Yuan",
        filterGroup: "Characters",
        accentColor: "#C83E37",
        baseRoute: "/novels/reverend-insanity",
        hash: "fang-yuan",
        focusSection: "ri-moment",
        focusId: m.id,
        keywords: `${m.title} ${m.zhTitle} ${m.guName} ${m.summary} fang yuan`,
        spoilerLevel: m.id === "perseverance" ? "mid" : "safe",
      });
    }

    for (const tl of FANG_YUAN_TIMELINE) {
      items.push({
        id: `ri-tl-${tl.id}`,
        title: tl.title,
        zhTitle: tl.zhTitle,
        subtitle: `${tl.era} · ${tl.rank}`,
        detail: tl.summary,
        novel: "Reverend Insanity",
        category: "Timeline",
        filterGroup: "Characters",
        accentColor: "#C83E37",
        baseRoute: "/novels/reverend-insanity",
        hash: "fang-yuan",
        focusSection: "ri-timeline",
        focusId: tl.id,
        keywords: `${tl.title} ${tl.zhTitle} ${tl.era} ${tl.rank} ${tl.summary}`,
        spoilerLevel: tl.spoilerLevel,
      });
    }

    for (const reg of FIVE_REGIONS) {
      items.push({
        id: `ri-region-${reg.id}`,
        title: reg.name,
        zhTitle: reg.zhName,
        subtitle: `${reg.terrain} · ${reg.rulingPower}`,
        detail: reg.fangYuanArc,
        novel: "Reverend Insanity",
        category: "Gu World",
        filterGroup: "Gu & Venerables",
        accentColor: reg.color,
        baseRoute: "/novels/reverend-insanity",
        hash: "fang-yuan",
        focusSection: "ri-region",
        focusId: reg.id,
        keywords: `${reg.name} ${reg.zhName} ${reg.terrain} ${reg.rulingPower} ${reg.fangYuanArc}`,
        spoilerLevel: reg.spoilerLevel,
      });
    }

    for (const p of REN_ZU_PARABLES) {
      items.push({
        id: `ri-parable-${p.id}`,
        title: p.title,
        zhTitle: p.zhTitle,
        subtitle: `Legends of Ren Zu · ${p.guFeatured}`,
        detail: `${p.parable} Meaning: ${p.meaning}`,
        novel: "Reverend Insanity",
        category: "Ren Zu",
        filterGroup: "World & Lore",
        accentColor: "#5BA890",
        baseRoute: "/novels/reverend-insanity",
        hash: "fang-yuan",
        focusSection: "ri-parable",
        focusId: p.id,
        keywords: `${p.title} ${p.zhTitle} ${p.guFeatured} ${p.parable} ${p.meaning}`,
        spoilerLevel: "safe",
      });
    }

    for (const rm of RI_CULTURE_MEMES) {
      items.push({
        id: `ri-culture-${rm.id}`,
        title: rm.title,
        zhTitle: rm.zhTerm,
        subtitle: rm.tag,
        detail: `${rm.teaser} ${rm.deepDive}`,
        novel: "Reverend Insanity",
        category: "Fandom",
        filterGroup: "World & Lore",
        accentColor: "#C83E37",
        baseRoute: "/novels/reverend-insanity",
        hash: "culture",
        focusSection: "ri-culture",
        focusId: rm.id,
        keywords: `${rm.title} ${rm.zhTerm} ${rm.tag} ${rm.teaser} ${rm.deepDive} ri meme`,
        spoilerLevel: "safe",
      });
    }

    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const byCategory =
      filterCat === "All"
        ? index
        : index.filter((item) => item.filterGroup === filterCat);

    if (!q) {
      if (filterCat === "All") {
        return byCategory.filter((item) =>
          [
            "lotm-pathway-fool",
            "lotm-sefirah-sefirah-castle",
            "lotm-rel-amon",
            "lotm-tarot-fool-seat",
            "ri-ven-Red Lotus Demon Venerable",
            "ri-moment-cicada",
            "ri-region-central",
            "lotm-culture-monocle-ptsd",
          ].includes(item.id)
        );
      }
      return byCategory.slice(0, 10);
    }

    return byCategory
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          (item.zhTitle && item.zhTitle.toLowerCase().includes(q)) ||
          item.keywords.toLowerCase().includes(q) ||
          item.novel.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 24);
  }, [index, query, filterCat]);

  const groupedResults = useMemo(() => {
    const lotm = results.filter((r) => r.novel === "Lord of the Mysteries");
    const ri = results.filter((r) => r.novel === "Reverend Insanity");
    const flat: SearchEntry[] = [...lotm, ...ri];
    return { lotm, ri, flat };
  }, [results]);

  const activeItem = groupedResults.flat[selectedIdx] ?? groupedResults.flat[0];

  useEffect(() => {
    setSelectedIdx(0);
  }, [query, filterCat, open]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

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
      }
      return;
    }

    router.push(fullUrl);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const list = groupedResults.flat;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (list.length > 0) {
        playTick();
        setSelectedIdx((i) => (i + 1) % list.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (list.length > 0) {
        playTick();
        setSelectedIdx((i) => (i - 1 + list.length) % list.length);
      }
    } else if (e.key === "Enter" && activeItem) {
      e.preventDefault();
      navigateToEntry(activeItem);
    }
  };

  const isRi = theme === "cinnabar";
  const activeLocked = activeItem ? !isRevealed(activeItem.spoilerLevel) : false;

  const renderResultRow = (item: SearchEntry, flatIndex: number) => {
    const active = flatIndex === selectedIdx;
    const locked = !isRevealed(item.spoilerLevel);

    return (
      <button
        key={item.id}
        type="button"
        onMouseEnter={() => setSelectedIdx(flatIndex)}
        onClick={() => navigateToEntry(item)}
        className={`group relative flex w-full items-center justify-between gap-2.5 rounded-xl px-3 py-3 text-left transition-all duration-150 sm:gap-3 sm:px-3.5 sm:py-2.5 ${
          active ? "bg-white/[0.065]" : "hover:bg-white/[0.03]"
        }`}
      >
        {/* Subtle luminous vertical bar on selected row */}
        {active && (
          <span
            aria-hidden="true"
            className="absolute inset-y-2 left-0 w-[2.5px] rounded-full"
            style={{ backgroundColor: item.accentColor }}
          />
        )}

        <div className="flex min-w-0 flex-1 items-center gap-3 pl-1">
          {/* Canonical color orb */}
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full transition-transform duration-150"
            style={{
              backgroundColor: item.accentColor,
              boxShadow: active ? `0 0 10px ${item.accentColor}` : "none",
              transform: active ? "scale(1.2)" : "scale(1)",
            }}
          />

          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2">
              <span className="truncate text-[13.5px] font-medium text-[#F4F1EA]">
                <HighlightMatch
                  text={lang === "zh" && item.zhTitle ? item.zhTitle : item.title}
                  query={query}
                />
              </span>
              {(lang === "zh" ? item.title : item.zhTitle) && (
                <span className="hidden truncate font-mono text-[10px] text-[#787E92] sm:inline">
                  {lang === "zh" ? item.title : item.zhTitle}
                </span>
              )}
            </div>
            <p className="mt-0.5 flex items-center gap-1.5 truncate text-[11px] text-[#8E93A4]">
              {locked ? (
                <>
                  <Lock className="h-2.5 w-2.5 shrink-0 text-gold/75" />
                  <span>{t("Protected by Spoiler Shield", "防剧透已遮罩")}</span>
                </>
              ) : (
                <HighlightMatch text={item.subtitle} query={query} />
              )}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#72778C]">
            {item.category}
          </span>
          <ArrowUpRight
            className={`h-3.5 w-3.5 transition ${
              active
                ? "translate-x-0.5 -translate-y-0.5 text-[#F4F1EA]"
                : "text-[#4D5263] group-hover:text-[#9AA0B4]"
            }`}
          />
        </div>
      </button>
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search MERIDIAN Atlas"
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/80 px-2.5 pt-3 pb-3 backdrop-blur-xl sm:px-4 sm:pt-20"
      onClick={onClose}
    >
      <div
        className="animate-menu-reveal relative flex max-h-[86dvh] w-full max-w-[880px] flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0A0C12]/95 shadow-[0_40px_120px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-3xl sm:max-h-[80vh] sm:rounded-[22px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Whisper-soft top theme glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 opacity-40"
          style={{
            background: isRi
              ? "radial-gradient(60% 100% at 50% 0%, rgba(200,62,55,0.28), transparent)"
              : "radial-gradient(60% 100% at 50% 0%, rgba(232,196,118,0.22), transparent)",
          }}
        />

        {/* Airy Spotlight Search Header */}
        <div className="relative z-10 flex h-14 shrink-0 items-center gap-3 border-b border-white/[0.08] px-4 sm:h-16 sm:gap-3.5 sm:px-6">
          <Search
            className={`h-[18px] w-[18px] shrink-0 ${
              isRi ? "text-cinnabar" : "text-gold"
            }`}
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder={t(
              "Search pathways, characters, Gu...",
              "搜索途径、序列、人物、源质、蛊界境界..."
            )}
            className="w-full bg-transparent text-base text-[#F7F3EA] placeholder:text-[#6B7085]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear query"
              className="rounded-full p-1.5 text-[#7D8296] transition hover:bg-white/[0.06] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="shrink-0 rounded-md border border-white/15 bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] tracking-widest text-[#9AA0B4] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition hover:border-white/30 hover:text-white"
          >
            <span className="sm:hidden">{t("CLOSE", "关闭")}</span>
            <span className="hidden sm:inline">ESC</span>
          </button>
        </div>

        {/* Clean Underline Segmented Tabs (No Pill Clutter) */}
        <div className="no-scrollbar relative z-10 flex h-11 shrink-0 items-center gap-4 overflow-x-auto border-b border-white/[0.08] px-4 sm:gap-5 sm:px-6">
          {FILTER_TABS.map((cat) => {
            const active = filterCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  playTick();
                  setFilterCat(cat.id);
                }}
                className={`relative flex h-full shrink-0 items-center font-mono text-[11px] tracking-wider transition ${
                  active
                    ? isRi
                      ? "text-red-200"
                      : "text-gold-bright"
                    : "text-[#7A7F94] hover:text-[#D5D1C8]"
                }`}
              >
                <span>{t(cat.id, cat.zh)}</span>
                {active && (
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full ${
                      isRi ? "bg-cinnabar" : "bg-gold"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Sculptural Two-Column Spotlight Body */}
        <div className="relative z-10 grid min-h-0 flex-1 overflow-hidden md:grid-cols-12">
          {/* Left Column: Calm Grouped Results */}
          <div className="h-full overflow-y-auto border-b border-white/[0.08] p-2.5 sm:p-3 md:col-span-7 md:max-h-[56vh] md:border-b-0 md:border-r">
            {groupedResults.flat.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
                <Compass className="h-7 w-7 text-[#555A6E]" />
                <p className="mt-3 text-xs text-[#8E93A4]">
                  {t(
                    `No entries match “${query}” in ${filterCat}.`,
                    `未找到与“${query}”匹配的词条。`
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setFilterCat("All");
                  }}
                  className="mt-3 font-mono text-[11px] text-gold hover:underline"
                >
                  {t("Reset filter", "重置筛选")}
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                {!query.trim() && filterCat === "All" && (
                  <div className="px-3 pt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#6E7387]">
                    {t("Curated Highlights", "精选推荐词条")}
                  </div>
                )}

                {groupedResults.lotm.length > 0 && (
                  <div>
                    <div className="mb-1.5 flex items-center justify-between px-3 font-mono text-[10px] uppercase tracking-[0.2em] text-gold/75">
                      <span>{t("Lord of the Mysteries · #LOTM", "诡秘之主 · #LOTM")}</span>
                      <span className="text-[#6E7387]">
                        {groupedResults.lotm.length}
                      </span>
                    </div>
                    <div className="space-y-0.5">
                      {groupedResults.lotm.map((item, i) =>
                        renderResultRow(item, i)
                      )}
                    </div>
                  </div>
                )}

                {groupedResults.ri.length > 0 && (
                  <div>
                    <div className="mb-1.5 flex items-center justify-between px-3 font-mono text-[10px] uppercase tracking-[0.2em] text-cinnabar">
                      <span>{t("Reverend Insanity · #RI", "蛊真人 · #RI")}</span>
                      <span className="text-[#6E7387]">
                        {groupedResults.ri.length}
                      </span>
                    </div>
                    <div className="space-y-0.5">
                      {groupedResults.ri.map((item, i) =>
                        renderResultRow(item, groupedResults.lotm.length + i)
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Live Color-Reactive Museum Preview Plaque */}
          <div className="relative hidden flex-col justify-between overflow-hidden bg-[#07080D]/75 p-6 md:col-span-5 md:flex">
            {activeItem ? (
              <>
                {/* Ambient glow dynamically matching the highlighted item's color */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 rounded-full blur-3xl transition-colors duration-300"
                  style={{ backgroundColor: `${activeItem.accentColor}1E` }}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono text-[10px] uppercase tracking-[0.2em]"
                      style={{ color: activeItem.accentColor }}
                    >
                      {activeItem.novel}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#787E92]">
                      {activeItem.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-cinzel text-2xl font-bold leading-snug text-[#F7F3EA]">
                    {activeItem.title}
                  </h3>
                  {activeItem.zhTitle && (
                    <div className="mt-1 font-mono text-xs text-[#9AA0B4]">
                      {activeItem.zhTitle}
                    </div>
                  )}

                  <div className="my-5 h-px w-full bg-gradient-to-r from-white/15 via-white/10 to-transparent" />

                  {activeLocked ? (
                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-gold">
                        <Lock className="h-3.5 w-3.5" />
                        <span>{t("Spoiler Shield Active", "防剧透保护中")}</span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#9AA0B4]">
                        {t(
                          "This entry holds mid-to-late story lore. Jump to the exhibit to reveal it individually.",
                          "该词条包含中后期关键剧情，可点击跳转后单独揭晓。"
                        )}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      <p className="text-xs font-medium text-[#E9E4D8]">
                        {activeItem.subtitle}
                      </p>
                      <p className="text-xs leading-relaxed text-[#A3A7B8]">
                        {activeItem.detail}
                      </p>
                    </div>
                  )}
                </div>

                <div className="relative z-10 mt-6 pt-4">
                  <button
                    type="button"
                    onClick={() => navigateToEntry(activeItem)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-xs font-semibold uppercase tracking-widest transition ${
                      activeItem.novel === "Reverend Insanity"
                        ? "btn-luxury-cinnabar text-red-100"
                        : "btn-luxury-gold text-gold-bright"
                    }`}
                  >
                    <span>{t("Jump & Highlight", "定位并跳转")}</span>
                    <span className="rounded border border-white/20 bg-black/30 px-1.5 py-0.5 font-mono text-[10px]">
                      ↵
                    </span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-[#6D7286]">
                {t("Select an entry to preview.", "选择词条以预览详情。")}
              </div>
            )}
          </div>
        </div>

        {/* Matte Physical Keycap Footer */}
        <div className="relative z-10 flex shrink-0 items-center justify-between border-t border-white/[0.07] bg-black/40 px-4 py-2 font-mono text-[10px] text-[#72778C] sm:px-6 sm:py-2.5">
          <div className="hidden items-center gap-3 md:flex">
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 text-[9px] text-[#B8B4AA]">
                ↑
              </kbd>
              <kbd className="rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 text-[9px] text-[#B8B4AA]">
                ↓
              </kbd>
              <span>{t("Navigate", "选择")}</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 text-[9px] text-[#B8B4AA]">
                ↵
              </kbd>
              <span>{t("Open", "打开")}</span>
            </span>
          </div>
          <span className="md:hidden">{t("Tap any entry to jump", "点击词条直接定位")}</span>
          <span>
            {groupedResults.flat.length}{" "}
            {t(
              `result${groupedResults.flat.length === 1 ? "" : "s"}`,
              "条结果"
            )}
            <span className="hidden md:inline"> · ⌘K</span>
          </span>
        </div>
      </div>
    </div>
  );
}
