"use client";

import React, { useEffect, useState } from "react";
import { m } from "motion/react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { SpoilerLevel, useSpoiler } from "@/context/SpoilerContext";
import { useLanguage } from "@/context/LanguageContext";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";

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

  useEffect(() => {
    setLocalReveal(false);
  }, [level]);

  const globallyUnlocked = isRevealed(requiredLevel);
  const unlocked = globallyUnlocked || localReveal;
  const isRi = theme === "ri";

  if (unlocked) {
    if (!globallyUnlocked && localReveal) {
      if (inline) {
        return (
          <m.span
            initial={{ opacity: 0, filter: "blur(5px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className={`inline-flex flex-wrap items-center gap-1.5 ${className}`}
          >
            <span>{children}</span>
            <button
              type="button"
              onClick={() => setLocalReveal(false)}
              title="Re-hide this spoiler"
              className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs font-medium transition ${
                isRi
                  ? "border-cinnabar/35 bg-cinnabar/10 text-cinnabar hover:border-cinnabar"
                  : "border-gold/35 bg-gold/10 text-gold hover:border-gold"
              }`}
            >
              <EyeOff className="h-3 w-3" />
              {t("Hide", "隐藏")}
            </button>
          </m.span>
        );
      }

      return (
        <m.div
          initial={{ opacity: 0, filter: "blur(6px)", y: 4 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
          className={`relative ${className}`}
        >
          <div className="mb-2 flex justify-end">
            <button
              type="button"
              onClick={() => setLocalReveal(false)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                isRi
                  ? "border-cinnabar/40 bg-cinnabar/12 text-cinnabar hover:border-cinnabar"
                  : "border-gold/40 bg-gold/12 text-gold hover:border-gold"
              }`}
            >
              <EyeOff className="h-3.5 w-3.5" />
              {t("Re-hide", "重新遮罩")}
            </button>
          </div>
          {children}
        </m.div>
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
        className={`group inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-lg border px-2.5 py-1 text-left text-xs font-medium transition active:scale-95 ${
          isRi
            ? "border-cinnabar/30 bg-cinnabar/8 text-cinnabar hover:border-cinnabar"
            : "border-gold/30 bg-gold/8 text-gold hover:border-gold"
        } ${className}`}
      >
        <Lock className={`h-3.5 w-3.5 shrink-0 ${isRi ? "text-cinnabar" : "text-gold"}`} />
        <span className="select-none text-ink-muted opacity-70 blur-[3px] transition group-hover:blur-[1.5px]">
          {t("Redacted Lore", "剧透内容已遮罩")}
        </span>
        <span className="text-xs font-semibold">[{badgeText}]</span>
      </button>
    );
  }

  return (
    <div
      className={`relative flex min-h-[112px] items-center justify-center overflow-hidden rounded-xl border p-4 ${
        isRi
          ? "border-cinnabar/25 bg-stage/85"
          : "border-line/12 bg-stage/85"
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none select-none opacity-20 blur-[6px] filter"
      >
        {children}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-surface/85 px-4 py-3 text-center backdrop-blur-[2px]">
        <div
          className={`flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${
            isRi ? "text-cinnabar" : "text-gold"
          }`}
        >
          <Lock className="h-3.5 w-3.5 shrink-0" />
          <span>{badgeText}</span>
        </div>
        <button
          type="button"
          onClick={() => setLocalReveal(true)}
          className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-4 py-1 text-xs font-semibold transition active:scale-95 ${
            isRi
              ? "border-cinnabar/45 bg-cinnabar/12 text-cinnabar hover:border-cinnabar hover:bg-cinnabar/20"
              : "border-gold/45 bg-gold/12 text-ink hover:border-gold hover:bg-gold/20"
          }`}
        >
          <Eye className="h-3.5 w-3.5" />
          {t("Reveal Entry", "点击揭晓")}
        </button>
      </div>
    </div>
  );
}
