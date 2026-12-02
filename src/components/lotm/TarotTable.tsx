"use client";

import React, { useCallback, useState } from "react";
import { Network, RotateCw, Sparkles, Table2 } from "lucide-react";
import { RELATIONSHIP_NODES, TAROT_CLUB, TarotSeat } from "@/data/lotm";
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

  // Exact 1 (head) + 4 (left) + 4 (right) + 1 (foot: The World) visual symmetry
  const headSeat = TAROT_CLUB[0]; // The Fool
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
      className="relative bg-gradient-to-b from-[#08090D] via-[#0E1019] to-[#08090D] pb-14 sm:pb-24"
    >
      <div className="hairline-divider mb-12 sm:mb-24" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 sm:gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
              {t("05 · ABOVE THE GREY FOG", "05 · 灰雾之上 · 每周一下午三点")}
            </span>
            <h2 className="mt-2 font-cinzel text-2xl font-bold tracking-wide text-metallic-gold sm:text-4xl">
              {t(
                "Tarot Club & Character Constellation",
                "塔罗会青铜长桌 & 人物关系星图"
              )}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A3A7B8] sm:text-base">
              {t(
                "Switch between the Monday Grey Fog gathering around the bronze table and the full-story character relationship constellation.",
                "在灰雾之上的塔罗会聚会与全书人物关系星图之间自由切换，翻转卡牌查看每一位成员的真实身份与外号。"
              )}
            </p>
          </div>

          {/* Dual View Switcher */}
          <div className="flex w-full items-center gap-1 rounded-full border border-white/15 bg-[#0B0D14] p-1 sm:inline-flex sm:w-fit">
            <button
              type="button"
              onClick={() => {
                playTick();
                setViewMode("table");
              }}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2 font-mono text-[10.5px] uppercase tracking-wider transition sm:flex-none sm:px-4 sm:py-1.5 sm:text-[11px] ${
                viewMode === "table"
                  ? "bg-gold/20 text-gold-bright shadow-[inset_0_1px_0_rgba(246,221,160,0.28)]"
                  : "text-[#8E93A4] hover:text-white"
              }`}
            >
              <Table2 className="h-3.5 w-3.5" />
              {t("Bronze Table", "青铜长桌")}
            </button>
            <button
              type="button"
              onClick={() => {
                playChime();
                setViewMode("map");
              }}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2 font-mono text-[10.5px] uppercase tracking-wider transition sm:flex-none sm:px-4 sm:py-1.5 sm:text-[11px] ${
                viewMode === "map"
                  ? "bg-gold/20 text-gold-bright shadow-[inset_0_1px_0_rgba(246,221,160,0.28)]"
                  : "text-[#8E93A4] hover:text-white"
              }`}
            >
              <Network className="h-3.5 w-3.5" />
              {t("Relationship Web", "人物关系网")}
            </button>
          </div>
        </div>

        {viewMode === "map" ? (
          <RelationshipMap
            selectedNodeId={selectedRelId}
            onSelectNode={setSelectedRelId}
          />
        ) : (
          <div className="mt-8 grid items-center gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-12">
            {/* Left: Symmetric 1+4+4+1 Bronze Long Table */}
            <div className="surface-stage relative overflow-hidden rounded-2xl p-4 sm:p-8 lg:col-span-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(232,196,118,0.12),transparent_65%)]"
              />

              <div className="relative z-10 flex flex-col items-center">
                {/* Head of Table: Mr. Fool */}
                <button
                  type="button"
                  onClick={() => handleSelectSeat(headSeat)}
                  className={`flex flex-col items-center rounded-lg border px-4 py-2 transition-all sm:px-5 sm:py-2.5 ${
                    selectedId === headSeat.id
                      ? "border-gold bg-gold/15 shadow-[0_0_28px_rgba(232,196,118,0.28)]"
                      : "border-white/15 bg-[#11141E]/80 hover:border-gold/50"
                  }`}
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-gold">
                    {t("Head Seat · Ruler", "上首主位 · 灰雾之主")}
                  </span>
                  <span className="mt-0.5 font-cinzel text-xs font-bold text-white sm:text-sm">
                    {lang === "zh"
                      ? `${headSeat.zhCodename} (${headSeat.codename})`
                      : `${headSeat.codename} (${headSeat.zhCodename})`}
                  </span>
                </button>

                {/* Table + Symmetric 4 Left & 4 Right Chairs */}
                <div className="my-3.5 grid w-full max-w-xl grid-cols-[1fr_44px_1fr] items-stretch gap-2 sm:my-4 sm:grid-cols-12 sm:gap-3">
                  <div className="flex flex-col justify-between gap-2 sm:col-span-4 sm:gap-2.5">
                    {leftSeats.map((seat) => {
                      const active = seat.id === selectedId;
                      return (
                        <button
                          key={seat.id}
                          type="button"
                          onClick={() => handleSelectSeat(seat)}
                          className={`rounded-md border px-2 py-2 text-left transition sm:px-2.5 ${
                            active
                              ? "border-gold bg-gold/15 text-gold-bright shadow-[0_0_18px_rgba(232,196,118,0.2)]"
                              : "border-white/10 bg-[#10131C]/80 text-[#C8C4BA] hover:border-white/30"
                          }`}
                        >
                          <div className="font-cinzel text-[11px] font-semibold leading-tight sm:text-xs">
                            {lang === "zh" ? seat.zhCodename : seat.codename}
                          </div>
                          <div className="mt-0.5 font-mono text-[9px] text-[#8E93A4]">
                            {lang === "zh" ? seat.codename : seat.zhCodename}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Central Luminous Bronze Long Table */}
                  <div className="flex items-center justify-center py-1 sm:col-span-4">
                    <div className="relative flex h-full min-h-[190px] w-full flex-col items-center justify-center rounded-sm border-2 border-gold/65 bg-gradient-to-b from-[#3A2D18]/80 via-[#241C10]/90 to-[#18120B]/95 px-1 shadow-[0_0_40px_rgba(232,196,118,0.16)] sm:min-h-[220px] sm:px-2">
                      <div className="h-3/4 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent" />
                      <span className="absolute font-mono text-[8px] uppercase tracking-[0.22em] text-gold/75 [writing-mode:vertical-rl] sm:text-[9px] sm:tracking-[0.26em]">
                        {t("SEFIRAH CASTLE", "源堡青铜长桌")}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-2 sm:col-span-4 sm:gap-2.5">
                    {rightSeats.map((seat) => {
                      const active = seat.id === selectedId;
                      return (
                        <button
                          key={seat.id}
                          type="button"
                          onClick={() => handleSelectSeat(seat)}
                          className={`rounded-md border px-2 py-2 text-right transition sm:px-2.5 ${
                            active
                              ? "border-gold bg-gold/15 text-gold-bright shadow-[0_0_18px_rgba(232,196,118,0.2)]"
                              : "border-white/10 bg-[#10131C]/80 text-[#C8C4BA] hover:border-white/30"
                          }`}
                        >
                          <div className="font-cinzel text-[11px] font-semibold leading-tight sm:text-xs">
                            {lang === "zh" ? seat.zhCodename : seat.codename}
                          </div>
                          <div className="mt-0.5 font-mono text-[9px] text-[#8E93A4]">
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
                  className={`flex flex-col items-center rounded-lg border px-5 py-2 transition-all ${
                    selectedId === footSeat.id
                      ? "border-gold bg-gold/15 shadow-[0_0_24px_rgba(232,196,118,0.25)]"
                      : "border-white/15 bg-[#11141E]/80 hover:border-gold/50"
                  }`}
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#8E93A4]">
                    {t("Foot Seat · Blessed", "最下首 · 愚者眷者")}
                  </span>
                  <span className="mt-0.5 font-cinzel text-xs font-bold text-white">
                    {lang === "zh"
                      ? `${footSeat.zhCodename} (${footSeat.codename})`
                      : `${footSeat.codename} (${footSeat.zhCodename})`}
                  </span>
                </button>
              </div>

              {/* Interactive Honorific Name Chant */}
              <div className="relative z-10 mt-6 border-t border-white/10 pt-5 text-center">
                <button
                  type="button"
                  onClick={() => {
                    playChime();
                    setChantActive((v) => !v);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-gold/10 px-4 py-1.5 text-xs font-medium text-gold-bright transition hover:bg-gold/20"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {chantActive
                    ? t("Hide The Fool's Honorific Name", "收起愚者尊名")
                    : t("Recite The Fool's Honorific Name", "诵念“愚者”三段式尊名")}
                </button>

                {chantActive && (
                  <div className="mt-4 rounded-lg border border-gold/30 bg-[#08090D]/90 px-4 py-3 font-cormorant text-lg italic leading-relaxed text-gold-bright">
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

            {/* Right: Auto-Height 3D-Flippable Collector's Tarot Card */}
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
                      <div className="backface-hidden surface-plate-gold col-start-1 row-start-1 flex min-h-[320px] flex-col justify-between rounded-2xl p-5 sm:min-h-[390px] sm:p-7">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                              {t("ARCANA", "塔罗代号")} ·{" "}
                              {lang === "zh" ? activeSeat.codename : activeSeat.zhCodename}
                            </span>
                            <span className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[10px] text-[#B8B4AA]">
                              {lang === "zh" && seatZh ? seatZh.pathway : activeSeat.pathway}
                            </span>
                          </div>

                          <h3 className="mt-3 font-cinzel text-2xl font-bold text-[#F7F3EA] sm:mt-4 sm:text-3xl">
                            {lang === "zh" ? activeSeat.zhCodename : activeSeat.codename}
                          </h3>

                          <div className="mt-4 rounded-lg border border-white/10 bg-[#08090D]/70 p-3.5 sm:mt-5 sm:p-4">
                            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E93A4]">
                              {t("Grey Fog Persona", "灰雾之上人设")}
                            </div>
                            <p className="mt-1.5 text-[13px] leading-relaxed text-[#D8D3C8] sm:text-sm">
                              {lang === "zh" && seatZh
                                ? seatZh.publicPersona
                                : activeSeat.publicPersona}
                            </p>
                          </div>

                          <blockquote className="mt-4 border-l-2 border-gold/60 pl-3.5 font-cormorant text-lg italic text-gold-bright sm:mt-5 sm:pl-4 sm:text-xl">
                            “{lang === "zh" && seatZh ? seatZh.quote : activeSeat.quote}”
                          </blockquote>
                        </div>

                        <div className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-gold/50 bg-gold/10 py-2.5 text-[11px] font-semibold uppercase tracking-widest text-gold-bright transition hover:bg-gold/20 sm:mt-6 sm:text-xs">
                          <RotateCw className="h-3.5 w-3.5" />
                          {t("Tap Card · Reveal True Identity", "点击翻转卡牌 · 揭晓真实身份")}
                        </div>
                      </div>

                      {/* BACK: True Identity + Chinese Fandom Nickname */}
                      <div className="backface-hidden rotate-y-180 surface-plate-gold col-start-1 row-start-1 flex min-h-[320px] flex-col justify-between rounded-2xl p-5 sm:min-h-[390px] sm:p-7">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                              {t("BEHIND THE FOG", "灰雾之下真身")}
                            </span>
                            <span className="font-mono text-[10px] text-[#8E93A4]">
                              {lang === "zh" && seatZh ? seatZh.faction : activeSeat.faction}
                            </span>
                          </div>

                          <h3 className="mt-3 font-cinzel text-2xl font-bold text-gold-bright">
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
                              <div className="rounded-lg border border-gold/30 bg-[#08090D]/80 p-4 text-sm leading-relaxed text-[#E9E4D8]">
                                {lang === "zh" && seatZh
                                  ? seatZh.hiddenIdentity
                                  : activeSeat.hiddenIdentity}
                              </div>
                            </SpoilerGate>
                          </div>

                          <div className="mt-4 rounded-lg border border-white/10 bg-white/[0.03] p-3.5">
                            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E93A4]">
                              {t("Chinese Fandom Nickname", "书友圈经典爱称")}
                            </div>
                            <p className="mt-1 font-cormorant text-lg font-semibold text-white">
                              “{lang === "zh" && seatZh ? seatZh.cnNickname : activeSeat.cnNickname}”
                            </p>
                          </div>
                        </div>

                        <div className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#F4F1EA] transition hover:border-gold/50">
                          <RotateCw className="h-3.5 w-3.5" />
                          {t("Tap Card · Return to Front", "点击翻回正面")}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
