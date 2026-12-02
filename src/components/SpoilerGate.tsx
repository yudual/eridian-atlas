"use client";

import React, { useEffect, useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { SpoilerLevel, useSpoiler } from "@/context/SpoilerContext";
import { useLanguage } from "@/context/LanguageContext";

interface SpoilerGateProps {
  requiredLevel: SpoilerLevel;
  label?: string;
  children: React.ReactNode;
  inline?: boolean;
  theme?: "lotm" | "ri";
  className?: string;
}

const DEFAULT_LABELS: Record<SpoilerLevel, { en: string; zh: string }> = {
  safe: { en: "Vol. 1 Safe", zh: "第一卷无剧透" },
  mid: { en: "Mid-Story Spoiler", zh: "中后期剧透" },
  full: { en: "Endgame Lore Spoiler", zh: "终局核心剧透" },
};

export function SpoilerGate({
  requiredLevel,
  label,
  children,
  inline = false,
  theme = "lotm",
  className = "",
}: SpoilerGateProps) {
  const { level, isRevealed } = useSpoiler();
  const { t } = useLanguage();
  const [localReveal, setLocalReveal] = useState(false);

  // Reset local override if user changes global Spoiler Shield
  useEffect(() => {
    setLocalReveal(false);
  }, [level]);

  const globallyUnlocked = isRevealed(requiredLevel);
  const unlocked = globallyUnlocked || localReveal;
  const isRi = theme === "ri";

  if (unlocked) {
    // If unlocked only via manual click, allow user to re-hide cleanly
    if (!globallyUnlocked && localReveal) {
      if (inline) {
        return (
          <span className={`inline-flex items-center gap-1.5 ${className}`}>
            <span>{children}</span>
            <button
              type="button"
              onClick={() => setLocalReveal(false)}
              title="Re-hide this spoiler"
              className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[10px] transition ${
                isRi
                  ? "border-cinnabar/35 bg-cinnabar/10 text-red-200 hover:border-cinnabar"
                  : "border-gold/30 bg-gold/10 text-gold-bright hover:border-gold"
              }`}
            >
              <EyeOff className="h-2.5 w-2.5" />
              {t("Hide", "隐藏")}
            </button>
          </span>
        );
      }

      return (
        <div className={`relative ${className}`}>
          <div className="mb-1.5 flex justify-end">
            <button
              type="button"
              onClick={() => setLocalReveal(false)}
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider transition ${
                isRi
                  ? "border-cinnabar/40 bg-cinnabar/15 text-red-200 hover:border-cinnabar"
                  : "border-gold/35 bg-gold/10 text-gold-bright hover:border-gold"
              }`}
            >
              <EyeOff className="h-3 w-3" />
              {t("Re-hide", "重新遮罩")}
            </button>
          </div>
          {children}
        </div>
      );
    }

    return <span className={className}>{children}</span>;
  }

  const badgeText =
    label ?? t(DEFAULT_LABELS[requiredLevel].en, DEFAULT_LABELS[requiredLevel].zh);

  if (inline) {
    return (
      <button
        type="button"
        onClick={() => setLocalReveal(true)}
        title={t("Click to reveal this spoiler", "点击查看剧透内容")}
        className={`group inline-flex max-w-full flex-wrap items-center gap-1.5 rounded border px-2 py-1 text-left font-mono text-xs transition ${
          isRi
            ? "border-cinnabar/30 bg-[#170F0E]/90 text-red-200/85 hover:border-cinnabar hover:text-red-100"
            : "border-gold/25 bg-[#121521]/90 text-gold/80 hover:border-gold/60 hover:text-gold"
        } ${className}`}
      >
        <Lock className={`h-3 w-3 shrink-0 ${isRi ? "text-cinnabar" : "text-gold/70"}`} />
        <span className="select-none opacity-60 blur-[3px] transition group-hover:blur-[1.5px]">
          {t("Redacted Lore", "剧透内容已遮罩")}
        </span>
        <span
          className={`text-[10px] uppercase tracking-wider ${
            isRi ? "text-red-200" : "text-gold/90"
          }`}
        >
          [{badgeText}]
        </span>
      </button>
    );
  }

  return (
    <div
      className={`relative flex min-h-[104px] items-center justify-center overflow-hidden rounded-lg border p-3.5 ${
        isRi
          ? "border-cinnabar/25 bg-[#120D0C]/90"
          : "border-white/10 bg-[#0D0F17]/90"
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none select-none opacity-20 blur-[6px] filter"
      >
        {children}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-b from-[#08090D]/75 via-[#0D0F16]/88 to-[#08090D]/80 px-3 py-2 text-center backdrop-blur-[2px]">
        <div
          className={`flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] sm:text-[11px] ${
            isRi ? "text-[#F2877E]" : "text-gold"
          }`}
        >
          <Lock className="h-3.5 w-3.5 shrink-0" />
          <span>{badgeText}</span>
        </div>
        <button
          type="button"
          onClick={() => setLocalReveal(true)}
          className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-medium transition active:scale-95 ${
            isRi
              ? "border-cinnabar/50 bg-cinnabar/15 text-red-100 hover:border-cinnabar hover:bg-cinnabar/25"
              : "border-gold/40 bg-gold/10 text-gold-bright hover:border-gold hover:bg-gold/20"
          }`}
        >
          <Eye className="h-3.5 w-3.5" />
          {t("Reveal Entry", "点击揭晓")}
        </button>
      </div>
    </div>
  );
}
