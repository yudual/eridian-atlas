"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Eye, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { AmbientCanvas } from "@/components/AmbientCanvas";
import { AdSlot } from "@/components/AdSlot";
import { useSound } from "@/context/SoundContext";

type ExhibitFilter = "all" | "mystery" | "cultivation" | "upcoming";

export function GalleryShowcase() {
  const { playChime, playTick } = useSound();
  const [stageWorld, setStageWorld] = useState<"lotm" | "ri">("lotm");
  const [filter, setFilter] = useState<ExhibitFilter>("all");
  const [lotmGlow, setLotmGlow] = useState({ x: 50, y: 30 });
  const [riGlow, setRiGlow] = useState({ x: 50, y: 30 });

  const showLotm = filter === "all" || filter === "mystery";
  const showRi = filter === "all" || filter === "cultivation";
  const showUpcoming = filter === "all" || filter === "upcoming";

  const trackPointer = (
    e: React.MouseEvent<HTMLAnchorElement>,
    setter: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setter({ x, y });
  };

  return (
    <div className="bg-[#08090D]">
      {/* Curatorial Hero with Dual-World Live Miniature Stage */}
      <section className="relative overflow-hidden pb-16 pt-14 sm:pb-20 sm:pt-20">
        <div className="absolute inset-0 opacity-80">
          <AmbientCanvas
            accent={stageWorld === "ri" ? "cinnabar" : "gold"}
            density={56}
          />
        </div>

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full blur-3xl transition-colors duration-700 ${
            stageWorld === "ri" ? "bg-cinnabar/[0.08]" : "bg-gold/[0.07]"
          }`}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Editorial Intro */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.24em] text-gold-bright shadow-[inset_0_1px_0_rgba(246,221,160,0.25)]">
                <Sparkles className="h-3 w-3" />
                DIGITAL EXHIBITION ATLAS
              </div>

              <h1 className="mt-6 font-cinzel text-4xl font-bold leading-tight tracking-wide text-metallic-gold text-glow-gold sm:text-5xl lg:text-6xl">
                MERIDIAN — ATLAS OF CHINESE FICTION
              </h1>

              <p className="mt-5 max-w-2xl font-cormorant text-xl italic leading-relaxed text-[#CFCAC0] sm:text-2xl">
                “Interactive visual guides to China’s most legendary web
                novels—built for global readers tired of cluttered wikis and
                accidental spoilers.”
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/novels/lord-of-the-mysteries"
                  onClick={() => playTick()}
                  className="btn-luxury-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-widest text-gold-bright"
                >
                  Enter Exhibition 01: Lord of the Mysteries
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/novels/reverend-insanity"
                  onClick={() => playTick()}
                  className="btn-luxury-cinnabar inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-widest text-red-200"
                >
                  Exhibition 02: Reverend Insanity
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right: Dual-World Live Miniature Stage */}
            <div className="lg:col-span-5">
              <div
                className={`overflow-hidden rounded-2xl p-4 transition-all duration-500 sm:p-5 ${
                  stageWorld === "ri"
                    ? "surface-plate-cinnabar"
                    : "surface-plate-gold"
                }`}
              >
                {/* Live Switcher Tabs */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/40 p-1">
                  <button
                    type="button"
                    onClick={() => {
                      playChime();
                      setStageWorld("lotm");
                    }}
                    className={`flex-1 rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition ${
                      stageWorld === "lotm"
                        ? "bg-gold/20 text-gold-bright shadow-[inset_0_1px_0_rgba(246,221,160,0.3)]"
                        : "text-[#8E93A4] hover:text-white"
                    }`}
                  >
                    01 · Grey Fog Gold
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playChime();
                      setStageWorld("ri");
                    }}
                    className={`flex-1 rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition ${
                      stageWorld === "ri"
                        ? "bg-cinnabar/25 text-red-100 shadow-[inset_0_1px_0_rgba(242,135,126,0.3)]"
                        : "text-[#8E93A4] hover:text-white"
                    }`}
                  >
                    02 · Ink &amp; Cinnabar
                  </button>
                </div>

                {/* Live Animated Miniature Diorama */}
                <div
                  className={`mt-4 flex h-56 flex-col items-center justify-between rounded-xl p-5 transition-all duration-500 ${
                    stageWorld === "ri" ? "surface-stage-ri" : "surface-stage"
                  }`}
                >
                  {stageWorld === "lotm" ? (
                    <>
                      <div className="flex w-full items-center justify-between font-mono text-[10px] text-gold/80">
                        <span>SEFIRAH SANCTUARY</span>
                        <span>22 PATHWAYS</span>
                      </div>
                      <div className="flex h-28 items-end justify-center gap-2">
                        {[
                          "#F3D37A",
                          "#9DE2EE",
                          "#D3A6F4",
                          "#EAE6DF",
                          "#F9D07E",
                          "#6DB8F0",
                          "#8B7CE8",
                          "#E48AB6",
                          "#E86C65",
                        ].map((c, idx) => (
                          <div
                            key={c}
                            className="w-3 rounded-t-sm animate-pulse-glow"
                            style={{
                              height: `${48 + ((idx * 17) % 45)}%`,
                              backgroundColor: c,
                              animationDelay: `${idx * 140}ms`,
                              boxShadow: `0 0 16px ${c}66`,
                            }}
                          />
                        ))}
                      </div>
                      <div className="font-cormorant text-sm italic text-[#D8D3C8]">
                        Victorian Tarot Gold · Spoiler-Shielded Lore
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex w-full items-center justify-between font-mono text-[10px] text-cinnabar">
                        <span>GU WORLD · 蛊真人</span>
                        <span>RANKS 1 – 9</span>
                      </div>
                      <svg
                        viewBox="0 0 120 120"
                        className="h-28 w-28 animate-float-slow"
                      >
                        <circle
                          cx="60"
                          cy="60"
                          r="48"
                          fill="none"
                          stroke="#C83E37"
                          strokeWidth="1.2"
                          strokeDasharray="5 4"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="36"
                          fill="none"
                          stroke="#5BA890"
                          strokeWidth="1"
                          opacity="0.7"
                        />
                        <ellipse
                          cx="60"
                          cy="62"
                          rx="10"
                          ry="22"
                          fill="#291513"
                          stroke="#C83E37"
                          strokeWidth="1.6"
                        />
                        <path
                          d="M52 50 C28 34, 24 60, 48 68 M68 50 C92 34, 96 60, 72 68"
                          fill="none"
                          stroke="#5BA890"
                          strokeWidth="1.4"
                        />
                      </svg>
                      <div className="font-cormorant text-sm italic text-[#D8CFC4]">
                        Obsidian Ink &amp; Seal Vermilion · Five Regions Atlas
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] text-[#8E93A4]">
                  <span>One Book, One Visual World</span>
                  <Link
                    href={
                      stageWorld === "ri"
                        ? "/novels/reverend-insanity"
                        : "/novels/lord-of-the-mysteries"
                    }
                    className={
                      stageWorld === "ri"
                        ? "text-cinnabar hover:underline"
                        : "text-gold hover:underline"
                    }
                  >
                    Enter Active World →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Minimal Genre Filter Bar */}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8E93A4]">
              Curated Exhibitions
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: "All Exhibits (4)" },
                  { id: "mystery", label: "Xuanhuan · Mystery" },
                  { id: "cultivation", label: "Xianxia · Cultivation" },
                  { id: "upcoming", label: "Curating Next" },
                ] as { id: ExhibitFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playTick();
                    setFilter(tab.id);
                  }}
                  className={`rounded-full border px-3.5 py-1 font-mono text-[10px] uppercase tracking-wider transition ${
                    filter === tab.id
                      ? "border-gold/70 bg-gold/15 text-gold-bright"
                      : "border-white/10 bg-white/[0.02] text-[#9AA0B4] hover:border-white/25 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Featured Exhibition Cards */}
          {(showLotm || showRi) && (
            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              {showLotm && (
                <Link
                  href="/novels/lord-of-the-mysteries"
                  onMouseMove={(e) => trackPointer(e, setLotmGlow)}
                  onClick={() => playTick()}
                  className="surface-plate-gold group relative flex flex-col justify-between overflow-hidden rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/75 hover:shadow-[0_0_50px_rgba(232,196,118,0.18)] sm:p-9"
                >
                  {/* Pointer-tracking spotlight sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(360px circle at ${lotmGlow.x}% ${lotmGlow.y}%, rgba(232,196,118,0.14), transparent 70%)`,
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r border-t border-gold/40"
                  />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                        EXHIBIT 01 · #LOTM · XUANHUAN
                      </span>
                      <span className="rounded-full border border-gold/35 bg-gold/10 px-2.5 py-0.5 font-mono text-[10px] text-gold-bright">
                        诡秘之主
                      </span>
                    </div>

                    <div className="surface-stage my-7 flex h-32 items-end justify-center gap-2 rounded-xl px-6 pb-4 pt-6">
                      {[
                        "#F3D37A",
                        "#9DE2EE",
                        "#D3A6F4",
                        "#EAE6DF",
                        "#F9D07E",
                        "#6DB8F0",
                        "#8B7CE8",
                        "#E48AB6",
                        "#E86C65",
                        "#80C88F",
                        "#E3CA8B",
                      ].map((color, i) => (
                        <div
                          key={color}
                          className="w-3 rounded-t-sm transition-all duration-500 group-hover:scale-y-110"
                          style={{
                            height: `${44 + ((i * 19) % 46)}%`,
                            backgroundColor: color,
                            opacity: 0.88,
                            boxShadow: `0 0 14px ${color}55`,
                          }}
                        />
                      ))}
                    </div>

                    <h2 className="font-cinzel text-2xl font-bold text-metallic-gold sm:text-3xl">
                      Lord of the Mysteries
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A3A7B8]">
                      Explore all 22 Beyonder Pathways in a curved luminous
                      pillar sanctuary, uncover the 9 Sefirot, map character
                      allegiances, and flip Tarot Club cards behind the Grey
                      Fog.
                    </p>
                  </div>

                  <div className="relative z-10 mt-7 flex items-center justify-between border-t border-white/10 pt-5 font-mono text-xs text-gold">
                    <span>7 INTERACTIVE DIORAMAS · SPOILER-SAFE</span>
                    <span className="inline-flex items-center gap-1 transition group-hover:translate-x-1">
                      OPEN EXHIBIT <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              )}

              {showRi && (
                <Link
                  href="/novels/reverend-insanity"
                  onMouseMove={(e) => trackPointer(e, setRiGlow)}
                  onClick={() => playTick()}
                  className="surface-plate-cinnabar group relative flex flex-col justify-between overflow-hidden rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cinnabar hover:shadow-[0_0_50px_rgba(200,62,55,0.2)] sm:p-9"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(360px circle at ${riGlow.x}% ${riGlow.y}%, rgba(200,62,55,0.16), transparent 70%)`,
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r border-t border-cinnabar/45"
                  />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-cinnabar">
                        EXHIBIT 02 · #RI · DARK XIANXIA
                      </span>
                      <span className="rounded-sm border border-cinnabar/45 bg-cinnabar/15 px-2.5 py-0.5 font-mono text-[10px] text-red-200">
                        蛊真人
                      </span>
                    </div>

                    <div className="surface-stage-ri my-7 flex h-32 items-center justify-between rounded-xl px-6">
                      <svg viewBox="0 0 90 90" className="h-20 w-20">
                        <circle
                          cx="45"
                          cy="45"
                          r="34"
                          fill="none"
                          stroke="#C83E37"
                          strokeWidth="1.2"
                          strokeDasharray="4 3"
                        />
                        <ellipse
                          cx="45"
                          cy="46"
                          rx="8"
                          ry="18"
                          fill="#291513"
                          stroke="#C83E37"
                          strokeWidth="1.4"
                        />
                        <path
                          d="M38 38 C20 26, 18 46, 36 52 M52 38 C70 26, 72 46, 54 52"
                          fill="none"
                          stroke="#5BA890"
                          strokeWidth="1.3"
                        />
                      </svg>
                      <div className="flex flex-1 flex-col gap-1.5 pl-6">
                        {[
                          "Rank 9 · Venerable",
                          "Five Regions & Two Heavens",
                          "500-Year Regression",
                        ].map((label, idx) => (
                          <div
                            key={label}
                            className="flex items-center justify-between rounded border border-white/10 bg-[#120E0D] px-3 py-1 font-mono text-[10px] text-[#D8CFC4]"
                          >
                            <span>{label}</span>
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{
                                backgroundColor:
                                  idx === 0
                                    ? "#E8C476"
                                    : idx === 1
                                    ? "#5BA890"
                                    : "#C83E37",
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <h2 className="font-cinzel text-2xl font-bold text-metallic-ink sm:text-3xl">
                      Reverend Insanity
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A8A096]">
                      Climb Ranks 1–9 of Gu cultivation, explore the Five
                      Regions ink-wash atlas, trace Fang Yuan’s 500-year
                      regression, and unlock Legends of Ren Zu parables.
                    </p>
                  </div>

                  <div className="relative z-10 mt-7 flex items-center justify-between border-t border-cinnabar/20 pt-5 font-mono text-xs text-cinnabar">
                    <span>FIVE REGIONS ATLAS · 10 VENERABLES</span>
                    <span className="inline-flex items-center gap-1 transition group-hover:translate-x-1">
                      OPEN EXHIBIT <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              )}
            </div>
          )}

          {/* Curating Next Strip */}
          {showUpcoming && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="surface-plate flex items-center justify-between rounded-2xl px-5 py-4 opacity-75">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7E8498]">
                    CURATING NEXT · 凡人修仙传
                  </span>
                  <div className="mt-1 font-cinzel text-base font-semibold text-[#D8D3C8]">
                    A Record of a Mortal’s Journey to Immortality
                  </div>
                </div>
                <span className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-[#7E8498]">
                  Coming Soon
                </span>
              </div>

              <div className="surface-plate flex items-center justify-between rounded-2xl px-5 py-4 opacity-75">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7E8498]">
                    CURATING NEXT · 道诡异仙
                  </span>
                  <div className="mt-1 font-cinzel text-base font-semibold text-[#D8D3C8]">
                    Dao of the Bizarre Immortal
                  </div>
                </div>
                <span className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-[#7E8498]">
                  Coming Soon
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      <AdSlot slotLabel="Editorial sponsorship space reserved between exhibitions" />

      {/* Why MERIDIAN? 3-Pillar Editorial Value */}
      <section className="bg-[#08090D] pb-16 sm:pb-20">
        <div className="hairline-divider mb-16 sm:mb-20" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="surface-plate rounded-2xl p-6">
              <Eye className="h-5 w-5 text-gold" />
              <h3 className="mt-3 font-cinzel text-lg font-bold text-[#F7F3EA]">
                Visual First, Zero Clutter
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A3A7B8]">
                Instead of walls of dry wiki prose, every power hierarchy and
                cosmology is rendered as interactive SVG geometry you can
                inspect at your own pace.
              </p>
            </div>

            <div className="surface-plate rounded-2xl p-6">
              <ShieldCheck className="h-5 w-5 text-gold" />
              <h3 className="mt-3 font-cinzel text-lg font-bold text-[#F7F3EA]">
                Global Spoiler Shield
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A3A7B8]">
                Reading Volume 1? Keep your Shield on Vol. 1 Safe. Late-story
                identities and cosmic twists stay softly veiled until you choose
                to unlock them.
              </p>
            </div>

            <div className="surface-plate rounded-2xl p-6">
              <Layers className="h-5 w-5 text-gold" />
              <h3 className="mt-3 font-cinzel text-lg font-bold text-[#F7F3EA]">
                Chinese Reader Perspective
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A3A7B8]">
                We translate the memes, literary context, and cultural debates
                from China’s domestic reader communities—without hosting a
                single pirated chapter.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
