"use client";

import React, { useCallback, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SEFIROT, PATHWAYS, Sefirah } from "@/data/lotm";
import { AnalogyCard } from "@/components/AnalogyCard";
import { SpoilerGate } from "@/components/SpoilerGate";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { dispatchFocus, useFocusTarget } from "@/lib/focusBus";
import { LOTM_PATHWAYS_ZH, LOTM_SEFIROT_ZH } from "@/data/zh-lore";

function SefirahTotem({
  id,
  color,
  active,
}: {
  id: string;
  color: string;
  active: boolean;
}) {
  const glowClass = active
    ? "scale-110 opacity-100"
    : "opacity-75 group-hover:opacity-100";

  switch (id) {
    case "sefirah-castle":
      return (
        <svg viewBox="0 0 80 80" className={`h-14 w-14 transition-all duration-300 ${glowClass}`}>
          <polygon points="18,46 62,46 40,74" fill="#181924" stroke={color} strokeWidth="1.8" />
          <ellipse cx="40" cy="45" rx="28" ry="6" fill="none" stroke="#E4E7F0" strokeWidth="1.4" strokeDasharray="4 3" />
          <rect x="27" y="25" width="26" height="20" fill="#2A2D3D" stroke={color} strokeWidth="1.5" />
          <polygon points="25,25 32,14 39,25" fill={color} opacity="0.85" />
          <polygon points="35,25 40,8 45,25" fill={color} />
          <polygon points="41,25 48,14 55,25" fill={color} opacity="0.85" />
        </svg>
      );
    case "chaos-sea":
      return (
        <svg viewBox="0 0 80 80" className={`h-14 w-14 transition-all duration-300 ${glowClass}`}>
          <circle cx="40" cy="36" r="18" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="1.8" />
          <ellipse cx="40" cy="36" rx="30" ry="8" fill="none" stroke={color} strokeWidth="1.5" transform="rotate(-14 40 36)" />
          <path d="M16 58 Q28 50 40 58 T64 58" fill="none" stroke="#EAE6DF" strokeWidth="1.6" />
          <path d="M22 65 Q34 59 46 65 T60 65" fill="none" stroke={color} strokeWidth="1.2" opacity="0.7" />
        </svg>
      );
    case "brood-hive":
      return (
        <svg viewBox="0 0 80 80" className={`h-14 w-14 transition-all duration-300 ${glowClass}`}>
          <circle cx="40" cy="32" r="18" fill="#5B1B24" stroke={color} strokeWidth="1.8" />
          <path d="M27 25 Q40 36 53 26 M26 36 Q40 28 54 38" fill="none" stroke={color} strokeWidth="1.2" opacity="0.8" />
          <path d="M28 48 C26 60, 20 65, 22 72 M36 50 C35 62, 34 68, 36 74 M44 50 C45 62, 46 68, 44 74 M52 48 C54 60, 60 65, 58 72" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "eternal-darkness":
      return (
        <svg viewBox="0 0 80 80" className={`h-14 w-14 transition-all duration-300 ${glowClass}`}>
          <path
            d="M40 12 C58 12, 66 36, 52 54 C38 68, 16 56, 20 36 C24 18, 52 18, 60 38 C64 52, 44 68, 28 58"
            fill="none"
            stroke={color}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="40" cy="40" r="6" fill={color} fillOpacity="0.45" />
        </svg>
      );
    case "city-of-calamity":
      return (
        <svg viewBox="0 0 80 80" className={`h-14 w-14 transition-all duration-300 ${glowClass}`}>
          <polygon points="14,50 66,50 54,66 26,66" fill="#2A1718" stroke={color} strokeWidth="1.6" />
          <rect x="22" y="30" width="8" height="20" fill={color} fillOpacity="0.7" />
          <rect x="33" y="20" width="11" height="30" fill={color} />
          <rect x="47" y="27" width="9" height="23" fill={color} fillOpacity="0.8" />
          <circle cx="28" cy="14" r="1.5" fill="#F9D07E" />
          <circle cx="49" cy="13" r="1.5" fill={color} />
        </svg>
      );
    case "knowledge-moor":
      return (
        <svg viewBox="0 0 80 80" className={`h-14 w-14 transition-all duration-300 ${glowClass}`}>
          <polygon points="40,12 64,40 40,68 16,40" fill="#131D2E" stroke={color} strokeWidth="1.8" />
          <ellipse cx="40" cy="40" rx="14" ry="8" fill="none" stroke="#E4E9F5" strokeWidth="1.5" />
          <circle cx="40" cy="40" r="4" fill={color} />
        </svg>
      );
    case "key-of-light":
      return (
        <svg viewBox="0 0 80 80" className={`h-14 w-14 transition-all duration-300 ${glowClass}`}>
          <circle cx="40" cy="40" r="20" fill="none" stroke={color} strokeWidth="1.8" />
          <circle cx="40" cy="40" r="11" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.4" />
          <path d="M40 12 L40 68 M12 40 L68 40 M20 20 L60 60 M60 20 L20 60" stroke={color} strokeWidth="1.2" opacity="0.75" />
        </svg>
      );
    case "tenebrous-world":
      return (
        <svg viewBox="0 0 80 80" className={`h-14 w-14 transition-all duration-300 ${glowClass}`}>
          <circle cx="40" cy="40" r="22" fill="#09070F" stroke={color} strokeWidth="2" />
          <circle cx="40" cy="40" r="14" fill="none" stroke={color} strokeWidth="1" strokeDasharray="3 4" />
          <circle cx="40" cy="40" r="6" fill={color} fillOpacity="0.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 80 80" className={`h-14 w-14 transition-all duration-300 ${glowClass}`}>
          <line x1="40" y1="14" x2="40" y2="66" stroke={color} strokeWidth="2" />
          <line x1="18" y1="28" x2="62" y2="28" stroke={color} strokeWidth="2" />
          <polygon points="18,28 11,48 25,48" fill="none" stroke={color} strokeWidth="1.5" />
          <polygon points="62,28 55,48 69,48" fill="none" stroke={color} strokeWidth="1.5" />
        </svg>
      );
  }
}

export function SefirotGallery() {
  const { playChime, playTick } = useSound();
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
    playChime();
    dispatchFocus({ section: "pathway", id: pathwayId, subId: "0" });
    const el = document.getElementById("pathways");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="sefirot"
      className="relative bg-gradient-to-b from-[#08090D] via-[#0B0E17] to-[#08090D] pb-14 sm:pb-24"
    >
      <div className="hairline-divider mb-12 sm:mb-24" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header + Dynamic Analogy */}
        <div className="grid items-start gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
              {t("03 · ABOVE THE SEQUENCES", "03 · 序列之上 · 旧日支柱")}
            </span>
            <h2 className="mt-2 font-cinzel text-2xl font-bold tracking-wide text-metallic-gold sm:text-4xl">
              {t("The 9 Primordial Sefirot", "九大源质殿堂")}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A3A7B8] sm:text-base">
              {t(
                "Even a Sequence 0 True God is not the apex. Above all 22 pathways hover nine remnants of the Oldest One. Click any Uniqueness medallion below to inspect its True God authority and jump straight to its pillar.",
                "即便登临序列 0 真神也并非终点。在 22 条途径之上，还悬浮着“最初造物主”遗留的九大源质。点击下方唯一性徽章，即可直达对应真神途径。"
              )}
            </p>
          </div>

          <div className="lg:col-span-5">
            <AnalogyCard
              label={t("ABOVE THE SEQUENCE", "源质位格类比")}
              headline={
                lang === "zh"
                  ? LOTM_SEFIROT_ZH[activeSefirah.id]?.analogy ?? activeSefirah.analogy
                  : activeSefirah.analogy
              }
              subtext={t(
                `Pathway True God = Department Chair · Great Old One = Dean holding ${activeSefirah.name} + ${governedPathways.length} Uniqueness(es).`,
                `序列 0 真神 = 系主任 · 旧日支配者 = 手握「${activeSefirah.zhName}」及 ${governedPathways.length} 份唯一性的学院院长。`
              )}
            />
          </div>
        </div>

        {/* Equal-Height Sefirot Plaque Grid (Horizontal snap shelf on mobile -> 5+4 gallery on lg) */}
        <div className="surface-plate mt-8 rounded-2xl p-4 sm:mt-10 sm:p-8">
          <div className="mb-2 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#8E93A4] sm:hidden">
            <span>{t("Swipe Sefirot Shelf ↔", "左右滑动九大源质 ↔")}</span>
            <span className="text-gold/80">{t("9 Remnants", "9 大源质")}</span>
          </div>
          <div className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-1 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5">
            {SEFIROT.map((sef) => {
              const active = sef.id === activeSefirah.id;
              return (
                <button
                  key={sef.id}
                  type="button"
                  onClick={() => {
                    playChime();
                    setSelectedSefirahId(sef.id);
                    setSelectedPathwayId(sef.pathwayIds[0]);
                  }}
                  className={`group relative flex min-h-[112px] w-[132px] shrink-0 snap-start flex-col items-center justify-between rounded-xl p-3 text-center transition-all duration-300 sm:min-h-[126px] sm:w-auto sm:p-3.5 ${
                    active
                      ? "surface-plate-gold"
                      : "surface-plate hover:border-white/25"
                  }`}
                >
                  <SefirahTotem id={sef.id} color={sef.color} active={active} />
                  <div className="mt-2">
                    <div className="font-cinzel text-xs font-semibold leading-snug text-[#F4F1EA]">
                      {lang === "zh" ? sef.zhName : sef.name}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-[#8E93A4]">
                      {lang === "zh" ? sef.name : sef.zhName}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Spotlight Cone + Clickable Uniqueness Medallions */}
          <div className="surface-stage relative mt-5 overflow-hidden rounded-2xl px-4 py-6 sm:mt-8 sm:px-8 sm:py-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-full max-w-2xl"
              style={{
                background: `radial-gradient(ellipse at top center, ${activeSefirah.color}26 0%, ${activeSefirah.color}0B 45%, transparent 75%)`,
              }}
            />

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              {/* Left: Totem + Clickable Uniqueness Medallions */}
              <div className="flex flex-col items-center text-center lg:col-span-5">
                <div className="animate-float-slow rounded-full border border-gold/30 bg-[#0D0F16]/80 p-5 shadow-[0_0_40px_rgba(232,196,118,0.15)]">
                  <SefirahTotem
                    id={activeSefirah.id}
                    color={activeSefirah.color}
                    active
                  />
                </div>

                {/* Clickable Uniqueness Medallions */}
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  {governedPathways.map((p) => {
                    const isPicked = p.id === selectedUniquenessPathway?.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          playTick();
                          setSelectedPathwayId(p.id);
                        }}
                        className="group flex flex-col items-center gap-1.5"
                      >
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-full border transition ${
                            isPicked
                              ? "border-gold bg-gold/20 shadow-[0_0_22px_rgba(232,196,118,0.45)] scale-110"
                              : "border-gold/40 bg-gold/5 hover:border-gold/80"
                          }`}
                          title={`Inspect ${p.name} Uniqueness`}
                        >
                          <svg viewBox="0 0 32 32" className="h-6 w-6">
                            <circle
                              cx="16"
                              cy="16"
                              r="11"
                              fill="none"
                              stroke="#E8C476"
                              strokeWidth="1.5"
                            />
                            <polygon
                              points="16,7 24,16 16,25 8,16"
                              fill="none"
                              stroke="#E8C476"
                              strokeWidth="1.2"
                            />
                          </svg>
                        </div>
                        <span
                          className={`font-mono text-[10px] ${
                            isPicked ? "text-gold-bright font-semibold" : "text-[#C8C4BA]"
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
                  <div className="mt-4 w-full max-w-sm rounded-xl border border-gold/25 bg-[#090B12]/90 p-3.5 text-left">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-gold">
                        {t("Selected Uniqueness · Seq 0", "选中唯一性 · 序列 0 真神")}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleJumpToPathway(selectedUniquenessPathway.id)
                        }
                        className="inline-flex items-center gap-1 font-mono text-[10px] text-gold-bright hover:underline"
                      >
                        {t("Inspect Pillar", "跳转对应途径")} <ArrowUpRight className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="mt-1 font-cinzel text-sm font-bold text-white">
                      {lang === "zh"
                        ? `${selectedUniquenessPathway.sequences[9]?.zhName} (${selectedUniquenessPathway.zhName})`
                        : `${selectedUniquenessPathway.sequences[9]?.name} (${selectedUniquenessPathway.zhName})`}
                    </div>
                    <p className="mt-1 text-[11px] text-[#A3A7B8]">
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
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-sm border border-gold/40 bg-gold/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-gold">
                    {lang === "zh"
                      ? LOTM_SEFIROT_ZH[activeSefirah.id]?.pillarStatus ?? activeSefirah.pillarStatus
                      : activeSefirah.pillarStatus}
                  </span>
                  <span className="font-mono text-xs text-[#8E93A4]">
                    {t("Domain:", "核心领域：")}{" "}
                    {lang === "zh"
                      ? LOTM_SEFIROT_ZH[activeSefirah.id]?.domain ?? activeSefirah.domain
                      : activeSefirah.domain}
                  </span>
                </div>

                <h3 className="mt-3 font-cinzel text-2xl font-bold text-white sm:text-3xl">
                  {lang === "zh" ? activeSefirah.zhName : activeSefirah.name}{" "}
                  <span className="text-lg font-normal text-gold/80">
                    ({lang === "zh" ? activeSefirah.name : activeSefirah.zhName})
                  </span>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#C2C6D4]">
                  {lang === "zh"
                    ? LOTM_SEFIROT_ZH[activeSefirah.id]?.description ?? activeSefirah.description
                    : activeSefirah.description}
                </p>

                <div className="mt-5">
                  <SpoilerGate
                    requiredLevel={activeSefirah.spoilerLevel}
                    label={t("Great Old One Title", "旧日支配者尊名剧透")}
                  >
                    <div className="rounded-lg border border-gold/30 bg-[#0D0F16]/90 p-4">
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold/80">
                        {t("Above the Sequence Title", "旧日支配者位格")}
                      </div>
                      <div className="mt-1 font-cinzel text-xl font-bold text-gold-bright">
                        {lang === "zh"
                          ? LOTM_SEFIROT_ZH[activeSefirah.id]?.greatOldOne ?? activeSefirah.greatOldOne
                          : activeSefirah.greatOldOne}
                      </div>
                      <p className="mt-1 text-xs text-[#9EA3B5]">
                        {t("Governs:", "统御途径：")}{" "}
                        {governedPathways
                          .map((p) => (lang === "zh" ? p.zhName : p.name))
                          .join(" · ")}
                      </p>
                    </div>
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
