"use client";

import React, { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { RI_CORE_PRINCIPLES } from "@/data/ri";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { RI_PRINCIPLES_ZH } from "@/data/zh-lore";

export function RiCorePrinciples() {
  const { playTick } = useSound();
  const { lang, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(RI_CORE_PRINCIPLES[0].id);

  return (
    <div className="mt-12 sm:mt-14">
      <div className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
        {t(
          "Three Iron Laws of the Gu World (Tap to inspect)",
          "蛊世界三大生存铁律（点击展开详情）"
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
                <span className="shrink-0 text-xs font-semibold text-cinnabar">
                  {lang === "zh" ? rule.title : rule.zhTitle}
                </span>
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
                    <p className="mt-3.5 border-t border-cinnabar/25 pt-3.5 text-[14px] leading-relaxed text-ink">
                      {lang === "zh" && zh ? zh.detail : rule.detail}
                    </p>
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
