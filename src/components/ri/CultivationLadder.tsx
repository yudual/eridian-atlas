"use client";

import React, { useCallback, useMemo, useState } from "react";
import { Crown, Flame } from "lucide-react";
import { GU_RANKS, VENERABLES } from "@/data/ri";
import { AnalogyCard } from "@/components/AnalogyCard";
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
    <section id="nine-ranks" className="relative bg-[#0A0908] pb-14 sm:pb-24">
      <div className="hairline-divider-cinnabar mb-12 sm:mb-24" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-start gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-cinnabar">
              {t("02 · THE NINE RANKS OF GU", "02 · 一转到九转修行阶梯")}
            </span>
            <h2 className="mt-2 font-cinzel text-2xl font-bold tracking-wide text-metallic-ink sm:text-4xl">
              {t(
                "From Mortal Aperture to Rank 9 Venerable",
                "从凡人开窍到九转无敌尊者"
              )}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A8A096] sm:text-base">
              {t(
                "In the Gu World, humans don’t cast spells with innate mana—they nurture living insects called Gu worms inside an inner primeval sea. Crossing Rank 5 to Rank 6 shatters your aperture into an entire pocket universe.",
                "蛊师不凭空凝聚灵力，而是以体内真元海温养天地真精所化的“蛊虫”。五转升六转需渡三气归一天劫，碎窍化作一方自给自足的福地小世界。"
              )}
            </p>
          </div>

          <div className="lg:col-span-5">
            <AnalogyCard
              theme="ri"
              label={t("THINK OF IT AS", "通俗类比")}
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
        </div>

        {/* 9-Rank Interactive Ladder with Power Scale Bars */}
        <div className="mt-8 grid gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-6">
            {GU_RANKS.map((r) => {
              const active = r.rank === selectedRank;
              const isBoundary = r.rank === 6;
              const rZh = RI_RANKS_ZH[r.rank];
              return (
                <React.Fragment key={r.rank}>
                  {isBoundary && (
                    <div className="my-3 flex items-center gap-2 px-1 py-1 sm:gap-3 sm:px-2">
                      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-cinnabar to-transparent" />
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cinnabar/60 bg-cinnabar/15 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-red-200 sm:px-3 sm:text-[10px] sm:tracking-[0.18em]">
                        <Flame className="h-3 w-3 shrink-0 text-cinnabar" />
                        <span>
                          {t(
                            "Ascension · Mortal vs Immortal",
                            "升仙天堑 · 凡人与蛊仙分水岭"
                          )}
                        </span>
                      </span>
                      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-cinnabar to-transparent" />
                    </div>
                  )}
                  <button
                    type="button"
                    aria-expanded={active}
                    onClick={() => {
                      playStone();
                      setSelectedRank(r.rank);
                    }}
                    className={`w-full rounded-xl px-3.5 py-3 text-left transition sm:px-4 ${
                      active
                        ? "surface-plate-cinnabar"
                        : "surface-plate hover:border-cinnabar/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2.5 sm:gap-3">
                      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 font-mono text-xs font-bold text-[#0A0908] shadow-[inset_0_1px_2px_rgba(255,255,255,0.45),0_2px_8px_rgba(0,0,0,0.6)]"
                          style={{
                            background: `radial-gradient(circle at 30% 30%, #FFFFFFAA 0%, ${r.essenceHex} 55%, #0A090855 100%)`,
                          }}
                        >
                          {lang === "zh" ? `${r.rank}转` : `R${r.rank}`}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate font-cinzel text-sm font-bold text-[#F4EFE6]">
                            {lang === "zh"
                              ? r.zhTitle
                              : `Rank ${r.rank} · ${r.title}`}
                          </div>
                          <div className="truncate font-mono text-[10px] text-[#9E958A]">
                            {lang === "zh" ? r.title : r.zhTitle}
                          </div>
                        </div>
                      </div>
                      <span className="hidden shrink-0 rounded-full border border-white/10 px-2 py-0.5 font-mono text-[9.5px] text-[#C8C0B4] min-[400px]:inline-block sm:px-2.5 sm:text-[10px]">
                        {lang === "zh" && rZh ? rZh.capacity : r.capacity}
                      </span>
                    </div>

                    {/* Subtle Power Scale Bar */}
                    <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${r.powerScale}%`,
                          backgroundColor: r.essenceHex,
                          opacity: active ? 0.95 : 0.45,
                        }}
                      />
                    </div>

                    {/* Inline Mobile Rank Inspector (avoids scrolling down on mobile) */}
                    {active && (
                      <div className="mt-3 border-t border-cinnabar/25 pt-3 lg:hidden">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cinnabar">
                            {lang === "zh" && rZh
                              ? `${rZh.realm} · ${rZh.capacity}`
                              : `${r.realm} Tier · ${r.capacity}`}
                          </span>
                          <span
                            className="inline-flex items-center gap-1.5 font-mono text-[10px]"
                            style={{ color: r.essenceHex }}
                          >
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: r.essenceHex }}
                            />
                            {lang === "zh" && rZh ? rZh.essenceColor : r.essenceColor}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#CFC8BE]">
                          {lang === "zh" && rZh ? rZh.description : r.description}
                        </p>
                      </div>
                    )}
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          {/* Right: Rank Inspector (Desktop) + Alignment-Filtered 10 Venerables */}
          <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-6">
            {(() => {
              const rZh = RI_RANKS_ZH[activeRank.rank];
              return (
                <div className="surface-plate-cinnabar hidden rounded-2xl p-6 lg:block">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-cinnabar">
                      {lang === "zh" && rZh
                        ? `${rZh.realm} · ${activeRank.rank} 转`
                        : `${activeRank.realm} Tier · Rank ${activeRank.rank}`}
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-0.5 font-mono text-[11px]"
                      style={{ color: activeRank.essenceHex }}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: activeRank.essenceHex }}
                      />
                      {lang === "zh" && rZh ? rZh.essenceColor : activeRank.essenceColor}
                    </span>
                  </div>

                  <h3 className="mt-3 font-cinzel text-2xl font-bold text-[#F4EFE6]">
                    {lang === "zh" ? activeRank.zhTitle : activeRank.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#CFC8BE]">
                    {lang === "zh" && rZh ? rZh.description : activeRank.description}
                  </p>
                </div>
              );
            })()}

            {/* All 10 Rank 9 Venerables with Alignment Filter */}
            <div className="surface-plate rounded-2xl p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                  <Crown className="h-4 w-4" />
                  {t("The 10 Rank 9 Venerables", "古今十大九转尊者")}
                </div>
                <div className="flex items-center gap-1">
                  {(["All", "Righteous", "Demonic"] as AlignmentFilter[]).map(
                    (f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => {
                          playTick();
                          setAlignmentFilter(f);
                        }}
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition ${
                          alignmentFilter === f
                            ? f === "Demonic"
                              ? "border-cinnabar bg-cinnabar/20 text-red-200"
                              : f === "Righteous"
                              ? "border-jade bg-jade/20 text-emerald-200"
                              : "border-gold/60 bg-gold/15 text-gold-bright"
                            : "border-white/10 bg-white/[0.02] text-[#8E867B] hover:text-white"
                        }`}
                      >
                        {f === "All"
                          ? t("All", "全部")
                          : f === "Righteous"
                          ? t("Righteous", "正道仙尊")
                          : t("Demonic", "魔道魔尊")}
                      </button>
                    )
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
                      className={`rounded-md border px-2.5 py-1.5 text-xs transition ${
                        active
                          ? v.alignment === "Demonic"
                            ? "border-cinnabar bg-cinnabar/20 text-red-200"
                            : "border-jade bg-jade/20 text-emerald-200"
                          : "border-white/10 bg-white/[0.02] text-[#BFB8AC] hover:border-white/25"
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
                  <div className="mt-4 rounded-lg border border-white/10 bg-[#0A0908] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-cinzel text-base font-bold text-[#F4EFE6]">
                        {lang === "zh"
                          ? vZh?.name ?? activeVenerable.zhName
                          : activeVenerable.name}
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase ${
                          activeVenerable.alignment === "Demonic"
                            ? "border-cinnabar/60 bg-cinnabar/15 text-red-300"
                            : "border-jade/60 bg-jade/15 text-emerald-300"
                        }`}
                      >
                        {lang === "zh" && vZh
                          ? `${vZh.alignment} · ${vZh.path}`
                          : `${activeVenerable.alignment} · ${activeVenerable.path}`}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-[#8E867B]">
                      {lang === "zh" && vZh
                        ? `${activeVenerable.name} · ${vZh.era}`
                        : `${activeVenerable.zhName} · ${activeVenerable.era}`}
                    </div>
                    <div className="mt-2.5">
                      <SpoilerGate
                        requiredLevel="mid"
                        theme="ri"
                        label={t("Venerable Lore", "尊者平生剧透")}
                      >
                        <p className="text-xs leading-relaxed text-[#CFC8BE]">
                          {lang === "zh" && vZh
                            ? vZh.signature
                            : activeVenerable.signature}
                        </p>
                      </SpoilerGate>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
