import type { Metadata } from "next";
import { AmbientCanvas } from "@/components/AmbientCanvas";
import { AnalogyCard } from "@/components/AnalogyCard";
import { CultivationLadder } from "@/components/ri/CultivationLadder";
import { FangYuanDossier } from "@/components/ri/FangYuanDossier";
import { RiCorePrinciples } from "@/components/ri/RiCorePrinciples";
import { NextExhibitionBanner } from "@/components/NextExhibitionBanner";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Reverend Insanity — 9 Gu Ranks, Fang Yuan & Venerables Visual Guide",
  description:
    "Explore Reverend Insanity (蛊真人) through an interactive obsidian-and-cinnabar exhibition: Ranks 1–9 Gu cultivation, 10 Historical Venerables, Legends of Ren Zu, and Chinese fandom context.",
  keywords: [
    "Reverend Insanity cultivation ranks",
    "Fang Yuan Reverend Insanity",
    "Gu Zhen Ren explained",
    "Spring Autumn Cicada",
    "Ten Venerables Reverend Insanity",
  ],
};

export default function ReverendInsanityPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Reverend Insanity — Interactive Gu Cultivation & Fang Yuan Codex",
    description:
      "Visual guide to Ranks 1–9 Gu cultivation, the 10 Venerables, and Fang Yuan's philosophy in Reverend Insanity.",
    author: { "@type": "Organization", name: "MERIDIAN Atlas" },
  };

  return (
    <div className="bg-[#0A0908] text-[#F4EFE6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero: Obsidian Ink + Cinnabar Theme Switch */}
      <section
        id="overview"
        className="relative overflow-hidden bg-gradient-to-b from-[#0A0908] via-[#120D0C] to-[#0A0908] pb-14 pt-8 sm:pb-24 sm:pt-20"
      >
        <div className="absolute inset-0 opacity-80">
          <AmbientCanvas accent="cinnabar" density={48} />
        </div>

        {/* Ink-wash cinnabar radial aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-cinnabar/15 blur-3xl sm:h-96 sm:w-96"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-sm border border-cinnabar/55 bg-cinnabar/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-red-200 sm:tracking-[0.22em]">
                EXHIBITION NO. 02 · 蛊真人
              </div>

              <h1 className="mt-4 font-cinzel text-3xl font-bold leading-[1.15] tracking-wider text-metallic-ink text-glow-crimson sm:mt-5 sm:text-5xl lg:text-6xl">
                REVEREND INSANITY
              </h1>

              <p className="mt-3.5 max-w-2xl font-cormorant text-lg italic leading-relaxed text-[#D8CFC4] sm:mt-4 sm:text-2xl">
                “In a cutthroat world where human souls feed living Gu worms,
                a 500-year-old demonic overlord rewinds time—determined to
                trample Fate itself for Eternal Life.”
              </p>

              <div className="mt-5 grid max-w-xl grid-cols-3 gap-2.5 border-y border-cinnabar/25 py-3.5 sm:mt-7 sm:gap-3 sm:py-4">
                <div>
                  <div className="font-cinzel text-xl font-bold text-cinnabar sm:text-2xl">
                    9
                  </div>
                  <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#9E958A] sm:text-[10px]">
                    Gu Cultivation Ranks
                  </div>
                </div>
                <div>
                  <div className="font-cinzel text-xl font-bold text-jade sm:text-2xl">
                    10
                  </div>
                  <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#9E958A] sm:text-[10px]">
                    Peak Venerables
                  </div>
                </div>
                <div>
                  <div className="font-cinzel text-xl font-bold text-[#F4EFE6] sm:text-2xl">
                    2,334
                  </div>
                  <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#9E958A] sm:text-[10px]">
                    Chapters Written
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <AnalogyCard
                theme="ri"
                label="ONE BOOK, ONE WORLD"
                headline="Notice How the Entire Exhibition Shifted From Gold Fog to Cinnabar Ink"
                subtext="Every MERIDIAN novel adopts the visual grammar of its own universe—moving from Victorian tarot gold to Gu World seal-stone red and jade."
              />
            </div>
          </div>

          <RiCorePrinciples />
        </div>
      </section>

      <CultivationLadder />

      <AdSlot slotLabel="In-Content Exhibition Ad Slot — Reverend Insanity Cultivation Guide" />

      <FangYuanDossier />

      <NextExhibitionBanner target="lotm" />
    </div>
  );
}
