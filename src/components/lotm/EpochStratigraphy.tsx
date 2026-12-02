"use client";

import React, { useCallback, useState } from "react";
import { EPOCHS, ORTHODOX_DEITIES } from "@/data/lotm";
import { SpoilerGate } from "@/components/SpoilerGate";
import { AnalogyCard } from "@/components/AnalogyCard";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { useFocusTarget } from "@/lib/focusBus";
import { LOTM_DEITIES_ZH, LOTM_EPOCHS_ZH } from "@/data/zh-lore";

const STRATA_GRADIENTS = [
  "from-[#22162A] to-[#170F1E] border-[#4A2D5C]/60",
  "from-[#1B2235] to-[#121725] border-[#3B4C74]/60",
  "from-[#1F1714] to-[#140F0D] border-[#52392F]/60",
  "from-[#2E2419] to-[#1F1811] border-[#6E563B]/60",
  "from-[#352C22] to-[#262019] border-[#846E51]/60",
];

const DEPTH_LABELS = [
  "0m · 1349",
  "-400m · 4th",
  "-900m · 3rd",
  "-1.5km · 2nd",
  "-2.4km · 1st",
];

function EpochIllustration({ type }: { type: string }) {
  if (type === "chaos") {
    return (
      <svg viewBox="0 0 260 120" className="h-28 w-full">
        <rect x="0" y="0" width="260" height="120" rx="8" fill="#0B0912" />
        <circle cx="130" cy="36" r="14" fill="none" stroke="#E8C476" strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1="130" y1="50" x2="130" y2="86" stroke="#E8C476" strokeWidth="1.8" />
        <line x1="130" y1="60" x2="104" y2="74" stroke="#E8C476" strokeWidth="1.5" />
        <line x1="130" y1="60" x2="156" y2="74" stroke="#E8C476" strokeWidth="1.5" />
        <line x1="130" y1="86" x2="112" y2="108" stroke="#E8C476" strokeWidth="1.5" />
        <line x1="130" y1="86" x2="148" y2="108" stroke="#E8C476" strokeWidth="1.5" />
        <circle cx="130" cy="36" r="3" fill="#F6DDA0" />
        <text x="16" y="22" fill="#9E8248" fontSize="9" fontFamily="monospace">
          CHERNOBYL RUIN · PRE-CATACLYSM EARTH
        </text>
      </svg>
    );
  }
  if (type === "monsters") {
    return (
      <svg viewBox="0 0 260 120" className="h-28 w-full">
        <rect x="0" y="0" width="260" height="120" rx="8" fill="#111622" />
        <path d="M35 90 L52 60 L72 48 L88 64 L78 88 Z" fill="none" stroke="#E8C476" strokeWidth="1.4" />
        <circle cx="135" cy="40" r="8" fill="none" stroke="#E8C476" strokeWidth="1.5" />
        <path d="M135 48 L135 84 M118 58 L152 58 M135 84 L122 106 M135 84 L148 106" stroke="#E8C476" strokeWidth="1.6" />
        <path d="M195 95 L208 55 L220 95 M202 74 L214 74" fill="none" stroke="#9DE2EE" strokeWidth="1.4" />
        <text x="16" y="22" fill="#E8C476" fontSize="9" fontFamily="monospace">
          ANCIENT RACES &amp; SLAVE HUMANITY
        </text>
      </svg>
    );
  }
  if (type === "cataclysm") {
    return (
      <svg viewBox="0 0 260 120" className="h-28 w-full">
        <rect x="0" y="0" width="260" height="120" rx="8" fill="#160E10" />
        <circle cx="52" cy="36" r="18" fill="#9B2C2C" opacity="0.55" />
        {ORTHODOX_DEITIES.map((d, i) => (
          <g key={d.name} transform={`translate(${32 + i * 32}, 62)`}>
            <circle
              cx="0"
              cy="0"
              r="11"
              fill={d.betrayedASG ? "#3A2712" : "#151822"}
              stroke={d.betrayedASG ? "#E8C476" : "#555C73"}
              strokeWidth={d.betrayedASG ? "2" : "1.2"}
            />
            <circle cx="0" cy="0" r="3" fill={d.betrayedASG ? "#F6DDA0" : "#8E93A4"} />
          </g>
        ))}
        <text x="16" y="104" fill="#E8C476" fontSize="9" fontFamily="monospace">
          GOLD RINGS = 3 ANGELS AT THE FEAST OF BETRAYAL
        </text>
      </svg>
    );
  }
  if (type === "emperors") {
    return (
      <svg viewBox="0 0 260 120" className="h-28 w-full">
        <rect x="0" y="0" width="260" height="120" rx="8" fill="#14110D" />
        <polygon points="50,86 70,40 90,86" fill="none" stroke="#E8C476" strokeWidth="1.6" />
        <polygon points="110,86 130,32 150,86" fill="none" stroke="#C83E37" strokeWidth="1.8" />
        <polygon points="170,86 190,40 210,86" fill="none" stroke="#8B7CE8" strokeWidth="1.6" />
        <text x="16" y="22" fill="#E8C476" fontSize="9" fontFamily="monospace">
          FOUR EMPERORS &amp; HIDDEN MAUSOLEUMS
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 260 120" className="h-28 w-full">
      <rect x="0" y="0" width="260" height="120" rx="8" fill="#0B1120" />
      <circle cx="130" cy="60" r="42" fill="none" stroke="#E8C476" strokeWidth="1.5" strokeDasharray="6 4" />
      <circle cx="130" cy="60" r="18" fill="#22466E" stroke="#7BAEEB" strokeWidth="1.5" />
      <path d="M90 36 L112 46 M174 42 L152 52 M168 88 L148 74" stroke="#E86C65" strokeWidth="1.8" />
      <text x="14" y="20" fill="#E86C65" fontSize="9" fontFamily="monospace">
        ASTRAL BARRIER · CRACKING YEAR BY YEAR
      </text>
    </svg>
  );
}

export function EpochStratigraphy() {
  const { playStone, playTick } = useSound();
  const { lang, t } = useLanguage();
  const [selectedEpochId, setSelectedEpochId] = useState<string>("epoch-5");
  const [selectedDeityName, setSelectedDeityName] = useState<string>(
    ORTHODOX_DEITIES[0].name
  );

  const handleEpochFocus = useCallback((id: string) => {
    if (EPOCHS.some((e) => e.id === id)) {
      setSelectedEpochId(id);
    }
  }, []);

  const handleDeityFocus = useCallback((id: string) => {
    if (ORTHODOX_DEITIES.some((d) => d.name === id)) {
      setSelectedDeityName(id);
      setSelectedEpochId("epoch-3");
    }
  }, []);

  useFocusTarget("epoch", handleEpochFocus);
  useFocusTarget("deity", handleDeityFocus);

  const activeEpoch =
    EPOCHS.find((e) => e.id === selectedEpochId) ?? EPOCHS[4];
  const activeDeity =
    ORTHODOX_DEITIES.find((d) => d.name === selectedDeityName) ??
    ORTHODOX_DEITIES[0];

  const strataOrder = [...EPOCHS].reverse();

  return (
    <section id="epochs" className="relative bg-[#08090D] pb-14 sm:pb-24">
      <div className="hairline-divider mb-12 sm:mb-24" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-start gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
              {t("04 · ARCHAEOLOGICAL HISTORY", "04 · 考古式五纪元史观")}
            </span>
            <h2 className="mt-2 font-cinzel text-2xl font-bold tracking-wide text-metallic-gold sm:text-4xl">
              {t("Five Epochs Beneath the Crimson Moon", "绯红之月下的五纪元地层")}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A3A7B8] sm:text-base">
              {t(
                "Official church scriptures tell one story; the buried geological strata tell another. Dig downward from modern gaslight Backlund to uncover what was erased from history.",
                "教会圣典书写了一套光明叙事，而地底埋藏的遗迹却揭示了另一套残酷真相。点击地质层向下挖掘，揭开被抹去的五纪元隐秘历史。"
              )}
            </p>
          </div>
          <div className="lg:col-span-5">
            <AnalogyCard
              label={t("HISTORY AS STRATIGRAPHY", "地质层隐喻")}
              headline={t(
                "Every Church Scripture Crossed Out in Red",
                "圣典上每一行字，都被红笔划掉了"
              )}
              subtext={t(
                "Click any geological stratum to excavate deeper, or click the 7 Orthodox Deities below to reveal who betrayed the Ancient Sun God.",
                "点击任意地层向下挖掘真相；也可点击下方七大正神，查看当年谁参与了背叛盛宴。"
              )}
            />
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-12">
          {/* Left: Interactive 5-Layer Geological Cross Section + Depth Scale */}
          <div className="surface-stage overflow-hidden rounded-2xl p-2.5 sm:p-3 lg:col-span-6">
            <div className="relative h-20 overflow-hidden rounded-t-lg border-b border-white/15 bg-gradient-to-b from-[#17090E] to-[#231418] sm:h-24">
              <div
                aria-hidden="true"
                className="absolute left-1/4 top-3 h-10 w-10 rounded-full bg-crimson-bright/80 shadow-[0_0_32px_rgba(214,69,69,0.75)] sm:h-12 sm:w-12"
              />
              <svg
                viewBox="0 0 400 60"
                className="absolute bottom-0 left-0 h-12 w-full sm:h-14"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 60 L0 38 L24 38 L24 24 L42 24 L42 42 L78 42 L78 20 L92 10 L106 20 L106 42 L150 42 L150 28 L178 28 L178 45 L210 45 L210 14 L222 4 L234 14 L234 45 L280 45 L280 26 L312 26 L312 38 L360 38 L360 22 L382 22 L382 40 L400 40 L400 60 Z"
                  fill="#0A0A0F"
                />
              </svg>
              <span className="absolute right-3 top-2.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-red-200/80 sm:text-[10px] sm:tracking-[0.2em]">
                {t("Surface · 1349 Iron Age", "地表 · 1349 黑铁纪元")}
              </span>
            </div>

            <div className="mt-2 space-y-1.5">
              {strataOrder.map((epoch, idx) => {
                const active = epoch.id === activeEpoch.id;
                const grad = STRATA_GRADIENTS[4 - idx];
                const epZh = LOTM_EPOCHS_ZH[epoch.id];
                return (
                  <button
                    key={epoch.id}
                    type="button"
                    onClick={() => {
                      playStone();
                      setSelectedEpochId(epoch.id);
                    }}
                    className={`flex w-full items-center justify-between gap-2.5 rounded-md border bg-gradient-to-r px-3 py-2.5 text-left transition-all sm:gap-3 sm:px-4 sm:py-3.5 ${grad} ${
                      active
                        ? "ring-1 ring-gold shadow-[0_0_24px_rgba(232,196,118,0.2)]"
                        : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="hidden w-20 shrink-0 font-mono text-[9px] uppercase tracking-wider text-[#9AA0B4] sm:inline-block">
                        {DEPTH_LABELS[idx]}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-gold/80 sm:text-[10px] sm:tracking-[0.2em]">
                          <span>{lang === "zh" && epZh ? epZh.number : epoch.number}</span>
                          <span className="text-[#9AA0B4] sm:hidden">
                            · {DEPTH_LABELS[idx]}
                          </span>
                        </div>
                        <div className="mt-0.5 truncate font-cinzel text-sm font-semibold text-[#F4F1EA] sm:text-base">
                          {lang === "zh" && epZh ? epZh.name : epoch.name}{" "}
                          <span className="text-xs font-normal text-[#A3A7B8]">
                            ({lang === "zh" ? epoch.name : epoch.zhName})
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/15 bg-black/30 px-2.5 py-0.5 font-mono text-[10px] text-[#D0CCC2]">
                      {active ? t("Inspecting", "已挖掘") : t("Excavate", "挖掘")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Excavated Epoch Dossier + Interactive 7 Orthodox Deities */}
          <div className="surface-plate-gold flex flex-col justify-between rounded-2xl p-4 sm:p-6 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
                  {lang === "zh"
                    ? LOTM_EPOCHS_ZH[activeEpoch.id]?.number ?? activeEpoch.number
                    : activeEpoch.number}
                </span>
                <span className="font-mono text-xs text-[#8E93A4]">
                  {lang === "zh" ? activeEpoch.name : activeEpoch.zhName}
                </span>
              </div>

              <h3 className="mt-2 font-cinzel text-2xl font-bold text-white sm:text-3xl">
                {lang === "zh"
                  ? LOTM_EPOCHS_ZH[activeEpoch.id]?.name ?? activeEpoch.name
                  : activeEpoch.name}
              </h3>

              <div className="mt-4 overflow-hidden rounded-lg border border-white/10">
                <EpochIllustration type={activeEpoch.eraIconType} />
              </div>

              <div className="mt-5 rounded-lg border border-crimson/35 bg-[#120D10]/90 p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-red-300/80">
                  {t("Official Church Narrative", "教会官方圣典叙事")}
                </div>
                <p className="mt-1.5 font-cormorant text-lg italic text-[#D9D4CA] line-through decoration-crimson-bright decoration-2">
                  {lang === "zh"
                    ? LOTM_EPOCHS_ZH[activeEpoch.id]?.officialScripture ?? activeEpoch.officialScripture
                    : activeEpoch.officialScripture}
                </p>
              </div>

              <div className="mt-4">
                <div className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                  {t("Excavated Historical Truth", "出土的真实历史")}
                </div>
                <SpoilerGate
                  requiredLevel={activeEpoch.spoilerLevel}
                  label={t(
                    `${activeEpoch.name} Truth`,
                    `${LOTM_EPOCHS_ZH[activeEpoch.id]?.name ?? activeEpoch.name}真相`
                  )}
                >
                  <div className="rounded-lg border border-gold/30 bg-[#090B12] p-4">
                    <p className="text-sm leading-relaxed text-[#E9E4D8]">
                      {lang === "zh"
                        ? LOTM_EPOCHS_ZH[activeEpoch.id]?.buriedTruth ?? activeEpoch.buriedTruth
                        : activeEpoch.buriedTruth}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-gold/80">
                      {t("Turning Point:", "历史转折点：")}{" "}
                      {lang === "zh"
                        ? LOTM_EPOCHS_ZH[activeEpoch.id]?.keyEvent ?? activeEpoch.keyEvent
                        : activeEpoch.keyEvent}
                    </p>
                  </div>
                </SpoilerGate>
              </div>
            </div>

            {/* Interactive 7 Orthodox Deities Medallions */}
            <div className="mt-6 border-t border-white/10 pt-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E93A4]">
                  {t(
                    "The 7 Orthodox Deities (Tap any deity to inspect)",
                    "七大正神（点击神灵名号查看底细）"
                  )}
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {ORTHODOX_DEITIES.map((god) => {
                  const active = god.name === activeDeity.name;
                  return (
                    <button
                      key={god.name}
                      type="button"
                      onClick={() => {
                        playTick();
                        setSelectedDeityName(god.name);
                      }}
                      className={`rounded-full border px-2.5 py-1.5 text-[11px] transition sm:py-1 ${
                        active
                          ? "border-gold bg-gold/20 text-gold-bright shadow-[0_0_12px_rgba(232,196,118,0.25)]"
                          : "border-white/10 bg-white/[0.03] text-[#C8C4BA] hover:border-white/30"
                      }`}
                    >
                      {lang === "zh" ? god.zhName : god.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 rounded-xl border border-white/10 bg-[#08090D]/90 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-cinzel text-sm font-bold text-white">
                    {lang === "zh" ? activeDeity.zhName : activeDeity.name}{" "}
                    <span className="font-mono text-xs font-normal text-gold/80">
                      ({lang === "zh" ? activeDeity.name : activeDeity.zhName})
                    </span>
                  </span>
                  <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] text-[#9AA0B4]">
                    {lang === "zh"
                      ? LOTM_DEITIES_ZH[activeDeity.name]?.pathway ?? activeDeity.pathway
                      : `${activeDeity.pathway} Pathway`}
                  </span>
                </div>
                <div className="mt-2">
                  <SpoilerGate
                    requiredLevel={activeDeity.betrayedASG ? "full" : "safe"}
                    label={t("Hidden Deity History", "神灵隐秘历史")}
                  >
                    <p className="text-xs leading-relaxed text-[#C8C4BA]">
                      {lang === "zh"
                        ? LOTM_DEITIES_ZH[activeDeity.name]?.note ?? activeDeity.note
                        : activeDeity.note}
                    </p>
                  </SpoilerGate>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
