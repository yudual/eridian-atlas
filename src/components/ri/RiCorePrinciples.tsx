"use client";

import React, { useState } from "react";
import { RI_CORE_PRINCIPLES } from "@/data/ri";
import { useSound } from "@/context/SoundContext";

export function RiCorePrinciples() {
  const { playTick } = useSound();
  const [selectedId, setSelectedId] = useState<string>(RI_CORE_PRINCIPLES[0].id);

  return (
    <div className="mt-14">
      <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#9E958A]">
        Three Iron Laws of the Gu World (Click to inspect)
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {RI_CORE_PRINCIPLES.map((rule) => {
          const active = rule.id === selectedId;
          return (
            <button
              key={rule.id}
              type="button"
              onClick={() => {
                playTick();
                setSelectedId(rule.id);
              }}
              className={`rounded-xl p-5 text-left transition-all ${
                active
                  ? "surface-plate-cinnabar"
                  : "surface-plate hover:border-cinnabar/40"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-cinzel text-base font-bold text-[#F4EFE6]">
                  {rule.title}
                </span>
                <span className="shrink-0 font-mono text-[11px] text-cinnabar">
                  {rule.zhTitle}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#BFB8AC]">
                {rule.summary}
              </p>
              {active && (
                <p className="mt-3 border-t border-cinnabar/25 pt-3 text-xs leading-relaxed text-red-100/90">
                  {rule.detail}
                </p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
