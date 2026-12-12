"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Network, RotateCw, Sparkles, Table2 } from "lucide-react";
import { RELATIONSHIP_NODES, TAROT_CLUB, TarotSeat } from "@/data/lotm";
import { ExhibitionSectionHeader } from "@/components/exhibition/ExhibitionSectionHeader";
import { EASE_EDITORIAL, SPRING_SNAPPY } from "@/components/MotionPrimitives";
import { RelationshipMap } from "@/components/lotm/RelationshipMap";
import { useLanguage } from "@/context/LanguageContext";
import { useFocusTarget } from "@/lib/focusBus";
import { LOTM_TAROT_ZH } from "@/data/zh-lore";

export function TarotTable() {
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
    setSelectedId(seat.id);
    setFlipped(false);
  };

  const toggleFlip = () => {
    setFlipped((f) => !f);
  };

  return (
    <section
      id="tarot-club"
      className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ExhibitionSectionHeader
          theme="gold"
          reveal={false}
          eyebrow={{
            en: "04 · Above the Grey Fog",
            zh: "04 · 灰雾之上 · 每周一下午三点",
          }}
          title={{
            en: "Tarot Club & Character Constellation",
            zh: "塔罗会青铜长桌 & 人物关系星图",
          }}
          description={{
            en: "Switch between the Monday Grey Fog gathering around the bronze table and the full-story character relationship constellation.",
            zh: "在灰雾之上的塔罗会聚会与全书人物关系星图之间自由切换，翻转卡牌查看每一位成员的真实身份与外号。",
          }}
          rightSlot={
            <div className="flex w-full items-center gap-1 rounded-xl border border-line/12 bg-stage/80 p-1 sm:inline-flex sm:w-fit">
              <button
                type="button"
                onClick={() => setViewMode("table")}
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
                onClick={() => setViewMode("map")}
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
          }
        />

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
            <div className="surface-stage relative min-w-0 overflow-hidden rounded-2xl p-4 sm:p-8 lg:col-span-7">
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
                    {lang === "zh" ? headSeat.zhCodename : headSeat.codename}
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
                          <div className="mt-0.5 truncate text-xs text-ink-muted">
                            {lang === "zh"
                              ? LOTM_TAROT_ZH[seat.id]?.pathway ?? seat.pathway
                              : seat.pathway}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Central Engraved Bronze Long Table */}
                  <div className="flex items-center justify-center py-1 sm:col-span-4">
                    <div className="relative flex h-full min-h-[210px] w-full flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-[#C89D54]/70 bg-gradient-to-b from-[#3E2E17] via-[#281D0F] to-[#1D150A] px-2 shadow-[inset_0_0_24px_rgba(0,0,0,0.65),0_8px_20px_-8px_rgba(0,0,0,0.45)] sm:min-h-[244px]">
                      {/* Ornate Engraved Occult Altar SVG Overlay */}
                      <svg
                        viewBox="0 0 140 240"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
                      >
                        <rect
                          x="8"
                          y="8"
                          width="124"
                          height="224"
                          rx="6"
                          fill="none"
                          stroke="#DFC180"
                          strokeOpacity="0.4"
                          strokeWidth="1"
                        />
                        <rect
                          x="14"
                          y="14"
                          width="112"
                          height="212"
                          rx="3"
                          fill="none"
                          stroke="#DFC180"
                          strokeOpacity="0.2"
                          strokeDasharray="3 3"
                          strokeWidth="0.8"
                        />
                        {/* Central Compass Astrolabe */}
                        <circle cx="70" cy="120" r="34" fill="none" stroke="#DFC180" strokeOpacity="0.32" strokeWidth="1" />
                        <circle cx="70" cy="120" r="22" fill="none" stroke="#DFC180" strokeOpacity="0.24" strokeDasharray="2 3" strokeWidth="0.9" />
                        <path
                          d="M70 76 L74 114 L106 120 L74 126 L70 164 L66 126 L34 120 L66 114 Z"
                          fill="#DFC180"
                          fillOpacity="0.12"
                          stroke="#DFC180"
                          strokeOpacity="0.45"
                          strokeWidth="0.9"
                        />
                        {/* Crimson Stars along table seats */}
                        {[42, 94, 146, 198].map((yPos) => (
                          <g key={yPos}>
                            <circle cx="18" cy={yPos} r="2.2" fill="#E86A65" opacity="0.7" />
                            <circle cx="122" cy={yPos} r="2.2" fill="#E86A65" opacity="0.7" />
                          </g>
                        ))}
                        <circle cx="70" cy="22" r="2.8" fill="#FFF4D1" opacity="0.85" />
                        <circle cx="70" cy="218" r="2.4" fill="#DFC180" opacity="0.65" />
                      </svg>
                      <span className="relative z-10 rounded-md bg-[#22180C]/85 px-1.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2DAA0]/90 [writing-mode:vertical-rl]">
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
                          <div className="mt-0.5 truncate text-xs text-ink-muted">
                            {lang === "zh"
                              ? LOTM_TAROT_ZH[seat.id]?.pathway ?? seat.pathway
                              : seat.pathway}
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
                    {lang === "zh" ? footSeat.zhCodename : footSeat.codename}
                  </span>
                </button>
              </div>

              {/* Interactive Honorific Name Chant */}
              <div className="relative z-10 mt-6 border-t border-line/12 pt-5 text-center">
                <button
                  type="button"
                  onClick={() => setChantActive((v) => !v)}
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
            <div className="min-w-0 lg:col-span-5">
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
                              {t("Major Arcana", "大阿卡纳 · 塔罗席位")}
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

                          <div className="mt-4">
                            <div className="rounded-xl border border-gold/25 bg-stage/70 p-4 text-[15px] leading-relaxed text-ink">
                              {lang === "zh" && seatZh
                                ? seatZh.hiddenIdentity
                                : activeSeat.hiddenIdentity}
                            </div>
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

        {/* Static Crawl-Friendly Tarot Club Roster Quick Index */}
        <div className="surface-plate mt-8 overflow-hidden rounded-2xl">
          <div className="border-b border-line/10 bg-stage/60 px-5 py-3.5">
            <h3 className="font-cinzel text-base font-bold text-ink sm:text-lg">
              {t(
                "Tarot Club Roster & Grey Fog Seats Quick Index",
                "塔罗会全部席位与真实身份速查表"
              )}
            </h3>
            <p className="mt-0.5 text-xs text-ink-muted">
              {t(
                "Click any member row to focus their seat on the Bronze Table above.",
                "点击任意成员行，即可在上方青铜长桌聚焦对应塔罗卡牌。"
              )}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-line/12 bg-stage/35 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  <th className="px-4 py-2.5 sm:px-5">{t("Arcana Seat", "塔罗代号")}</th>
                  <th className="px-4 py-2.5 sm:px-5">{t("Pathway", "所属途径")}</th>
                  <th className="px-4 py-2.5 sm:px-5">{t("Identity & Faction", "真实身份与阵营")}</th>
                  <th className="px-4 py-2.5 sm:px-5">{t("Fandom Nickname", "书友圈外号")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/10">
                {TAROT_CLUB.map((seat) => {
                  const sZh = LOTM_TAROT_ZH[seat.id];
                  const active = seat.id === selectedId && viewMode === "table";
                  return (
                    <tr
                      key={seat.id}
                      onClick={() => {
                        setViewMode("table");
                        handleSelectSeat(seat);
                      }}
                      className={`cursor-pointer transition hover:bg-stage/35 ${
                        active ? "bg-gold/5" : ""
                      }`}
                    >
                      <td className="px-4 py-2.5 font-cinzel font-semibold text-ink sm:px-5 whitespace-nowrap">
                        {lang === "zh" ? seat.zhCodename : seat.codename}
                      </td>
                      <td className="px-4 py-2.5 font-medium text-gold sm:px-5 whitespace-nowrap">
                        {lang === "zh" && sZh ? sZh.pathway : seat.pathway}
                      </td>
                      <td className="px-4 py-2.5 text-ink-secondary sm:px-5">
                        {lang === "zh" && sZh ? sZh.hiddenIdentity : seat.hiddenIdentity}
                        {" · "}
                        <span className="text-ink-muted">
                          {lang === "zh" && sZh ? sZh.faction : seat.faction}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-ink-secondary sm:px-5 whitespace-nowrap">
                        {lang === "zh" && sZh ? sZh.cnNickname : seat.cnNickname}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
