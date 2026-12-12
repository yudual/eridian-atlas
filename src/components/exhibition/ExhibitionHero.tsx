"use client";

import React, { useState } from "react";
import { AmbientCanvas } from "@/components/AmbientCanvas";
import {
  AtmosphericWash,
  CountUpNumber,
} from "@/components/MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";
import { dispatchHashJump } from "@/lib/focusBus";
import {
  type BilingualText,
  type NovelThemeKey,
  getNovelThemeTokens,
} from "@/lib/exhibition";

export interface HeroStatItem {
  value: number;
  label: BilingualText;
}

export interface HeroCtaButton {
  label: BilingualText;
  targetHash: string;
  variant: "primary" | "secondary";
}

export interface HeroPinNode {
  id: string;
  label: BilingualText;
  note: BilingualText;
  left: string;
  top: string;
  seal?: BilingualText;
  isAccentPin?: boolean;
  labelPlacement?: "right" | "bottom";
}

export interface HeroPlateConfig {
  title: BilingualText;
  hint: BilingualText;
  imageSrc: string;
  imageAlt: BilingualText;
  pinStyle: "orb" | "seal";
  nodes: HeroPinNode[];
  defaultNodeId: string;
  annotationLabel?: BilingualText;
  frameClass: string;
  headerTextClass: string;
  hintTextClass: string;
  captionBgClass: string;
  gradientBottomClass: string;
  pinActiveClass: string;
  pinIdleClass: string;
  mobileActivePillClass: string;
  mobileIdlePillClass: string;
  annotationTitleClass: string;
  renderSealStamp?: (node: HeroPinNode, lang: "en" | "zh") => React.ReactNode;
}

interface ExhibitionHeroProps {
  theme: NovelThemeKey;
  eyebrow: BilingualText;
  title: BilingualText;
  pitch: BilingualText;
  quote: BilingualText;
  stats: HeroStatItem[];
  ctas: HeroCtaButton[];
  plate: HeroPlateConfig;
  ambientDensity?: number;
}

export function ExhibitionHero({
  theme,
  eyebrow,
  title,
  pitch,
  quote,
  stats,
  ctas,
  plate,
  ambientDensity = 50,
}: ExhibitionHeroProps) {
  const { lang } = useLanguage();
  const tokens = getNovelThemeTokens(theme);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    plate.defaultNodeId
  );

  const activeNode =
    plate.nodes.find((n) => n.id === selectedNodeId) ?? plate.nodes[0];

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-line/10 bg-canvas pb-9 pt-7 sm:pb-16 sm:pt-14"
    >
      <AtmosphericWash variant={theme} />
      <div className="absolute inset-0 opacity-85">
        <AmbientCanvas accent={theme} density={ambientDensity} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left: Unified Exhibition Title, Pitch, Quote, Stats & CTAs */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${tokens.badge} ${tokens.borderSoft}`}
              >
                {lang === "zh" ? eyebrow.zh : eyebrow.en}
              </div>
            </div>

            <h1 className="mt-5 font-cinzel text-3xl font-bold leading-[1.15] tracking-wide text-ink sm:text-5xl lg:text-6xl">
              {lang === "zh" ? title.zh : title.en}
            </h1>

            <div
              className={`mt-3 inline-flex max-w-full items-center gap-2 rounded-lg border bg-surface px-3 py-1 text-xs font-medium text-ink-secondary ${tokens.borderSoft}`}
            >
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${tokens.bgDot}`} />
              <span>{lang === "zh" ? pitch.zh : pitch.en}</span>
            </div>

            <p className="mt-3.5 max-w-2xl font-cormorant text-xl italic leading-relaxed text-ink-secondary sm:text-2xl">
              {lang === "zh" ? quote.zh : quote.en}
            </p>

            {/* Quick Stat Strip */}
            <div className="mt-6 grid max-w-xl grid-cols-3 gap-4 border-y border-line/12 py-4 sm:mt-7">
              {stats.map((stat, idx) => (
                <div key={idx}>
                  <div
                    className={`font-cinzel text-2xl font-bold sm:text-3xl ${tokens.text}`}
                  >
                    <CountUpNumber value={stat.value} />
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-ink-muted sm:text-[13px]">
                    {lang === "zh" ? stat.label.zh : stat.label.en}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3.5">
              {ctas.map((cta) => (
                <button
                  key={cta.targetHash}
                  type="button"
                  onClick={() => dispatchHashJump(cta.targetHash)}
                  className={
                    cta.variant === "primary"
                      ? `${tokens.btn} flex min-h-[44px] items-center justify-center rounded-xl px-4 py-2.5 text-center text-sm font-semibold sm:px-6 sm:py-3`
                      : `surface-plate flex min-h-[44px] items-center justify-center rounded-xl px-4 py-2.5 text-center text-sm font-semibold text-ink sm:px-6 sm:py-3 ${tokens.borderHover}`
                  }
                >
                  {lang === "zh" ? cta.label.zh : cta.label.en}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Interactive Illustrated Focal Plate */}
          <div className="min-w-0 lg:col-span-5">
            <div
              className={`relative w-full overflow-hidden rounded-2xl border shadow-lg ${plate.frameClass}`}
            >
              <div
                className={`flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] ${plate.headerTextClass}`}
              >
                <span>{lang === "zh" ? plate.title.zh : plate.title.en}</span>
                <span className={plate.hintTextClass}>
                  {lang === "zh" ? plate.hint.zh : plate.hint.en}
                </span>
              </div>

              <div className="relative h-52 w-full overflow-hidden sm:h-64">
                <img
                  src={plate.imageSrc}
                  alt={lang === "zh" ? plate.imageAlt.zh : plate.imageAlt.en}
                  width={1376}
                  height={768}
                  decoding="async"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${plate.gradientBottomClass}`}
                />

                {plate.nodes.map((node) => {
                  const active = node.id === activeNode?.id;
                  const nodeLabel = lang === "zh" ? node.label.zh : node.label.en;
                  const sealText = node.seal
                    ? lang === "zh"
                      ? node.seal.zh
                      : node.seal.en
                    : "";

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      style={{ left: node.left, top: node.top }}
                      aria-label={nodeLabel}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 p-2 focus:outline-none"
                    >
                      {plate.pinStyle === "seal" ? (
                        <span
                          className={`relative flex h-7 w-7 items-center justify-center rounded-md border font-serif text-xs font-bold transition ${
                            active ? plate.pinActiveClass : plate.pinIdleClass
                          }`}
                        >
                          {sealText}
                        </span>
                      ) : (
                        <>
                          <span
                            className={`relative flex h-6 w-6 items-center justify-center rounded-full border transition ${
                              active ? plate.pinActiveClass : plate.pinIdleClass
                            }`}
                          >
                            {active && (
                              <span className="absolute inset-0 animate-ping rounded-full bg-[#E8C476]/45" />
                            )}
                            <span
                              className={`h-2 w-2 rounded-full ${
                                node.isAccentPin
                                  ? "bg-[#F2877E]"
                                  : "bg-[#FFF4D1]"
                              }`}
                            />
                          </span>
                          <span
                            className={`hidden whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold backdrop-blur-sm sm:inline-block ${
                              node.labelPlacement === "right"
                                ? "absolute left-7 top-1/2 -translate-y-1/2"
                                : "mt-1"
                            } ${
                              active
                                ? "border-[#E8C476]/70 bg-[#121722]/90 text-[#F6DDA0]"
                                : "border-white/15 bg-[#121722]/70 text-[#D4D9E3]"
                            }`}
                          >
                            {nodeLabel}
                          </span>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Mobile Quick Node Pills */}
              <div className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto px-4 pt-3 sm:hidden">
                {plate.nodes.map((node) => {
                  const active = node.id === activeNode?.id;
                  const nodeLabel = lang === "zh" ? node.label.zh : node.label.en;
                  const sealText = node.seal
                    ? lang === "zh"
                      ? node.seal.zh
                      : node.seal.en
                    : "";

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-medium transition ${
                        active
                          ? plate.mobileActivePillClass
                          : plate.mobileIdlePillClass
                      }`}
                    >
                      {plate.pinStyle === "seal" && sealText
                        ? `${sealText} · ${nodeLabel}`
                        : nodeLabel}
                    </button>
                  );
                })}
              </div>

              {/* Floating Annotation Bar */}
              {activeNode && (
                <div
                  className={`m-3.5 rounded-xl border border-white/10 px-4 py-3 text-left ${plate.captionBgClass}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {plate.renderSealStamp?.(activeNode, lang)}
                      <span
                        className={`text-xs font-semibold uppercase tracking-wider ${plate.annotationTitleClass}`}
                      >
                        {lang === "zh"
                          ? activeNode.label.zh
                          : activeNode.label.en}
                      </span>
                    </div>
                    {plate.annotationLabel && (
                      <span className="text-[11px] text-[#9AA2B5]">
                        {lang === "zh"
                          ? plate.annotationLabel.zh
                          : plate.annotationLabel.en}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#E3DFD6]">
                    {lang === "zh" ? activeNode.note.zh : activeNode.note.en}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
