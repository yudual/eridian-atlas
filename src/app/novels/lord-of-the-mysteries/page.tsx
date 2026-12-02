import type { Metadata } from "next";
import { LotmHero } from "@/components/lotm/LotmHero";
import { PathwaySanctuary } from "@/components/lotm/PathwaySanctuary";
import { SefirotGallery } from "@/components/lotm/SefirotGallery";
import { EpochStratigraphy } from "@/components/lotm/EpochStratigraphy";
import { TarotTable } from "@/components/lotm/TarotTable";
import { CultureSection } from "@/components/lotm/CultureSection";
import { NextExhibitionBanner } from "@/components/NextExhibitionBanner";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Lord of the Mysteries — 22 Pathways, Sefirot & Tarot Club Visual Guide",
  description:
    "Interactive visual guide to Lord of the Mysteries (诡秘之主): explore all 22 Beyonder Pathways, 9 Sefirot, Five Epochs timeline, Tarot Club members, and Chinese fandom culture without spoilers.",
  keywords: [
    "Lord of the Mysteries pathways explained",
    "LOTM 22 pathways chart",
    "Sefirah Castle Tarot Club",
    "Klein Moretti Fool pathway",
    "Lord of the Mysteries spoiler free guide",
  ],
};

export default function LordOfTheMysteriesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "Lord of the Mysteries — Interactive Visual Codex of the 22 Pathways & Sefirot",
    description:
      "Spoiler-safe visual guide explaining the 22 Beyonder Pathways, 9 Sefirot, Five Epochs, and Tarot Club of Lord of the Mysteries.",
    author: { "@type": "Organization", name: "MERIDIAN Atlas" },
    about: {
      "@type": "Book",
      name: "Lord of the Mysteries",
      alternateName: "诡秘之主",
      author: { "@type": "Person", name: "Cuttlefish That Loves Diving" },
    },
  };

  return (
    <div className="bg-[#08090D]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <LotmHero />

      <PathwaySanctuary />

      <AdSlot slotLabel="In-Content Exhibition Ad Slot — Lord of the Mysteries Lore Guide" />

      <SefirotGallery />

      <EpochStratigraphy />

      <AdSlot slotLabel="In-Content Exhibition Ad Slot — Tarot Club & Reading Roadmap" />

      <TarotTable />

      <CultureSection />

      <NextExhibitionBanner target="ri" />
    </div>
  );
}
