"use client";

import React from "react";
import { ExhibitionShell } from "@/components/exhibition/ExhibitionShell";
import { CultivationLadder } from "@/components/ri/CultivationLadder";
import { FangYuanDossier } from "@/components/ri/FangYuanDossier";
import { GuCombatSystem } from "@/components/ri/GuCombatSystem";
import { RiCultureSection } from "@/components/ri/RiCultureSection";
import { RiHeroBanner, RiOverviewContent } from "@/components/ri/RiHero";
import { RiWorldSection } from "@/components/ri/RiWorldSection";
import type { ExhibitionWingId } from "@/lib/exhibition";

const HASH_TO_WING: Record<string, ExhibitionWingId> = {
  overview: "overview",
  "nine-ranks": "system",
  "gu-system": "system",
  "five-regions": "world",
  "ren-zu": "world",
  "fang-yuan": "cast",
  culture: "guide",
  "related-guides": "guide",
};

const FOCUS_TO_WING: Record<
  string,
  { wing: ExhibitionWingId; elementId: string }
> = {
  "ri-rank": { wing: "system", elementId: "nine-ranks" },
  "ri-venerable": { wing: "system", elementId: "nine-ranks" },
  "ri-gu": { wing: "system", elementId: "gu-system" },
  "ri-region": { wing: "world", elementId: "five-regions" },
  "ri-parable": { wing: "world", elementId: "ren-zu" },
  "ri-moment": { wing: "cast", elementId: "fang-yuan" },
  "ri-poem": { wing: "cast", elementId: "fang-yuan" },
  "ri-timeline": { wing: "cast", elementId: "fang-yuan" },
  "ri-culture": { wing: "guide", elementId: "culture" },
};

export function RiExhibitionShell() {
  return (
    <ExhibitionShell
      novelId="ri"
      theme="cinnabar"
      ariaLabel={{
        en: "Reverend Insanity Exhibit Wings",
        zh: "蛊真人展馆切换",
      }}
      hero={<RiHeroBanner />}
      hashToWing={HASH_TO_WING}
      focusToWing={FOCUS_TO_WING}
      wings={[
        {
          id: "overview",
          subtitle: {
            en: "Six Books Arc & Three Iron Laws",
            zh: "六卷脉络总览与三大铁律",
          },
          content: <RiOverviewContent />,
        },
        {
          id: "system",
          subtitle: {
            en: "Ranks 1–9, Ten Venerables & Gu Combat Lab",
            zh: "一至九转、十大尊者与名蛊战力",
          },
          anchors: [
            { id: "nine-ranks", label: { en: "Nine Ranks & Venerables", zh: "九转与尊者" } },
            { id: "gu-system", label: { en: "Gu & Combat Lab", zh: "名蛊与战力" } },
          ],
          content: (
            <>
              <CultivationLadder />
              <GuCombatSystem />
            </>
          ),
          adSlotLabel:
            "In-Content Exhibition Ad Slot — Reverend Insanity Cultivation & Combat Guide",
        },
        {
          id: "world",
          subtitle: {
            en: "Five Regions Map & Legends of Ren Zu",
            zh: "五域两天舆图与《人祖传》寓言",
          },
          anchors: [
            { id: "five-regions", label: { en: "Five Regions", zh: "五域两天" } },
            { id: "ren-zu", label: { en: "Legends of Ren Zu", zh: "人祖传寓言" } },
          ],
          content: <RiWorldSection />,
          adSlotLabel:
            "In-Content Exhibition Ad Slot — Five Regions & Ren Zu Lore Atlas",
        },
        {
          id: "cast",
          subtitle: {
            en: "Fang Yuan Dossier, Poems & 500-Year Timeline",
            zh: "方源人物画卷、代表诗词与逆流编年史",
          },
          content: <FangYuanDossier />,
        },
        {
          id: "guide",
          subtitle: {
            en: "Reader Context, Hiatus & Companion Guides",
            zh: "读者文化、停更始末与深度导读",
          },
          anchors: [
            { id: "culture", label: { en: "Reader Context", zh: "读者文化与停更" } },
          ],
          content: <RiCultureSection />,
        },
      ]}
    />
  );
}
