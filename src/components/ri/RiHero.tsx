"use client";

import React from "react";
import { AmbientCanvas } from "@/components/AmbientCanvas";
import { AnalogyCard } from "@/components/AnalogyCard";
import { SpoilerBanner } from "@/components/SpoilerBanner";
import { RiCorePrinciples } from "@/components/ri/RiCorePrinciples";
import { useLanguage } from "@/context/LanguageContext";

export function RiHero() {
  const { t } = useLanguage();

  return (
    <section
      id="overview"
      className="relative overflow-hidden bg-gradient-to-b from-[#0A0908] via-[#120D0C] to-[#0A0908] pb-14 pt-8 sm:pb-24 sm:pt-20"
    >
      <div className="absolute inset-0 opacity-80">
        <AmbientCanvas accent="cinnabar" density={48} />
      </div>

      {/* Ink-wash cinnabar radial aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-cinnabar/[0.08] blur-3xl sm:h-96 sm:w-96"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-sm border border-cinnabar/55 bg-cinnabar/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-red-200 sm:tracking-[0.22em]">
                {t("EXHIBITION NO. 02 · 蛊真人", "02 号展厅 · 蛊真人 著")}
              </div>
              <SpoilerBanner theme="ri" />
            </div>

            <h1 className="mt-4 font-cinzel text-3xl font-bold leading-[1.15] tracking-wider text-metallic-ink text-glow-crimson sm:mt-5 sm:text-5xl lg:text-6xl">
              {t("REVEREND INSANITY", "蛊真人 · 设定交互图鉴")}
            </h1>

            <p className="mt-3.5 max-w-2xl font-cormorant text-lg italic leading-relaxed text-[#D8CFC4] sm:mt-4 sm:text-2xl">
              {t(
                "“In a cutthroat world where human souls feed living Gu worms, a 500-year-old demonic overlord rewinds time—determined to trample Fate itself for Eternal Life.”",
                "“人祖降世，天地养蛊。一个活过五百年、看透世态炎凉的魔头催动春秋蝉逆流归来——踩碎宿命，只求永生。”"
              )}
            </p>

            <div className="mt-5 grid max-w-xl grid-cols-3 gap-2.5 border-y border-cinnabar/25 py-3.5 sm:mt-7 sm:gap-3 sm:py-4">
              <div>
                <div className="font-cinzel text-xl font-bold text-cinnabar sm:text-2xl">
                  9
                </div>
                <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#9E958A] sm:text-[10px]">
                  {t("Gu Cultivation Ranks", "一至九转境界")}
                </div>
              </div>
              <div>
                <div className="font-cinzel text-xl font-bold text-jade sm:text-2xl">
                  10
                </div>
                <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#9E958A] sm:text-[10px]">
                  {t("Peak Venerables", "古今十大尊者")}
                </div>
              </div>
              <div>
                <div className="font-cinzel text-xl font-bold text-[#F4EFE6] sm:text-2xl">
                  2,334
                </div>
                <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#9E958A] sm:text-[10px]">
                  {t("Chapters Written", "已连载章数")}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <AnalogyCard
              theme="ri"
              label={t("ONE BOOK, ONE WORLD", "一书一世界 · 视觉切换")}
              headline={t(
                "Notice How the Entire Exhibition Shifted From Gold Fog to Cinnabar Ink",
                "从维多利亚黑金，步入东方水墨朱砂的残酷蛊界"
              )}
              subtext={t(
                "Every MERIDIAN novel adopts the visual grammar of its own universe—moving from Victorian tarot gold to Gu World seal-stone red and jade.",
                "MERIDIAN 为每部作品定制专属美学：诡秘是灰雾金箔，蛊真人则是玄墨、朱砂印章与青玉。"
              )}
            />
          </div>
        </div>

        <RiCorePrinciples />
      </div>
    </section>
  );
}
