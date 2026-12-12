"use client";

import React, { useCallback, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m } from "motion/react";
import { Brain, Network, Quote, User } from "lucide-react";
import { ExhibitionSectionHeader } from "@/components/exhibition/ExhibitionSectionHeader";
import { EASE_EDITORIAL, Reveal } from "@/components/MotionPrimitives";
import { TalismanSealStamp } from "@/components/dao/DaoArtwork";
import { useLanguage } from "@/context/LanguageContext";
import {
  DAO_CHARACTERS,
  DAO_QUOTES,
  DAO_RELATION_EDGES,
  LI_HUOWANG_TIMELINE,
} from "@/data/dao";
import { useFocusTarget } from "@/lib/focusBus";

const PROTAGONIST_PLATES = [
  {
    id: "scarlet",
    src: "/images/art/dao-hero.webp",
    label: { en: "Plate I · Red Daoist Robe", zh: "卷一 · 血染红道袍" },
  },
  {
    id: "veil",
    src: "/images/art/dao-art-veil.webp",
    label: { en: "Plate II · Copper-Coin Veil", zh: "卷二 · 铜钱遮面像" },
  },
  {
    id: "spine",
    src: "/images/art/dao-art-spine.webp",
    label: { en: "Plate III · Spine Sword", zh: "卷三 · 脊骨七星剑" },
  },
  {
    id: "daqianlu",
    src: "/images/art/dao-art-daqianlu.webp",
    label: { en: "Plate IV · Bamboo Slips", zh: "卷四 · 大千录竹简" },
  },
] as const;

export function LiHuowangDossier() {
  const { lang, t } = useLanguage();
  const [plateIdx, setPlateIdx] = useState(0);
  const [dossierPerspective, setDossierPerspective] = useState<
    "danuo" | "modern"
  >("danuo");
  const [selectedTimelineId, setSelectedTimelineId] = useState(
    LI_HUOWANG_TIMELINE[0].id
  );
  const [selectedCharId, setSelectedCharId] = useState("bai-lingmiao");
  const [selectedQuoteId, setSelectedQuoteId] = useState(DAO_QUOTES[0].id);

  const handleCharFocus = useCallback((id: string) => {
    const char = DAO_CHARACTERS.find((c) => c.id === id);
    if (char) setSelectedCharId(char.id);
  }, []);

  const handleQuoteFocus = useCallback((id: string) => {
    const q = DAO_QUOTES.find((item) => item.id === id);
    if (q) setSelectedQuoteId(q.id);
  }, []);

  const handleTimelineFocus = useCallback((id: string) => {
    const tl = LI_HUOWANG_TIMELINE.find((item) => item.id === id);
    if (tl) setSelectedTimelineId(tl.id);
  }, []);

  useFocusTarget("dao-character", handleCharFocus);
  useFocusTarget("dao-quote", handleQuoteFocus);
  useFocusTarget("dao-timeline", handleTimelineFocus);

  const activePlate = PROTAGONIST_PLATES[plateIdx] ?? PROTAGONIST_PLATES[0];
  const activeTl =
    LI_HUOWANG_TIMELINE.find((item) => item.id === selectedTimelineId) ??
    LI_HUOWANG_TIMELINE[0];
  const activeChar =
    DAO_CHARACTERS.find((c) => c.id === selectedCharId) ?? DAO_CHARACTERS[1];
  const activeQuote =
    DAO_QUOTES.find((q) => q.id === selectedQuoteId) ?? DAO_QUOTES[0];

  const charEdges = DAO_RELATION_EDGES.filter(
    (e) => e.from === activeChar.id || e.to === activeChar.id
  );

  return (
    <section
      id="li-huowang"
      className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ExhibitionSectionHeader
          theme="talisman"
          eyebrow={{
            en: "04 · Protagonist Chronicle & Cast Constellation",
            zh: "04 · 李火旺档案、群像星图与原著台词精读",
          }}
          title={{
            en: "“One Li Huowang Suffering Is Enough.”",
            zh: "“一个李火旺受苦就够了。”——双界人物网与七重蜕变",
          }}
          description={{
            en: "Switch between Da Nuo flesh and Ward #13 medical notes, trace Li Huowang across seven milestones, and explore every character bond across both worlds.",
            zh: "左侧可对照清风观肉身与现代十三号病床双重视角；右侧与下方完整呈现七个命运转折、人物因果网与八句原著独白。",
          }}
        />

        {/* 04A · Li Huowang Archival Plates + Dual Profile + 7-Node Chronicle */}
        <Reveal delay={0.06} className="mt-8">
          <div className="surface-plate rounded-2xl p-5 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Left: Archival Gallery Plate + Dual-Identity Profile Card */}
              <div className="min-w-0 space-y-4 lg:col-span-5">
                <div className="surface-plate-talisman overflow-hidden rounded-2xl">
                  {/* Archival Image Plate */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line/12 bg-[#140D10]">
                    <Image
                      src={activePlate.src}
                      alt={
                        lang === "zh"
                          ? activePlate.label.zh
                          : activePlate.label.en
                      }
                      fill
                      sizes="(min-width: 1024px) 36vw, 94vw"
                      className="object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120B0E]/85 via-transparent to-transparent" />
                    <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium tracking-wide text-[#F3EAE6]">
                        {lang === "zh"
                          ? activePlate.label.zh
                          : activePlate.label.en}
                      </span>
                      <div className="flex gap-1">
                        {PROTAGONIST_PLATES.map((plate, i) => (
                          <button
                            key={plate.id}
                            type="button"
                            onClick={() => setPlateIdx(i)}
                            className={`h-6 w-6 rounded-md border text-[11px] font-semibold transition ${
                              i === plateIdx
                                ? "border-[#D47A88] bg-[#8F2D42] text-[#FDFBF7]"
                                : "border-white/20 bg-black/50 text-[#D8CCC8] hover:text-white"
                            }`}
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Dual Dossier Body */}
                  <div className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/12 pb-3">
                      <div className="flex items-center gap-2.5">
                        <TalismanSealStamp char="火" size="md" />
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-talisman">
                            {t("Protagonist Dossier", "主角档案")}
                          </span>
                          <h3 className="font-cinzel text-xl font-bold text-ink">
                            {t("Li Huowang", "李火旺")}
                          </h3>
                        </div>
                      </div>

                      <div className="flex rounded-lg border border-line/15 bg-surface p-0.5 text-xs">
                        <button
                          type="button"
                          onClick={() => setDossierPerspective("danuo")}
                          className={`rounded-md px-2.5 py-1 font-semibold transition ${
                            dossierPerspective === "danuo"
                              ? "bg-talisman text-[#FDFBF7]"
                              : "text-ink-muted"
                          }`}
                        >
                          {t("Da Nuo", "大傩")}
                        </button>
                        <button
                          type="button"
                          onClick={() => setDossierPerspective("modern")}
                          className={`rounded-md px-2.5 py-1 font-semibold transition ${
                            dossierPerspective === "modern"
                              ? "bg-ether text-[#FDFBF7]"
                              : "text-ink-muted"
                          }`}
                        >
                          {t("Ward #13", "现代病历")}
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 space-y-3 text-sm leading-relaxed">
                      <div className="grid grid-cols-3 gap-2 rounded-xl border border-line/10 bg-surface p-2.5 text-center text-xs">
                        <div>
                          <div className="text-[10px] text-ink-muted">
                            {t("Born", "生辰")}
                          </div>
                          <div className="font-semibold text-ink">Apr 2</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-ink-muted">
                            {t("Frame", "形貌")}
                          </div>
                          <div className="font-semibold text-ink">174cm · 60kg</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-ink-muted">
                            {t("Before Illness", "病前所好")}
                          </div>
                          <div className="font-semibold text-ink">
                            {t("Games · Anime", "游戏·动漫")}
                          </div>
                        </div>
                      </div>

                      {dossierPerspective === "danuo" ? (
                        <>
                          <p className="text-ink-secondary">
                            {t(
                              "A blood-soaked red Daoist robe, a diagonal blade scar across one missing eye, a chained copper-coin veil, twin swords (Spine and Purple-Tassel) across his back, and Black Taisui tendrils sleeping under calloused forearms.",
                              "血浸透的红道袍、左眉劈至右颊的旧伤独目、细铁链垂铜钱遮面；背悬太虚脊骨剑与紫穗剑，双臂皮肉下潜伏着黑太岁的活体触须。"
                            )}
                          </p>
                          <div className="rounded-xl border border-talisman/25 bg-talisman/5 p-3">
                            <div className="text-xs font-semibold text-talisman">
                              {t("Identity Arc", "名号流变")}
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-ink">
                              {t(
                                "Xuan Yang (Zephyr Temple) → Er Jiu (Bureau) → Hong Zhong (Sitting Oblivion) → Ji Zai (Siming of Bewilderment)",
                                "玄阳（清风观药引）→ 耳玖（监天司丙帅）→ 红中（坐忘道大三元）→ 季灾（白玉京迷惘司命）"
                              )}
                            </p>
                          </div>
                        </>
                      ) : (
                        <>
                          <p className="text-ink-secondary">
                            {t(
                              "A high-school senior (around 17–20) confined to a psychiatric ward for severe schizophrenia; his parents sold their apartment to pay for treatment while childhood sweetheart Yang Na kept showing up by his bedside.",
                              "因重度精神分裂休学住院的高三少年（约 17–20 岁），父母为凑医药费变卖住房，青梅竹马杨娜始终守在病房内外。"
                            )}
                          </p>
                          <div className="rounded-xl border border-ether/30 bg-ether/5 p-3">
                            <div className="text-xs font-semibold text-ether">
                              {t("Ward Chart vs. Projection", "病历记录与投影反证")}
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-ink">
                              {t(
                                "In Qing Wanglai's side story, every Da Nuo ally maps neatly onto hospital staff as delusion therapy—until Dr. Yi Donglai runs into his unhinged doppelgänger in the corridor.",
                                "《清旺来番外》曾将整个大傩解释为 13 号床“妄想代入疗法”；但易东来在走廊迎面撞见陌生的同僚发疯，把这一闭环彻底击碎。"
                              )}
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: 7 Fate Milestones */}
              <div className="min-w-0 lg:col-span-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-talisman">
                    <Brain className="h-3.5 w-3.5" />
                    {t(
                      "Seven Turning Points & Perceived Sanity",
                      "七重命运转折与神智锚定曲线"
                    )}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {activeTl.chapters}
                  </span>
                </div>

                <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                  {LI_HUOWANG_TIMELINE.map((node) => {
                    const active = node.id === activeTl.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedTimelineId(node.id)}
                        className={`shrink-0 whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                          active
                            ? "border-talisman/55 bg-talisman/12 text-talisman"
                            : "border-line/12 bg-surface text-ink-secondary hover:text-ink"
                        }`}
                      >
                        {lang === "zh" ? node.phase.zh : node.phase.en}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <m.div
                    key={activeTl.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                    className="mt-4 rounded-2xl border border-line/12 bg-stage/60 p-5 sm:p-6"
                  >
                    <div className="space-y-4 text-sm leading-relaxed">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-cinzel text-lg font-bold text-ink sm:text-xl">
                          {lang === "zh"
                            ? activeTl.phase.zh
                            : activeTl.phase.en}
                        </h4>
                        <span className="font-mono text-xs font-semibold text-talisman">
                          {activeTl.chapters}
                        </span>
                      </div>

                      {/* Sanity Stability Meter */}
                      <div>
                        <div className="mb-1 flex justify-between text-xs font-medium text-ink-muted">
                          <span>
                            {t("Sanity Anchor", "神智与现实锚定度")}
                          </span>
                          <span className="font-mono text-talisman">
                            {activeTl.sanityScore}%
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-surface">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-talisman to-ether transition-all duration-300"
                            style={{ width: `${activeTl.sanityScore}%` }}
                          />
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-line/10 bg-surface p-3.5">
                          <div className="text-xs font-semibold text-ink-muted">
                            {t("Identity & State", "身份与心境")}
                          </div>
                          <p className="mt-1 font-medium text-talisman">
                            {lang === "zh"
                              ? activeTl.identity.zh
                              : activeTl.identity.en}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                            {lang === "zh"
                              ? activeTl.sanityState.zh
                              : activeTl.sanityState.en}
                          </p>
                        </div>
                        <div className="rounded-xl border border-talisman/25 bg-talisman/5 p-3.5">
                          <div className="text-xs font-semibold text-talisman">
                            {t("Core Price Paid", "舍去与代价")}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-ink">
                            {lang === "zh" ? activeTl.cost.zh : activeTl.cost.en}
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-line/10 pt-3">
                        <strong className="text-ink">
                          {t("Turning Point: ", "这一程发生了什么：")}
                        </strong>
                        <span className="text-ink-secondary">
                          {lang === "zh"
                            ? activeTl.turningPoint.zh
                            : activeTl.turningPoint.en}
                        </span>
                      </div>
                    </div>
                  </m.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 04B · Interactive Character Constellation & Relationship Edges */}
        <div className="mt-8">
          <div className="surface-plate rounded-2xl p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/10 pb-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-talisman">
                <Network className="h-4 w-4" />
                <span>
                  {t(
                    "04B · Dual-World Character Constellation (Da Nuo ↔ Li Huowang ↔ Modern)",
                    "04B · 双界核心群像关系星图（左大傩 · 中火旺 · 右现代）"
                  )}
                </span>
              </div>
              <span className="hidden text-xs text-ink-muted sm:inline">
                {t(
                  "Click any character node to trace bonds, parasitism & mirrors",
                  "点击星图节点，查看人物造型、结局与跨界因果连线"
                )}
              </span>
            </div>

            <div className="mt-5 grid items-start gap-6 lg:grid-cols-12">
              {/* SVG Constellation */}
              <div className="min-w-0 space-y-3 lg:col-span-7">
                <div className="surface-stage-dao overflow-hidden rounded-xl p-2 sm:p-3">
                  <svg
                    viewBox="0 0 600 340"
                    className="h-auto w-full select-none"
                    role="img"
                    aria-label={
                      lang === "zh"
                        ? "道诡异仙人物关系星图"
                        : "Dao of the Bizarre Immortal Character Relationship Map"
                    }
                  >
                    <rect width="600" height="340" rx="12" fill="#130E11" />
                    <line
                      x1="408"
                      y1="16"
                      x2="408"
                      y2="324"
                      stroke="#70B8B0"
                      strokeOpacity="0.24"
                      strokeDasharray="4 4"
                    />
                    <text
                      x="16"
                      y="24"
                      className="fill-[#E89AA4] text-[10px] font-semibold"
                    >
                      {lang === "zh" ? "大傩众生" : "DA NUO REALM"}
                    </text>
                    <text
                      x="584"
                      y="24"
                      textAnchor="end"
                      className="fill-[#8FD6CE] text-[10px] font-semibold"
                    >
                      {lang === "zh" ? "现代白塔" : "MODERN PROJECTION"}
                    </text>

                    {/* Edges */}
                    {DAO_RELATION_EDGES.map((edge) => {
                      const src = DAO_CHARACTERS.find((c) => c.id === edge.from);
                      const dst = DAO_CHARACTERS.find((c) => c.id === edge.to);
                      if (!src || !dst) return null;
                      const x1 = (src.x / 100) * 560 + 20;
                      const y1 = (src.y / 100) * 300 + 22;
                      const x2 = (dst.x / 100) * 560 + 20;
                      const y2 = (dst.y / 100) * 300 + 22;
                      const touchesActive =
                        edge.from === activeChar.id ||
                        edge.to === activeChar.id;
                      const stroke =
                        edge.kind === "mirror"
                          ? "#70B8B0"
                          : edge.kind === "antagonist"
                          ? "#E06A6A"
                          : edge.kind === "parasitic"
                          ? "#D4A359"
                          : "#D47A88";

                      return (
                        <line
                          key={edge.id}
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke={stroke}
                          strokeOpacity={touchesActive ? 0.92 : 0.2}
                          strokeWidth={touchesActive ? 2.1 : 1}
                          strokeDasharray={
                            edge.kind === "mirror" ? "4 3" : undefined
                          }
                        />
                      );
                    })}

                    {/* Nodes */}
                    {DAO_CHARACTERS.map((char) => {
                      const x = (char.x / 100) * 560 + 20;
                      const y = (char.y / 100) * 300 + 22;
                      const active = char.id === activeChar.id;

                      return (
                        <g
                          key={char.id}
                          className="cursor-pointer"
                          onClick={() => setSelectedCharId(char.id)}
                        >
                          {active && (
                            <circle
                              cx={x}
                              cy={y}
                              r="17"
                              fill={char.accentColor}
                              fillOpacity="0.22"
                              stroke={char.accentColor}
                              strokeWidth="1.2"
                            />
                          )}
                          <circle
                            cx={x}
                            cy={y}
                            r={char.id === "li-huowang" ? 11 : active ? 9 : 7}
                            fill={char.accentColor}
                            stroke="#130E11"
                            strokeWidth="1.8"
                          />
                          <text
                            x={x}
                            y={y + 20}
                            textAnchor="middle"
                            className="fill-[#F3E9E6] text-[9.5px] font-semibold"
                          >
                            {lang === "zh"
                              ? char.name.zh.split("（")[0]
                              : char.name.en.split(" (")[0]}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Single-row mobile scroll strip, wraps nicely on desktop */}
                <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                  {DAO_CHARACTERS.map((char) => (
                    <button
                      key={char.id}
                      type="button"
                      onClick={() => setSelectedCharId(char.id)}
                      className={`shrink-0 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-medium transition ${
                        char.id === activeChar.id
                          ? "border-talisman bg-talisman/15 font-semibold text-talisman"
                          : "border-line/12 bg-surface text-ink-secondary hover:text-ink"
                      }`}
                    >
                      {lang === "zh"
                        ? char.name.zh.split("（")[0]
                        : char.name.en.split(" (")[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Character Detail Panel */}
              <div className="min-w-0 lg:col-span-5">
                <AnimatePresence mode="wait">
                  <m.div
                    key={activeChar.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                    className="surface-plate-talisman rounded-2xl p-5 sm:p-6"
                  >
                    <div className="space-y-3.5 text-sm leading-relaxed">
                      <div className="flex items-start justify-between gap-2 border-b border-line/12 pb-3">
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-talisman">
                            {lang === "zh"
                              ? activeChar.faction.zh
                              : activeChar.faction.en}
                          </span>
                          <h4 className="mt-0.5 font-cinzel text-xl font-bold text-ink">
                            {lang === "zh"
                              ? activeChar.name.zh
                              : activeChar.name.en}
                          </h4>
                          {activeChar.aliases && (
                            <div className="mt-0.5 text-xs text-ink-muted">
                              {lang === "zh"
                                ? activeChar.aliases.zh
                                : activeChar.aliases.en}
                            </div>
                          )}
                        </div>
                        <User className="h-5 w-5 shrink-0 text-talisman" />
                      </div>

                      <div className="rounded-xl border border-line/10 bg-surface p-3">
                        <div className="text-xs font-semibold text-ink-muted">
                          {t("Appearance & Signature", "形貌气韵")}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-ink">
                          {lang === "zh"
                            ? activeChar.visualSpec.zh
                            : activeChar.visualSpec.en}
                        </p>
                      </div>

                      <p className="text-ink-secondary">
                        {lang === "zh" ? activeChar.arc.zh : activeChar.arc.en}
                      </p>

                      <div className="rounded-xl border-l-2 border-talisman bg-stage/70 px-3.5 py-2.5 font-cormorant text-base italic text-ink sm:text-lg">
                        {lang === "zh"
                          ? activeChar.quote.zh
                          : activeChar.quote.en}
                      </div>

                      {charEdges.length > 0 && (
                        <div className="space-y-1.5 border-t border-line/10 pt-3">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                            {t("Connected Bonds", "关联羁绊")}
                          </div>
                          {charEdges.map((edge) => (
                            <div
                              key={edge.id}
                              className="rounded-lg border border-line/10 bg-surface/80 px-3 py-2 text-xs leading-relaxed"
                            >
                              <span className="font-semibold text-talisman">
                                {lang === "zh" ? edge.label.zh : edge.label.en}
                                :{" "}
                              </span>
                              <span className="text-ink-secondary">
                                {lang === "zh"
                                  ? edge.summary.zh
                                  : edge.summary.en}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </m.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* 04C · Eight Canon Quotes Bilingual Close-Reading */}
        <div className="mt-8">
          <div className="surface-plate rounded-2xl p-5 sm:p-8">
            <div className="flex items-center justify-between gap-2 border-b border-line/10 pb-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-talisman">
                <Quote className="h-4 w-4" />
                <span>
                  {t(
                    "04C · Eight Defining Lines & Close Reading",
                    "04C · 八句原著名台词与独白精读"
                  )}
                </span>
              </div>
            </div>

            <div className="no-scrollbar mt-4 flex gap-2.5 overflow-x-auto pb-1.5 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
              {DAO_QUOTES.map((q, idx) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setSelectedQuoteId(q.id)}
                  className={`w-[235px] shrink-0 rounded-xl border p-3.5 text-left transition sm:w-auto ${
                    q.id === activeQuote.id
                      ? "border-talisman/55 bg-talisman/12"
                      : "border-line/10 bg-surface hover:border-talisman/30"
                  }`}
                >
                  <div className="text-[11px] font-semibold text-talisman">
                    0{idx + 1} · {lang === "zh" ? q.chapter.zh : q.chapter.en}
                  </div>
                  <div className="mt-1 line-clamp-2 font-cormorant text-sm font-semibold text-ink sm:text-[15px]">
                    {lang === "zh" ? q.zh : q.en}
                  </div>
                </button>
              ))}
            </div>

            <div className="surface-plate-talisman mt-5 rounded-2xl p-6 sm:p-7">
              <div className="text-xs font-semibold text-talisman">
                {lang === "zh" ? activeQuote.chapter.zh : activeQuote.chapter.en}
              </div>
              <blockquote className="mt-2 font-cormorant text-xl italic leading-relaxed text-ink sm:text-2xl">
                {lang === "zh" ? activeQuote.zh : activeQuote.en}
              </blockquote>
              <p className="mt-2 text-xs text-ink-muted sm:text-sm">
                {lang === "zh" ? activeQuote.en : activeQuote.zh}
              </p>
              <div className="mt-5 grid gap-4 border-t border-line/10 pt-4 text-sm leading-relaxed sm:grid-cols-2">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {t("Scene Context", "话音落处")}
                  </div>
                  <p className="mt-1 text-ink-secondary">
                    {lang === "zh"
                      ? activeQuote.context.zh
                      : activeQuote.context.en}
                  </p>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-talisman">
                    {t("Literary Weight", "为何震人心魄")}
                  </div>
                  <p className="mt-1 text-ink">
                    {lang === "zh"
                      ? activeQuote.analysis.zh
                      : activeQuote.analysis.en}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
