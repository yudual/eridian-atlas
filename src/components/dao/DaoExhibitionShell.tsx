"use client";

import React from "react";
import { ExhibitionShell } from "@/components/exhibition/ExhibitionShell";
import { CultivationSectsLab } from "@/components/dao/CultivationSectsLab";
import { DaoCultureSection } from "@/components/dao/DaoCultureSection";
import { DaoFactionQuiz } from "@/components/dao/DaoFactionQuiz";
import { DaoHeroBanner, DaoOverviewContent } from "@/components/dao/DaoHero";
import { DaoWorldSection } from "@/components/dao/DaoWorldSection";
import { LiHuowangDossier } from "@/components/dao/LiHuowangDossier";
import { SimingPantheon } from "@/components/dao/SimingPantheon";
import type { ExhibitionWingId } from "@/lib/exhibition";

const HASH_TO_WING: Record<string, ExhibitionWingId> = {
  overview: "overview",
  "siming-pantheon": "system",
  "sects-artifacts": "system",
  "dao-quiz": "system",
  "triple-world": "world",
  "danuo-geography": "world",
  "folklore-origins": "world",
  "li-huowang": "cast",
  culture: "guide",
  "related-guides": "guide",
};

const FOCUS_TO_WING: Record<
  string,
  { wing: ExhibitionWingId; elementId: string }
> = {
  "dao-siming": { wing: "system", elementId: "siming-pantheon" },
  "dao-sect": { wing: "system", elementId: "sects-artifacts" },
  "dao-artifact": { wing: "system", elementId: "sects-artifacts" },
  "dao-region": { wing: "world", elementId: "danuo-geography" },
  "dao-folklore": { wing: "world", elementId: "folklore-origins" },
  "dao-character": { wing: "cast", elementId: "li-huowang" },
  "dao-quote": { wing: "cast", elementId: "li-huowang" },
  "dao-timeline": { wing: "cast", elementId: "li-huowang" },
  "dao-culture": { wing: "guide", elementId: "culture" },
};

export function DaoExhibitionShell() {
  return (
    <ExhibitionShell
      novelId="dao-bizarre"
      theme="talisman"
      ariaLabel={{
        en: "Dao of the Bizarre Immortal Exhibit Wings",
        zh: "道诡异仙展馆切换",
      }}
      hero={<DaoHeroBanner />}
      hashToWing={HASH_TO_WING}
      focusToWing={FOCUS_TO_WING}
      wings={[
        {
          id: "overview",
          subtitle: {
            en: "Six Acts, Three Iron Laws & Dual-Reality Lab",
            zh: "全书脉络、三大铁律与「分不清」视角实验",
          },
          content: <DaoOverviewContent />,
        },
        {
          id: "system",
          subtitle: {
            en: "Siming Pantheon, Sects, Relics & Fate Trial",
            zh: "白玉京司命、流派器物与大傩命格测试",
          },
          anchors: [
            {
              id: "siming-pantheon",
              label: { en: "Siming & 50 Daos", zh: "司命与五十天道" },
            },
            {
              id: "sects-artifacts",
              label: { en: "Sects & Relics", zh: "流派与器物" },
            },
            {
              id: "dao-quiz",
              label: { en: "Fate Trial", zh: "入道测试" },
            },
          ],
          content: (
            <>
              <SimingPantheon />
              <CultivationSectsLab />
              <DaoFactionQuiz />
            </>
          ),
          adSlotLabel:
            "In-Content Exhibition Ad Slot — Dao of the Bizarre Immortal System Atlas",
        },
        {
          id: "world",
          subtitle: {
            en: "3D Triple-World Helix, Parallel Maps & Folklore",
            zh: "三界三维投影、五重历史舆图与民俗原型",
          },
          anchors: [
            {
              id: "triple-world",
              label: { en: "3D Helix", zh: "三界三维投影" },
            },
            {
              id: "danuo-geography",
              label: { en: "5 Histories Map", zh: "五重历史舆图" },
            },
            {
              id: "folklore-origins",
              label: { en: "Folk Horror", zh: "民俗恐怖考据" },
            },
          ],
          content: <DaoWorldSection />,
          adSlotLabel:
            "In-Content Exhibition Ad Slot — Da Nuo Geography & Folklore Atlas",
        },
        {
          id: "cast",
          subtitle: {
            en: "Li Huowang Chronicle, Cast Constellation & Iconic Quotes",
            zh: "李火旺编年史、群像关系星图与台词精读",
          },
          content: <LiHuowangDossier />,
        },
        {
          id: "guide",
          subtitle: {
            en: "Culture, Global Reception, Misconceptions & Guides",
            zh: "名梗、海外口碑、误解辨析与导读",
          },
          anchors: [
            {
              id: "culture",
              label: { en: "Culture & Misconceptions", zh: "热梗与辨析" },
            },
          ],
          content: <DaoCultureSection />,
        },
      ]}
    />
  );
}
