"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Network, RotateCw, Sparkles, Table2 } from "lucide-react";
import { RELATIONSHIP_NODES, TAROT_CLUB, TarotSeat } from "@/data/lotm";
import { EASE_EDITORIAL, SPRING_SNAPPY } from "@/components/MotionPrimitives";
import { SpoilerGate } from "@/components/SpoilerGate";
import { RelationshipMap } from "@/components/lotm/RelationshipMap";
import { useSound } from "@/context/SoundContext";
import { useLanguage } from "@/context/LanguageContext";
import { useFocusTarget } from "@/lib/focusBus";
import { LOTM_TAROT_ZH } from "@/data/zh-lore";

export function TarotTable() {
  const { playFlip, playTick, playChime } = useSound();
  const { lang, t } = useLanguage();
  const [viewMode, setViewMode] = useState<"table" | "map">("table");
  const [selectedId, setSelectedId] = useState<string>("fool-seat");
  const [selectedRelId, setSelectedRelId] = useState<string>("klein");
  const [flipped, setFlipped] = useState<boolean>(false);
  const [chantActive, setChantActive] = useState<boolean>(false);

  const handleTarotFocus = useCallback((id: string) => {
    if (TAROT_CLUB.some((s) => s.id === id)) {
      setViewMode("table");
      setSelectedId(id);
      setFlipped(false);
    }
  }, []);

  const handleRelFocus = useCallback((id: string) => {
    if (RELATIONSHIP_NODES.some((n) => n.id === id)) {
      setViewMode("map");
      setSelectedRelId(id);
    }
  }, []);

  useFocusTarget("tarot", handleTarotFocus);
  useFocusTarget("relationship", handleRelFocus);

  const activeSeat: TarotSeat =
    TAROT_CLUB.find((s) => s.id === selectedId) ?? TAROT_CLUB[0];

  const headSeat = TAROT_CLUB[0];
  const footSeat = TAROT_CLUB.find((s) => s.id === "world") ?? TAROT_CLUB[5];
  const leftSeats = [
    TAROT_CLUB.find((s) => s.id === "justice"),
    TAROT_CLUB.find((s) => s.id === "sun"),
    TAROT_CLUB.find((s) => s.id === "hermit"),
    TAROT_CLUB.find((s) => s.id === "judgement"),
  ].filter((s): s is TarotSeat => Boolean(s));

  const rightSeats = [
    TAROT_CLUB.find((s) => s.id === "hanged-man"),
    TAROT_CLUB.find((s) => s.id === "magician"),
    TAROT_CLUB.find((s) => s.id === "moon"),
    TAROT_CLUB.find((s) => s.id === "star"),
  ].filter((s): s is TarotSeat => Boolean(s));

  const handleSelectSeat = (seat: TarotSeat) => {
    playTick();
    setSelectedId(seat.id);
    setFlipped(false);
  };

  const toggleFlip = () => {
    playFlip();
    setFlipped((f) => !f);
  };

  return (
    <section
      id="tarot-club"
      className="relative border-b border-line/10 bg-canvas pb-14 pt-12 sm:pb-24 sm:pt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 sm:gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {t("05 · Above the Grey Fog", "05 · 灰雾之上 · 每周一下午三点")}
            </span>
            <h2 className="mt-2 font-cinzel text-2xl font-bold tracking-wide text-ink sm:text-4xl">
              {t(
                "Tarot Club & Character Constellation",
                "塔罗会青铜长桌 & 人物关系星图"
              )}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary sm:text-base">
              {t(
                "Switch between the Monday Grey Fog gathering around the bronze table and the full-story character relationship constellation.",
                "在灰雾之上的塔罗会聚会与全书人物关系星图之间自由切换，翻转卡牌查看每一位成员的真实身份与外号。"
              )}
            </p>
          </div>

          {/* Dual View Switcher with sliding pill */}
          <div className="flex w-full items-center gap-1 rounded-xl border border-line/12 bg-stage/80 p-1 sm:inline-flex sm:w-fit">
            <button
              type="button"
              onClick={() => {
                playTick();
                setViewMode("table");
              }}
              className={`relative inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition sm:flex-none ${
                viewMode === "table" ? "text-ink" : "text-ink-muted hover:text-ink"
              }`}
            >
              {viewMode === "table" && (
                <m.span
                  layoutId="tarot-view-pill"
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 rounded-lg bg-surface shadow-sm"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-2">
                <Table2 className="h-4 w-4" />
                {t("Bronze Table", "青铜长桌")}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                playChime();
                setViewMode("map");
              }}
              className={`relative inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition sm:flex-none ${
                viewMode === "map" ? "text-ink" : "text-ink-muted hover:text-ink"
              }`}
            >
              {viewMode === "map" && (
                <m.span
                  layoutId="tarot-view-pill"
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 rounded-lg bg-surface shadow-sm"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-2">
                <Network className="h-4 w-4" />
                {t("Relationship Web", "人物关系网")}
              </span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === "map" ? (
            <m.div
              key="tarot-map"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
            >
              <RelationshipMap
                selectedNodeId={selectedRelId}
                onSelectNode={setSelectedRelId}
              />
            </m.div>
          ) : (
            <m.div
              key="tarot-table"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
              className="mt-8 grid items-center gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-12"
            >
            {/* Left: Symmetric 1+4+4+1 Bronze Long Table */}
            <div className="surface-stage relative overflow-hidden rounded-2xl p-4 sm:p-8 lg:col-span-7">
              <div className="relative z-10 flex flex-col items-center">
                {/* Head of Table: Mr. Fool */}
                <button
                  type="button"
                  onClick={() => handleSelectSeat(headSeat)}
                  className={`flex flex-col items-center rounded-xl border px-5 py-2.5 transition-all ${
                    selectedId === headSeat.id
                      ? "border-gold bg-gold/15 shadow-sm"
                      : "border-line/15 bg-surface hover:border-gold/50"
                  }`}
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                    {t("Head Seat · Ruler", "上首主位 · 灰雾之主")}
                  </span>
                  <span className="mt-0.5 font-cinzel text-sm font-bold text-ink">
                    {lang === "zh"
                      ? `${headSeat.zhCodename} (${headSeat.codename})`
                      : `${headSeat.codename} (${headSeat.zhCodename})`}
                  </span>
                </button>

                {/* Table + Symmetric 4 Left & 4 Right Chairs */}
                <div className="my-4 grid w-full max-w-xl grid-cols-[1fr_48px_1fr] items-stretch gap-2.5 sm:grid-cols-12 sm:gap-3">
                  <div className="flex flex-col justify-between gap-2.5 sm:col-span-4">
                    {leftSeats.map((seat) => {
                      const active = seat.id === selectedId;
                      return (
                        <button
                          key={seat.id}
                          type="button"
                          onClick={() => handleSelectSeat(seat)}
                          className={`rounded-xl border px-3 py-2.5 text-left transition ${
                            active
                              ? "border-gold bg-gold/15 text-ink shadow-sm"
                              : "border-line/12 bg-surface text-ink-secondary hover:border-line/25 hover:text-ink"
                          }`}
                        >
                          <div className="font-cinzel text-[13px] font-semibold leading-tight text-ink">
                            {lang === "zh" ? seat.zhCodename : seat.codename}
                          </div>
                          <div className="mt-0.5 text-xs text-ink-muted">
                            {lang === "zh" ? seat.codename : seat.zhCodename}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Central Bronze Long Table */}
                  <div className="flex items-center justify-center py-1 sm:col-span-4">
                    <div className="relative flex h-full min-h-[200px] w-full flex-col items-center justify-center rounded-lg border-2 border-gold/65 bg-gradient-to-b from-[#4B391E] via-[#312414] to-[#23190D] px-1.5 shadow-md sm:min-h-[230px] sm:px-2">
                      <div className="h-3/4 w-px bg-gradient-to-b from-transparent via-[#DFC180]/50 to-transparent" />
                      <span className="absolute font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#F2DAA0]/85 [writing-mode:vertical-rl]">
                        {t("Sefirah Table", "源堡青铜长桌")}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-2.5 sm:col-span-4">
                    {rightSeats.map((seat) => {
                      const active = seat.id === selectedId;
                      return (
                        <button
                          key={seat.id}
                          type="button"
                          onClick={() => handleSelectSeat(seat)}
                          className={`rounded-xl border px-3 py-2.5 text-right transition ${
                            active
                              ? "border-gold bg-gold/15 text-ink shadow-sm"
                              : "border-line/12 bg-surface text-ink-secondary hover:border-line/25 hover:text-ink"
                          }`}
                        >
                          <div className="font-cinzel text-[13px] font-semibold leading-tight text-ink">
                            {lang === "zh" ? seat.zhCodename : seat.codename}
                          </div>
                          <div className="mt-0.5 text-xs text-ink-muted">
                            {lang === "zh" ? seat.codename : seat.zhCodename}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Foot of Table: The World */}
                <button
                  type="button"
                  onClick={() => handleSelectSeat(footSeat)}
                  className={`flex flex-col items-center rounded-xl border px-5 py-2.5 transition-all ${
                    selectedId === footSeat.id
                      ? "border-gold bg-gold/15 shadow-sm"
                      : "border-line/15 bg-surface hover:border-gold/50"
                  }`}
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {t("Foot Seat · Blessed", "最下首 · 愚者眷者")}
                  </span>
                  <span className="mt-0.5 font-cinzel text-sm font-bold text-ink">
                    {lang === "zh"
                      ? `${footSeat.zhCodename} (${footSeat.codename})`
                      : `${footSeat.codename} (${footSeat.zhCodename})`}
                  </span>
                </button>
              </div>

              {/* Interactive Honorific Name Chant */}
              <div className="relative z-10 mt-6 border-t border-line/12 pt-5 text-center">
                <button
                  type="button"
                  onClick={() => {
                    playChime();
                    setChantActive((v) => !v);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-gold/12 px-5 py-2 text-xs font-semibold text-gold transition hover:bg-gold/20"
                >
                  <Sparkles className="h-4 w-4" />
                  {chantActive
                    ? t("Hide The Fool's Honorific Name", "收起愚者尊名")
                    : t("Recite The Fool's Honorific Name", "诵念“愚者”三段式尊名")}
                </button>

                {chantActive && (
                  <div className="mt-4 rounded-xl border border-gold/30 bg-surface px-4 py-3.5 font-cormorant text-xl italic leading-relaxed text-ink">
                    {lang === "zh" ? (
                      <>
                        “不属于这个时代的愚者；
                        <br />
                        灰雾之上的神秘主宰；
                        <br />
                        执掌好运的黄黑之王。”
                      </>
                    ) : (
                      <>
                        “The Fool that doesn’t belong to this era;
                        <br />
                        The Mysterious Ruler above the Grey Fog;
                        <br />
                        The King of Yellow and Black who wields good luck.”
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right: 3D-Flippable Collector's Tarot Card */}
            <div className="lg:col-span-5">
              {(() => {
                const seatZh = LOTM_TAROT_ZH[activeSeat.id];
                return (
                  <div className="perspective-1200">
                    <div
                      onClick={toggleFlip}
                      role="button"
                      tabIndex={0}
                      aria-label={t("Flip Tarot Card", "翻转塔罗牌")}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggleFlip();
                        }
                      }}
                      className={`preserve-3d relative grid w-full cursor-pointer transition-transform duration-700 ${
                        flipped ? "rotate-y-180" : ""
                      }`}
                    >
                      {/* FRONT: Public Persona */}
                      <div className="backface-hidden surface-plate-gold col-start-1 row-start-1 flex min-h-[340px] flex-col justify-between rounded-2xl p-6 sm:min-h-[400px] sm:p-7">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                              {t("Arcana", "塔罗代号")} ·{" "}
                              {lang === "zh" ? activeSeat.codename : activeSeat.zhCodename}
                            </span>
                            <span className="rounded-full border border-line/15 bg-stage/70 px-3 py-0.5 text-xs font-medium text-ink-secondary">
                              {lang === "zh" && seatZh ? seatZh.pathway : activeSeat.pathway}
                            </span>
                          </div>

                          <h3 className="mt-4 font-cinzel text-2xl font-bold text-ink sm:text-3xl">
                            {lang === "zh" ? activeSeat.zhCodename : activeSeat.codename}
                          </h3>

                          <div className="mt-4 rounded-xl border border-line/10 bg-stage/60 p-4">
                            <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                              {t("Grey Fog Persona", "灰雾之上人设")}
                            </div>
                            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-secondary">
                              {lang === "zh" && seatZh
                                ? seatZh.publicPersona
                                : activeSeat.publicPersona}
                            </p>
                          </div>

                          <blockquote className="mt-5 border-l-2 border-gold pl-4 font-cormorant text-xl italic text-ink">
                            “{lang === "zh" && seatZh ? seatZh.quote : activeSeat.quote}”
                          </blockquote>
                        </div>

                        <div className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-gold/45 bg-gold/12 py-2.5 text-xs font-semibold uppercase tracking-wider text-ink transition hover:bg-gold/20">
                          <RotateCw className="h-4 w-4 text-gold" />
                          {t("Tap Card · Reveal Identity", "点击翻转卡牌 · 揭晓真身")}
                        </div>
                      </div>

                      {/* BACK: True Identity */}
                      <div className="backface-hidden rotate-y-180 surface-plate-gold col-start-1 row-start-1 flex min-h-[340px] flex-col justify-between rounded-2xl p-6 sm:min-h-[400px] sm:p-7">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                              {t("Behind the Fog", "灰雾之下真身")}
                            </span>
                            <span className="text-xs font-medium text-ink-muted">
                              {lang === "zh" && seatZh ? seatZh.faction : activeSeat.faction}
                            </span>
                          </div>

                          <h3 className="mt-3 font-cinzel text-2xl font-bold text-ink">
                            {lang === "zh"
                              ? `${activeSeat.zhCodename} — 身份揭秘`
                              : `${activeSeat.codename} — Unmasked`}
                          </h3>

                          <div
                            className="mt-4"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <SpoilerGate
                              requiredLevel={activeSeat.identitySpoiler}
                              label={t("Identity Spoiler", "真实身份剧透")}
                            >
                              <div className="rounded-xl border border-gold/25 bg-stage/70 p-4 text-[15px] leading-relaxed text-ink">
                                {lang === "zh" && seatZh
                                  ? seatZh.hiddenIdentity
                                  : activeSeat.hiddenIdentity}
                              </div>
                            </SpoilerGate>
                          </div>

                          <div className="mt-4 rounded-xl border border-line/10 bg-stage/60 p-4">
                            <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                              {t("Chinese Fandom Nickname", "书友圈经典爱称")}
                            </div>
                            <p className="mt-1 font-cormorant text-xl font-semibold text-ink">
                              “{lang === "zh" && seatZh ? seatZh.cnNickname : activeSeat.cnNickname}”
                            </p>
                          </div>
                        </div>

                        <div className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-line/20 bg-stage py-2.5 text-xs font-semibold uppercase tracking-wider text-ink transition hover:border-gold/50">
                          <RotateCw className="h-4 w-4" />
                          {t("Tap Card · Return to Front", "点击翻回正面")}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
