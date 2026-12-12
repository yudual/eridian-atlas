"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Compass, Layers, MapPin, Rotate3d, Sun } from "lucide-react";
import { ExhibitionSectionHeader } from "@/components/exhibition/ExhibitionSectionHeader";
import { EASE_EDITORIAL, Reveal } from "@/components/MotionPrimitives";
import {
  DaNuoTopologyMapSvg,
  DragonVeinClockSvg,
  TripleWorldHelixSvg,
} from "@/components/dao/DaoArtwork";
import { useLanguage } from "@/context/LanguageContext";
import {
  DANUO_REGIONS,
  FOLKLORE_ORIGINS,
  TRIPLE_WORLD_EVENTS,
  TRIPLE_WORLD_MIRRORS,
} from "@/data/dao";
import { useFocusTarget } from "@/lib/focusBus";

export function DaoWorldSection() {
  const { lang, t } = useLanguage();
  const [activeEventIdx, setActiveEventIdx] = useState(0);
  const [yawDeg, setYawDeg] = useState(28);
  const [selectedMirrorId, setSelectedMirrorId] = useState(
    TRIPLE_WORLD_MIRRORS[1].id
  );
  const [dragonVeins, setDragonVeins] = useState(11);
  const [historyFilter, setHistoryFilter] = useState<
    "all" | "first" | "second" | "third" | "outer"
  >("all");
  const [selectedRegionId, setSelectedRegionId] = useState("great-liang");

  const handleRegionFocus = useCallback((id: string) => {
    if (DANUO_REGIONS.some((r) => r.id === id)) setSelectedRegionId(id);
  }, []);

  useFocusTarget("dao-region", handleRegionFocus);

  const activeEvent =
    TRIPLE_WORLD_EVENTS[activeEventIdx] ?? TRIPLE_WORLD_EVENTS[0];

  const activeMirror =
    TRIPLE_WORLD_MIRRORS.find((m) => m.id === selectedMirrorId) ??
    TRIPLE_WORLD_MIRRORS[0];

  const activeRegion =
    DANUO_REGIONS.find((r) => r.id === selectedRegionId) ?? DANUO_REGIONS[0];

  return (
    <>
      {/* 03A · 3D Triple-World Helix + Sun Dual-Shadow Gallery */}
      <section
        id="triple-world"
        className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ExhibitionSectionHeader
            theme="talisman"
            eyebrow={{
              en: "03A · Triple-World Geometry",
              zh: "03A · 三界三维投影与聚光灯镜像台",
            }}
            title={{
              en: "One Helix, Three Shadows: Baiyu, Da Nuo & Modern Ward",
              zh: "一条三维螺旋，照出白玉京、大傩与现代城市",
            }}
            description={{
              en: "Turn the angle or scrub the helix nodes: one single curve casts a timeless ring onto Baiyu Capital and two synchronized ripples across Da Nuo and the modern city.",
              zh: "拖动视角或切换节点：同一条三维轨迹在三个正交面上分别投下白玉京无始无终的闭合环，以及大傩与现代城市同频起伏的两道波。",
            }}
          />

          <Reveal delay={0.08} className="mt-8">
            <div className="surface-plate rounded-2xl p-5 sm:p-8">
              <div className="grid items-start gap-6 lg:grid-cols-12">
                {/* 3D Helix Stage */}
                <div className="min-w-0 space-y-4 lg:col-span-7">
                  <div className="surface-stage-dao overflow-hidden rounded-xl p-2.5 sm:p-3">
                    <TripleWorldHelixSvg
                      events={TRIPLE_WORLD_EVENTS}
                      activeT={activeEvent.t}
                      yawDeg={yawDeg}
                      onSelectEvent={(ev) => {
                        const idx = TRIPLE_WORLD_EVENTS.findIndex(
                          (e) => e.id === ev.id
                        );
                        if (idx >= 0) setActiveEventIdx(idx);
                      }}
                      lang={lang}
                    />
                  </div>

                  {/* Interactive Controls */}
                  <div className="grid gap-3 rounded-xl border border-line/12 bg-stage/60 p-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5 text-xs font-semibold text-ink-secondary">
                      <span className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5">
                          <Rotate3d className="h-3.5 w-3.5 text-talisman" />
                          {t("Camera Angle", "旋转观测视角")}
                        </span>
                        <span className="font-mono text-talisman">
                          {yawDeg}°
                        </span>
                      </span>
                      <input
                        type="range"
                        min={-15}
                        max={65}
                        value={yawDeg}
                        onChange={(e) => setYawDeg(Number(e.target.value))}
                        className="accent-[#8F2D42]"
                      />
                    </label>

                    <div className="flex flex-col gap-1.5">
                      <span className="text-xs font-semibold text-ink-secondary">
                        {t("Synchronized Timeline Nodes", "三界同步事件节点")}
                      </span>
                      <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible">
                        {TRIPLE_WORLD_EVENTS.map((ev, idx) => (
                          <button
                            key={ev.id}
                            type="button"
                            onClick={() => setActiveEventIdx(idx)}
                            className={`shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                              idx === activeEventIdx
                                ? "border-talisman/55 bg-talisman/15 text-talisman"
                                : "border-line/12 bg-surface text-ink-muted hover:text-ink"
                            }`}
                          >
                            0{idx + 1}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Synchronized 3-Plane Event Inspector */}
                <div className="min-w-0 lg:col-span-5">
                  <div className="surface-plate-talisman rounded-2xl p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2 border-b border-line/12 pb-3">
                      <h3 className="font-cinzel text-lg font-bold text-ink sm:text-xl">
                        {lang === "zh"
                          ? activeEvent.label.zh
                          : activeEvent.label.en}
                      </h3>
                      <span className="shrink-0 rounded-full bg-talisman/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-talisman">
                        t = {activeEvent.t.toFixed(2)}
                      </span>
                    </div>

                    <div className="mt-4 space-y-3 text-sm leading-relaxed">
                      <div className="rounded-xl border border-gold/30 bg-gold/5 p-3.5">
                        <div className="text-xs font-semibold uppercase tracking-wider text-gold">
                          {t("Baiyu Capital · Timeless Loop", "白玉京投影 · 无时间环")}
                        </div>
                        <p className="mt-1 text-ink">
                          {lang === "zh"
                            ? activeEvent.baiyuView.zh
                            : activeEvent.baiyuView.en}
                        </p>
                      </div>

                      <div className="rounded-xl border border-talisman/30 bg-talisman/5 p-3.5">
                        <div className="text-xs font-semibold uppercase tracking-wider text-talisman">
                          {t("Da Nuo Realm · Shadow I", "大傩投影 · 血肉泥潭")}
                        </div>
                        <p className="mt-1 text-ink">
                          {lang === "zh"
                            ? activeEvent.danuoView.zh
                            : activeEvent.danuoView.en}
                        </p>
                      </div>

                      <div className="rounded-xl border border-ether/30 bg-ether/5 p-3.5">
                        <div className="text-xs font-semibold uppercase tracking-wider text-ether">
                          {t("Modern City · Shadow II", "现代城市投影 · 病房铁床")}
                        </div>
                        <p className="mt-1 text-ink">
                          {lang === "zh"
                            ? activeEvent.modernView.zh
                            : activeEvent.modernView.en}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sun Dual-Shadow Mirror Stage */}
              <div className="mt-8 border-t border-line/10 pt-6">
                <div className="mb-3.5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-talisman">
                    <Sun className="h-4 w-4" />
                    <span>
                      {t(
                        "One Light, Two Shadows: Who Reflects Whom",
                        "聚光灯双影对照（白玉京本体 ⇄ 大傩 ⇄ 现代城市）"
                      )}
                    </span>
                  </div>
                  <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                    {TRIPLE_WORLD_MIRRORS.map((mItem) => (
                      <button
                        key={mItem.id}
                        type="button"
                        onClick={() => setSelectedMirrorId(mItem.id)}
                        className={`shrink-0 whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                          mItem.id === activeMirror.id
                            ? "border-talisman/50 bg-talisman/12 text-talisman"
                            : "border-line/12 bg-surface text-ink-muted hover:text-ink"
                        }`}
                      >
                        {lang === "zh"
                          ? mItem.baiyu.zh.split("（")[0]
                          : mItem.baiyu.en.split(" (")[0]}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  className="overflow-hidden rounded-2xl bg-[#130E11] p-5 text-[#F6EFEA] sm:p-6"
                  style={{ backgroundColor: "#130E11", color: "#F6EFEA" }}
                >
                  <div className="grid items-stretch gap-4 md:grid-cols-3">
                    <div className="flex flex-col justify-center rounded-xl border border-[#DFC180]/25 bg-[radial-gradient(circle_at_top,rgba(223,193,128,0.16),transparent_70%)] p-4 text-center">
                      <div className="text-[11px] font-semibold uppercase tracking-widest text-[#DFC180]">
                        {t("Baiyu Capital · Source", "左幕光源 · 白玉京本体")}
                      </div>
                      <div className="mt-2 font-cinzel text-base font-bold text-[#FAF3EE] sm:text-lg">
                        {lang === "zh"
                          ? activeMirror.baiyu.zh
                          : activeMirror.baiyu.en}
                      </div>
                    </div>

                    <div className="flex flex-col justify-center rounded-xl border border-[#D47A88]/30 bg-white/[0.03] p-4 text-center">
                      <div className="text-[11px] font-semibold uppercase tracking-widest text-[#E89AA4]">
                        {t("Da Nuo · Folk Shadow", "中轴实体 · 大傩投影")}
                      </div>
                      <div className="mt-2 font-cinzel text-base font-bold text-[#FAF3EE] sm:text-lg">
                        {lang === "zh"
                          ? activeMirror.danuo.zh
                          : activeMirror.danuo.en}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#D8CCC8]">
                        {lang === "zh"
                          ? activeMirror.note.zh
                          : activeMirror.note.en}
                      </p>
                    </div>

                    <div className="flex flex-col justify-center rounded-xl border border-[#70B8B0]/25 bg-[radial-gradient(circle_at_top,rgba(112,184,176,0.16),transparent_70%)] p-4 text-center">
                      <div className="text-[11px] font-semibold uppercase tracking-widest text-[#8FD6CE]">
                        {t("Modern City · Clinical Shadow", "右幕投影 · 现代城市")}
                      </div>
                      <div className="mt-2 font-cinzel text-base font-bold text-[#FAF3EE] sm:text-lg">
                        {lang === "zh"
                          ? activeMirror.modern.zh
                          : activeMirror.modern.en}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 03B · Five Parallel Histories Topology & 16-Vein Time Clock */}
      <section
        id="danuo-geography"
        className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ExhibitionSectionHeader
            theme="talisman"
            eyebrow={{
              en: "03B · Five Parallel Histories & Dragon Veins",
              zh: "03B · 五重并行历史舆图与十六时辰龙脉",
            }}
            title={{
              en: "Overlaid Kingdoms & The Sky Held Up by Dragon Veins",
              zh: "大梁、大齐与天陈交叠舆图 · 断龙减时轮盘",
            }}
            description={{
              en: "Hours are not abstract measurements in Da Nuo—each severed Dragon Vein rips two hours out of every day. Filter the overlaid histories or adjust the veins below.",
              zh: "在大傩，时间不是自己流走的，是一根根被人斩断、生生撕掉的。下方可按历史层级查看各疆域，并拖动龙脉观察白昼坍缩。",
            }}
          />

          <div className="surface-plate mt-8 rounded-2xl p-5 sm:p-8">
            {/* History filter pills */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-line/10 pb-4">
              <div className="no-scrollbar flex w-full gap-1.5 overflow-x-auto pb-1 sm:w-auto sm:flex-wrap sm:overflow-visible sm:pb-0">
                {(
                  [
                    { id: "all", en: "All Layers", zh: "全部图层" },
                    { id: "first", en: "Layer I · Five States", zh: "第一重 · 五国" },
                    { id: "second", en: "Layer II · Great Qi", zh: "第二重 · 大齐" },
                    { id: "third", en: "Layer III · Tianchen", zh: "第三重 · 天陈国" },
                    { id: "outer", en: "Outer Seas", zh: "海外异域" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setHistoryFilter(tab.id)}
                    className={`shrink-0 whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                      historyFilter === tab.id
                        ? "border-talisman/45 bg-talisman/12 text-talisman"
                        : "border-line/12 bg-surface text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {lang === "zh" ? tab.zh : tab.en}
                  </button>
                ))}
              </div>
              <span className="hidden items-center gap-1.5 text-xs text-ink-muted sm:inline-flex">
                <Compass className="h-3.5 w-3.5 text-talisman" />
                {t("Select a node on the map", "点击星图节点查看民俗与主线关联")}
              </span>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-12">
              <div className="min-w-0 space-y-4 lg:col-span-7">
                <div className="surface-stage-dao overflow-hidden rounded-xl p-2.5 sm:p-3">
                  <DaNuoTopologyMapSvg
                    selectedId={activeRegion.id}
                    onSelect={setSelectedRegionId}
                    activeLayer={historyFilter}
                    lang={lang}
                  />
                </div>

                {/* Single-row horizontal strip on mobile, wrap on desktop */}
                <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                  {DANUO_REGIONS.map((reg) => (
                    <button
                      key={reg.id}
                      type="button"
                      onClick={() => setSelectedRegionId(reg.id)}
                      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-medium transition ${
                        reg.id === activeRegion.id
                          ? "border-talisman bg-talisman/15 font-semibold text-talisman"
                          : "border-line/12 bg-surface text-ink-secondary hover:text-ink"
                      }`}
                    >
                      <MapPin className="h-3 w-3" />
                      <span>{lang === "zh" ? reg.name.zh : reg.name.en}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="min-w-0 space-y-4 lg:col-span-5">
                <AnimatePresence mode="wait">
                  <m.div
                    key={activeRegion.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                    className="surface-plate-talisman rounded-2xl p-5 sm:p-6"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider text-talisman">
                      {lang === "zh"
                        ? activeRegion.layerLabel.zh
                        : activeRegion.layerLabel.en}
                    </span>
                    <h3 className="mt-1 font-cinzel text-xl font-bold text-ink sm:text-2xl">
                      {lang === "zh" ? activeRegion.name.zh : activeRegion.name.en}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {lang === "zh"
                        ? activeRegion.atmosphere.zh
                        : activeRegion.atmosphere.en}
                    </p>

                    <div className="mt-4 space-y-3 border-t border-line/10 pt-3.5 text-sm leading-relaxed">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                          {t("Ruling Powers", "盘踞势力")}
                        </span>
                        <p className="mt-0.5 text-ink-secondary">
                          {lang === "zh"
                            ? activeRegion.powers.zh
                            : activeRegion.powers.en}
                        </p>
                      </div>
                      <div className="rounded-xl border border-talisman/25 bg-talisman/5 p-3">
                        <span className="text-xs font-semibold uppercase tracking-wider text-talisman">
                          {t("Folkloric Horror", "代表民俗诡异")}
                        </span>
                        <p className="mt-0.5 text-ink">
                          {lang === "zh"
                            ? activeRegion.folkHorror.zh
                            : activeRegion.folkHorror.en}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                          {t("Li Huowang's Path", "主线交汇")}
                        </span>
                        <p className="mt-0.5 text-ink-secondary">
                          {lang === "zh"
                            ? activeRegion.liConnection.zh
                            : activeRegion.liConnection.en}
                        </p>
                      </div>
                    </div>
                  </m.div>
                </AnimatePresence>

                {/* 16-Hour Dragon Vein Interactive Widget */}
                <div className="surface-stage-dao rounded-2xl p-4">
                  <div className="mb-2 flex items-center justify-between text-xs font-semibold">
                    <span className="inline-flex items-center gap-1.5 text-talisman">
                      <Layers className="h-3.5 w-3.5" />
                      {t("Dragon Vein Time Dial", "十六时辰龙脉撑天轮盘")}
                    </span>
                    <span className="font-mono text-ink">
                      {dragonVeins}/16
                    </span>
                  </div>
                  <DragonVeinClockSvg intactCount={dragonVeins} lang={lang} />
                  <div className="mt-3 flex items-center gap-3">
                    <input
                      type="range"
                      min={1}
                      max={16}
                      value={dragonVeins}
                      onChange={(e) => setDragonVeins(Number(e.target.value))}
                      className="flex-1 accent-[#8F2D42]"
                    />
                    <div className="flex gap-1">
                      {[16, 11, 6].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setDragonVeins(preset)}
                          className={`rounded border px-2 py-0.5 font-mono text-[11px] ${
                            dragonVeins === preset
                              ? "border-talisman bg-talisman/15 text-talisman"
                              : "border-line/15 bg-surface text-ink-muted"
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03C · Six Chinese Folkloric Horror Prototypes */}
      <section
        id="folklore-origins"
        className="relative border-b border-line/10 bg-canvas pb-10 pt-9 sm:pb-20 sm:pt-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ExhibitionSectionHeader
            theme="talisman"
            eyebrow={{
              en: "03C · Folkloric Roots",
              zh: "03C · 中式民俗怪诞原型考",
            }}
            title={{
              en: "How Old Village Rites Curdle Into Nightmare",
              zh: "周礼大傩、出马香堂与红白撞煞：老民俗如何长成噩梦",
            }}
            description={{
              en: "Six cultural templates followed from classical texts and village custom to their bleak distortion under Da Nuo's sky.",
              zh: "追索六组从古籍与民间烟火里长出的意象，看它们在书中如何一步步异化为大傩最刺骨的寒意。",
            }}
          />

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FOLKLORE_ORIGINS.map((item) => (
              <div
                key={item.id}
                className="surface-plate flex flex-col justify-between rounded-2xl p-5 sm:p-6"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-talisman">
                    {lang === "zh" ? item.tag.zh : item.tag.en}
                  </span>
                  <h3 className="mt-1.5 font-cinzel text-lg font-bold text-ink sm:text-xl">
                    {lang === "zh" ? item.title.zh : item.title.en}
                  </h3>

                  <div className="mt-4 space-y-3 text-sm leading-relaxed">
                    <div className="border-l-2 border-line/25 pl-3">
                      <div className="text-xs font-semibold text-ink-muted">
                        {t("Classical & Folk Root", "典籍与民间原貌")}
                      </div>
                      <p className="mt-0.5 text-ink-secondary">
                        {lang === "zh"
                          ? item.historicalRoot.zh
                          : item.historicalRoot.en}
                      </p>
                    </div>
                    <div className="border-l-2 border-ether/45 pl-3">
                      <div className="text-xs font-semibold text-ether">
                        {t("Novel Distortion", "书中异化呈现")}
                      </div>
                      <p className="mt-0.5 text-ink">
                        {lang === "zh"
                          ? item.novelDistortion.zh
                          : item.novelDistortion.en}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-talisman/25 bg-talisman/5 p-3.5 text-sm leading-relaxed">
                  <div className="text-xs font-semibold text-talisman">
                    {t("Where the Horror Strikes", "恐惧从何处刺来")}
                  </div>
                  <p className="mt-1 text-ink">
                    {lang === "zh" ? item.horrorCore.zh : item.horrorCore.en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
