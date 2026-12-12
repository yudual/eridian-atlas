"use client";

import React, { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SEFIROT, PATHWAYS, Sefirah } from "@/data/lotm";
import { ExhibitionSectionHeader } from "@/components/exhibition/ExhibitionSectionHeader";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { dispatchFocus, dispatchHashJump, pulseSectionHighlight, useFocusTarget } from "@/lib/focusBus";
import { LOTM_PATHWAYS_ZH, LOTM_SEFIROT_ZH } from "@/data/zh-lore";

function SefirahTotem({
  id,
  color,
  active,
  large = false,
}: {
  id: string;
  color: string;
  active: boolean;
  large?: boolean;
}) {
  const uid = `sef-${id}-${large ? "lg" : "sm"}`;
  const sizeClass = large ? "h-20 w-20" : "h-14 w-14";
  const glowClass = active
    ? "scale-105 opacity-100"
    : "opacity-85 group-hover:scale-105 group-hover:opacity-100";

  const frame = (inner: React.ReactNode) => (
    <svg viewBox="0 0 96 96" className={`${sizeClass} transition-all duration-300 ${glowClass}`}>
      <defs>
        <radialGradient id={`${uid}-bg`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="68%" stopColor="#171C28" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#0E121B" stopOpacity="1" />
        </radialGradient>
      </defs>
      {/* Unified Celestial Medallion Frame */}
      <circle cx="48" cy="48" r="44" fill={`url(#${uid}-bg)`} stroke={color} strokeOpacity="0.48" strokeWidth="1.2" />
      <circle cx="48" cy="48" r="39" fill="none" stroke={color} strokeOpacity="0.32" strokeWidth="0.8" strokeDasharray="2 3" />
      {/* Cardinal Astrolabe Ticks */}
      <path d="M48 4 V10 M48 86 V92 M4 48 H10 M86 48 H92" stroke={color} strokeOpacity="0.55" strokeWidth="1.1" />
      {inner}
    </svg>
  );

  switch (id) {
    case "sefirah-castle":
      return frame(
        <g>
          {/* Floating Pyramid Base & Grey Fog Ribbons */}
          <polygon points="26,56 70,56 48,80" fill="#1E2434" stroke={color} strokeWidth="1.3" />
          <path d="M22 57 Q36 52 48 57 T74 57" fill="none" stroke="#B7C0D6" strokeWidth="1.2" opacity="0.65" />
          <path d="M18 63 Q34 68 48 63 T78 63" fill="none" stroke={color} strokeWidth="1" opacity="0.55" />
          {/* Cathedral Keep & Arched Doors */}
          <rect x="33" y="34" width="30" height="22" fill="#232B3E" stroke={color} strokeWidth="1.3" />
          <path d="M44 56 V44 A4 4 0 0 1 52 44 V56 Z" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="1" />
          {/* Gothic Spires */}
          <polygon points="30,34 37,20 44,34" fill={color} fillOpacity="0.72" />
          <polygon points="41,34 48,13 55,34" fill={color} />
          <polygon points="52,34 59,20 66,34" fill={color} fillOpacity="0.72" />
          <circle cx="48" cy="24" r="2.2" fill="#FFF4D1" />
        </g>
      );

    case "chaos-sea":
      return frame(
        <g>
          {/* Primordial Vortex Rings */}
          <ellipse cx="48" cy="46" rx="31" ry="12" fill="none" stroke={color} strokeWidth="1.2" transform="rotate(-18 48 46)" opacity="0.8" />
          <ellipse cx="48" cy="46" rx="25" ry="9" fill="none" stroke="#F6DDA0" strokeWidth="0.9" strokeDasharray="4 3" transform="rotate(18 48 46)" opacity="0.65" />
          {/* Eclipsed Sun-Sea Core */}
          <circle cx="48" cy="44" r="14" fill={color} fillOpacity="0.24" stroke={color} strokeWidth="1.5" />
          <path d="M48 30 A14 14 0 0 0 48 58 A10 14 0 0 1 48 30 Z" fill="#FFF4D1" opacity="0.75" />
          {/* Abyssal Wave Crests */}
          <path d="M22 65 Q35 58 48 65 T74 65" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M28 72 Q39 67 48 72 T68 72" fill="none" stroke="#B7C0D6" strokeWidth="1.1" opacity="0.65" strokeLinecap="round" />
        </g>
      );

    case "brood-hive":
      return frame(
        <g>
          {/* Crimson Moon Halo */}
          <circle cx="48" cy="44" r="23" fill="#46131C" fillOpacity="0.65" stroke={color} strokeWidth="1.3" />
          <path d="M36 27 A18 18 0 1 0 64 55 A14 14 0 1 1 36 27 Z" fill={color} fillOpacity="0.42" />
          {/* Botanical / Life Filigree Veins */}
          <path d="M48 22 C44 34, 34 38, 30 48 M48 22 C52 34, 62 38, 66 48 M48 22 V66" fill="none" stroke="#F6ACA6" strokeWidth="1.1" opacity="0.75" />
          <path d="M34 56 Q48 46 62 56 M32 42 Q48 52 64 42" fill="none" stroke={color} strokeWidth="1.2" />
          {/* Life Seed Core & Hanging Filaments */}
          <circle cx="48" cy="44" r="5" fill="#F2948D" stroke="#FFF4D1" strokeWidth="1.1" />
          <path d="M38 66 Q40 74 36 79 M48 67 V81 M58 66 Q56 74 60 79" fill="none" stroke={color} strokeWidth="1.3" strokeLinecap="round" opacity="0.8" />
        </g>
      );

    case "eternal-darkness":
      return frame(
        <g>
          {/* River Spiral & Pale Crescent */}
          <circle cx="48" cy="48" r="24" fill="#13101D" stroke={color} strokeOpacity="0.55" strokeWidth="1.2" />
          <path d="M48 22 C66 22, 74 44, 60 60 C46 74, 24 62, 28 42 C32 25, 58 26, 62 45 C64 56, 46 66, 36 54" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M44 34 A11 11 0 1 0 58 52 A8 8 0 1 1 44 34 Z" fill="#EAE5FA" opacity="0.88" />
          <circle cx="62" cy="34" r="1.8" fill="#EAE5FA" />
          <circle cx="34" cy="64" r="1.5" fill={color} />
        </g>
      );

    case "city-of-calamity":
      return frame(
        <g>
          {/* Crossed War Spear Arcs */}
          <line x1="25" y1="68" x2="71" y2="24" stroke="#E8C476" strokeWidth="1.2" opacity="0.55" />
          <line x1="71" y1="68" x2="25" y2="24" stroke="#E8C476" strokeWidth="1.2" opacity="0.55" />
          {/* Burning War Citadel */}
          <polygon points="22,60 74,60 64,74 32,74" fill="#3A1B1D" stroke={color} strokeWidth="1.4" />
          <rect x="29" y="39" width="9" height="21" fill={color} fillOpacity="0.72" />
          <rect x="42" y="27" width="12" height="33" fill={color} />
          <rect x="58" y="36" width="9" height="24" fill={color} fillOpacity="0.78" />
          <polygon points="42,27 48,17 54,27" fill="#F6DDA0" />
          {/* Rising Embers */}
          <circle cx="33" cy="24" r="1.6" fill="#F6DDA0" />
          <circle cx="62" cy="22" r="1.6" fill={color} />
          <circle cx="48" cy="12" r="1.4" fill="#FFF4D1" />
        </g>
      );

    case "knowledge-moor":
      return frame(
        <g>
          {/* Faceted Octagonal Astrolabe */}
          <polygon points="48,16 70,26 80,48 70,70 48,80 26,70 16,48 26,26" fill="#182336" stroke={color} strokeWidth="1.4" />
          <polygon points="48,24 68,48 48,72 28,48" fill="none" stroke="#9DB8E8" strokeWidth="1" opacity="0.6" />
          {/* All-Seeing Eye */}
          <path d="M26 48 Q48 30 70 48 Q48 66 26 48 Z" fill="#101827" stroke="#E4E9F5" strokeWidth="1.4" />
          <circle cx="48" cy="48" r="8" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="1.3" />
          <circle cx="48" cy="48" r="3.2" fill="#FFF4D1" />
        </g>
      );

    case "key-of-light":
      return frame(
        <g>
          {/* Wheel of Fortune 8-Spoked Ring */}
          <circle cx="48" cy="44" r="18" fill="none" stroke={color} strokeWidth="1.6" />
          <circle cx="48" cy="44" r="11" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.1" />
          {[0, 45, 90, 135].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={48 - Math.cos(rad) * 23}
                y1={44 - Math.sin(rad) * 23}
                x2={48 + Math.cos(rad) * 23}
                y2={44 + Math.sin(rad) * 23}
                stroke={color}
                strokeWidth="1"
                opacity="0.65"
              />
            );
          })}
          {/* Vertical Gilded Skeleton Key */}
          <circle cx="48" cy="34" r="6" fill="#171C28" stroke="#FFF4D1" strokeWidth="1.6" />
          <line x1="48" y1="40" x2="48" y2="75" stroke="#FFF4D1" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M48 65 H56 M48 71 H54" stroke="#FFF4D1" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );

    case "tenebrous-world":
      return frame(
        <g>
          {/* Chained Eclipse Rings */}
          <circle cx="48" cy="48" r="24" fill="#15121D" stroke={color} strokeWidth="1.5" />
          <ellipse cx="48" cy="48" rx="32" ry="11" fill="none" stroke={color} strokeWidth="1.2" strokeDasharray="4 3" transform="rotate(-32 48 48)" />
          <ellipse cx="48" cy="48" rx="32" ry="11" fill="none" stroke="#B79AEF" strokeWidth="1.1" strokeDasharray="4 3" transform="rotate(32 48 48)" opacity="0.7" />
          {/* Abyssal Pupil Rift */}
          <path d="M48 28 Q56 48 48 68 Q40 48 48 28 Z" fill="#0B0910" stroke="#DFC180" strokeWidth="1.1" />
          <circle cx="48" cy="48" r="3.5" fill={color} />
        </g>
      );

    default:
      // Nation of Disorder: Crown + Asymmetric Scales
      return frame(
        <g>
          {/* Fractured Crown */}
          <path d="M36 28 L40 19 L48 25 L56 19 L60 28 Z" fill="none" stroke="#E8C476" strokeWidth="1.4" strokeLinejoin="round" />
          {/* Pillar & Tilted Beam */}
          <line x1="48" y1="30" x2="48" y2="75" stroke={color} strokeWidth="1.8" />
          <line x1="36" y1="75" x2="60" y2="75" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="24" y1="37" x2="72" y2="43" stroke="#E8C476" strokeWidth="1.6" />
          {/* Left & Right Scales */}
          <path d="M24 37 L18 55 H30 Z" fill="none" stroke={color} strokeWidth="1.1" />
          <path d="M17 55 Q24 61 31 55 Z" fill="#E8C476" fillOpacity="0.45" stroke="#E8C476" strokeWidth="1" />
          <path d="M72 43 L66 61 H78 Z" fill="none" stroke={color} strokeWidth="1.1" />
          <path d="M65 61 Q72 67 79 61 Z" fill={color} fillOpacity="0.45" stroke={color} strokeWidth="1" />
        </g>
      );
  }
}

export function SefirotGallery() {
  const { lang, t } = useLanguage();
  const [selectedSefirahId, setSelectedSefirahId] =
    useState<string>("sefirah-castle");
  const [selectedPathwayId, setSelectedPathwayId] = useState<string>("fool");

  const handleFocus = useCallback((id: string) => {
    const found = SEFIROT.find((s) => s.id === id);
    if (found) {
      setSelectedSefirahId(found.id);
      setSelectedPathwayId(found.pathwayIds[0]);
    }
  }, []);

  useFocusTarget("sefirah", handleFocus);

  const activeSefirah: Sefirah = useMemo(
    () => SEFIROT.find((s) => s.id === selectedSefirahId) ?? SEFIROT[0],
    [selectedSefirahId]
  );

  const governedPathways = useMemo(
    () => PATHWAYS.filter((p) => activeSefirah.pathwayIds.includes(p.id)),
    [activeSefirah]
  );

  const selectedUniquenessPathway =
    governedPathways.find((p) => p.id === selectedPathwayId) ??
    governedPathways[0];

  const handleJumpToPathway = (pathwayId: string) => {
    dispatchHashJump("pathways");
    dispatchFocus({ section: "pathway", id: pathwayId, subId: "0" });
    const el = document.getElementById("pathways");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      pulseSectionHighlight("pathways");
    }
  };

  const domainChips = (
    lang === "zh"
      ? LOTM_SEFIROT_ZH[activeSefirah.id]?.domain ?? activeSefirah.domain
      : activeSefirah.domain
  )
    .split(/[·,、&]/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 4);

  return (
    <section
      id="sefirot"
      className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ExhibitionSectionHeader
          theme="gold"
          eyebrow={{
            en: "03A · Above the Sequences",
            zh: "03A · 序列之上 · 旧日支柱",
          }}
          title={{
            en: "The 9 Primordial Sefirot",
            zh: "九大源质殿堂",
          }}
          description={{
            en: "Nine primordial remnants above all 22 pathways. Tap any medallion to inspect its Great Old One tier and jump straight to its pillar.",
            zh: "凌驾于 22 条途径之上的九大源质遗留。点击任意徽章查看旧日位格，或跳转对应真神途径。",
          }}
          rightSlot={
            <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-gold/30 bg-surface px-4 py-2 text-xs font-medium text-ink-secondary">
              <span className="font-semibold text-gold">{t("Seq 0 True God", "序列 0 真神")}</span>
              <span>+</span>
              <span>{t("Sefirah + Uniqueness", "源质 + 唯一性")}</span>
              <span>→</span>
              <span className="font-semibold text-ink">{t("Great Old One", "旧日支配者")}</span>
            </div>
          }
        />

        {/* Equal-Height Sefirot Plaque Grid */}
        <div className="surface-plate mt-8 rounded-2xl p-4 sm:mt-10 sm:p-8">
          <div className="mb-2.5 flex items-center justify-between text-xs font-medium text-ink-muted sm:hidden">
            <span>{t("Swipe Sefirot ↔", "左右滑动九大源质 ↔")}</span>
            <span className="text-gold">{t("9 Remnants", "9 大源质")}</span>
          </div>
          <div className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-3.5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5">
            {SEFIROT.map((sef) => {
              const active = sef.id === activeSefirah.id;
              return (
                <button
                  key={sef.id}
                  type="button"
                  onClick={() => {
                    setSelectedSefirahId(sef.id);
                    setSelectedPathwayId(sef.pathwayIds[0]);
                  }}
                  className={`group relative flex min-h-[122px] w-[144px] shrink-0 snap-start flex-col items-center justify-between rounded-xl p-3.5 text-center transition-all duration-200 sm:min-h-[138px] sm:w-auto sm:p-4 ${
                    active
                      ? "surface-plate-gold"
                      : "surface-plate hover:border-line/25"
                  }`}
                >
                  <SefirahTotem id={sef.id} color={sef.color} active={active} />
                  <div className="mt-2.5">
                    <div className="font-cinzel text-sm font-semibold leading-snug text-ink">
                      {lang === "zh" ? sef.zhName : sef.name}
                    </div>
                    <div className="mt-0.5 text-xs text-ink-muted">
                      {lang === "zh"
                        ? LOTM_SEFIROT_ZH[sef.id]?.pillarStatus ?? sef.pillarStatus
                        : sef.pillarStatus}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Spotlight Stage + Uniqueness Medallions */}
          <div className="surface-stage relative mt-6 overflow-hidden rounded-2xl px-4 py-6 sm:mt-8 sm:px-8 sm:py-8">
            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              {/* Left: Totem + Clickable Uniqueness Medallions */}
              <div className="flex flex-col items-center text-center lg:col-span-5">
                <div className="animate-float-slow rounded-full border border-gold/30 bg-[#141925] p-3 shadow-md dark:bg-[#0E1016]">
                  <SefirahTotem
                    id={activeSefirah.id}
                    color={activeSefirah.color}
                    active
                    large
                  />
                </div>

                {/* Clickable Uniqueness Medallions */}
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3.5">
                  {governedPathways.map((p) => {
                    const isPicked = p.id === selectedUniquenessPathway?.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedPathwayId(p.id)}
                        className="group flex flex-col items-center gap-1.5"
                      >
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-full border transition ${
                            isPicked
                              ? "scale-110 border-gold bg-gold/18 shadow-sm"
                              : "border-gold/35 bg-surface hover:border-gold"
                          }`}
                          title={
                            lang === "zh"
                              ? `查看${LOTM_PATHWAYS_ZH[p.id]?.name ?? p.zhName}途径唯一性`
                              : `Inspect ${p.name} Uniqueness`
                          }
                        >
                          <svg viewBox="0 0 32 32" className="h-7 w-7">
                            <circle
                              cx="16"
                              cy="16"
                              r="12"
                              fill="none"
                              stroke="rgb(var(--rgb-gold))"
                              strokeOpacity="0.6"
                              strokeWidth="1.2"
                            />
                            <path
                              d="M16 5 L18.5 13.5 L27 16 L18.5 18.5 L16 27 L13.5 18.5 L5 16 L13.5 13.5 Z"
                              fill="rgb(var(--rgb-gold))"
                              fillOpacity="0.22"
                              stroke="rgb(var(--rgb-gold))"
                              strokeWidth="1.2"
                              strokeLinejoin="round"
                            />
                            <circle cx="16" cy="16" r="2" fill="rgb(var(--rgb-gold))" />
                          </svg>
                        </div>
                        <span
                          className={`text-xs font-medium ${
                            isPicked ? "font-semibold text-gold" : "text-ink-secondary"
                          }`}
                        >
                          {lang === "zh"
                            ? LOTM_PATHWAYS_ZH[p.id]?.name ?? p.zhName
                            : p.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {selectedUniquenessPathway && (
                  <div className="mt-5 w-full max-w-sm rounded-xl border border-gold/25 bg-surface p-4 text-left shadow-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                        {t("Seq 0 Uniqueness", "唯一性 · 序列 0")}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleJumpToPathway(selectedUniquenessPathway.id)
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-gold hover:underline"
                      >
                        {t("Inspect Pillar", "跳转对应途径")} <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-1.5 font-cinzel text-base font-bold text-ink">
                      {lang === "zh"
                        ? `${selectedUniquenessPathway.sequences[9]?.zhName} (${selectedUniquenessPathway.zhName})`
                        : `${selectedUniquenessPathway.sequences[9]?.name} (${selectedUniquenessPathway.name})`}
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-ink-secondary">
                      {lang === "zh"
                        ? LOTM_PATHWAYS_ZH[selectedUniquenessPathway.id]?.powers[0] ??
                          selectedUniquenessPathway.sequences[9]?.power
                        : selectedUniquenessPathway.sequences[9]?.power}
                    </p>
                  </div>
                )}
              </div>

              {/* Right: Above-the-Sequence Dossier */}
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  <m.div
                    key={activeSefirah.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-gold/35 bg-gold/10 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-gold">
                        {lang === "zh"
                          ? LOTM_SEFIROT_ZH[activeSefirah.id]?.pillarStatus ?? activeSefirah.pillarStatus
                          : activeSefirah.pillarStatus}
                      </span>
                      {domainChips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-line/12 bg-surface px-2.5 py-0.5 text-xs font-medium text-ink-secondary"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>

                    <h3 className="mt-3 font-cinzel text-2xl font-bold text-ink sm:text-3xl">
                      {lang === "zh" ? activeSefirah.zhName : activeSefirah.name}
                    </h3>

                    <p className="mt-3 text-[15.5px] leading-relaxed text-ink-secondary">
                      {lang === "zh"
                        ? LOTM_SEFIROT_ZH[activeSefirah.id]?.description ?? activeSefirah.description
                        : activeSefirah.description}
                    </p>

                    <div className="mt-5">
                      <div className="rounded-xl border border-gold/30 bg-surface p-4">
                        <div className="text-xs font-semibold uppercase tracking-wider text-gold">
                          {t("Above the Sequence Title", "旧日支配者位格")}
                        </div>
                        <div className="mt-1 font-cinzel text-xl font-bold text-ink">
                          {lang === "zh"
                            ? LOTM_SEFIROT_ZH[activeSefirah.id]?.greatOldOne ?? activeSefirah.greatOldOne
                            : activeSefirah.greatOldOne}
                        </div>
                        <p className="mt-1.5 text-sm text-ink-secondary">
                          {t("Governs:", "统御途径：")}{" "}
                          {governedPathways
                            .map((p) => (lang === "zh" ? p.zhName : p.name))
                            .join(" · ")}
                        </p>
                        <div className="mt-4 border-t border-line/10 pt-3.5">
                          <Link
                            href={`/novels/lord-of-the-mysteries/sefirot/${activeSefirah.id}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:underline"
                          >
                            <span>
                              {t(
                                "Open Full Sefirah & Sequence 9–0 Dossier",
                                "阅读该源质与下辖途径序列 9–0 完整档案"
                              )}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </m.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Static Crawl-Friendly Directory Strip for All 9 Sefirot Dossiers */}
          <div className="mt-6 border-t border-line/10 pt-5">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
              {t("Standalone Sefirot & Sequence Dossiers", "九大源质与途径独立档案直达")}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {SEFIROT.map((sef) => (
                <Link
                  key={sef.id}
                  href={`/novels/lord-of-the-mysteries/sefirot/${sef.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line/12 bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary transition hover:border-gold/50 hover:text-gold"
                >
                  <span>{lang === "zh" ? sef.zhName : sef.name}</span>
                  <ArrowUpRight className="h-3 w-3 text-gold" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
