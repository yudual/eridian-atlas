"use client";

import React, { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { RI_CORE_PRINCIPLES } from "@/data/ri";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { RI_PRINCIPLES_ZH } from "@/data/zh-lore";

const RI_RULE_FORMULAS: Record<string, { en: string; zh: string }> = {
  "gu-dao": { en: "Gu = Living Dao", zh: "蛊 = 大道碎片" },
  resources: { en: "Nurture · Refine · Use", zh: "养 · 炼 · 用" },
  fate: { en: "Otherworldly Demon ✕ Fate", zh: "天外之魔 ✕ 宿命蛊" },
};

export function RiCorePrinciples() {
  const { lang, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="mt-12 sm:mt-14">
      <div className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
        {t(
          "Three Iron Laws of the Gu World (Tap for details)",
          "蛊世界三大生存铁律（点击展开详情）"
        )}
      </div>
      <div className="grid items-start gap-4 md:grid-cols-3">
        {RI_CORE_PRINCIPLES.map((rule) => {
          const active = rule.id === selectedId;
          const zh = RI_PRINCIPLES_ZH[rule.id];
          const formula = RI_RULE_FORMULAS[rule.id];
          return (
            <button
              key={rule.id}
              type="button"
              onClick={() => setSelectedId(active ? null : rule.id)}
              className={`rounded-2xl p-5 text-left transition-all sm:p-6 ${
                active
                  ? "surface-plate-cinnabar"
                  : "surface-plate hover:border-cinnabar/40"
              }`}
            >
              {formula && (
                <span className="inline-flex rounded-lg border border-cinnabar/30 bg-cinnabar/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-cinnabar">
                  {lang === "zh" ? formula.zh : formula.en}
                </span>
              )}
              <div className="mt-3 font-cinzel text-lg font-bold text-ink">
                {lang === "zh" && zh ? zh.title : rule.title}
              </div>
              <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-ink-secondary">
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
                    <div className="mt-3.5 border-t border-cinnabar/20 pt-3">
                      <p className="text-[13.5px] leading-relaxed text-ink">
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
