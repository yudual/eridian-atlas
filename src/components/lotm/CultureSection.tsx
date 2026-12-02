"use client";

import React, { useCallback, useState } from "react";
import {
  BookOpen,
  ChevronDown,
  ExternalLink,
  MessageSquareQuote,
  Tv,
} from "lucide-react";
import { CULTURE_ENTRIES, READING_ROADMAP } from "@/data/lotm";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { useFocusTarget } from "@/lib/focusBus";
import { LOTM_CULTURE_ZH, LOTM_ROADMAP_ZH } from "@/data/zh-lore";

export function CultureSection() {
  const { playTick } = useSound();
  const { lang, t } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>(
    CULTURE_ENTRIES[0].id
  );

  const handleFocus = useCallback((id: string) => {
    if (CULTURE_ENTRIES.some((c) => c.id === id)) {
      setExpandedId(id);
    }
  }, []);

  useFocusTarget("lotm-culture", handleFocus);

  return (
    <section id="culture" className="relative bg-[#08090D] pb-14 sm:pb-24">
      <div className="hairline-divider mb-12 sm:mb-24" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
            {t("06 · CHINESE FANDOM & GUIDE", "06 · 书友热梗与分卷导读")}
          </span>
          <h2 className="mt-2 font-cinzel text-2xl font-bold tracking-wide text-metallic-gold sm:text-4xl">
            {t("Inside China’s Fandom & Where to Read", "诡秘书友圈名梗 & 无剧透阅读路线")}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A3A7B8] sm:text-base">
            {t(
              "Why Chinese readers burst out laughing at a right-eye monocle, how to pace yourself through Volume 1, and official places to dive in.",
              "为什么看到右眼单片眼镜就会脊背一凉？第一卷《小丑》到底怎么慢热反转？以及全八卷节奏指南。"
            )}
          </p>
        </div>

        {/* Truly Expandable Chinese Fandom Culture Cards */}
        <div className="mt-8 grid items-start gap-3.5 sm:mt-10 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CULTURE_ENTRIES.map((entry) => {
            const expanded = expandedId === entry.id;
            const zh = LOTM_CULTURE_ZH[entry.id];
            return (
              <button
                key={entry.id}
                type="button"
                aria-expanded={expanded}
                onClick={() => {
                  playTick();
                  setExpandedId(expanded ? null : entry.id);
                }}
                className={`flex flex-col justify-between rounded-2xl p-5 text-left transition-all ${
                  expanded
                    ? "surface-plate-gold"
                    : "surface-plate hover:border-white/25"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                      {lang === "zh" && zh ? zh.tag : entry.tag}
                    </span>
                    <span className="font-mono text-xs text-[#7E8498]">
                      {entry.zhTerm}
                    </span>
                  </div>
                  <h3 className="mt-2 font-cinzel text-lg font-bold text-[#F4F1EA]">
                    {lang === "zh" && zh ? zh.title : entry.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#B6BAC9]">
                    {lang === "zh" && zh ? zh.summary : entry.summary}
                  </p>
                </div>

                {expanded ? (
                  <div className="mt-4 space-y-2.5 border-t border-white/10 pt-3.5">
                    <div className="flex items-start gap-2 text-xs leading-relaxed text-gold-bright/95">
                      <MessageSquareQuote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                      <span>{lang === "zh" && zh ? zh.insight : entry.insight}</span>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-[#08090D]/80 px-3 py-2 font-cormorant text-sm italic text-[#E9E4D8]">
                      {lang === "zh" && zh ? zh.classicLine : entry.classicLine}
                    </div>
                    <div className="flex items-center justify-between font-mono text-[10px] text-[#8E93A4]">
                      <span>
                        {t("Origin:", "出处：")}{" "}
                        {lang === "zh" && zh ? zh.sourceVol : entry.sourceVol}
                      </span>
                      <span className="inline-flex items-center gap-1 text-gold">
                        {t("Collapse", "收起")} <ChevronDown className="h-3 w-3 rotate-180" />
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 font-mono text-[10px] uppercase tracking-wider text-gold/80">
                    <span>{t("Read Chinese Fandom Context", "展开名梗深度解读")}</span>
                    <ChevronDown className="h-3.5 w-3.5" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* 8-Volume Spoiler-Free Reading Roadmap with Pacing Intensity Meter */}
        <div className="surface-plate mt-10 rounded-2xl p-4 sm:mt-14 sm:p-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                {t("SPOILER-FREE PACING GUIDE", "无剧透分卷节奏表")}
              </span>
              <h3 className="mt-1 font-cinzel text-xl font-bold text-white sm:text-2xl">
                {t("8-Volume Reading Roadmap (1,432 Chapters)", "全书八卷阅读路线（共 1,432 章）")}
              </h3>
            </div>
            <span className="font-mono text-[11px] text-[#8E93A4] sm:text-xs">
              {t("Author: Cuttlefish That Loves Diving (爱潜水的乌贼)", "作者：爱潜水的乌贼")}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-wider text-gold/75 sm:hidden">
            <span>{t("Swipe Volumes ↔", "左右滑动分卷 ↔")}</span>
            <span>{t("Vol. 1 → Vol. 8", "第一卷 → 第八卷")}</span>
          </div>

          <div className="no-scrollbar -mx-1 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-2 sm:mx-0 sm:mt-6 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {READING_ROADMAP.map((v) => {
              const vZh = LOTM_ROADMAP_ZH[v.vol];
              return (
                <div
                  key={v.vol}
                  className="flex w-[76vw] max-w-[268px] shrink-0 snap-start flex-col justify-between rounded-xl border border-white/10 bg-[#08090D]/80 p-4 sm:w-auto sm:max-w-none"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] text-gold">
                      <span>{lang === "zh" && vZh ? vZh.title : v.title}</span>
                      <span className="text-[#8E93A4]">
                        {lang === "zh" && vZh ? vZh.chapters : v.chapters}
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-medium text-[#E9E4D8]">
                      {lang === "zh" && vZh ? vZh.vibe : v.vibe}
                    </p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#8E93A4]">
                      {lang === "zh" && vZh ? vZh.spoilerTip : v.spoilerTip}
                    </p>
                  </div>

                  {/* 5-Bar Pacing Intensity Meter */}
                  <div className="mt-3.5 flex items-center justify-between border-t border-white/5 pt-2.5">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#8E93A4]">
                      {lang === "zh" && vZh ? vZh.pacingLabel : v.pacingLabel}
                    </span>
                    <div className="flex items-center gap-1" title={`Pacing: ${v.pacingLevel}/5`}>
                      {[1, 2, 3, 4, 5].map((bar) => (
                        <span
                          key={bar}
                          className={`h-1.5 w-3 rounded-full ${
                            bar <= v.pacingLevel ? "bg-gold" : "bg-white/10"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Official & Community Hub Links */}
        <div className="mt-8 grid gap-3.5 sm:mt-10 sm:gap-4 md:grid-cols-3">
          <a
            href={t(
              "https://www.webnovel.com/book/lord-of-mysteries_11022733006234505",
              "https://book.qidian.com/info/1010868264/"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="surface-plate group flex items-start justify-between rounded-2xl p-4 transition hover:border-gold/50 sm:p-5"
          >
            <div>
              <BookOpen className="h-5 w-5 text-gold" />
              <h4 className="mt-3 font-cinzel text-base font-bold text-white">
                {t("Read Officially on WebNovel", "前往起点中文网阅读正版")}
              </h4>
              <p className="mt-1 text-xs text-[#9AA0B4]">
                {t(
                  "Licensed English translation of all 8 volumes + sequel Circle of Inevitability.",
                  "支持作者爱潜水的乌贼正版全本八卷，以及第二部《宿命之环》。"
                )}
              </p>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0 text-[#666B7E] transition group-hover:text-gold" />
          </a>

          <div className="surface-plate flex items-start justify-between rounded-2xl p-5">
            <div>
              <Tv className="h-5 w-5 text-gold" />
              <h4 className="mt-3 font-cinzel text-base font-bold text-white">
                {t("Donghua Adaptation (B.CMAY)", "《诡秘之主》正版动画（视美影业）")}
              </h4>
              <p className="mt-1 text-xs text-[#9AA0B4]">
                {t(
                  "High-budget animated adaptation bringing Tingen City & Grey Fog to screen—start with Vol. 1 alongside it.",
                  "精良制作将廷根市与灰雾世界搬上荧幕——可配合第一卷图鉴同步补番。"
                )}
              </p>
            </div>
          </div>

          <a
            href="https://www.reddit.com/r/LordofTheMysteries/"
            target="_blank"
            rel="noopener noreferrer"
            className="surface-plate group flex items-start justify-between rounded-2xl p-5 transition hover:border-gold/50"
          >
            <div>
              <MessageSquareQuote className="h-5 w-5 text-gold" />
              <h4 className="mt-3 font-cinzel text-base font-bold text-white">
                {t("Global Community (r/LordofTheMysteries)", "全球读者交流社区")}
              </h4>
              <p className="mt-1 text-xs text-[#9AA0B4]">
                {t(
                  "Active fan art, pathway memes, and spoiler-tagged chapter discussions.",
                  "汇聚全球读者二创同人、途径玩梗与严格防剧透的章节讨论。"
                )}
              </p>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0 text-[#666B7E] transition group-hover:text-gold" />
          </a>
        </div>
      </div>
    </section>
  );
}
