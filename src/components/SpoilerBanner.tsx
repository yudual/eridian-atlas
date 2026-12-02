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
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition active:scale-95 ${
        showAllSpoilers
          ? isRi
            ? "border-cinnabar/45 bg-cinnabar/12 text-cinnabar"
            : "border-gold/45 bg-gold/12 text-gold"
          : "border-emerald-600/30 bg-emerald-600/10 text-emerald-800 hover:border-emerald-600/50 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300"
      }`}
    >
      {showAllSpoilers ? (
        <>
          <Eye className="h-3.5 w-3.5 shrink-0" />
          <span>
            {t(
              "Spoilers Visible · Click to Shield",
              "剧透已全显 · 点击重新遮罩"
            )}
          </span>
        </>
      ) : (
        <>
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
          <span>
            {t(
              "Spoiler Shield On · Click to Reveal All",
              "防剧透已开启 · 一键全部显示"
            )}
          </span>
        </>
      )}
    </button>
  );
}
