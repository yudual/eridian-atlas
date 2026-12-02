"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Eye, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { AmbientCanvas } from "@/components/AmbientCanvas";
import { AdSlot } from "@/components/AdSlot";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";

type ExhibitFilter = "all" | "mystery" | "cultivation" | "upcoming";

export function GalleryShowcase() {
  const { playChime, playTick } = useSound();
  const { t } = useLanguage();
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
      <section className="relative overflow-hidden pb-12 pt-8 sm:pb-20 sm:pt-20">
        <div className="absolute inset-0 opacity-80">
          <AmbientCanvas
            accent={stageWorld === "ri" ? "cinnabar" : "gold"}
            density={56}
          />
        </div>

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-0 h-[320px] w-[540px] -translate-x-1/2 rounded-full blur-3xl transition-colors duration-700 sm:h-[420px] sm:w-[760px] ${
            stageWorld === "ri" ? "bg-cinnabar/[0.08]" : "bg-gold/[0.07]"
          }`}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Editorial Intro */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-gold-bright shadow-[inset_0_1px_0_rgba(246,221,160,0.25)] sm:px-3.5 sm:tracking-[0.24em]">
                <Sparkles className="h-3 w-3" />
                {t("DIGITAL EXHIBITION ATLAS", "交互式网文设定博物馆")}
              </div>

              <h1 className="mt-4 font-cinzel text-[28px] font-bold leading-[1.15] tracking-wide text-metallic-gold text-glow-gold sm:mt-6 sm:text-5xl lg:text-6xl">
                {t(
                  "MERIDIAN — ATLAS OF CHINESE FICTION",
                  "MERIDIAN · 中国网文世界观图鉴"
                )}
              </h1>

              <p className="mt-4 max-w-2xl font-cormorant text-lg italic leading-relaxed text-[#CFCAC0] sm:mt-5 sm:text-2xl">
                {t(
                  "“Interactive visual guides to China’s most legendary web novels—built for global readers tired of cluttered wikis and accidental spoilers.”",
                  "“告别杂乱的文字百科与防不胜防的剧透——用可交互的几何图谱，沉浸式翻阅《诡秘之主》与《蛊真人》的宏大体系。”"
                )}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  href="/novels/lord-of-the-mysteries"
                  onClick={() => playTick()}
                  className="btn-luxury-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[11px] font-semibold uppercase tracking-widest text-gold-bright sm:w-auto sm:px-6 sm:text-xs"
                >
                  <span>
                    {t(
                      "Exhibit 01: Lord of the Mysteries",
                      "01 号展厅：诡秘之主（22途径与源质）"
                    )}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </Link>
                <Link
                  href="/novels/reverend-insanity"
                  onClick={() => playTick()}
                  className="btn-luxury-cinnabar inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[11px] font-semibold uppercase tracking-widest text-red-200 sm:w-auto sm:px-6 sm:text-xs"
                >
                  <span>
                    {t(
                      "Exhibit 02: Reverend Insanity",
                      "02 号展厅：蛊真人（九转与五域两天）"
                    )}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </Link>
              </div>
            </div>

            {/* Right: Dual-World Live Miniature Stage */}
            <div className="lg:col-span-5">
              <div
                className={`overflow-hidden rounded-2xl p-3.5 transition-all duration-500 sm:p-5 ${
                  stageWorld === "ri"
                    ? "surface-plate-cinnabar"
                    : "surface-plate-gold"
                }`}
              >
                {/* Live Switcher Tabs */}
                <div className="flex items-center justify-between gap-1.5 rounded-xl border border-white/10 bg-black/40 p-1 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playChime();
                      setStageWorld("lotm");
                    }}
                    className={`flex-1 whitespace-nowrap rounded-lg px-2 py-2 font-mono text-[9.5px] uppercase tracking-wider transition sm:px-3 sm:py-1.5 sm:text-[10px] ${
                      stageWorld === "lotm"
                        ? "bg-gold/20 text-gold-bright shadow-[inset_0_1px_0_rgba(246,221,160,0.3)]"
                        : "text-[#8E93A4] hover:text-white"
                    }`}
                  >
                    {t("01 · Grey Fog Gold", "01 · 灰雾黑金（诡秘）")}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playChime();
                      setStageWorld("ri");
                    }}
                    className={`flex-1 whitespace-nowrap rounded-lg px-2 py-2 font-mono text-[9.5px] uppercase tracking-wider transition sm:px-3 sm:py-1.5 sm:text-[10px] ${
                      stageWorld === "ri"
                        ? "bg-cinnabar/25 text-red-100 shadow-[inset_0_1px_0_rgba(242,135,126,0.3)]"
                        : "text-[#8E93A4] hover:text-white"
                    }`}
                  >
                    {t("02 · Ink & Cinnabar", "02 · 玄墨朱砂（蛊界）")}
                  </button>
                </div>

                {/* Live Animated Miniature Diorama */}
                <div
                  className={`mt-3 flex h-44 flex-col items-center justify-between rounded-xl p-4 transition-all duration-500 sm:mt-4 sm:h-56 sm:p-5 ${
                    stageWorld === "ri" ? "surface-stage-ri" : "surface-stage"
                  }`}
                >
                  {stageWorld === "lotm" ? (
                    <>
                      <div className="flex w-full items-center justify-between font-mono text-[10px] text-gold/80">
                        <span>{t("SEFIRAH SANCTUARY", "源堡圣殿")}</span>
                        <span>{t("22 PATHWAYS", "22 条途径")}</span>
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
                        {t(
                          "Victorian Tarot Gold · Spoiler-Shielded Lore",
                          "维多利亚塔罗黑金 · 贴心防剧透遮罩"
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex w-full items-center justify-between font-mono text-[10px] text-cinnabar">
                        <span>{t("GU WORLD · 蛊真人", "蛊界图鉴 · 蛊真人")}</span>
                        <span>{t("RANKS 1 – 9", "一至九转")}</span>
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
                        {t(
                          "Obsidian Ink & Seal Vermilion · Five Regions Atlas",
                          "水墨玄黑与印章朱砂 · 五域两天大地图"
                        )}
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] text-[#8E93A4]">
                  <span>{t("One Book, One Visual World", "一书一世界，一展一风格")}</span>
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
                    {t("Enter Active World →", "进入当前展厅 →")}
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Minimal Genre Filter Bar */}
          <div className="mt-10 flex flex-col justify-between gap-3 border-b border-white/10 pb-3.5 sm:mt-14 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:pb-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8E93A4]">
              {t("Curated Exhibitions", "策展陈列厅")}
            </div>
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible">
              {(
                [
                  { id: "all", label: t("All Exhibits (4)", "全部展厅 (4)") },
                  { id: "mystery", label: t("Xuanhuan · Mystery", "西幻 · 诡秘悬疑") },
                  { id: "cultivation", label: t("Xianxia · Cultivation", "仙侠 · 黑暗修仙") },
                  { id: "upcoming", label: t("Curating Next", "筹备中") },
                ] as { id: ExhibitFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playTick();
                    setFilter(tab.id);
                  }}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider transition sm:py-1 ${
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
            <div className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-2 lg:gap-8">
              {showLotm && (
                <Link
                  href="/novels/lord-of-the-mysteries"
                  onMouseMove={(e) => trackPointer(e, setLotmGlow)}
                  onClick={() => playTick()}
                  className="surface-plate-gold group relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/75 hover:shadow-[0_0_50px_rgba(232,196,118,0.18)] sm:p-9"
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
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold sm:tracking-[0.22em]">
                        {t("EXHIBIT 01 · #LOTM · XUANHUAN", "01 号展厅 · 诡秘之主")}
                      </span>
                      <span className="shrink-0 rounded-full border border-gold/35 bg-gold/10 px-2.5 py-0.5 font-mono text-[10px] text-gold-bright">
                        {t("诡秘之主", "爱潜水的乌贼")}
                      </span>
                    </div>

                    <div className="surface-stage my-5 flex h-28 items-end justify-center gap-1.5 rounded-xl px-4 pb-3.5 pt-5 sm:my-7 sm:h-32 sm:gap-2 sm:px-6 sm:pb-4 sm:pt-6">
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
                          className="w-2.5 rounded-t-sm transition-all duration-500 group-hover:scale-y-110 sm:w-3"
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
                      {t("Lord of the Mysteries", "诡秘之主 · Lord of the Mysteries")}
                    </h2>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-[#A3A7B8] sm:text-sm">
                      {t(
                        "Explore all 22 Beyonder Pathways in a curved luminous pillar sanctuary, uncover the 9 Sefirot, map character allegiances, and flip Tarot Club cards behind the Grey Fog.",
                        "沉浸式查看 22 条非凡途径全序列、九大源质归属、五纪元隐秘历史地层、人物关系星图，以及灰雾之上可翻转的塔罗会成员卡牌。"
                      )}
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 font-mono text-[11px] text-gold sm:mt-7 sm:pt-5 sm:text-xs">
                    <span>{t("7 DIORAMAS · SPOILER-SAFE", "7 大交互图解 · 支持防剧透")}</span>
                    <span className="inline-flex items-center gap-1 transition group-hover:translate-x-1">
                      {t("OPEN EXHIBIT", "进入展厅")} <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              )}

              {showRi && (
                <Link
                  href="/novels/reverend-insanity"
                  onMouseMove={(e) => trackPointer(e, setRiGlow)}
                  onClick={() => playTick()}
                  className="surface-plate-cinnabar group relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cinnabar hover:shadow-[0_0_50px_rgba(200,62,55,0.2)] sm:p-9"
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
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cinnabar sm:tracking-[0.22em]">
                        {t("EXHIBIT 02 · #RI · DARK XIANXIA", "02 号展厅 · 蛊真人")}
                      </span>
                      <span className="shrink-0 rounded-sm border border-cinnabar/45 bg-cinnabar/15 px-2.5 py-0.5 font-mono text-[10px] text-red-200">
                        {t("蛊真人", "蛊真人 著")}
                      </span>
                    </div>

                    <div className="surface-stage-ri my-5 flex h-28 items-center justify-between rounded-xl px-3.5 sm:my-7 sm:h-32 sm:px-6">
                      <svg viewBox="0 0 90 90" className="h-16 w-16 shrink-0 sm:h-20 sm:w-20">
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
                      <div className="flex min-w-0 flex-1 flex-col gap-1.5 pl-3 sm:pl-6">
                        {[
                          t("Rank 9 · Venerable", "九转 · 十大尊者"),
                          t("Five Regions Atlas", "五域两天大地图"),
                          t("500-Year Regression", "五百年逆流时间线"),
                        ].map((label, idx) => (
                          <div
                            key={label}
                            className="flex items-center justify-between gap-2 rounded border border-white/10 bg-[#120E0D] px-2.5 py-1 font-mono text-[9.5px] text-[#D8CFC4] sm:px-3 sm:text-[10px]"
                          >
                            <span className="truncate">{label}</span>
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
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
                      {t("Reverend Insanity", "蛊真人 · Reverend Insanity")}
                    </h2>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-[#A8A096] sm:text-sm">
                      {t(
                        "Climb Ranks 1–9 of Gu cultivation, explore the Five Regions ink-wash atlas, trace Fang Yuan’s 500-year regression, and unlock Legends of Ren Zu parables.",
                        "逐级拆解一至九转蛊师真元体系、十位九转尊者档案、五域两天交互地图、方源五百年逆流历程，以及《人祖传》寓言全解读。"
                      )}
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-cinnabar/20 pt-4 font-mono text-[11px] text-cinnabar sm:mt-7 sm:pt-5 sm:text-xs">
                    <span>{t("FIVE REGIONS · 10 VENERABLES", "五域两天 · 十大尊者")}</span>
                    <span className="inline-flex items-center gap-1 transition group-hover:translate-x-1">
                      {t("OPEN EXHIBIT", "进入展厅")} <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              )}
            </div>
          )}

          {/* Curating Next Strip */}
          {showUpcoming && (
            <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4">
              <div className="surface-plate flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 opacity-75 sm:px-5 sm:py-4">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7E8498] sm:tracking-[0.2em]">
                    {t("CURATING NEXT · 凡人修仙传", "筹备中 · 凡人修仙传")}
                  </span>
                  <div className="mt-1 font-cinzel text-sm font-semibold text-[#D8D3C8] sm:text-base">
                    {t(
                      "A Record of a Mortal’s Journey to Immortality",
                      "凡人修仙传（韩立修炼与宝物图鉴）"
                    )}
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-[#7E8498]">
                  {t("Coming Soon", "即将上线")}
                </span>
              </div>

              <div className="surface-plate flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 opacity-75 sm:px-5 sm:py-4">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7E8498] sm:tracking-[0.2em]">
                    {t("CURATING NEXT · 道诡异仙", "筹备中 · 道诡异仙")}
                  </span>
                  <div className="mt-1 font-cinzel text-sm font-semibold text-[#D8D3C8] sm:text-base">
                    {t(
                      "Dao of the Bizarre Immortal",
                      "道诡异仙（坐忘道与民俗克系图谱）"
                    )}
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-[#7E8498]">
                  {t("Coming Soon", "即将上线")}
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      <AdSlot slotLabel="Editorial sponsorship space reserved between exhibitions" />

      {/* Why MERIDIAN? 3-Pillar Editorial Value */}
      <section className="bg-[#08090D] pb-12 sm:pb-20">
        <div className="hairline-divider mb-10 sm:mb-20" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
            <div className="surface-plate rounded-2xl p-5 sm:p-6">
              <Eye className="h-5 w-5 text-gold" />
              <h3 className="mt-3 font-cinzel text-lg font-bold text-[#F7F3EA]">
                {t("Visual First, Zero Clutter", "图形化呈现，告别文字堆砌")}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#A3A7B8] sm:text-xs">
                {t(
                  "Instead of walls of dry wiki prose, every power hierarchy and cosmology is rendered as interactive SVG geometry you can inspect at your own pace.",
                  "把枯燥冗长的维基词条转化为可点击、可交互的矢量图谱与层级结构，一眼看清力量体系与人物关系。"
                )}
              </p>
            </div>

            <div className="surface-plate rounded-2xl p-5 sm:p-6">
              <ShieldCheck className="h-5 w-5 text-gold" />
              <h3 className="mt-3 font-cinzel text-lg font-bold text-[#F7F3EA]">
                {t("Spoiler-Safe Browsing", "贴心防剧透遮罩")}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#A3A7B8] sm:text-xs">
                {t(
                  "Still reading Volume 1? Late-story identities and cosmic twists stay softly veiled until you tap to unlock them—or reveal all in one click.",
                  "刚入坑前几卷？中后期身份反转与终局真相默认温和遮罩，单条点击即刻解锁，也可在展厅内一键全部展开。"
                )}
              </p>
            </div>

            <div className="surface-plate rounded-2xl p-5 sm:p-6">
              <Layers className="h-5 w-5 text-gold" />
              <h3 className="mt-3 font-cinzel text-lg font-bold text-[#F7F3EA]">
                {t("Bilingual Fandom Culture", "中英双语 & 书友文化梗")}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#A3A7B8] sm:text-xs">
                {t(
                  "Switch freely between English and Chinese while exploring iconic memes, literary context, and community debates—without hosting a single pirated chapter.",
                  "支持中英文一键切换，收录“赞美愚者”“右眼单片眼镜”“大爱仙尊”等经典书友梗，纯属原创解读与正版阅读引导。"
                )}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
