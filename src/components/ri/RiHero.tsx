"use client";

import React, { useState } from "react";
import { AmbientCanvas } from "@/components/AmbientCanvas";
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
import { dispatchHashJump } from "@/lib/focusBus";

interface WorldLayerNode {
  id: string;
  seal: string;
  enSeal: string;
  label: string;
  zhLabel: string;
  left: string;
  top: string;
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
    left: "52%",
    top: "18%",
    note: "Ren Zu's ten children shattered seven of the Nine Heavens—leaving only Black & White Two Heavens above.",
    zhNote: "古之九天塌毁七重，唯余黑白两天悬于五域之上。",
  },
  {
    id: "nine-ranks",
    seal: "转",
    enSeal: "II",
    label: "Nine Ranks & Calamities",
    zhLabel: "九转 · 凡仙天堑",
    left: "64%",
    top: "38%",
    note: "Ranks 1–5 are mortal; Rank 6 shatters the aperture into a Blessed Land taxed by Tribulations.",
    zhNote: "五转皆凡，六转碎窍化福地；仙元百倍跃迁，却需硬扛天地浩劫。",
  },
  {
    id: "gu-worms",
    seal: "蛊",
    enSeal: "III",
    label: "Nurture · Refine · Use",
    zhLabel: "蛊 · 养炼用三字",
    left: "52%",
    top: "76%",
    note: "Gu are fragments of Great Dao; Immortal Gu are strictly one-of-a-kind across the world.",
    zhNote: "蛊是大道碎片；仙蛊天地唯一，只认养、炼、用三字铁律。",
  },
  {
    id: "venerables",
    seal: "尊",
    enSeal: "IV",
    label: "Venerables & Fate",
    zhLabel: "尊者 · 谁定规矩",
    left: "82%",
    top: "52%",
    note: "Ten Rank 9 Venerables ruled three million years—all beneath Fate Gu's weave until Fang Yuan.",
    zhNote: "三百万年仅出十位九转尊者，皆在宿命蛊织就的棋盘中落子。",
  },
  {
    id: "fang-yuan",
    seal: "人",
    enSeal: "V",
    label: "Gu Yue Fang Yuan",
    zhLabel: "人 · 古月方源",
    left: "22%",
    top: "38%",
    note: "500 years of ruthless grit rewound via Spring Autumn Cicada—walking alone toward Eternal Life.",
    zhNote: "五百年血战自爆春秋蝉归来，唯求永生，绝不妥协。",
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

export function RiHeroBanner() {
  const { lang, t } = useLanguage();
  const [selectedLayerId, setSelectedLayerId] = useState<string>("fang-yuan");

  const activeLayer =
    WORLD_LAYERS.find((l) => l.id === selectedLayerId) ?? WORLD_LAYERS[4];

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-line/10 bg-canvas pb-12 pt-10 sm:pb-16 sm:pt-14"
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

            <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-cinnabar/25 bg-surface px-3 py-1 text-xs font-medium text-ink-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-cinnabar" />
              {t(
                "One Scale Weighing Man & Gu Equally · Zero Plot Armor",
                "天秤两端并立：无廉价光环，唯求永生"
              )}
            </div>

            <p className="mt-3.5 max-w-2xl font-cormorant text-xl italic leading-relaxed text-ink-secondary sm:text-2xl">
              {t(
                "“Man is the spirit of all living beings; Gu are the essence of heaven and earth.”",
                "“人是万物之灵，蛊是天地真精。催动春秋蝉逆流归来，踏碎宿命，唯求永生。”"
              )}
            </p>

            <div className="mt-6 grid max-w-xl grid-cols-3 gap-4 border-y border-cinnabar/25 py-4 sm:mt-7">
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
              <button
                type="button"
                onClick={() => dispatchHashJump("nine-ranks")}
                className="btn-luxury-cinnabar flex items-center justify-center rounded-xl px-4 py-3 text-center text-sm font-semibold sm:px-6"
              >
                {t("Explore 9 Ranks & Venerables", "探索九转与尊者")}
              </button>
              <button
                type="button"
                onClick={() => dispatchHashJump("fang-yuan")}
                className="surface-plate flex items-center justify-center rounded-xl px-4 py-3 text-center text-sm font-semibold text-ink hover:border-cinnabar/50 sm:px-6"
              >
                {t("Fang Yuan & Iconic Poems", "方源诗志与五域图")}
              </button>
            </div>
          </div>

          {/* Right: Illustrated Gu World Showcase */}
          <div className="lg:col-span-5">
            <div className="relative w-full overflow-hidden rounded-2xl border border-cinnabar/30 bg-[#181412] text-[#F5F0E8] shadow-lg">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B8AFA3]">
                <span>{t("Five Layers of the Gu World", "蛊界五层架构图卷")}</span>
                <span className="text-[#E87A72]">{t("Tap Seals", "点击印章")}</span>
              </div>

              <div className="relative h-56 w-full overflow-hidden sm:h-64">
                <img
                  src="/images/art/ri-hero.png"
                  alt={t("The Gu World and River of Time", "蛊界山川与光阴长河水墨画卷")}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181412] via-transparent to-black/20"
                />

                {WORLD_LAYERS.map((node) => {
                  const active = node.id === selectedLayerId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedLayerId(node.id)}
                      style={{ left: node.left, top: node.top }}
                      aria-label={t(node.label, node.zhLabel)}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                    >
                      <span
                        className={`relative flex h-7 w-7 items-center justify-center rounded-md border font-serif text-xs font-bold transition ${
                          active
                            ? "scale-110 border-[#F6ACA6] bg-[#AE2F29] text-[#FDFBF7] shadow-[0_0_16px_rgba(217,88,80,0.85)]"
                            : "border-[#E87A72]/60 bg-[#181412]/80 text-[#F2D5D2] hover:scale-110 hover:border-[#F6ACA6]"
                        }`}
                      >
                        {lang === "zh" ? node.seal : node.enSeal}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Mobile Pills */}
              <div className="flex flex-wrap gap-1.5 px-4 pt-3 sm:hidden">
                {WORLD_LAYERS.map((node) => {
                  const active = node.id === selectedLayerId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedLayerId(node.id)}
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

              <div className="m-3.5 rounded-xl border border-white/10 bg-[#110E0D]/90 px-4 py-3 text-left">
                <div className="flex items-center gap-2">
                  <CinnabarSealStamp
                    char={lang === "zh" ? activeLayer.seal : activeLayer.enSeal}
                    size="sm"
                  />
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#E87A72]">
                    {t(activeLayer.label, activeLayer.zhLabel)}
                  </span>
                </div>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#E3DFD6]">
                  {t(activeLayer.note, activeLayer.zhNote)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RiOverviewContent() {
  const { t } = useLanguage();

  return (
    <section className="relative border-b border-line/10 bg-canvas pb-14 pt-10 sm:pb-20 sm:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* 4-Part Book Arcs at a Glance */}
        <Reveal>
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
