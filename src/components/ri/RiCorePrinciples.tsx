"use client";

import React, { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { RI_CORE_PRINCIPLES } from "@/data/ri";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { RI_PRINCIPLES_ZH } from "@/data/zh-lore";

function RiRuleDiagram({ id, lang }: { id: string; lang: "en" | "zh" }) {
  if (id === "gu-dao") {
    return (
      <svg viewBox="0 0 130 44" className="h-10 w-32 shrink-0">
        <circle cx="24" cy="22" r="10" fill="none" stroke="rgb(var(--rgb-jade))" strokeWidth="1.4" strokeDasharray="3 2" />
        <circle cx="24" cy="22" r="3" fill="rgb(var(--rgb-jade))" />
        <path d="M38 22 L62 22 M58 18 L63 22 L58 26" fill="none" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="1.4" />
        <ellipse cx="86" cy="22" rx="14" ry="8" fill="rgb(var(--rgb-cinnabar))" fillOpacity="0.18" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="1.5" />
        <text x="108" y="25" fill="rgb(var(--rgb-cinnabar))" fontSize="9" fontWeight="700">
          {lang === "zh" ? "真精" : "DAO"}
        </text>
      </svg>
    );
  }
  if (id === "resources") {
    return (
      <svg viewBox="0 0 130 44" className="h-10 w-32 shrink-0">
        <polygon points="36,8 56,36 16,36" fill="none" stroke="rgb(var(--rgb-gold))" strokeWidth="1.4" />
        <circle cx="36" cy="8" r="3" fill="rgb(var(--rgb-cinnabar))" />
        <circle cx="56" cy="36" r="3" fill="rgb(var(--rgb-jade))" />
        <circle cx="16" cy="36" r="3" fill="rgb(var(--rgb-gold))" />
        <text x="68" y="25" fill="rgb(var(--rgb-ink-secondary))" fontSize="10" fontWeight="700">
          {lang === "zh" ? "养 · 炼 · 用" : "FEED·REFINE·USE"}
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 130 44" className="h-10 w-32 shrink-0">
      <circle cx="32" cy="22" r="13" fill="none" stroke="rgb(var(--rgb-ink-muted))" strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1="18" y1="34" x2="48" y2="10" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="2.2" strokeLinecap="round" />
      <text x="58" y="25" fill="rgb(var(--rgb-cinnabar))" fontSize="9.5" fontWeight="700">
        {lang === "zh" ? "碎宿命" : "DEFY FATE"}
      </text>
    </svg>
  );
}

export function RiCorePrinciples() {
  const { playTick } = useSound();
  const { lang, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(RI_CORE_PRINCIPLES[0].id);

  return (
    <div className="mt-12 sm:mt-14">
      <div className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
        {t(
          "Three Iron Laws of the Gu World (Tap to inspect)",
          "蛊世界三大生存铁律（点击展开图解）"
        )}
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {RI_CORE_PRINCIPLES.map((rule) => {
          const active = rule.id === selectedId;
          const zh = RI_PRINCIPLES_ZH[rule.id];
          return (
            <button
              key={rule.id}
              type="button"
              onClick={() => {
                playTick();
                setSelectedId(rule.id);
              }}
              className={`rounded-2xl p-5 text-left transition-all sm:p-6 ${
                active
                  ? "surface-plate-cinnabar"
                  : "surface-plate hover:border-cinnabar/40"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-cinzel text-lg font-bold text-ink">
                  {lang === "zh" && zh ? zh.title : rule.title}
                </span>
                {lang === "zh" && (
                  <span className="shrink-0 text-xs font-semibold text-cinnabar">
                    {rule.title}
                  </span>
                )}
              </div>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-secondary">
                {lang === "zh" && zh ? zh.summary : rule.summary}
              </p>
              <AnimatePresence initial={false}>
                {active && (
                  <m.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 space-y-3 border-t border-cinnabar/20 pt-3.5">
                      <div className="flex items-center justify-between rounded-xl border border-cinnabar/15 bg-stage/70 px-3.5 py-2">
                        <RiRuleDiagram id={rule.id} lang={lang} />
                        <span className="text-xs font-semibold text-cinnabar">
                          {t("Law Diagram", "铁律示意")}
                        </span>
                      </div>
                      <p className="text-[14px] leading-relaxed text-ink">
                        {lang === "zh" && zh ? zh.detail : rule.detail}
                      </p>
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>
    </div>
  );
}
