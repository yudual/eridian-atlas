"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useSound } from "@/context/SoundContext";

interface NextExhibitionBannerProps {
  target: "ri" | "lotm";
}

export function NextExhibitionBanner({ target }: NextExhibitionBannerProps) {
  const { playChime } = useSound();
  const isTargetRi = target === "ri";

  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Link
          href={
            isTargetRi
              ? "/novels/reverend-insanity"
              : "/novels/lord-of-the-mysteries"
          }
          onClick={() => playChime()}
          className={`group flex flex-col items-start justify-between gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 sm:flex-row sm:items-center sm:gap-6 sm:p-8 ${
            isTargetRi
              ? "surface-plate-cinnabar hover:border-cinnabar"
              : "surface-plate-gold hover:border-gold"
          }`}
        >
          <div>
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.24em] ${
                isTargetRi ? "text-cinnabar" : "text-gold"
              }`}
            >
              {isTargetRi
                ? "CONTINUE TO EXHIBITION 02 · #RI · DARK XIANXIA"
                : "RETURN TO EXHIBITION 01 · #LOTM · XUANHUAN"}
            </span>
            <h3 className="mt-2 font-cinzel text-xl font-bold text-[#F7F3EA] sm:text-3xl">
              {isTargetRi
                ? "Reverend Insanity (蛊真人)"
                : "Lord of the Mysteries (诡秘之主)"}
            </h3>
            <p className="mt-1.5 text-[13px] text-[#A3A7B8] sm:text-sm">
              {isTargetRi
                ? "Step out of the Grey Fog into the ruthless Gu World—Ranks 1–9, Five Regions Atlas, and Fang Yuan’s 500-year march."
                : "Return to Backlund’s gaslamp mist—explore all 22 Beyonder Pathways, 9 Sefirot, and the Tarot Club."}
            </p>
          </div>

          <div
            className={`inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-widest transition sm:w-auto ${
              isTargetRi
                ? "btn-luxury-cinnabar text-red-100"
                : "btn-luxury-gold text-gold-bright"
            }`}
          >
            <span>Enter Exhibit</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </Link>
      </div>
    </section>
  );
}
