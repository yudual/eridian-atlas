"use client";

import React, { useCallback, useMemo, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Crown, Flame, ShieldAlert, Sparkles } from "lucide-react";
import { APERTURE_GRADES, GU_RANKS, VENERABLES } from "@/data/ri";
import { AnalogyCard } from "@/components/AnalogyCard";
import { EASE_EDITORIAL, Reveal, SPRING_SNAPPY } from "@/components/MotionPrimitives";
import { SpoilerGate } from "@/components/SpoilerGate";
import { CinnabarSealStamp, VenerableSealSvg } from "@/components/ri/RiArtwork";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { useFocusTarget } from "@/lib/focusBus";
import { RI_RANKS_ZH, RI_VENERABLES_ZH } from "@/data/zh-lore";

type AlignmentFilter = "All" | "Righteous" | "Demonic";
type SubTab = "aperture" | "tribulation" | "ascension";

const TRIBULATION_LEDGER = [
  {
    rank: "Rank 6",
    zhRank: "六转 · 青提仙元",
    earthly: "10 yrs",
    zhEarthly: "十年一地灾",
    heavenly: "100 yrs",
    zhHeavenly: "百年一天劫",
    grand: "—",
    zhGrand: "—",
    myriad: "—",
    zhMyriad: "—",
  },
  {
    rank: "Rank 7",
    zhRank: "七转 · 红枣仙元",
    earthly: "10 yrs",
    zhEarthly: "十年",
    heavenly: "50 yrs",
    zhHeavenly: "五十年",
    grand: "100 yrs",
    zhGrand: "百年一浩劫",
    myriad: "—",
    zhMyriad: "—",
  },
  {
    rank: "Rank 8",
    zhRank: "八转 · 白荔仙元",
    earthly: "—",
    zhEarthly: "—",
    heavenly: "10 yrs",
    zhHeavenly: "十年",
    grand: "50 yrs",
    zhGrand: "五十年",
    myriad: "100 yrs",
    zhMyriad: "百年一万劫",
  },
  {
    rank: "Rank 9",
    zhRank: "九转 · 黄杏仙元",
    earthly: "—",
    zhEarthly: "—",
    heavenly: "—",
    zhHeavenly: "—",
    grand: "10 yrs",
    zhGrand: "十年一浩劫",
    myriad: "50 yrs (Chaotic 100 yrs)",
    zhMyriad: "五十年万劫 · 百年混沌大难",
  },
];

const RANK_TRIBULATION_ZH: Record<number, string> = {
  6: "十年一地灾 · 百年一天劫",
  7: "十年一地灾 · 五十年一天劫 · 百年一浩劫",
  8: "十年一天劫 · 五十年一浩劫 · 百年一万劫",
  9: "十年一浩劫 · 五十年一万劫 · 百年一混沌大难",
};

export function CultivationLadder() {
  const { playStone, playTick } = useSound();
  const { lang, t } = useLanguage();
  const [selectedRank, setSelectedRank] = useState<number>(6);
  const [alignmentFilter, setAlignmentFilter] = useState<AlignmentFilter>("All");
  const [selectedVenerableName, setSelectedVenerableName] = useState<string>(
    VENERABLES[0].name
  );
  const [subTab, setSubTab] = useState<SubTab>("aperture");

  const handleRankFocus = useCallback((id: string) => {
    const num = Number(id);
    if (!Number.isNaN(num) && num >= 1 && num <= 9) {
      setSelectedRank(num);
    }
  }, []);

  const handleVenFocus = useCallback((id: string) => {
    if (VENERABLES.some((v) => v.name === id)) {
      setAlignmentFilter("All");
      setSelectedVenerableName(id);
    }
  }, []);

  useFocusTarget("ri-rank", handleRankFocus);
  useFocusTarget("ri-venerable", handleVenFocus);

  const activeRank =
    GU_RANKS.find((r) => r.rank === selectedRank) ?? GU_RANKS[5];

  const filteredVenerables = useMemo(() => {
    if (alignmentFilter === "All") return VENERABLES;
    return VENERABLES.filter((v) => v.alignment === alignmentFilter);
  }, [alignmentFilter]);

  const activeVenerable =
    filteredVenerables.find((v) => v.name === selectedVenerableName) ??
    filteredVenerables[0] ??
    VENERABLES[0];

  return (
    <section
      id="nine-ranks"
      className="relative border-b border-line/10 bg-canvas pb-14 pt-12 sm:pb-24 sm:pt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="grid items-start gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cinnabar">
              {t("02 · The Nine Ranks of Gu", "02 · 一转到九转修行阶梯")}
            </span>
            <h2 className="mt-2 font-cinzel text-2xl font-bold tracking-wide text-ink sm:text-4xl">
              {t(
                "From Mortal Aperture to Rank 9 Venerable",
                "从凡人开窍到九转无敌尊者"
              )}
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-secondary sm:text-base">
              {t(
                "Each Rank spans Initial, Middle, Upper, and Peak stages. Ranks 1–5 burn Primeval Essence; crossing Rank 6 shatters the aperture into a Blessed Land where every Immortal Essence tier jumps 100× in power—and Heaven comes to collect with Tribulations.",
                "一至九转每转细分初、中、高、巅峰。五转皆凡，六转碎窍化作福地仙窍：仙元每升一层威力暴涨百倍，但每隔十年、百年便要硬扛天地浩劫的收账。"
              )}
            </p>
          </div>

          <div className="lg:col-span-5">
            <AnalogyCard
              theme="ri"
              label={t("Think of It As", "通俗类比")}
              headline={t(
                "Gu Worms Are Living Apps; Primeval Essence Is Your Battery",
                "蛊虫是活体功能 App，真元仙元就是你的能量电池"
              )}
              subtext={t(
                "Ranks 1–5 upgrade battery voltage from copper to crystal. Rank 6+ turns your phone into an entire self-sustaining pocket world—taxed by lightning.",
                "一到五转是从青铜到紫晶扩容电池；六转成仙后直接化身自给自足的小世界——代价是天劫定期收租。"
              )}
            />
          </div>
        </Reveal>

        {/* 9-Rank Interactive Ladder */}
        <div className="mt-8 grid gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-6">
            {GU_RANKS.map((r) => {
              const active = r.rank === selectedRank;
              const isBoundary = r.rank === 6;
              const rZh = RI_RANKS_ZH[r.rank];
              return (
                <React.Fragment key={r.rank}>
                  {isBoundary && (
                    <div className="my-4 flex items-center gap-3 px-2 py-1">
                      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-cinnabar/60 to-transparent" />
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cinnabar/45 bg-cinnabar/10 px-3 py-1 text-xs font-semibold text-cinnabar">
                        <Flame className="h-3.5 w-3.5 shrink-0" />
                        <span>
                          {t(
                            "Ascension · Mortal vs Immortal (100× Step-up)",
                            "升仙天堑 · 凡人与蛊仙分水岭（仙元百倍跃迁）"
                          )}
                        </span>
                      </span>
                      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-cinnabar/60 to-transparent" />
                    </div>
                  )}
                  <button
                    type="button"
                    aria-expanded={active}
                    onClick={() => {
                      playStone();
                      setSelectedRank(r.rank);
                    }}
                    className={`w-full rounded-xl px-4 py-3.5 text-left transition ${
                      active
                        ? "surface-plate-cinnabar"
                        : "surface-plate hover:border-cinnabar/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 p-0.5 shadow-sm"
                          style={{ borderColor: r.essenceHex }}
                        >
                          <span className="flex h-full w-full items-center justify-center rounded-full bg-stage font-mono text-xs font-bold text-ink">
                            {lang === "zh" ? `${r.rank}转` : `R${r.rank}`}
                          </span>
                        </span>
                        <div className="min-w-0">
                          <div className="truncate font-cinzel text-[15px] font-bold text-ink">
                            {lang === "zh"
                              ? r.zhTitle
                              : `Rank ${r.rank} · ${r.title}`}
                          </div>
                          <div className="truncate text-xs text-ink-muted">
                            {lang === "zh" ? rZh?.realm : r.essenceColor}
                          </div>
                        </div>
                      </div>
                      <span className="hidden shrink-0 rounded-full border border-line/12 bg-stage/60 px-2.5 py-0.5 text-xs font-medium text-ink-secondary min-[420px]:inline-block">
                        {lang === "zh" && rZh ? rZh.capacity : r.capacity}
                      </span>
                    </div>

                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-line/10">
                      <m.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${r.powerScale}%` }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
                        className="h-full rounded-full"
                        style={{
                          backgroundColor: r.essenceHex,
                          opacity: active ? 1 : 0.65,
                        }}
                      />
                    </div>

                    {/* Inline Mobile Rank Inspector */}
                    {active && (
                      <div className="mt-3.5 border-t border-cinnabar/20 pt-3.5 lg:hidden">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold uppercase tracking-wider text-cinnabar">
                            {lang === "zh" && rZh
                              ? `${rZh.realm} · ${rZh.capacity}`
                              : `${r.realm} Tier · ${r.capacity}`}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
                            <span
                              className="h-2.5 w-2.5 rounded-full border border-line/20"
                              style={{ backgroundColor: r.essenceHex }}
                            />
                            {lang === "zh" && rZh ? rZh.essenceColor : r.essenceColor}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                          {lang === "zh" && rZh ? rZh.description : r.description}
                        </p>
                      </div>
                    )}
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          {/* Right: Rank Inspector (Desktop) + 10 Venerables */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            {(() => {
              const rZh = RI_RANKS_ZH[activeRank.rank];
              return (
                <div className="surface-plate-cinnabar hidden rounded-2xl p-6 lg:block">
                  <AnimatePresence mode="wait">
                    <m.div
                      key={activeRank.rank}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-cinnabar">
                          {lang === "zh" && rZh
                            ? `${rZh.realm} · ${activeRank.rank} 转（初/中/高/巅峰）`
                            : `${activeRank.realm} Tier · Rank ${activeRank.rank}`}
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-full border border-line/15 bg-stage/70 px-3 py-1 text-xs font-medium text-ink">
                          <span
                            className="h-2.5 w-2.5 rounded-full border border-line/20"
                            style={{ backgroundColor: activeRank.essenceHex }}
                          />
                          {lang === "zh" && rZh ? rZh.essenceColor : activeRank.essenceColor}
                        </span>
                      </div>

                      <h3 className="mt-3 font-cinzel text-2xl font-bold text-ink">
                        {lang === "zh" ? activeRank.zhTitle : activeRank.title}
                      </h3>
                      <p className="mt-3 text-[15.5px] leading-relaxed text-ink-secondary">
                        {lang === "zh" && rZh ? rZh.description : activeRank.description}
                      </p>

                      {activeRank.tribulationNote && (
                        <div className="mt-3.5 inline-flex items-center gap-2 rounded-lg border border-cinnabar/25 bg-cinnabar/10 px-3 py-1.5 text-xs font-medium text-cinnabar">
                          <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                          <span>
                            {lang === "zh"
                              ? RANK_TRIBULATION_ZH[activeRank.rank] ?? activeRank.tribulationNote
                              : activeRank.tribulationNote}
                          </span>
                        </div>
                      )}
                    </m.div>
                  </AnimatePresence>
                </div>
              );
            })()}

            {/* All 10 Rank 9 Venerables with Custom Dao Seals */}
            <div className="surface-plate rounded-2xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold">
                  <Crown className="h-4 w-4" />
                  {t("The 10 Rank 9 Venerables", "古今十大九转尊者")}
                </div>
                <div className="flex items-center gap-1.5">
                  {(["All", "Righteous", "Demonic"] as AlignmentFilter[]).map(
                    (f) => {
                      const active = alignmentFilter === f;
                      return (
                        <button
                          key={f}
                          type="button"
                          onClick={() => {
                            playTick();
                            setAlignmentFilter(f);
                          }}
                          className={`relative rounded-full px-3 py-1 text-xs font-medium transition ${
                            active
                              ? f === "Demonic"
                                ? "text-cinnabar font-semibold"
                                : f === "Righteous"
                                ? "text-jade font-semibold"
                                : "text-ink font-semibold"
                              : "border border-line/12 bg-stage/55 text-ink-muted hover:text-ink"
                          }`}
                        >
                          {active && (
                            <m.span
                              layoutId="ven-align-pill"
                              transition={SPRING_SNAPPY}
                              className={`absolute inset-0 rounded-full border ${
                                f === "Demonic"
                                  ? "border-cinnabar bg-cinnabar/15"
                                  : f === "Righteous"
                                  ? "border-jade bg-jade/15"
                                  : "border-gold bg-gold/15"
                              }`}
                            />
                          )}
                          <span className="relative z-10">
                            {f === "All"
                              ? t("All", "全部")
                              : f === "Righteous"
                              ? t("Righteous", "正道")
                              : t("Demonic", "魔道")}
                          </span>
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {filteredVenerables.map((v) => {
                  const active = v.name === activeVenerable.name;
                  const vZh = RI_VENERABLES_ZH[v.name];
                  return (
                    <button
                      key={v.name}
                      type="button"
                      onClick={() => {
                        playStone();
                        setSelectedVenerableName(v.name);
                      }}
                      className={`group flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-xs font-medium transition ${
                        active
                          ? v.alignment === "Demonic"
                            ? "border-cinnabar bg-cinnabar/15 text-cinnabar font-semibold"
                            : "border-jade bg-jade/15 text-jade font-semibold"
                          : "border-line/12 bg-stage/50 text-ink-secondary hover:border-line/25 hover:text-ink"
                      }`}
                    >
                      <CinnabarSealStamp
                        char={
                          lang === "zh"
                            ? v.sealChar
                            : v.name
                                .split(" ")
                                .slice(0, 2)
                                .map((w) => w[0])
                                .join("")
                        }
                        size="sm"
                        className={
                          v.alignment === "Righteous"
                            ? "!border-jade/75 !bg-jade/10 !text-jade"
                            : ""
                        }
                      />
                      <span className="truncate">
                        {lang === "zh"
                          ? vZh?.name ?? v.zhName
                          : v.name
                              .replace(" Immortal Venerable", "")
                              .replace(" Demon Venerable", "")}
                      </span>
                    </button>
                  );
                })}
              </div>

              {(() => {
                const vZh = RI_VENERABLES_ZH[activeVenerable.name];
                return (
                  <AnimatePresence mode="wait">
                    <m.div
                      key={activeVenerable.name}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                      className="mt-4 rounded-xl border border-line/12 bg-stage/65 p-4"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="shrink-0 rounded-xl border border-line/12 bg-canvas/80 p-2">
                          <VenerableSealSvg
                            id={activeVenerable.id}
                            color={activeVenerable.color}
                            active
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="font-cinzel text-lg font-bold text-ink">
                              {lang === "zh"
                                ? vZh?.name ?? activeVenerable.zhName
                                : activeVenerable.name}
                            </div>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                                activeVenerable.alignment === "Demonic"
                                  ? "border-cinnabar/45 bg-cinnabar/12 text-cinnabar"
                                  : "border-jade/45 bg-jade/12 text-jade"
                              }`}
                            >
                              {lang === "zh" && vZh
                                ? `${vZh.alignment} · ${vZh.path}`
                                : `${activeVenerable.alignment} · ${activeVenerable.path}`}
                            </span>
                          </div>
                          <div className="mt-0.5 text-xs text-ink-muted">
                            {lang === "zh" && vZh ? vZh.era : activeVenerable.era}
                          </div>
                        </div>
                      </div>
                      <div className="mt-3">
                        <SpoilerGate
                          requiredLevel="mid"
                          theme="ri"
                          label={t("Venerable Lore", "尊者平生剧透")}
                        >
                          <p className="text-sm leading-relaxed text-ink-secondary">
                            {lang === "zh" && vZh
                              ? vZh.signature
                              : activeVenerable.signature}
                          </p>
                        </SpoilerGate>
                      </div>
                    </m.div>
                  </AnimatePresence>
                );
              })()}
            </div>
          </div>
        </div>

        {/* Lower Mechanics Strip: Aperture Aptitude, Tribulation Ledger, & 4 Conditions of Rank 9 */}
        <Reveal className="surface-plate mt-10 rounded-2xl p-5 sm:mt-12 sm:p-7">
          <div className="flex flex-col justify-between gap-3 border-b border-line/10 pb-4 sm:flex-row sm:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-cinnabar">
                {t("Deep Mechanics · Aperture & Heaven's Toll", "底层机制 · 空窍资质、天劫与成尊铁槛")}
              </span>
              <h3 className="mt-1 font-cinzel text-xl font-bold text-ink">
                {t("Why Talent Dictates Survival—and How Venerables Break Heaven", "资质决定起跑线，天劫与四条件锁死九转巅峰")}
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "aperture", en: "Aperture Grades", zh: "空窍与资质" },
                  { id: "tribulation", en: "Tribulation Ledger", zh: "天劫账本" },
                  { id: "ascension", en: "4 Venerable Conditions", zh: "成尊四条件" },
                ] as const
              ).map((tab) => {
                const active = subTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      playTick();
                      setSubTab(tab.id);
                    }}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "border-cinnabar bg-cinnabar/15 text-cinnabar"
                        : "border-line/12 bg-stage/60 text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {t(tab.en, tab.zh)}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {subTab === "aperture" && (
              <m.div
                key="aperture"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                className="mt-5 grid gap-4 md:grid-cols-5"
              >
                {APERTURE_GRADES.map((g) => (
                  <div
                    key={g.id}
                    className="flex flex-col justify-between rounded-xl border border-line/12 bg-stage/60 p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-cinzel text-sm font-bold text-ink">
                          {lang === "zh" ? g.zhGrade : g.grade}
                        </span>
                      </div>
                      <div className="mt-1 text-xs font-medium" style={{ color: g.color }}>
                        {lang === "zh" ? g.zhCapacityRange : g.capacityRange}
                      </div>
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-line/10">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${g.percent}%`, backgroundColor: g.color }}
                        />
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary">
                        {lang === "zh" ? g.zhNote : g.note}
                      </p>
                    </div>
                    <div className="mt-3 border-t border-line/10 pt-2 text-[11px] font-semibold text-ink-muted">
                      {lang === "zh" ? g.zhCeiling : g.ceiling}
                    </div>
                  </div>
                ))}
              </m.div>
            )}

            {subTab === "tribulation" && (
              <m.div
                key="tribulation"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                className="mt-5 overflow-x-auto"
              >
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-line/15 text-xs uppercase tracking-wider text-ink-muted">
                      <th className="py-2.5 pr-4">{t("Rank & Essence", "境界与仙元")}</th>
                      <th className="py-2.5 px-3">{t("Earthly Calamity", "地灾")}</th>
                      <th className="py-2.5 px-3">{t("Heavenly Tribulation", "天劫")}</th>
                      <th className="py-2.5 px-3">{t("Grand Tribulation", "浩劫")}</th>
                      <th className="py-2.5 pl-3">{t("Myriad / Chaotic", "万劫 · 混沌大难")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/10">
                    {TRIBULATION_LEDGER.map((row) => (
                      <tr key={row.rank}>
                        <td className="py-3 pr-4 font-semibold text-ink">
                          {lang === "zh" ? row.zhRank : row.rank}
                        </td>
                        <td className="py-3 px-3 text-ink-secondary">
                          {lang === "zh" ? row.zhEarthly : row.earthly}
                        </td>
                        <td className="py-3 px-3 text-ink-secondary">
                          {lang === "zh" ? row.zhHeavenly : row.heavenly}
                        </td>
                        <td className="py-3 px-3 text-cinnabar font-medium">
                          {lang === "zh" ? row.zhGrand : row.grand}
                        </td>
                        <td className="py-3 pl-3 text-gold font-medium">
                          {lang === "zh" ? row.zhMyriad : row.myriad}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-3 text-xs text-ink-muted">
                  {t(
                    "Note: Time flows faster inside an Immortal Aperture. Every 300 aperture-years of Heavenly Tribulations advance one's survival threshold—fail once, and not even a name remains.",
                    "注：仙窍内部时间流速远快于五域外界。每隔三百年三度天劫便是一道生死槛，撑不过去连名字都留不下。"
                  )}
                </p>
              </m.div>
            )}

            {subTab === "ascension" && (
              <m.div
                key="ascension"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
              >
                {[
                  {
                    num: "01",
                    en: "White Litchi Essence",
                    zh: "八转白荔仙元底蕴",
                    enDesc: "Immortal Aperture origin must produce Rank 8 White Litchi Immortal Essence.",
                    zhDesc: "仙窍本源必须已能稳步产出八转白荔仙元，具备最顶级的真元池。",
                  },
                  {
                    num: "02",
                    en: "300,000+ Dao Marks",
                    zh: "三十万条以上道痕",
                    enDesc: "Main path must accumulate at least 300,000 Dao Marks through grueling tribulations.",
                    zhDesc: "主修流派的同源道痕必须突破三十万条，足以引动天地共鸣。",
                  },
                  {
                    num: "03",
                    en: "Supreme Grandmaster",
                    zh: "主修流派无上大宗师",
                    enDesc: "Attainment must surpass all historical predecessors to innovate new Dao frontiers.",
                    zhDesc: "流派境界必须登临“无上大宗师”，推陈出新、超越古往今来天地积累。",
                  },
                  {
                    num: "04",
                    en: "Break 3 Heaven Blockades",
                    zh: "冲破天道三重封锁",
                    enDesc: "Defy Tribulations, Lifespan limits, and Fate Gu's blockade—before Fate was shattered, Heaven chose who could become Venerable.",
                    zhDesc: "冲破灾劫、寿命与宿命三重封锁。在宿命蛊未被方源毁掉前，天意只准天定之人成尊。",
                  },
                ].map((cond) => (
                  <div
                    key={cond.num}
                    className="rounded-xl border border-cinnabar/25 bg-stage/60 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-cinnabar">
                        {cond.num}
                      </span>
                      <Sparkles className="h-3.5 w-3.5 text-gold" />
                    </div>
                    <div className="mt-1.5 font-cinzel text-sm font-bold text-ink">
                      {t(cond.en, cond.zh)}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                      {t(cond.enDesc, cond.zhDesc)}
                    </p>
                  </div>
                ))}
              </m.div>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
