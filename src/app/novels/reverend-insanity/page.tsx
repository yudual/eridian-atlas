import type { Metadata } from "next";
import { RiHero } from "@/components/ri/RiHero";
import { CultivationLadder } from "@/components/ri/CultivationLadder";
import { GuCombatSystem } from "@/components/ri/GuCombatSystem";
import { FangYuanDossier } from "@/components/ri/FangYuanDossier";
import { NextExhibitionBanner } from "@/components/NextExhibitionBanner";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title:
    "Reverend Insanity Lore Atlas — Ranks 1–9, Ten Venerables, Five Regions & Fang Yuan",
  description:
    "Interactive, spoiler-safe Reverend Insanity visual guide: Ranks 1–9 Primeval & Immortal Essence ladder, Tribulation Ledger, Ten Rank 9 Venerables, Iconic Gu & Killer Moves, Five Regions & Two Heavens map, and Fang Yuan's 500-year chronicle.",
  keywords: [
    "Reverend Insanity cultivation ranks",
    "Gu Yue Fang Yuan",
    "Great Love Immortal Venerable",
    "Spring Autumn Cicada",
    "Fixed Immortal Travel",
    "Ten Venerables Reverend Insanity",
    "Reverend Insanity Five Regions map",
    "Legends of Ren Zu",
    "Dao Marks Sovereign Immortal Fetus",
    "Reverend Insanity spoiler free guide",
  ],
  alternates: {
    canonical: "/novels/reverend-insanity",
  },
  openGraph: {
    title: "Reverend Insanity Lore Atlas — Ranks 1–9, Ten Venerables & Fang Yuan",
    description:
      "Explore Ranks 1–9 cultivation tiers, Aperture grades, Tribulations, Ten Venerables, Five Regions, and Fang Yuan's 500-year march.",
    url: "/novels/reverend-insanity",
  },
  twitter: {
    title: "Reverend Insanity Lore Atlas — Ranks 1–9, Ten Venerables & Fang Yuan",
    description:
      "Explore Ranks 1–9 cultivation tiers, Ten Venerables, Five Regions, and Fang Yuan's 500-year march.",
  },
};

export default function ReverendInsanityPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "Reverend Insanity — Ranks 1–9 Gu Cultivation, Ten Venerables & Fang Yuan Visual Atlas",
      inLanguage: ["en", "zh-CN"],
      description:
        "Interactive visual diagram of Reverend Insanity's Ranks 1–9 Gu cultivation ladder, Ten Rank 9 Venerables, Five Regions & Two Heavens, and Fang Yuan's 500-year journey.",
      author: { "@type": "Organization", name: "MERIDIAN Atlas" },
      about: {
        "@type": "Book",
        name: "Reverend Insanity",
        alternateName: "Gu Zhen Ren",
        author: { "@type": "Person", name: "Gu Zhen Ren" },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How are Ranks 1–9 and Essence tiers divided in Reverend Insanity?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ranks 1–5 are Mortal Gu Masters (Green Copper, Red Steel, White Silver, Yellow Gold, and Purple Crystal Primeval Essence). Shattering the mortal aperture during Immortal Ascension leads to Ranks 6–8 Gu Immortals (Green Grape, Red Date, and White Litchi Immortal Essence inside a Blessed Land or Grotto-Heaven), while Rank 9 marks an invincible Venerable (Yellow Apricot Immortal Essence)—only ten arose across three million years.",
          },
        },
        {
          "@type": "Question",
          name: "Who are the Ten Rank 9 Venerables in Reverend Insanity?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The ten historical Rank 9 Venerables are Primordial Origin, Star Constellation, Limitless, Reckless Savage, Red Lotus, Genesis Lotus, Thieving Heaven, Giant Sun, Spectral Soul, and Paradise Earth—before Fang Yuan shattered Fate Gu and ascended as Great Love Immortal Venerable.",
          },
        },
      ],
    },
  ];

  return (
    <div className="bg-canvas text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <RiHero />

      <CultivationLadder />

      <AdSlot slotLabel="In-Content Exhibition Ad Slot — Reverend Insanity Cultivation Guide" />

      <GuCombatSystem />

      <FangYuanDossier />

      <NextExhibitionBanner target="lotm" />
    </div>
  );
}
