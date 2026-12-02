"use client";

import React from "react";
import { Eye, ShieldCheck } from "lucide-react";
import { useSpoiler } from "@/context/SpoilerContext";
import { useLanguage } from "@/context/LanguageContext";
import { useSound } from "@/context/SoundContext";

interface SpoilerBannerProps {
  theme?: "lotm" | "ri";
}

export function SpoilerBanner({ theme = "lotm" }: SpoilerBannerProps) {
  const { showAllSpoilers, toggleAllSpoilers } = useSpoiler();
  const { t } = useLanguage();
  const { playTick } = useSound();
  const isRi = theme === "ri";

  return (
    <button
      type="button"
      onClick={() => {
        playTick();
        toggleAllSpoilers();
      }}
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[10.5px] transition active:scale-95 ${
        showAllSpoilers
          ? isRi
            ? "border-cinnabar/60 bg-cinnabar/15 text-red-200"
            : "border-gold/60 bg-gold/15 text-gold-bright"
          : "border-emerald-500/35 bg-emerald-950/35 text-emerald-300 hover:border-emerald-400/60"
      }`}
    >
      {showAllSpoilers ? (
        <>
          <Eye className="h-3.5 w-3.5 shrink-0" />
          <span>
            {t(
              "All Spoilers Shown · Click to Shield",
              "剧透已全部展开 · 点击重新遮罩"
            )}
          </span>
        </>
      ) : (
        <>
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
          <span>
            {t(
              "Spoiler Shield On · Click to Reveal All",
              "防剧透已开启（可单条点开）· 一键全显"
            )}
          </span>
        </>
      )}
    </button>
  );
}
