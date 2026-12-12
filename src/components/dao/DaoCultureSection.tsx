"use client";

import React, { useCallback, useState } from "react";
import { ChevronDown, Globe2, HelpCircle, ShieldAlert } from "lucide-react";
import {
  ExhibitionCultureGrid,
  type CultureCardItem,
} from "@/components/exhibition/ExhibitionCultureGrid";
import { ExhibitionSectionHeader } from "@/components/exhibition/ExhibitionSectionHeader";
import { Reveal } from "@/components/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import {
  DAO_MEMES,
  DAO_MYTH_BUSTERS,
  DAO_OVERSEAS_STATS,
  DAO_SAFE_FAQS,
} from "@/data/dao";
import { useFocusTarget } from "@/lib/focusBus";

const CULTURE_ITEMS: CultureCardItem[] = DAO_MEMES.map((m) => ({
  id: m.id,
  tag: m.tag,
  meta: m.meta,
  title: m.title,
  summary: m.summary,
  detail: m.detail,
  quote: m.quote,
}));

export function DaoCultureSection() {
  const { lang, t } = useLanguage();
  const [expandedMemeId, setExpandedMemeId] = useState<string | null>(
    DAO_MEMES[0].id
  );
  const [openMythId, setOpenMythId] = useState<string | null>(
    DAO_MYTH_BUSTERS[0].id
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(DAO_SAFE_FAQS[0].id);

  const handleCultureFocus = useCallback((id: string) => {
    if (DAO_MEMES.some((m) => m.id === id)) setExpandedMemeId(id);
  }, []);

  useFocusTarget("dao-culture", handleCultureFocus);

  return (
    <section
      id="culture"
      className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ExhibitionSectionHeader
          theme="talisman"
          eyebrow={{
            en: "05A · Community Culture & Global Reception",
            zh: "05A · 破圈热梗、海外口碑与设定辨析",
          }}
          title={{
            en: "“You Are the Sitting Oblivion!” — Fandom & Reception",
            zh: "“你才是坐忘道！”——圈内名梗、海外反响与常见误解",
          }}
          description={{
            en: "Seven community motifs translated for international readers, alongside NovelUpdates rating distribution, common misconceptions, and reader FAQs.",
            zh: "精译七大破圈名梗，呈现海外英语读者的两极评价画像，并澄清流传最广的几处设定误解。",
          }}
        />

        <ExhibitionCultureGrid
          theme="talisman"
          items={CULTURE_ITEMS}
          expandedId={expandedMemeId}
          onToggle={(id) =>
            setExpandedMemeId((prev) => (prev === id ? null : id))
          }
          expandLabel={{
            en: "Cultural Bridge",
            zh: "查看出处与跨文化解析",
          }}
          columns={3}
        />

        {/* Global Reception Polarization Bar */}
        <Reveal delay={0.08} className="mt-10">
          <div className="surface-plate rounded-2xl p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/10 pb-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-talisman">
                <Globe2 className="h-4 w-4" />
                <span>
                  {t(
                    `Overseas Reader Polarization (${DAO_OVERSEAS_STATS.source}, N = ${DAO_OVERSEAS_STATS.sampleSize})`,
                    `海外英文读者极化分布（NovelUpdates 投票样本 N = ${DAO_OVERSEAS_STATS.sampleSize}）`
                  )}
                </span>
              </div>
              <span className="font-mono text-xs font-bold text-ink">
                61% ★5 vs. 23% ★1–2
              </span>
            </div>

            {/* Stacked distribution bar */}
            <div className="mt-4 flex h-4 w-full overflow-hidden rounded-full border border-line/10 bg-stage">
              <div
                className="bg-ether"
                style={{ width: `${DAO_OVERSEAS_STATS.fiveStarPct}%` }}
                title="5 Stars (61%)"
              />
              <div
                className="bg-ink-muted/40"
                style={{ width: `${DAO_OVERSEAS_STATS.midStarPct}%` }}
                title="3–4 Stars (16%)"
              />
              <div
                className="bg-talisman"
                style={{ width: `${DAO_OVERSEAS_STATS.lowStarPct}%` }}
                title="1–2 Stars (23%)"
              />
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-ether/30 bg-ether/5 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-ether">
                  {t(
                    "Why 61% Crown It a 5-Star Masterpiece",
                    "61% 五星盛赞的核心驱动力"
                  )}
                </div>
                <ul className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-ink">
                  {DAO_OVERSEAS_STATS.praiseDrivers.map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-ether">•</span>
                      <span>{lang === "zh" ? item.zh : item.en}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-talisman/30 bg-talisman/5 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-talisman">
                  {t(
                    "Why 23% Drop Around Ch. 135–400",
                    "23% 劝退弃坑的常见阻力"
                  )}
                </div>
                <ul className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-ink">
                  {DAO_OVERSEAS_STATS.dropRisks.map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-talisman">•</span>
                      <span>{lang === "zh" ? item.zh : item.en}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Myth Busters & Reader FAQs */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="surface-plate rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2 border-b border-line/10 pb-3 text-xs font-semibold uppercase tracking-[0.16em] text-talisman">
              <ShieldAlert className="h-4 w-4" />
              <span>
                {t(
                  "Common Canon Misconceptions",
                  "原著设定的八处常见误解"
                )}
              </span>
            </div>
            <div className="mt-3 space-y-2">
              {DAO_MYTH_BUSTERS.map((item) => {
                const open = openMythId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setOpenMythId((prev) =>
                        prev === item.id ? null : item.id
                      )
                    }
                    className="w-full rounded-xl border border-line/12 bg-surface p-3.5 text-left transition hover:border-talisman/35"
                  >
                    <div className="flex items-center justify-between gap-2 text-sm font-semibold text-ink">
                      <span>{lang === "zh" ? item.myth.zh : item.myth.en}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-talisman transition-transform ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                    {open && (
                      <p className="mt-2.5 border-t border-line/10 pt-2.5 text-sm leading-relaxed text-ink-secondary">
                        {lang === "zh" ? item.truth.zh : item.truth.en}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="surface-plate rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2 border-b border-line/10 pb-3 text-xs font-semibold uppercase tracking-[0.16em] text-ether">
              <HelpCircle className="h-4 w-4" />
              <span>
                {t(
                  "Seven Essential Reader Questions",
                  "读前最常问起的七件事"
                )}
              </span>
            </div>
            <div className="mt-3 space-y-2">
              {DAO_SAFE_FAQS.map((item) => {
                const open = openFaqId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setOpenFaqId((prev) =>
                        prev === item.id ? null : item.id
                      )
                    }
                    className="w-full rounded-xl border border-line/12 bg-surface p-3.5 text-left transition hover:border-ether/40"
                  >
                    <div className="flex items-center justify-between gap-2 text-sm font-semibold text-ink">
                      <span>{lang === "zh" ? item.q.zh : item.q.en}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-ether transition-transform ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                    {open && (
                      <p className="mt-2.5 border-t border-line/10 pt-2.5 text-sm leading-relaxed text-ink-secondary">
                        {lang === "zh" ? item.a.zh : item.a.en}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
