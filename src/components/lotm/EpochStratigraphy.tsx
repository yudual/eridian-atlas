"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { EPOCHS, ORTHODOX_DEITIES } from "@/data/lotm";
import { SpoilerGate } from "@/components/SpoilerGate";
import { AnalogyCard } from "@/components/AnalogyCard";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { useFocusTarget } from "@/lib/focusBus";
import { LOTM_DEITIES_ZH, LOTM_EPOCHS_ZH } from "@/data/zh-lore";

const STRATA_TONES = [
  "bg-[#F3EDF7] border-[#D7C4E8] dark:bg-[#1E1525] dark:border-[#4A2D5C]/60",
  "bg-[#ECF2FA] border-[#C4D5ED] dark:bg-[#161D2E] dark:border-[#3B4C74]/60",
  "bg-[#F6EFEA] border-[#E0CFC4] dark:bg-[#1D1512] dark:border-[#52392F]/60",
  "bg-[#F5EFE4] border-[#DECFA9] dark:bg-[#271F16] dark:border-[#6E563B]/60",
  "bg-[#EFECE6] border-[#D3CABC] dark:bg-[#2B241D] dark:border-[#846E51]/60",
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
        <rect x="0" y="0" width="260" height="120" rx="8" fill="#171923" />
        <circle cx="130" cy="36" r="14" fill="none" stroke="#E8C476" strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1="130" y1="50" x2="130" y2="86" stroke="#E8C476" strokeWidth="1.8" />
        <line x1="130" y1="60" x2="104" y2="74" stroke="#E8C476" strokeWidth="1.5" />
        <line x1="130" y1="60" x2="156" y2="74" stroke="#E8C476" strokeWidth="1.5" />
        <line x1="130" y1="86" x2="112" y2="108" stroke="#E8C476" strokeWidth="1.5" />
        <line x1="130" y1="86" x2="148" y2="108" stroke="#E8C476" strokeWidth="1.5" />
        <circle cx="130" cy="36" r="3" fill="#F6DDA0" />
        <text x="16" y="22" fill="#D8B979" fontSize="9.5" fontFamily="monospace">
          CHERNOBYL RUIN · PRE-CATACLYSM EARTH
        </text>
      </svg>
    );
  }
  if (type === "monsters") {
    return (
      <svg viewBox="0 0 260 120" className="h-28 w-full">
        <rect x="0" y="0" width="260" height="120" rx="8" fill="#171E2B" />
        <path d="M35 90 L52 60 L72 48 L88 64 L78 88 Z" fill="none" stroke="#E8C476" strokeWidth="1.4" />
        <circle cx="135" cy="40" r="8" fill="none" stroke="#E8C476" strokeWidth="1.5" />
        <path d="M135 48 L135 84 M118 58 L152 58 M135 84 L122 106 M135 84 L148 106" stroke="#E8C476" strokeWidth="1.6" />
        <path d="M195 95 L208 55 L220 95 M202 74 L214 74" fill="none" stroke="#9DE2EE" strokeWidth="1.4" />
        <text x="16" y="22" fill="#E8C476" fontSize="9.5" fontFamily="monospace">
          ANCIENT RACES &amp; SLAVE HUMANITY
        </text>
      </svg>
    );
  }
  if (type === "cataclysm") {
    return (
      <svg viewBox="0 0 260 120" className="h-28 w-full">
        <rect x="0" y="0" width="260" height="120" rx="8" fill="#1E1417" />
        <circle cx="52" cy="36" r="18" fill="#9B2C2C" opacity="0.6" />
        {ORTHODOX_DEITIES.map((d, i) => (
          <g key={d.name} transform={`translate(${32 + i * 32}, 62)`}>
            <circle
              cx="0"
              cy="0"
              r="11"
              fill={d.betrayedASG ? "#3A2712" : "#1D2230"}
              stroke={d.betrayedASG ? "#E8C476" : "#6F7891"}
              strokeWidth={d.betrayedASG ? "2" : "1.2"}
            />
            <circle cx="0" cy="0" r="3" fill={d.betrayedASG ? "#F6DDA0" : "#B4BACB"} />
          </g>
        ))}
        <text x="16" y="104" fill="#E8C476" fontSize="9.5" fontFamily="monospace">
          GOLD RINGS = 3 ANGELS AT FEAST OF BETRAYAL
        </text>
      </svg>
    );
  }
  if (type === "emperors") {
    return (
      <svg viewBox="0 0 260 120" className="h-28 w-full">
        <rect x="0" y="0" width="260" height="120" rx="8" fill="#1B1813" />
        <polygon points="50,86 70,40 90,86" fill="none" stroke="#E8C476" strokeWidth="1.6" />
        <polygon points="110,86 130,32 150,86" fill="none" stroke="#D95850" strokeWidth="1.8" />
        <polygon points="170,86 190,40 210,86" fill="none" stroke="#A795EF" strokeWidth="1.6" />
        <text x="16" y="22" fill="#E8C476" fontSize="9.5" fontFamily="monospace">
          FOUR EMPERORS &amp; HIDDEN MAUSOLEUMS
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 260 120" className="h-28 w-full">
      <rect x="0" y="0" width="260" height="120" rx="8" fill="#131B2A" />
      <circle cx="130" cy="60" r="42" fill="none" stroke="#E8C476" strokeWidth="1.5" strokeDasharray="6 4" />
      <circle cx="130" cy="60" r="18" fill="#22466E" stroke="#7BAEEB" strokeWidth="1.5" />
      <path d="M90 36 L112 46 M174 42 L152 52 M168 88 L148 74" stroke="#E86C65" strokeWidth="1.8" />
      <text x="14" y="20" fill="#F2948D" fontSize="9.5" fontFamily="monospace">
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
    <section
      id="epochs"
      className="relative border-b border-line/10 bg-canvas pb-14 pt-12 sm:pb-24 sm:pt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-start gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {t("04 · Archaeological History", "04 · 考古式五纪元史观")}
            </span>
            <h2 className="mt-2 font-cinzel text-2xl font-bold tracking-wide text-ink sm:text-4xl">
              {t("Five Epochs Beneath the Crimson Moon", "绯红之月下的五纪元地层")}
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-secondary sm:text-base">
              {t(
                "Official church scriptures tell one story; buried ruins reveal another. Dig downward from 1349 Backlund to uncover erased history.",
                "教会圣典书写了一套光明叙事，而地底埋藏的遗迹却揭示了另一套真相。点击地质层向下挖掘五纪元隐秘历史。"
              )}
            </p>
          </div>
          <div className="lg:col-span-5">
            <AnalogyCard
              label={t("History as Stratigraphy", "地质层隐喻")}
              headline={t(
                "Every Church Scripture Crossed Out in Red",
                "圣典上每一行字，都被红笔划掉了"
              )}
              subtext={t(
                "Tap any stratum to excavate deeper, or inspect the 7 Orthodox Deities below to see who betrayed the Ancient Sun God.",
                "点击任意地层向下挖掘真相；也可点击下方七大正神，查看当年谁参与了背叛盛宴。"
              )}
            />
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-12">
          {/* Left: Interactive 5-Layer Geological Cross Section */}
          <div className="surface-stage overflow-hidden rounded-2xl p-3 sm:p-4 lg:col-span-6">
            <div className="relative h-20 overflow-hidden rounded-t-xl border-b border-line/15 bg-gradient-to-b from-[#231015] to-[#341D22] sm:h-24">
              <div
                aria-hidden="true"
                className="absolute left-1/4 top-3 h-10 w-10 rounded-full bg-crimson-bright/85 sm:h-12 sm:w-12"
              />
              <svg
                viewBox="0 0 400 60"
                className="absolute bottom-0 left-0 h-12 w-full sm:h-14"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 60 L0 38 L24 38 L24 24 L42 24 L42 42 L78 42 L78 20 L92 10 L106 20 L106 42 L150 42 L150 28 L178 28 L178 45 L210 45 L210 14 L222 4 L234 14 L234 45 L280 45 L280 26 L312 26 L312 38 L360 38 L360 22 L382 22 L382 40 L400 40 L400 60 Z"
                  fill="#131210"
                />
              </svg>
              <span className="absolute right-3 top-2.5 text-xs font-medium text-[#F5D6D4]">
                {t("Surface · 1349 Iron Age", "地表 · 1349 黑铁纪元")}
              </span>
            </div>

            <div className="mt-2.5 space-y-2">
              {strataOrder.map((epoch, idx) => {
                const active = epoch.id === activeEpoch.id;
                const tone = STRATA_TONES[4 - idx];
                const epZh = LOTM_EPOCHS_ZH[epoch.id];
                return (
                  <button
                    key={epoch.id}
                    type="button"
                    onClick={() => {
                      playStone();
                      setSelectedEpochId(epoch.id);
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-all sm:px-4 sm:py-3.5 ${tone} ${
                      active
                        ? "ring-2 ring-gold"
                        : "opacity-85 hover:opacity-100"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="hidden w-24 shrink-0 font-mono text-xs text-ink-muted sm:inline-block">
                        {DEPTH_LABELS[idx]}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold">
                          <span>{lang === "zh" && epZh ? epZh.number : epoch.number}</span>
                          <span className="text-ink-muted sm:hidden">
                            · {DEPTH_LABELS[idx]}
                          </span>
                        </div>
                        <div className="mt-0.5 truncate font-cinzel text-base font-semibold text-ink">
                          {lang === "zh" && epZh ? epZh.name : epoch.name}
                          {lang === "zh" && (
                            <span className="ml-1.5 text-xs font-normal text-ink-secondary">
                              ({epoch.name})
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-line/15 bg-surface px-3 py-1 text-xs font-medium text-ink">
                      {active ? t("Inspecting", "已挖掘") : t("Excavate", "挖掘")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Excavated Epoch Dossier + 7 Orthodox Deities */}
          <div className="surface-plate-gold flex flex-col justify-between rounded-2xl p-5 sm:p-7 lg:col-span-6">
            <AnimatePresence mode="wait">
              <m.div
                key={activeEpoch.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                    {lang === "zh"
                      ? LOTM_EPOCHS_ZH[activeEpoch.id]?.number ?? activeEpoch.number
                      : activeEpoch.number}
                  </span>
                  {lang === "zh" && (
                    <span className="text-xs font-medium text-ink-muted">
                      {activeEpoch.name}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-cinzel text-2xl font-bold text-ink sm:text-3xl">
                  {lang === "zh"
                    ? LOTM_EPOCHS_ZH[activeEpoch.id]?.name ?? activeEpoch.name
                    : activeEpoch.name}
                </h3>

                <div className="mt-4 overflow-hidden rounded-xl border border-line/15">
                  <EpochIllustration type={activeEpoch.eraIconType} />
                </div>

                <div className="mt-5 rounded-xl border border-cinnabar/25 bg-cinnabar/8 p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-cinnabar">
                    {t("Official Church Narrative", "教会官方圣典叙事")}
                  </div>
                  <p className="mt-1.5 font-cormorant text-xl italic text-ink line-through decoration-cinnabar decoration-2">
                    {lang === "zh"
                      ? LOTM_EPOCHS_ZH[activeEpoch.id]?.officialScripture ?? activeEpoch.officialScripture
                      : activeEpoch.officialScripture}
                  </p>
                </div>

                <div className="mt-4">
                  <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-gold">
                    {t("Excavated Historical Truth", "出土的真实历史")}
                  </div>
                  <SpoilerGate
                    requiredLevel={activeEpoch.spoilerLevel}
                    label={t(
                      `${activeEpoch.name} Truth`,
                      `${LOTM_EPOCHS_ZH[activeEpoch.id]?.name ?? activeEpoch.name}真相`
                    )}
                  >
                    <div className="rounded-xl border border-gold/25 bg-stage/70 p-4">
                      <p className="text-[15px] leading-relaxed text-ink">
                        {lang === "zh"
                          ? LOTM_EPOCHS_ZH[activeEpoch.id]?.buriedTruth ?? activeEpoch.buriedTruth
                          : activeEpoch.buriedTruth}
                      </p>
                      <p className="mt-2.5 text-sm font-medium text-gold">
                        {t("Turning Point:", "历史转折点：")}{" "}
                        {lang === "zh"
                          ? LOTM_EPOCHS_ZH[activeEpoch.id]?.keyEvent ?? activeEpoch.keyEvent
                          : activeEpoch.keyEvent}
                      </p>
                    </div>
                  </SpoilerGate>
                </div>
              </m.div>
            </AnimatePresence>

            {/* Interactive 7 Orthodox Deities */}
            <div className="mt-6 border-t border-line/12 pt-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                {t(
                  "The 7 Orthodox Deities (Tap to inspect)",
                  "七大正神（点击神灵查看底细）"
                )}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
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
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? "border-gold bg-gold/15 text-ink font-semibold"
                          : "border-line/12 bg-stage/60 text-ink-secondary hover:border-line/25 hover:text-ink"
                      }`}
                    >
                      {lang === "zh" ? god.zhName : god.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3.5 rounded-xl border border-line/12 bg-stage/65 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-cinzel text-base font-bold text-ink">
                    {lang === "zh" ? activeDeity.zhName : activeDeity.name}
                    {lang === "zh" && (
                      <span className="ml-1.5 text-xs font-normal text-gold">
                        ({activeDeity.name})
                      </span>
                    )}
                  </span>
                  <span className="rounded-full border border-line/12 bg-surface px-2.5 py-0.5 text-xs font-medium text-ink-muted">
                    {lang === "zh"
                      ? LOTM_DEITIES_ZH[activeDeity.name]?.pathway ?? activeDeity.pathway
                      : `${activeDeity.pathway} Pathway`}
                  </span>
                </div>
                <div className="mt-2.5">
                  <SpoilerGate
                    requiredLevel={activeDeity.betrayedASG ? "full" : "safe"}
                    label={t("Hidden Deity History", "神灵隐秘历史")}
                  >
                    <p className="text-sm leading-relaxed text-ink-secondary">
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
