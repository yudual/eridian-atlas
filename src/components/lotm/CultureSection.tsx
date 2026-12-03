"use client";

import React, { useCallback, useState } from "react";
import { m } from "motion/react";
import {
  BookOpen,
  ChevronDown,
  ExternalLink,
  MessageSquareQuote,
  Tv,
} from "lucide-react";
import { CULTURE_ENTRIES, READING_ROADMAP } from "@/data/lotm";
import { EASE_EDITORIAL, Reveal } from "@/components/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { useFocusTarget } from "@/lib/focusBus";
import { LOTM_CULTURE_ZH, LOTM_ROADMAP_ZH } from "@/data/zh-lore";

export function CultureSection() {
  const { lang, t } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleFocus = useCallback((id: string) => {
    if (CULTURE_ENTRIES.some((c) => c.id === id)) {
      setExpandedId(id);
    }
  }, []);

  useFocusTarget("lotm-culture", handleFocus);

  return (
    <section
      id="culture"
      className="relative border-b border-line/10 bg-canvas pb-14 pt-12 sm:pb-24 sm:pt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            {t("06 · Fandom & Reading Guide", "06 · 书友热梗与分卷导读")}
          </span>
          <h2 className="mt-2 font-cinzel text-2xl font-bold tracking-wide text-ink sm:text-4xl">
            {t("Inside China’s Fandom & Where to Read", "诡秘书友圈名梗 & 无剧透阅读路线")}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary sm:text-base">
            {t(
              "Why Chinese readers burst out laughing at a right-eye monocle, how to pace yourself through Volume 1, and official places to start.",
              "为什么看到右眼单片眼镜就会脊背一凉？第一卷《小丑》到底怎么慢热反转？以及全八卷节奏指南。"
            )}
          </p>
        </Reveal>

        {/* Expandable Chinese Fandom Culture Cards */}
        <div className="mt-8 grid items-start gap-4 sm:mt-10 md:grid-cols-2 lg:grid-cols-3">
          {CULTURE_ENTRIES.map((entry) => {
            const expanded = expandedId === entry.id;
            const zh = LOTM_CULTURE_ZH[entry.id];
            return (
              <button
                key={entry.id}
                type="button"
                aria-expanded={expanded}
                onClick={() => setExpandedId(expanded ? null : entry.id)}
                className={`flex flex-col justify-between rounded-2xl p-5 text-left transition-all ${
                  expanded
                    ? "surface-plate-gold"
                    : "surface-plate hover:border-line/25"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                      {lang === "zh" && zh ? zh.tag : entry.tag}
                    </span>
                    <span className="text-xs font-medium text-ink-muted">
                      {lang === "zh" && zh ? zh.sourceVol : entry.sourceVol}
                    </span>
                  </div>
                  <h3 className="mt-2 font-cinzel text-lg font-bold text-ink">
                    {lang === "zh" && zh ? zh.title : entry.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-ink-secondary">
                    {lang === "zh" && zh ? zh.summary : entry.summary}
                  </p>
                  {!expanded && (
                    <div className="mt-3 rounded-lg border border-line/10 bg-stage/60 px-3 py-1.5 font-cormorant text-[15px] italic text-ink line-clamp-1">
                      {lang === "zh" && zh ? zh.classicLine : entry.classicLine}
                    </div>
                  )}
                </div>

                {expanded ? (
                  <div className="mt-4 space-y-3 border-t border-line/12 pt-4">
                    <div className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink">
                      <MessageSquareQuote className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      <span>{lang === "zh" && zh ? zh.insight : entry.insight}</span>
                    </div>
                    <div className="rounded-xl border border-line/10 bg-stage/70 px-3.5 py-2.5 font-cormorant text-base italic text-ink">
                      {lang === "zh" && zh ? zh.classicLine : entry.classicLine}
                    </div>
                    <div className="flex items-center justify-between text-xs text-ink-muted">
                      <span>
                        {t("Origin:", "出处：")}{" "}
                        {lang === "zh" && zh ? zh.sourceVol : entry.sourceVol}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-gold">
                        {t("Collapse", "收起")} <ChevronDown className="h-3.5 w-3.5 rotate-180" />
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 flex items-center justify-between border-t border-line/10 pt-3.5 text-xs font-semibold text-gold">
                    <span>{t("Read Fandom Context", "展开名梗深度解读")}</span>
                    <ChevronDown className="h-4 w-4" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* 8-Volume Spoiler-Free Reading Roadmap */}
        <div className="surface-plate mt-10 rounded-2xl p-5 sm:mt-14 sm:p-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                {t("Spoiler-Free Pacing Guide", "无剧透分卷节奏表")}
              </span>
              <h3 className="mt-1 font-cinzel text-xl font-bold text-ink sm:text-2xl">
                {t("8-Volume Reading Roadmap (1,432 Chapters)", "全书八卷阅读路线（共 1,432 章）")}
              </h3>
            </div>
            <span className="text-sm text-ink-muted">
              {t("Author: Cuttlefish That Loves Diving", "作者：爱潜水的乌贼")}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs font-medium text-gold sm:hidden">
            <span>{t("Swipe Volumes ↔", "左右滑动分卷 ↔")}</span>
            <span>{t("Vol. 1 → Vol. 8", "第一卷 → 第八卷")}</span>
          </div>

          <div className="no-scrollbar -mx-1 mt-3 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-1 pb-2 sm:mx-0 sm:mt-6 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {READING_ROADMAP.map((v) => {
              const vZh = LOTM_ROADMAP_ZH[v.vol];
              return (
                <div
                  key={v.vol}
                  className="flex w-[78vw] max-w-[280px] shrink-0 snap-start flex-col justify-between rounded-xl border border-line/12 bg-stage/65 p-4 sm:w-auto sm:max-w-none"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-gold">
                      <span>{lang === "zh" && vZh ? vZh.title : v.title}</span>
                      <div className="flex items-center gap-1" title={`Pacing: ${v.pacingLevel}/5`}>
                        {[1, 2, 3, 4, 5].map((bar) => (
                          <m.span
                            key={bar}
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: "some" }}
                            transition={{
                              duration: 0.35,
                              delay: bar * 0.06,
                              ease: EASE_EDITORIAL,
                            }}
                            className={`h-1.5 w-2.5 origin-left rounded-full ${
                              bar <= v.pacingLevel ? "bg-gold" : "bg-line/15"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-ink">
                      {lang === "zh" && vZh ? vZh.vibe : v.vibe}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                      {lang === "zh" && vZh ? vZh.spoilerTip : v.spoilerTip}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-line/10 pt-2.5 text-[11px] text-ink-muted">
                    <span>{lang === "zh" && vZh ? vZh.chapters : v.chapters}</span>
                    <span>{lang === "zh" && vZh ? vZh.pacingLabel : v.pacingLabel}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Official & Community Hub Links */}
        <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-3">
          <a
            href={t(
              "https://www.webnovel.com/book/lord-of-mysteries_11022733006234505",
              "https://book.qidian.com/info/1010868264/"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="surface-plate group flex items-start justify-between rounded-2xl p-6 transition hover:border-gold/50"
          >
            <div>
              <BookOpen className="h-5 w-5 text-gold" />
              <h4 className="mt-3 font-cinzel text-lg font-bold text-ink">
                {t("Read Officially on WebNovel", "前往起点中文网阅读正版")}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                {t(
                  "Licensed English translation of all 8 volumes + sequel Circle of Inevitability.",
                  "支持作者爱潜水的乌贼正版全本八卷，以及第二部《宿命之环》。"
                )}
              </p>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0 text-ink-muted transition group-hover:text-gold" />
          </a>

          <div className="surface-plate flex items-start justify-between rounded-2xl p-6">
            <div>
              <Tv className="h-5 w-5 text-gold" />
              <h4 className="mt-3 font-cinzel text-lg font-bold text-ink">
                {t("Donghua Adaptation (B.CMAY)", "《诡秘之主》正版动画（视美影业）")}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                {t(
                  "Animated adaptation bringing Tingen City & Grey Fog to screen—pair with Vol. 1 above.",
                  "精良制作将廷根市与灰雾世界搬上荧幕——可配合第一卷图鉴同步补番。"
                )}
              </p>
            </div>
          </div>

          <a
            href="https://www.reddit.com/r/LordofTheMysteries/"
            target="_blank"
            rel="noopener noreferrer"
            className="surface-plate group flex items-start justify-between rounded-2xl p-6 transition hover:border-gold/50"
          >
            <div>
              <MessageSquareQuote className="h-5 w-5 text-gold" />
              <h4 className="mt-3 font-cinzel text-lg font-bold text-ink">
                {t("Global Community (r/LordofTheMysteries)", "全球读者交流社区")}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                {t(
                  "Active fan art, pathway memes, and spoiler-tagged chapter discussions.",
                  "汇聚全球读者二创同人、途径玩梗与严格防剧透的章节讨论。"
                )}
              </p>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0 text-ink-muted transition group-hover:text-gold" />
          </a>
        </div>
      </div>
    </section>
  );
}
