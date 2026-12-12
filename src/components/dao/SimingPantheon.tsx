"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Sparkles } from "lucide-react";
import { ExhibitionSectionHeader } from "@/components/exhibition/ExhibitionSectionHeader";
import { EASE_EDITORIAL, Reveal } from "@/components/MotionPrimitives";
import {
  DaoPolarityGraphSvg,
  DomedSkyPantheonSvg,
  SimingTotemSvg,
  TalismanSealStamp,
} from "@/components/dao/DaoArtwork";
import { useLanguage } from "@/context/LanguageContext";
import {
  DAO_TRANSFER_CHAINS,
  SIMING_PANTHEON,
  SIMING_TIERS,
} from "@/data/dao";
import { useFocusTarget } from "@/lib/focusBus";

export function SimingPantheon() {
  const { lang, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>("jizai");
  const [viewTab, setViewTab] = useState<"dome" | "polarity">("dome");

  const handleSimingFocus = useCallback((id: string) => {
    const match = SIMING_PANTHEON.find((s) => s.id === id);
    if (match) {
      setSelectedId(match.id);
    }
  }, []);

  useFocusTarget("dao-siming", handleSimingFocus);

  const active =
    SIMING_PANTHEON.find((s) => s.id === selectedId) ?? SIMING_PANTHEON[2];

  return (
    <section
      id="siming-pantheon"
      className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ExhibitionSectionHeader
          theme="talisman"
          eyebrow={{
            en: "02A · Cosmic Hierarchy & 50 Heavenly Daos",
            zh: "02A · 司命位格与五十天道图谱",
          }}
          title={{
            en: "Baiyu Capital Simings, Umbilical Cords & Dao Polarities",
            zh: "白玉京穹顶司命、天道脐带与权柄克制链",
          }}
          description={{
            en: "Explore the four cosmic tiers above Da Nuo, trace umbilical anchors down to mortal Twisted Ones, and follow how broken Daos counter complete gods.",
            zh: "总览大司命、白玉京司命与肉身司命四阶位格；点击穹顶图腾查看每位司命的天道极性、凡间心蟠与现世投影。",
          }}
          rightSlot={
            <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-talisman/30 bg-surface px-4 py-2 text-xs font-medium text-ink-secondary">
              <span className="font-semibold text-talisman">
                {t("Greater Siming", "大司命")}
              </span>
              <span>→</span>
              <span>{t("Baiyu Siming", "白玉京司命")}</span>
              <span>→</span>
              <span className="font-semibold text-ink">
                {t("Mortal Xinpan", "凡间心蟠")}
              </span>
            </div>
          }
        />

        {/* Four Cosmic Tiers */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SIMING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className="surface-plate flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-talisman">
                  {tier.rank}
                </span>
                <h3 className="mt-1.5 font-cinzel text-lg font-bold text-ink">
                  {lang === "zh" ? tier.title.zh : tier.title.en}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {lang === "zh" ? tier.desc.zh : tier.desc.en}
                </p>
              </div>
              <div className="mt-3.5 border-t border-line/10 pt-2.5 text-xs font-medium text-ink-muted">
                {lang === "zh" ? tier.examples.zh : tier.examples.en}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Dome + Dossier Grid */}
        <Reveal delay={0.08} className="mt-8">
          <div className="surface-plate rounded-2xl p-5 sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-line/10 pb-4">
              <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
                <button
                  type="button"
                  onClick={() => setViewTab("dome")}
                  className={`shrink-0 whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    viewTab === "dome"
                      ? "border-talisman/50 bg-talisman/12 text-talisman"
                      : "border-line/12 bg-stage/60 text-ink-secondary hover:text-ink"
                  }`}
                >
                  {t("Baiyu Sky Dome & Cords", "白玉京穹顶与脐带图")}
                </button>
                <button
                  type="button"
                  onClick={() => setViewTab("polarity")}
                  className={`shrink-0 whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    viewTab === "polarity"
                      ? "border-talisman/50 bg-talisman/12 text-talisman"
                      : "border-line/12 bg-stage/60 text-ink-secondary hover:text-ink"
                  }`}
                >
                  {t("Dual-Polarity Dao Matrix", "天道两面性与克制图")}
                </button>
              </div>

              <span className="text-xs font-medium text-ink-muted">
                {t(
                  "Select any of the 12 Simings below",
                  "点击穹顶图腾或下方印章切换司命档案"
                )}
              </span>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-12">
              {/* Left visual stage + Selector */}
              <div className="min-w-0 space-y-5 lg:col-span-7">
                <div className="surface-stage-dao overflow-hidden rounded-xl p-2.5 sm:p-3">
                  {viewTab === "dome" ? (
                    <DomedSkyPantheonSvg
                      selectedId={active.id}
                      onSelect={setSelectedId}
                      lang={lang}
                    />
                  ) : (
                    <DaoPolarityGraphSvg lang={lang} />
                  )}
                </div>

                {/* Single-row snap on mobile, crisp 3/4-col grid on desktop */}
                <div className="no-scrollbar -mx-2 flex snap-x snap-mandatory gap-2 overflow-x-auto px-2 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0 md:grid-cols-4">
                  {SIMING_PANTHEON.map((item) => {
                    const selected = item.id === active.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className={`flex w-[156px] shrink-0 snap-start items-center gap-2 rounded-xl border p-2.5 text-left transition sm:w-auto ${
                          selected
                            ? "border-talisman/55 bg-talisman/12"
                            : "border-line/10 bg-surface hover:border-talisman/30"
                        }`}
                      >
                        <TalismanSealStamp char={item.sealChar} size="sm" />
                        <div className="min-w-0">
                          <div className="text-xs font-bold leading-snug text-ink">
                            {lang === "zh"
                              ? item.name.zh.split(" /")[0]
                              : item.name.en}
                          </div>
                          <div className="line-clamp-1 text-[11px] text-ink-muted">
                            {lang === "zh"
                              ? item.daoConcept.zh.split("（")[0]
                              : item.daoConcept.en.split(" (")[0]}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Siming Dossier */}
              <div className="min-w-0 lg:col-span-5">
                <AnimatePresence mode="wait">
                  <m.div
                    key={active.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                    className="surface-plate-talisman rounded-2xl p-5 sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-3 border-b border-line/12 pb-4">
                      <div className="flex items-center gap-3.5">
                        <SimingTotemSvg
                          id={active.id}
                          color={active.accentColor}
                          active
                        />
                        <div>
                          <span className="text-xs font-semibold uppercase tracking-wider text-talisman">
                            {lang === "zh"
                              ? active.tierLabel.zh
                              : active.tierLabel.en}
                          </span>
                          <h4 className="mt-0.5 font-cinzel text-xl font-bold text-ink sm:text-2xl">
                            {lang === "zh" ? active.name.zh : active.name.en}
                          </h4>
                        </div>
                      </div>
                      <TalismanSealStamp char={active.sealChar} size="md" />
                    </div>

                    <div className="mt-4 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line/10 bg-stage/60 px-4 py-3">
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                            {t("Heavenly Dao", "掌管天道")}
                          </div>
                          <div className="mt-0.5 text-sm font-bold text-ink">
                            {lang === "zh"
                              ? active.daoConcept.zh
                              : active.daoConcept.en}
                          </div>
                        </div>
                        <span className="rounded-full border border-talisman/30 bg-talisman/10 px-3 py-1 text-xs font-semibold text-talisman">
                          {lang === "zh"
                            ? active.polarity.zh
                            : active.polarity.en}
                        </span>
                      </div>

                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                          {t("Manifestation", "神明形态与意象")}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink sm:text-[15px]">
                          {lang === "zh"
                            ? active.appearance.zh
                            : active.appearance.en}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <div className="rounded-xl border border-line/10 bg-surface p-3">
                          <div className="text-[11px] font-semibold uppercase text-ink-muted">
                            {t("Mortal Xinpan", "凡间心蟠")}
                          </div>
                          <div className="mt-1 text-sm font-semibold text-ink">
                            {lang === "zh" ? active.xinpan.zh : active.xinpan.en}
                          </div>
                        </div>
                        <div className="rounded-xl border border-line/10 bg-surface p-3">
                          <div className="text-[11px] font-semibold uppercase text-ink-muted">
                            {t("Modern Projection", "现代投影")}
                          </div>
                          <div className="mt-1 text-sm font-semibold text-ink">
                            {lang === "zh"
                              ? active.modernProjection.zh
                              : active.modernProjection.en}
                          </div>
                        </div>
                      </div>

                      <div className="rounded-xl border border-talisman/25 bg-talisman/5 p-3.5">
                        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-talisman">
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>{t("Role in the Story", "主线核心影响")}</span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink">
                          {lang === "zh" ? active.impact.zh : active.impact.en}
                        </p>
                      </div>
                    </div>
                  </m.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Authority Transfer Chains — always visible */}
            <div className="mt-7 grid gap-4 border-t border-line/10 pt-6 md:grid-cols-3">
              {DAO_TRANSFER_CHAINS.map((chain) => (
                <div
                  key={chain.id}
                  className="rounded-2xl border border-talisman/25 bg-stage/60 p-4 sm:p-5"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-talisman">
                    {lang === "zh" ? chain.title.zh : chain.title.en}
                  </div>
                  <div className="mt-1.5 text-sm font-bold leading-snug text-ink">
                    {lang === "zh" ? chain.flow.zh : chain.flow.en}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {lang === "zh" ? chain.mechanism.zh : chain.mechanism.en}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
