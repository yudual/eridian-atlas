"use client";

import React, { useCallback, useMemo, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Crown, Flame } from "lucide-react";
import { GU_RANKS, VENERABLES } from "@/data/ri";
import { AnalogyCard } from "@/components/AnalogyCard";
import { EASE_EDITORIAL, Reveal, SPRING_SNAPPY } from "@/components/MotionPrimitives";
import { SpoilerGate } from "@/components/SpoilerGate";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { useFocusTarget } from "@/lib/focusBus";
import { RI_RANKS_ZH, RI_VENERABLES_ZH } from "@/data/zh-lore";

type AlignmentFilter = "All" | "Righteous" | "Demonic";

export function CultivationLadder() {
  const { playStone, playTick } = useSound();
  const { lang, t } = useLanguage();
  const [selectedRank, setSelectedRank] = useState<number>(6);
  const [alignmentFilter, setAlignmentFilter] = useState<AlignmentFilter>("All");
  const [selectedVenerableName, setSelectedVenerableName] = useState<string>(
    VENERABLES[0].name
  );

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
                "Gu Masters nurture living insects called Gu worms inside an inner primeval sea. Crossing Rank 5 to Rank 6 shatters your aperture into an entire pocket universe.",
                "蛊师以体内真元海温养天地真精所化的“蛊虫”。五转升六转需渡三气归一天劫，碎窍化作一方自给自足的福地小世界。"
              )}
            </p>
          </div>

          <div className="lg:col-span-5">
            <AnalogyCard
              theme="ri"
              label={t("Think of It As", "通俗类比")}
              headline={t(
                "Gu Worms Are Living Apps; Primeval Essence Is Your Battery",
                "蛊虫是活体功能 App，真元海就是你的电池容量"
              )}
              subtext={t(
                "Ranks 1–5 upgrade battery voltage from copper to crystal. Rank 6+ turns your phone into an entire self-sustaining ecosystem.",
                "一到五转是从青铜到紫晶不断扩容电池；六转成仙之后，体内直接进化成一个独立运转的生态系统。"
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
                            "Ascension · Mortal vs Immortal",
                            "升仙天堑 · 凡人与蛊仙分水岭"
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
                            {lang === "zh" ? r.title : r.zhTitle}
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
                            ? `${rZh.realm} · ${activeRank.rank} 转`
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
                    </m.div>
                  </AnimatePresence>
                </div>
              );
            })()}

            {/* All 10 Rank 9 Venerables */}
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

              <div className="mt-4 flex flex-wrap gap-2">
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
                      className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? v.alignment === "Demonic"
                            ? "border-cinnabar bg-cinnabar/15 text-cinnabar font-semibold"
                            : "border-jade bg-jade/15 text-jade font-semibold"
                          : "border-line/12 bg-stage/50 text-ink-secondary hover:border-line/25 hover:text-ink"
                      }`}
                    >
                      {lang === "zh"
                        ? vZh?.name ?? v.zhName
                        : v.name
                            .replace(" Immortal Venerable", "")
                            .replace(" Demon Venerable", "")}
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
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="font-cinzel text-lg font-bold text-ink">
                          {lang === "zh"
                            ? vZh?.name ?? activeVenerable.zhName
                            : activeVenerable.name}
                        </div>
                        <span
                          className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${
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
                      <div className="mt-1 text-xs text-ink-muted">
                        {lang === "zh" && vZh
                          ? `${activeVenerable.name} · ${vZh.era}`
                          : `${activeVenerable.zhName} · ${activeVenerable.era}`}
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
      </div>
    </section>
  );
}
