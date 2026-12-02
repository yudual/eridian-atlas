"use client";

import React from "react";
import { AmbientCanvas } from "@/components/AmbientCanvas";
import { AnalogyCard } from "@/components/AnalogyCard";
import { AtmosphericWash, CountUpNumber } from "@/components/MotionPrimitives";
import { SpoilerBanner } from "@/components/SpoilerBanner";
import { RiCorePrinciples } from "@/components/ri/RiCorePrinciples";
import { useLanguage } from "@/context/LanguageContext";

export function RiHero() {
  const { t } = useLanguage();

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
                "“In a cutthroat world where human souls feed living Gu worms, a 500-year-old demonic overlord rewinds time—determined to trample Fate itself for Eternal Life.”",
                "“人祖降世，天地养蛊。一个活过五百年、看透世态炎凉的魔头催动春秋蝉逆流归来——踩碎宿命，只求永生。”"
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
          </div>

          <div className="lg:col-span-5">
            <AnalogyCard
              theme="ri"
              label={t("One Book, One World", "一书一世界 · 视觉切换")}
              headline={t(
                "Notice How the Exhibition Shifted From Gold Fog to Cinnabar Seal-Ink",
                "从维多利亚金箔，步入东方印章朱砂的残酷蛊界"
              )}
              subtext={t(
                "Every MERIDIAN novel adopts the visual grammar of its own universe—moving from tarot gold to Gu World cinnabar and jade.",
                "MERIDIAN 为每部作品定制专属美学：诡秘是迷雾金箔，蛊真人则是宣纸朱砂与青玉。"
              )}
            />
          </div>
        </div>

        <RiCorePrinciples />
      </div>
    </section>
  );
}
