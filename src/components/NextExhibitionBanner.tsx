"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";

interface NextExhibitionBannerProps {
  target: "ri" | "lotm";
}

export function NextExhibitionBanner({ target }: NextExhibitionBannerProps) {
  const { playChime } = useSound();
  const { t } = useLanguage();
  const isTargetRi = target === "ri";

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Link
          href={
            isTargetRi
              ? "/novels/reverend-insanity"
              : "/novels/lord-of-the-mysteries"
          }
          onClick={() => playChime()}
          className={`group flex flex-col items-start justify-between gap-5 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 sm:flex-row sm:items-center sm:gap-8 sm:p-8 ${
            isTargetRi
              ? "surface-plate-cinnabar hover:border-cinnabar"
              : "surface-plate-gold hover:border-gold"
          }`}
        >
          <div>
            <span
              className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                isTargetRi ? "text-cinnabar" : "text-gold"
              }`}
            >
              {isTargetRi
                ? t("Next Exhibition · Dark Xianxia", "前往 02 号展厅 · 黑暗仙侠")
                : t("Return to Exhibit 01 · Xuanhuan", "返回 01 号展厅 · 诡秘西幻")}
            </span>
            <h3 className="mt-2 font-cinzel text-2xl font-bold text-ink sm:text-3xl">
              {isTargetRi
                ? t("Reverend Insanity (蛊真人)", "蛊真人 · Reverend Insanity")
                : t(
                    "Lord of the Mysteries (诡秘之主)",
                    "诡秘之主 · Lord of the Mysteries"
                  )}
            </h3>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
              {isTargetRi
                ? t(
                    "Step into the ruthless Gu World—Ranks 1–9, Five Regions Atlas, and Fang Yuan’s 500-year march.",
                    "踏入残酷的蛊世界——九转修仙梯、五域两天地图与方源五百年逆流编年史。"
                  )
                : t(
                    "Return to Backlund’s mist—explore all 22 Beyonder Pathways, 9 Sefirot, and the Tarot Club.",
                    "重返贝克兰德的迷雾——探索 22 条非凡途径、九大源质与灰雾之上的塔罗会。"
                  )}
            </p>
          </div>

          <div
            className={`inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition sm:w-auto ${
              isTargetRi ? "btn-luxury-cinnabar" : "btn-luxury-gold"
            }`}
          >
            <span>{t("Enter Exhibit", "进入展厅")}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </Link>
      </div>
    </section>
  );
}
