"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { EPOCHS, ORTHODOX_DEITIES } from "@/data/lotm";
import { SpoilerGate } from "@/components/SpoilerGate";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";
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
  { en: "0m · 1349", zh: "地表 · 1349年" },
  { en: "-400m · 4th", zh: "-400m · 第四纪" },
  { en: "-900m · 3rd", zh: "-900m · 第三纪" },
  { en: "-1.5km · 2nd", zh: "-1.5km · 第二纪" },
  { en: "-2.4km · 1st", zh: "-2.4km · 第一纪" },
];

const EPOCH_CAPTIONS: Record<string, { en: string; zh: string }> = {
  chaos: {
    en: "CHERNOBYL RUIN · PRE-CATACLYSM MODERN EARTH",
    zh: "切尔诺贝利遗迹 · 灾变前的现代地球",
  },
  monsters: {
    en: "EIGHT ANCIENT GODS · ENSLAVED HUMANITY",
    zh: "八大古神种族统治与黑暗纪元",
  },
  cataclysm: {
    en: "GOLD HALOS · THREE ANGELS AT FEAST OF BETRAYAL",
    zh: "金环标注 · 背叛盛宴分食远古太阳神的三位天使",
  },
  emperors: {
    en: "WAR OF FOUR EMPERORS · HIDDEN MAUSOLEUMS",
    zh: "四皇之战与秘密黑皇帝陵寝",
  },
  iron: {
    en: "ASTRAL WORLD BARRIER · CRACKING YEAR BY YEAR",
    zh: "星界世界屏障 · 正在逐年崩裂",
  },
};

function EpochIllustration({ type }: { type: string }) {
  const starField = (
    <g fill="#FFF4D1" opacity="0.45">
      <circle cx="46" cy="24" r="1" />
      <circle cx="118" cy="18" r="1.3" />
      <circle cx="192" cy="34" r="0.9" />
      <circle cx="348" cy="22" r="1.2" />
      <circle cx="436" cy="28" r="1" />
      <circle cx="512" cy="19" r="1.4" />
    </g>
  );

  if (type === "chaos") {
    return (
      <svg viewBox="0 0 560 150" preserveAspectRatio="xMidYMid slice" className="block h-36 w-full sm:h-40">
        <defs>
          <linearGradient id="ep-chaos-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#121622" />
            <stop offset="100%" stopColor="#1D1824" />
          </linearGradient>
          <radialGradient id="ep-chaos-halo" cx="50%" cy="46%" r="36%">
            <stop offset="0%" stopColor="#E8C476" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#E8C476" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="560" height="150" fill="url(#ep-chaos-bg)" />
        {starField}
        <rect width="560" height="150" fill="url(#ep-chaos-halo)" />
        {/* Cracked Modern City Skyline Silhouette */}
        <path
          d="M0 150 V112 H36 V92 H56 V112 H96 V76 H122 V112 H164 V88 H184 V112 H376 V84 H402 V112 H444 V72 H472 V112 H516 V94 H536 V112 H560 V150 Z"
          fill="#0C0F18"
          stroke="#E8C476"
          strokeOpacity="0.22"
          strokeWidth="0.8"
        />
        {/* Shattered Astrolabe & Primordial Awakening Rift */}
        <circle cx="280" cy="64" r="40" fill="none" stroke="#E8C476" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="280" cy="64" r="24" fill="none" stroke="#9A74C8" strokeOpacity="0.55" strokeWidth="1.2" />
        <path d="M280 18 L286 58 L322 64 L286 70 L280 110 L274 70 L238 64 L274 58 Z" fill="#F6DDA0" fillOpacity="0.28" stroke="#E8C476" strokeWidth="1.2" />
        <circle cx="280" cy="64" r="4" fill="#FFF4D1" />
      </svg>
    );
  }

  if (type === "monsters") {
    return (
      <svg viewBox="0 0 560 150" preserveAspectRatio="xMidYMid slice" className="block h-36 w-full sm:h-40">
        <defs>
          <linearGradient id="ep-mon-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#121926" />
            <stop offset="100%" stopColor="#1B2538" />
          </linearGradient>
        </defs>
        <rect width="560" height="150" fill="url(#ep-mon-bg)" />
        {starField}
        {/* Jagged Mountain Horizons */}
        <path d="M0 150 L0 105 L78 68 L158 106 L246 58 L334 102 L428 62 L512 96 L560 78 L560 150 Z" fill="#0E1420" />
        {/* 8 Ancient God Totem Rings */}
        {[92, 146, 200, 254, 308, 362, 416, 470].map((cx, i) => (
          <g key={cx} transform={`translate(${cx}, ${i % 2 === 0 ? 48 : 60})`}>
            <circle r="13" fill="#172235" stroke={i === 7 ? "#9DE2EE" : "#E8C476"} strokeOpacity="0.65" strokeWidth="1.2" />
            <polygon points="0,-7 6,0 0,7 -6,0" fill="none" stroke={i === 7 ? "#9DE2EE" : "#E8C476"} strokeWidth="1" />
            <circle r="2.2" fill="#FFF4D1" />
          </g>
        ))}
        {/* Shadowy Dragon Wing Arc */}
        <path d="M180 120 Q280 28 380 120" fill="none" stroke="#E8C476" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="3 4" />
      </svg>
    );
  }

  if (type === "cataclysm") {
    return (
      <svg viewBox="0 0 560 150" preserveAspectRatio="xMidYMid slice" className="block h-36 w-full sm:h-40">
        <defs>
          <linearGradient id="ep-cat-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1F1215" />
            <stop offset="100%" stopColor="#140D10" />
          </linearGradient>
          <radialGradient id="ep-sun-corpse" cx="24%" cy="38%" r="38%">
            <stop offset="0%" stopColor="#E86A65" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#9B2C2C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="560" height="150" fill="url(#ep-cat-bg)" />
        <rect width="560" height="150" fill="url(#ep-sun-corpse)" />
        {starField}
        {/* Fallen Ancient Sun Cross & Crimson Halo */}
        <circle cx="130" cy="56" r="24" fill="#6E1E1E" fillOpacity="0.6" stroke="#E8C476" strokeOpacity="0.7" strokeWidth="1.4" />
        <path d="M130 22 V90 M96 56 H164" stroke="#F6DDA0" strokeOpacity="0.45" strokeWidth="1.4" />
        {/* 7 Orthodox Deity Orbs along the Feast Arc */}
        {ORTHODOX_DEITIES.map((d, i) => {
          const x = 196 + i * 50;
          const y = 72 + (i % 2 === 0 ? -8 : 10);
          return (
            <g key={d.name} transform={`translate(${x}, ${y})`}>
              <line x1={130 - x} y1={56 - y} x2="0" y2="0" stroke={d.betrayedASG ? "#E8C476" : "#6F7891"} strokeOpacity={d.betrayedASG ? "0.45" : "0.18"} strokeDasharray={d.betrayedASG ? undefined : "3 3"} />
              <circle r={d.betrayedASG ? "15" : "12"} fill={d.betrayedASG ? "#3A2611" : "#181C26"} stroke={d.betrayedASG ? "#E8C476" : "#6F7891"} strokeWidth={d.betrayedASG ? "2" : "1.1"} />
              <circle r="4" fill={d.betrayedASG ? "#FFF4D1" : "#9AA3B8"} />
            </g>
          );
        })}
      </svg>
    );
  }

  if (type === "emperors") {
    return (
      <svg viewBox="0 0 560 150" preserveAspectRatio="xMidYMid slice" className="block h-36 w-full sm:h-40">
        <defs>
          <linearGradient id="ep-emp-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B1712" />
            <stop offset="100%" stopColor="#120F0C" />
          </linearGradient>
        </defs>
        <rect width="560" height="150" fill="url(#ep-emp-bg)" />
        {starField}
        {/* Four Imperial Mausoleum Obelisks */}
        {[
          { x: 112, h: 62, c: "#E8C476" },
          { x: 224, h: 78, c: "#D95850" },
          { x: 336, h: 74, c: "#A795EF" },
          { x: 448, h: 64, c: "#7BAEEB" },
        ].map((mObj) => (
          <g key={mObj.x}>
            <polygon
              points={`${mObj.x - 28},120 ${mObj.x},${120 - mObj.h} ${mObj.x + 28},120`}
              fill={mObj.c}
              fillOpacity="0.14"
              stroke={mObj.c}
              strokeWidth="1.5"
            />
            <line x1={mObj.x} y1={120 - mObj.h} x2={mObj.x} y2="120" stroke={mObj.c} strokeOpacity="0.45" strokeWidth="1" />
            <circle cx={mObj.x} cy={120 - mObj.h - 9} r="3" fill={mObj.c} />
          </g>
        ))}
        <line x1="40" y1="120" x2="520" y2="120" stroke="#E8C476" strokeOpacity="0.35" strokeWidth="1.2" />
      </svg>
    );
  }

  // Iron Age: Cracking Astral World Barrier
  return (
    <svg viewBox="0 0 560 150" preserveAspectRatio="xMidYMid slice" className="block h-36 w-full sm:h-40">
      <defs>
        <linearGradient id="ep-iron-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#101828" />
          <stop offset="100%" stopColor="#171E2E" />
        </linearGradient>
        <radialGradient id="ep-earth-glow" cx="50%" cy="50%" r="45%">
          <stop offset="0%" stopColor="#5D9CEC" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#131B2A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="560" height="150" fill="url(#ep-iron-bg)" />
      <rect width="560" height="150" fill="url(#ep-earth-glow)" />
      {starField}
      {/* Outer Cosmos Threat Motes */}
      <circle cx="88" cy="42" r="5" fill="#E86C65" opacity="0.6" />
      <circle cx="472" cy="46" r="6" fill="#B79AEF" opacity="0.55" />
      <circle cx="442" cy="108" r="4" fill="#E8C476" opacity="0.5" />
      {/* Cracking Astral Barrier Rings */}
      <circle cx="280" cy="72" r="52" fill="none" stroke="#E8C476" strokeWidth="1.4" strokeDasharray="8 5" opacity="0.85" />
      <circle cx="280" cy="72" r="40" fill="none" stroke="#7BAEEB" strokeWidth="0.9" strokeOpacity="0.45" />
      {/* Planet Core */}
      <circle cx="280" cy="72" r="24" fill="#1D446E" stroke="#8EC2FA" strokeWidth="1.5" />
      <path d="M262 66 Q280 56 298 68 M265 80 Q282 72 296 82" fill="none" stroke="#9DE2EE" strokeOpacity="0.55" strokeWidth="1" />
      {/* Crimson Fractures */}
      <path d="M222 40 L242 52 L252 46" fill="none" stroke="#E86C65" strokeWidth="2" strokeLinecap="round" />
      <path d="M340 42 L318 54 L312 64" fill="none" stroke="#E86C65" strokeWidth="2" strokeLinecap="round" />
      <path d="M328 106 L308 92 L302 84" fill="none" stroke="#E86C65" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function EpochStratigraphy() {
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
  const caption = EPOCH_CAPTIONS[activeEpoch.eraIconType] ?? EPOCH_CAPTIONS.iron;

  return (
    <section
      id="epochs"
      className="relative border-b border-line/10 bg-canvas pb-14 pt-12 sm:pb-24 sm:pt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {t("04 · Archaeological History", "04 · 考古式五纪元史观")}
            </span>
            <h2 className="mt-2 font-cinzel text-2xl font-bold tracking-wide text-ink sm:text-4xl">
              {t("Five Epochs Beneath the Crimson Moon", "绯红之月下的五纪元地层")}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
              {t(
                "Dig downward from 1349 Backlund to uncover erased history—and see which Orthodox Deities betrayed the Ancient Sun God.",
                "点击地质层从 1349 年地表逐层向下挖掘隐秘真相，并查看七大正神在背叛盛宴中的旧账。"
              )}
            </p>
          </div>
          <span className="inline-flex w-fit items-center rounded-xl border border-cinnabar/25 bg-cinnabar/8 px-3.5 py-2 text-xs font-medium text-cinnabar">
            {t("Redacted Church Scripture vs Buried Truth", "圣典划删叙事 ✕ 地下出土真相")}
          </span>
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
                    onClick={() => setSelectedEpochId(epoch.id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-all sm:px-4 sm:py-3.5 ${tone} ${
                      active
                        ? "ring-2 ring-gold"
                        : "opacity-85 hover:opacity-100"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="hidden w-24 shrink-0 font-mono text-xs text-ink-muted sm:inline-block">
                        {lang === "zh" ? DEPTH_LABELS[idx].zh : DEPTH_LABELS[idx].en}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold">
                          <span>{lang === "zh" && epZh ? epZh.number : epoch.number}</span>
                          <span className="text-ink-muted sm:hidden">
                            · {lang === "zh" ? DEPTH_LABELS[idx].zh : DEPTH_LABELS[idx].en}
                          </span>
                        </div>
                        <div className="mt-0.5 truncate font-cinzel text-base font-semibold text-ink">
                          {lang === "zh" && epZh ? epZh.name : epoch.name}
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
                </div>

                <h3 className="mt-1.5 font-cinzel text-2xl font-bold text-ink sm:text-3xl">
                  {lang === "zh"
                    ? LOTM_EPOCHS_ZH[activeEpoch.id]?.name ?? activeEpoch.name
                    : activeEpoch.name}
                </h3>

                <div className="relative mt-4 overflow-hidden rounded-xl border border-gold/25 bg-[#111521]">
                  <EpochIllustration type={activeEpoch.eraIconType} />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-3.5 py-2">
                    <span className="font-mono text-[10.5px] font-semibold tracking-wider text-[#F2DAA0]">
                      {lang === "zh" ? caption.zh : caption.en}
                    </span>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-cinnabar/25 bg-cinnabar/8 px-4 py-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-cinnabar">
                    {t("Official Church Narrative", "教会官方圣典叙事")}
                  </div>
                  <p className="mt-1 font-cormorant text-lg italic text-ink line-through decoration-cinnabar decoration-2">
                    {lang === "zh"
                      ? LOTM_EPOCHS_ZH[activeEpoch.id]?.officialScripture ?? activeEpoch.officialScripture
                      : activeEpoch.officialScripture}
                  </p>
                </div>

                <div className="mt-3.5">
                  <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-gold">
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
                      <p className="text-[14.5px] leading-relaxed text-ink">
                        {lang === "zh"
                          ? LOTM_EPOCHS_ZH[activeEpoch.id]?.buriedTruth ?? activeEpoch.buriedTruth
                          : activeEpoch.buriedTruth}
                      </p>
                      <p className="mt-2 text-xs font-semibold text-gold">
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
                      onClick={() => setSelectedDeityName(god.name)}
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
