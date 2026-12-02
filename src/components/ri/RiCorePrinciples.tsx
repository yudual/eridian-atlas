"use client";

import React, { useState } from "react";
import { RI_CORE_PRINCIPLES } from "@/data/ri";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { RI_PRINCIPLES_ZH } from "@/data/zh-lore";

export function RiCorePrinciples() {
  const { playTick } = useSound();
  const { lang, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(RI_CORE_PRINCIPLES[0].id);

  return (
    <div className="mt-10 sm:mt-14">
      <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9E958A] sm:mb-4 sm:tracking-[0.22em]">
        {t(
          "Three Iron Laws of the Gu World (Tap to inspect)",
          "蛊世界三大生存铁律（点击展开详情）"
        )}
      </div>
      <div className="grid gap-3 sm:gap-4 md:grid-cols-3">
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
              className={`rounded-xl p-4 text-left transition-all sm:p-5 ${
                active
                  ? "surface-plate-cinnabar"
                  : "surface-plate hover:border-cinnabar/40"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-cinzel text-base font-bold text-[#F4EFE6]">
                  {lang === "zh" && zh ? zh.title : rule.title}
                </span>
                <span className="shrink-0 font-mono text-[11px] text-cinnabar">
                  {lang === "zh" ? rule.title : rule.zhTitle}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#BFB8AC]">
                {lang === "zh" && zh ? zh.summary : rule.summary}
              </p>
              {active && (
                <p className="mt-3 border-t border-cinnabar/25 pt-3 text-xs leading-relaxed text-red-100/90">
                  {lang === "zh" && zh ? zh.detail : rule.detail}
                </p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
