"use client";

import React from "react";
import { ExhibitionShell } from "@/components/exhibition/ExhibitionShell";
import { CultureSection } from "@/components/lotm/CultureSection";
import { EpochStratigraphy } from "@/components/lotm/EpochStratigraphy";
import { LotmHeroBanner, LotmOverviewContent } from "@/components/lotm/LotmHero";
import { PathwayQuiz } from "@/components/lotm/PathwayQuiz";
import { PathwaySanctuary } from "@/components/lotm/PathwaySanctuary";
import { SefirotGallery } from "@/components/lotm/SefirotGallery";
import { TarotTable } from "@/components/lotm/TarotTable";
import type { ExhibitionWingId } from "@/lib/exhibition";

const HASH_TO_WING: Record<string, ExhibitionWingId> = {
  overview: "overview",
  pathways: "system",
  "pathway-quiz": "system",
  sefirot: "world",
  epochs: "world",
  "tarot-club": "cast",
  culture: "guide",
  "related-guides": "guide",
};

const FOCUS_TO_WING: Record<
  string,
  { wing: ExhibitionWingId; elementId: string }
> = {
  pathway: { wing: "system", elementId: "pathways" },
  sefirah: { wing: "world", elementId: "sefirot" },
  epoch: { wing: "world", elementId: "epochs" },
  deity: { wing: "world", elementId: "epochs" },
  tarot: { wing: "cast", elementId: "tarot-club" },
  relationship: { wing: "cast", elementId: "tarot-club" },
  "lotm-culture": { wing: "guide", elementId: "culture" },
};

export function LotmExhibitionShell() {
  return (
    <ExhibitionShell
      novelId="lotm"
      theme="gold"
      ariaLabel={{
        en: "Lord of the Mysteries Exhibit Wings",
        zh: "诡秘之主展馆切换",
      }}
      hero={<LotmHeroBanner />}
      hashToWing={HASH_TO_WING}
      focusToWing={FOCUS_TO_WING}
      wings={[
        {
          id: "overview",
          subtitle: {
            en: "Four Acts, Three Iron Laws & Acting Lab",
            zh: "四幕总览、三大铁律与扮演实验",
          },
          content: <LotmOverviewContent />,
        },
        {
          id: "system",
          subtitle: {
            en: "22 Beyonder Pathways & Pathway Quiz",
            zh: "22 条非凡途径与本命途径测试",
          },
          anchors: [
            { id: "pathways", label: { en: "22 Pathways", zh: "22途径图谱" } },
            { id: "pathway-quiz", label: { en: "Pathway Quiz", zh: "途径测试" } },
          ],
          content: (
            <>
              <PathwaySanctuary />
              <PathwayQuiz />
            </>
          ),
          adSlotLabel: "In-Content Exhibition Ad Slot — Lord of the Mysteries Lore Guide",
        },
        {
          id: "world",
          subtitle: {
            en: "9 Primordial Sefirot & Five Epochs",
            zh: "九大源质殿堂与五纪元史观",
          },
          anchors: [
            { id: "sefirot", label: { en: "9 Sefirot", zh: "九大源质" } },
            { id: "epochs", label: { en: "Five Epochs", zh: "五纪元地层" } },
          ],
          content: (
            <>
              <SefirotGallery />
              <EpochStratigraphy />
            </>
          ),
          adSlotLabel: "In-Content Exhibition Ad Slot — Sefirot & Epochs Atlas",
        },
        {
          id: "cast",
          subtitle: {
            en: "Tarot Club & Character Constellation",
            zh: "塔罗会青铜长桌与人物星图",
          },
          content: <TarotTable />,
        },
        {
          id: "guide",
          subtitle: {
            en: "Fandom Culture, 8-Volume Roadmap & Guides",
            zh: "圈内热梗、八卷阅读路线与深度导读",
          },
          anchors: [
            { id: "culture", label: { en: "Culture & Roadmap", zh: "热梗与分卷路线" } },
          ],
          content: <CultureSection />,
        },
      ]}
    />
  );
}
