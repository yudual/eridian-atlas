"use client";

import React, { useCallback, useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import {
  type CultureCardItem,
  ExhibitionCultureGrid,
} from "@/components/exhibition/ExhibitionCultureGrid";
import { ExhibitionSectionHeader } from "@/components/exhibition/ExhibitionSectionHeader";
import { useLanguage } from "@/context/LanguageContext";
import { RI_CULTURE_MEMES } from "@/data/ri";
import { RI_MEMES_ZH } from "@/data/zh-lore";
import { useFocusTarget } from "@/lib/focusBus";

export function RiCultureSection() {
  const { t } = useLanguage();
  const [expandedMemeId, setExpandedMemeId] = useState<string | null>(null);

  const handleCultureFocus = useCallback((id: string) => {
    if (RI_CULTURE_MEMES.some((m) => m.id === id)) setExpandedMemeId(id);
  }, []);

  useFocusTarget("ri-culture", handleCultureFocus);

  const cultureItems = useMemo<CultureCardItem[]>(
    () =>
      RI_CULTURE_MEMES.map((item) => {
        const mZh = RI_MEMES_ZH[item.id];
        return {
          id: item.id,
          tag: { en: item.tag, zh: mZh?.tag ?? item.tag },
          meta: { en: "", zh: item.zhTerm },
          title: { en: item.title, zh: mZh?.title ?? item.zhTerm },
          summary: { en: item.teaser, zh: mZh?.teaser ?? item.teaser },
          detail: { en: item.deepDive, zh: mZh?.deepDive ?? item.deepDive },
          quote: {
            en: item.classicQuote,
            zh: mZh?.classicQuote ?? item.classicQuote,
          },
        };
      }),
    []
  );

  return (
    <section
      id="culture"
      className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ExhibitionSectionHeader
          theme="cinnabar"
          eyebrow={{
            en: "05A · Chinese Reader Context",
            zh: "05A · 读者文化与停更始末",
          }}
          title={{
            en: "Why It Became a Cult Phenomenon—And Stopped at Ch. 2,334",
            zh: "为什么它能封神出圈——以及 2334 章的遗憾",
          }}
          description={{
            en: "From anti-hero philosophical debates and 'Great Love Immortal Venerable' memes to the 2019 hiatus at Chapter 2,334.",
            zh: "从反套路“唯求永生”的哲学讨论、“大爱仙尊”玩梗，到 2019 年停更在第 2334 章的前因后果。",
          }}
        />

        <ExhibitionCultureGrid
          theme="cinnabar"
          columns={2}
          items={cultureItems}
          expandedId={expandedMemeId}
          onToggle={(id) =>
            setExpandedMemeId(expandedMemeId === id ? null : id)
          }
          expandLabel={{
            en: "Expand Reader Context",
            zh: "展开读者文化解读",
          }}
        />

        <div className="mt-8">
          <a
            href="https://www.reddit.com/r/ReverendInsanity/"
            target="_blank"
            rel="noopener noreferrer"
            className="surface-plate-cinnabar group flex items-center justify-between gap-4 rounded-2xl p-6 transition hover:border-cinnabar"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-cinnabar">
                {t("Global Community", "海内外读者社区")}
              </span>
              <h3 className="mt-1.5 font-cinzel text-xl font-bold text-ink">
                {t(
                  "r/ReverendInsanity & International Reader Hub",
                  "r/ReverendInsanity 海外读者讨论区"
                )}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                {t(
                  "Ren Zu memes, Venerable power rankings, and philosophical debates.",
                  "《人祖传》讨论、十大尊者战力分析与中外书友对方源哲学的长文解析。"
                )}
              </p>
            </div>
            <ExternalLink className="h-5 w-5 shrink-0 text-ink-muted group-hover:text-cinnabar" />
          </a>
        </div>
      </div>
    </section>
  );
}
