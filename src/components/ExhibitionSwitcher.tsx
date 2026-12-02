"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Compass } from "lucide-react";
import { useSound } from "@/context/SoundContext";

interface ExhibitionSwitcherProps {
  pathname: string | null;
  isLotm: boolean;
  isRi: boolean;
  onBeforeOpen?: () => void;
}

export function ExhibitionSwitcher({
  pathname,
  isLotm,
  isRi,
  onBeforeOpen,
}: ExhibitionSwitcherProps) {
  const { playTick } = useSound();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (target && containerRef.current && !containerRef.current.contains(target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const currentTitle = isLotm
    ? "Lord of the Mysteries"
    : isRi
    ? "Reverend Insanity"
    : "Exhibition Gallery";

  const mobileTitle = isLotm ? "LOTM" : isRi ? "RI" : "Gallery";

  const currentZh = isLotm ? "诡秘之主" : isRi ? "蛊真人" : null;

  const dotColor = isRi ? "#C83E37" : isLotm ? "#E8C476" : "#E5E0D5";

  return (
    <div className="relative shrink-0" ref={containerRef}>
      {/* Trigger Pill with Live World Color Dot */}
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => {
          playTick();
          if (!open) onBeforeOpen?.();
          setOpen((prev) => !prev);
        }}
        className={`flex items-center gap-1 rounded-full border px-2 py-1 text-[10.5px] font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs ${
          open
            ? isRi
              ? "border-cinnabar/55 bg-cinnabar/10 text-white"
              : "border-gold/50 bg-gold/10 text-white"
            : "border-white/12 bg-white/[0.03] text-[#D5D1C8] hover:border-white/30 hover:text-white"
        }`}
      >
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full"
          style={{
            backgroundColor: dotColor,
            boxShadow: `0 0 8px ${dotColor}`,
          }}
        />
        <span className="sm:hidden">{mobileTitle}</span>
        <span className="hidden truncate sm:inline">
          {currentTitle}
        </span>
        {currentZh && (
          <span className="hidden font-mono text-[10px] text-[#8E93A4] md:inline">
            {currentZh}
          </span>
        )}
        <ChevronDown
          className={`h-3 w-3 shrink-0 text-[#8E93A4] transition-transform duration-200 sm:h-3.5 sm:w-3.5 ${
            open ? "rotate-180 text-gold" : ""
          }`}
        />
      </button>

      {/* Curatorial Visual Mega-Panel */}
      {open && (
        <div
          role="menu"
          className="surface-plate animate-menu-reveal fixed left-3 right-3 top-[60px] z-50 mx-auto max-h-[calc(100dvh-74px)] max-w-[540px] overflow-y-auto rounded-2xl p-3.5 shadow-[0_32px_90px_rgba(0,0,0,0.88)] backdrop-blur-3xl sm:absolute sm:left-0 sm:right-auto sm:top-auto sm:mt-2.5 sm:max-h-none sm:w-[540px] sm:overflow-visible sm:p-4"
        >
          {/* Top Header Row */}
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E93A4]">
              <Compass className="h-3.5 w-3.5 text-gold" />
              <span>Exhibition Wings · 典藏展厅</span>
            </div>
            <Link
              href="/"
              role="menuitem"
              onClick={() => {
                playTick();
                setOpen(false);
              }}
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] transition ${
                pathname === "/"
                  ? "border-gold/50 bg-gold/15 text-gold-bright"
                  : "border-white/10 bg-white/[0.03] text-[#C8C4BA] hover:border-white/30 hover:text-white"
              }`}
            >
              <span>All Exhibits Gallery</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>

          {/* 2-Column Live Exhibition Mini-Posters */}
          <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
            {/* Poster 1: Lord of the Mysteries */}
            <Link
              href="/novels/lord-of-the-mysteries"
              role="menuitem"
              onClick={() => {
                playTick();
                setOpen(false);
              }}
              className={`group relative overflow-hidden rounded-xl border p-3.5 transition ${
                isLotm
                  ? "surface-plate-gold"
                  : "border-white/10 bg-[#0B0D14]/90 hover:border-gold/50"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-widest text-gold">
                  #LOTM · Xuanhuan
                </span>
                {isLotm && (
                  <span className="rounded-full bg-gold/20 px-2 py-0.5 font-mono text-[9px] text-gold-bright">
                    Now Viewing
                  </span>
                )}
              </div>

              {/* Miniature Pillars Visual */}
              <div className="my-3 flex h-12 items-end gap-1 rounded-lg border border-white/10 bg-[#07080D] px-3 pb-2 pt-2">
                {["#F3D37A", "#9DE2EE", "#D3A6F4", "#F9D07E", "#6DB8F0", "#8B7CE8", "#E86C65"].map(
                  (c, idx) => (
                    <div
                      key={c}
                      className="flex-1 rounded-t-[2px] transition-transform duration-300 group-hover:scale-y-110"
                      style={{
                        height: `${45 + ((idx * 21) % 50)}%`,
                        backgroundColor: c,
                        opacity: 0.85,
                      }}
                    />
                  )
                )}
              </div>

              <div className="font-cinzel text-sm font-bold text-[#F7F3EA]">
                Lord of the Mysteries
              </div>
              <div className="mt-0.5 text-[11px] text-[#9AA0B4]">
                诡秘之主 · 22 Pathways &amp; Tarot
              </div>
            </Link>

            {/* Poster 2: Reverend Insanity */}
            <Link
              href="/novels/reverend-insanity"
              role="menuitem"
              onClick={() => {
                playTick();
                setOpen(false);
              }}
              className={`group relative overflow-hidden rounded-xl border p-3.5 transition ${
                isRi
                  ? "surface-plate-cinnabar"
                  : "border-white/10 bg-[#100C0B]/90 hover:border-cinnabar/60"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-widest text-cinnabar">
                  #RI · Dark Xianxia
                </span>
                {isRi && (
                  <span className="rounded-full bg-cinnabar/25 px-2 py-0.5 font-mono text-[9px] text-red-200">
                    Now Viewing
                  </span>
                )}
              </div>

              {/* Miniature Cicada & Ranks Visual */}
              <div className="my-3 flex h-12 items-center justify-between rounded-lg border border-cinnabar/20 bg-[#090807] px-3">
                <svg viewBox="0 0 40 40" className="h-8 w-8">
                  <circle
                    cx="20"
                    cy="20"
                    r="16"
                    fill="none"
                    stroke="#C83E37"
                    strokeWidth="1.1"
                    strokeDasharray="3 2"
                  />
                  <ellipse
                    cx="20"
                    cy="21"
                    rx="4"
                    ry="9"
                    fill="#291513"
                    stroke="#C83E37"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M16 17 C8 12, 8 22, 16 24 M24 17 C32 12, 32 22, 24 24"
                    fill="none"
                    stroke="#5BA890"
                    strokeWidth="1.1"
                  />
                </svg>
                <div className="flex flex-col items-end gap-0.5 font-mono text-[9px] text-[#B8B0A4]">
                  <span className="text-gold">Rank 9 · Venerables</span>
                  <span className="text-jade">5 Regions Atlas</span>
                </div>
              </div>

              <div className="font-cinzel text-sm font-bold text-[#F4EFE6]">
                Reverend Insanity
              </div>
              <div className="mt-0.5 text-[11px] text-[#A8A096]">
                蛊真人 · Gu Ranks &amp; Fang Yuan
              </div>
            </Link>
          </div>

          {/* Upcoming Exhibits Shelf */}
          <div className="mt-3 grid gap-2 border-t border-white/10 pt-3 sm:grid-cols-2">
            <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 opacity-70">
              <div className="min-w-0">
                <div className="truncate text-xs font-medium text-[#D8D3C8]">
                  Mortal’s Journey (#RMJI)
                </div>
                <div className="font-mono text-[9px] text-[#7E8498]">
                  凡人修仙传 · Classic Xianxia
                </div>
              </div>
              <span className="shrink-0 font-mono text-[9px] uppercase tracking-wider text-[#7E8498]">
                Soon
              </span>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 opacity-70">
              <div className="min-w-0">
                <div className="truncate text-xs font-medium text-[#D8D3C8]">
                  Dao of the Bizarre Immortal
                </div>
                <div className="font-mono text-[9px] text-[#7E8498]">
                  道诡异仙 · Folk Horror Xianxia
                </div>
              </div>
              <span className="shrink-0 font-mono text-[9px] uppercase tracking-wider text-[#7E8498]">
                Soon
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
