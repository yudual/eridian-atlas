"use client";

import React, { useState } from "react";
import { AmbientCanvas } from "@/components/AmbientCanvas";
import { AnalogyCard } from "@/components/AnalogyCard";
import {
  AtmosphericWash,
  CountUpNumber,
  Reveal,
} from "@/components/MotionPrimitives";
import { SpoilerBanner } from "@/components/SpoilerBanner";
import { SpoilerGate } from "@/components/SpoilerGate";
import { RiCorePrinciples } from "@/components/ri/RiCorePrinciples";
import { CinnabarSealStamp } from "@/components/ri/RiArtwork";
import { useLanguage } from "@/context/LanguageContext";
import { useSound } from "@/context/SoundContext";

interface WorldLayerNode {
  id: string;
  seal: string;
  enSeal: string;
  label: string;
  zhLabel: string;
  cx: number;
  cy: number;
  note: string;
  zhNote: string;
}

const WORLD_LAYERS: WorldLayerNode[] = [
  {
    id: "heaven-earth",
    seal: "天",
    enSeal: "I",
    label: "Nine Heavens → Two",
    zhLabel: "天地 · 黑白两天",
    cx: 130,
    cy: 34,
    note: "Originally Nine Heavens (Red to Purple plus Black & White). Ren Zu's ten children shattered seven—leaving only Black & White Two Heavens above the Five Regions.",
    zhNote: "古之九天本有赤橙黄绿青蓝紫与黑白两天；人祖十子打塌七重，只余黑白两天悬于五域之上。",
  },
  {
    id: "nine-ranks",
    seal: "转",
    enSeal: "II",
    label: "Nine Ranks & Calamities",
    zhLabel: "九转 · 凡仙天堑",
    cx: 74,
    cy: 74,
    note: "Ranks 1–5 are mortal; Rank 6 breaks the aperture into a Blessed Land, with every Immortal Essence tier multiplying potency 100× under relentless Tribulations.",
    zhNote: "五转皆凡，六转碎窍成仙；仙元四境每升一转威力百倍，却要定期扛过地灾天劫浩劫。",
  },
  {
    id: "gu-worms",
    seal: "蛊",
    enSeal: "III",
    label: "Nurture · Refine · Use",
    zhLabel: "蛊 · 养炼用三字",
    cx: 186,
    cy: 74,
    note: "Gu are living fragments of Great Dao. Immortal Gu are strictly unique across the world—turning Gu Recipes into harder currency than gold.",
    zhNote: "蛊是大道碎片；仙蛊天地间独一无二，只认“养、炼、用”三字，一张蛊方足以换一条命。",
  },
  {
    id: "venerables",
    seal: "尊",
    enSeal: "IV",
    label: "Venerables & Fate",
    zhLabel: "尊者 · 谁定规矩",
    cx: 92,
    cy: 124,
    note: "Ten Rank 9 Venerables ruled three million years—yet even they fought beneath Fate Gu's weave across Heavenly Court, Shadow Sect, and Longevity Heaven.",
    zhNote: "三百万年仅出十位九转尊者；天庭守规矩、影宗掀桌子、长生天算账，皆在宿命笼罩之下。",
  },
  {
    id: "fang-yuan",
    seal: "人",
    enSeal: "V",
    label: "Gu Yue Fang Yuan",
    zhLabel: "人 · 古月方源",
    cx: 168,
    cy: 124,
    note: "500 years of ruthless grit rewound via Spring Autumn Cicada. From Qing Mao Mountain to 'Great Love Immortal Venerable', he walks only toward Eternal Life.",
    zhNote: "五百年血战自爆春秋蝉归来，从青茅山丙等少年到自封“大爱仙尊”，唯求永生不悔。",
  },
];

const RI_STORY_ARCS = [
  {
    vol: "VOL. I",
    zhVol: "第一卷",
    title: "Qing Mao Mountain",
    zhTitle: "青茅山少年魔头",
    sub: "Ch. 1–199 · Rank 1→3",
    zhSub: "1–199章 · 青铜至白银",
    desc: "Reborn via Spring Autumn Cicada into a C-grade body, Fang Yuan strips his clan's illusions and harvests the mountain.",
    zhDesc: "催动春秋蝉逆流归来，以丙等残躯算计宗族与正道追兵，踏雪独行离开南疆青茅山。",
    spoiler: "safe" as const,
  },
  {
    vol: "VOL. II",
    zhVol: "第二卷",
    title: "Fixed Immortal Travel",
    zhTitle: "三王山定仙游",
    sub: "Ch. 200–405 · Rank 4",
    zhSub: "200–405章 · 绝境登仙路",
    desc: "Surrounded on San Cha Mountain, mortal Fang Yuan refines Rank 6 Fixed Immortal Travel and flies straight into Hu Immortal Blessed Land.",
    zhDesc: "四转之身群雄环伺，硬生生强炼六转仙蛊“定仙游”，长吟登仙诗直飞狐仙福地。",
    spoiler: "mid" as const,
  },
  {
    vol: "VOL. III–IV",
    zhVol: "第三至四卷",
    title: "True Yang & Yi Tian",
    zhTitle: "真阳楼与至尊仙胎",
    sub: "Ch. 406–1020 · Rank 6",
    zhSub: "406–1020章 · 仙僵截胡",
    desc: "Topples Northern Plains' 88 True Yang Building, then snatches Sovereign Immortal Fetus Gu—eliminating Dao Mark conflict forever.",
    zhDesc: "掀翻北原八十八角真阳楼，继而在义天山巅截胡十万年谋划的九转至尊仙胎蛊。",
    spoiler: "mid" as const,
  },
  {
    vol: "VOL. V–VI",
    zhVol: "第五至六卷",
    title: "Reverse Flow & Great Love",
    zhTitle: "逆流河与大爱仙尊",
    sub: "Ch. 1021–2334 · Rank 7→9",
    zhSub: "1021–2334章 · 炼天成尊",
    desc: "Refines Perseverance Gu in Reverse Flow River, shatters Fate Gu, and ascends in Crazed Demon Cave as 'Great Love Immortal Venerable'.",
    zhDesc: "逆流河上炼成坚持蛊，宿命大战粉碎宿命蛊，终在疯魔窟炼道成尊，自封“大爱仙尊”。",
    spoiler: "full" as const,
  },
];

export function RiHero() {
  const { lang, t } = useLanguage();
  const { playTick } = useSound();
  const [selectedLayerId, setSelectedLayerId] = useState<string>("fang-yuan");

  const activeLayer =
    WORLD_LAYERS.find((l) => l.id === selectedLayerId) ?? WORLD_LAYERS[4];

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-line/10 bg-canvas pb-14 pt-10 sm:pb-20 sm:pt-16"
    >
      <AtmosphericWash variant="ri" />
      <div className="absolute inset-0 opacity-80">
        <AmbientCanvas accent="cinnabar" density={48} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Title + Quote + Stats + Actions */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-cinnabar/45 bg-cinnabar/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-cinnabar">
                {t("Exhibit 02 · Gu Zhen Ren", "02 号展厅 · 蛊真人 著")}
              </div>
              <SpoilerBanner theme="ri" />
            </div>

            <h1 className="mt-5 font-cinzel text-3xl font-bold leading-[1.15] tracking-wide text-ink sm:text-5xl lg:text-6xl">
              {t("REVEREND INSANITY", "蛊真人 · 设定图鉴")}
            </h1>

            <p className="mt-4 max-w-2xl font-cormorant text-xl italic leading-relaxed text-ink-secondary sm:text-2xl">
              {t(
                "“Man is the spirit of all living beings; Gu are the essence of heaven and earth. Rewinding 500 years on Spring Autumn Cicada, Gu Yue Fang Yuan walks alone to trample Fate for Eternal Life.”",
                "“人是万物之灵，蛊是天地真精。活过五百年的古月方源催动春秋蝉逆流归来——凭定仙游破局，于逆流河坚持，终成‘大爱仙尊’，唯求永生。”"
              )}
            </p>

            <div className="mt-6 grid max-w-xl grid-cols-3 gap-4 border-y border-cinnabar/25 py-4 sm:mt-8">
              <div>
                <div className="font-cinzel text-2xl font-bold text-cinnabar sm:text-3xl">
                  <CountUpNumber value={9} />
                </div>
                <div className="mt-0.5 text-xs font-medium text-ink-muted sm:text-[13px]">
                  {t("Gu Ranks", "一至九转境界")}
                </div>
              </div>
              <div>
                <div className="font-cinzel text-2xl font-bold text-jade sm:text-3xl">
                  <CountUpNumber value={10} />
                </div>
                <div className="mt-0.5 text-xs font-medium text-ink-muted sm:text-[13px]">
                  {t("Peak Venerables", "古今十大尊者")}
                </div>
              </div>
              <div>
                <div className="font-cinzel text-2xl font-bold text-ink sm:text-3xl">
                  <CountUpNumber value={2334} />
                </div>
                <div className="mt-0.5 text-xs font-medium text-ink-muted sm:text-[13px]">
                  {t("Chapters", "已连载章数")}
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3.5">
              <a
                href="#nine-ranks"
                onClick={() => playTick()}
                className="btn-luxury-cinnabar flex items-center justify-center rounded-xl px-4 py-3 text-center text-sm font-semibold sm:px-6"
              >
                {t("Explore 9 Ranks & Venerables", "探索九转与尊者")}
              </a>
              <a
                href="#fang-yuan"
                onClick={() => playTick()}
                className="surface-plate flex items-center justify-center rounded-xl px-4 py-3 text-center text-sm font-semibold text-ink hover:border-cinnabar/50 sm:px-6"
              >
                {t("Fang Yuan & Iconic Poems", "方源诗志与五域图")}
              </a>
            </div>
          </div>

          {/* Right: Interactive Five-Layer Gu World Seal Tablet + Analogy */}
          <div className="flex flex-col items-center gap-5 lg:col-span-5">
            <div className="relative flex w-full flex-col items-center justify-between rounded-2xl border border-cinnabar/25 bg-[#1B1715] p-5 text-[#F5F0E8] shadow-md dark:bg-[#131110]">
              <div className="flex w-full items-center justify-between text-xs font-medium uppercase tracking-[0.16em] text-[#B8AFA3]">
                <span>{t("Five Cold Layers of the Gu World", "蛊界五层冷峻架构")}</span>
                <span className="text-[#E87A72]">{t("Tap seals", "点击印章")}</span>
              </div>

              <svg viewBox="0 0 260 165" className="mt-2 h-40 w-full sm:h-44">
                <defs>
                  <filter id="riSealGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="2.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Celestial Vault / Collapsed Nine Heavens */}
                <path
                  d="M22 44 Q130 12 238 44"
                  fill="none"
                  stroke="#E8C476"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                {/* River of Time */}
                <path
                  d="M18 148 Q74 136 130 148 T242 146"
                  fill="none"
                  stroke="#5BA890"
                  strokeOpacity="0.5"
                  strokeWidth="1.6"
                  strokeDasharray="5 3"
                />

                {/* Causal Connections */}
                <g stroke="#D95850" strokeOpacity="0.4" strokeWidth="1.2" fill="none">
                  <line x1="130" y1="34" x2="74" y2="74" />
                  <line x1="130" y1="34" x2="186" y2="74" />
                  <line x1="74" y1="74" x2="186" y2="74" />
                  <line x1="74" y1="74" x2="92" y2="124" />
                  <line x1="186" y1="74" x2="168" y2="124" />
                  <line x1="92" y1="124" x2="168" y2="124" />
                </g>

                {WORLD_LAYERS.map((node) => {
                  const active = node.id === selectedLayerId;
                  return (
                    <g
                      key={node.id}
                      className="cursor-pointer"
                      onClick={() => {
                        playTick();
                        setSelectedLayerId(node.id);
                      }}
                    >
                      <circle cx={node.cx} cy={node.cy} r={24} fill="transparent" />
                      <rect
                        x={node.cx - 14}
                        y={node.cy - 14}
                        width="28"
                        height="28"
                        rx="5"
                        fill={active ? "#AE2F29" : "#251E1B"}
                        stroke={active ? "#F2948D" : "#8E635D"}
                        strokeWidth={active ? "1.8" : "1.1"}
                        filter={active ? "url(#riSealGlow)" : undefined}
                      />
                      <text
                        x={node.cx}
                        y={node.cy + 5}
                        textAnchor="middle"
                        fill={active ? "#FDFBF7" : "#E3DFD6"}
                        fontSize="13"
                        fontWeight="700"
                        fontFamily="serif"
                      >
                        {lang === "zh" ? node.seal : node.enSeal}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Mobile Pills */}
              <div className="mt-2 flex w-full flex-wrap gap-1.5 sm:hidden">
                {WORLD_LAYERS.map((node) => {
                  const active = node.id === selectedLayerId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => {
                        playTick();
                        setSelectedLayerId(node.id);
                      }}
                      className={`rounded-full border px-2.5 py-1 text-xs font-medium transition ${
                        active
                          ? "border-[#D95850] bg-[#AE2F29]/25 text-[#F6ACA6]"
                          : "border-white/15 bg-white/5 text-[#C8C0B4]"
                      }`}
                    >
                      {lang === "zh" ? `${node.seal} · ${node.zhLabel}` : `${node.enSeal}. ${node.label}`}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 w-full rounded-xl border border-white/10 bg-[#120F0E] px-4 py-3 text-left">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <CinnabarSealStamp
                      char={lang === "zh" ? activeLayer.seal : activeLayer.enSeal}
                      size="sm"
                    />
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#E87A72]">
                      {t(activeLayer.label, activeLayer.zhLabel)}
                    </span>
                  </div>
                  {lang === "zh" && (
                    <span className="text-xs text-[#9E9589]">
                      {activeLayer.label}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#E3DFD6]">
                  {t(activeLayer.note, activeLayer.zhNote)}
                </p>
              </div>
            </div>

            <AnalogyCard
              theme="ri"
              label={t("The Core Tone", "世界观基调")}
              headline={t(
                "One Scale Weighing Both Man and Gu Equally",
                "天秤两端并立：人是万物之灵，蛊是天地真精"
              )}
              subtext={t(
                "No cheap plot armor or sentimental mercy—Fang Yuan treats loyalty, betrayal, and the moniker 'Great Love' as cold assets toward Eternal Life.",
                "没有廉价光环与圣母怜悯，方源把亲情、背叛甚至“大爱仙尊”的虚名都视作踏向永生的冰冷筹码。"
              )}
              className="w-full"
            />
          </div>
        </div>

        {/* 4-Part Book Arcs at a Glance */}
        <Reveal className="mt-12 sm:mt-16">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
            <span>{t("Story at a Glance · Six Books", "全书六卷核心脉络总览")}</span>
            <span className="text-cinnabar">
              {t("Mid/Late Arcs Shielded", "中后期转折已设防剧透")}
            </span>
          </div>
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {RI_STORY_ARCS.map((item) => (
              <div
                key={item.vol}
                className="surface-plate w-[78vw] max-w-[290px] shrink-0 snap-start rounded-2xl p-5 sm:w-auto sm:max-w-none"
              >
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-cinnabar">{t(item.vol, item.zhVol)}</span>
                  <span className="text-ink-muted">{t(item.sub, item.zhSub)}</span>
                </div>
                <div className="mt-2 font-cinzel text-base font-bold text-ink">
                  {t(item.title, item.zhTitle)}
                </div>
                <div className="mt-2.5">
                  <SpoilerGate
                    requiredLevel={item.spoiler}
                    theme="ri"
                    label={`${t(item.vol, item.zhVol)} ${t("Plot", "剧情")}`}
                  >
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {t(item.desc, item.zhDesc)}
                    </p>
                  </SpoilerGate>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <RiCorePrinciples />
      </div>
    </section>
  );
}
