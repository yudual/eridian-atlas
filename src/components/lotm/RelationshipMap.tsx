"use client";

import React, { useMemo } from "react";
import { RELATIONSHIP_EDGES, RELATIONSHIP_NODES } from "@/data/lotm";
import { SpoilerGate } from "@/components/SpoilerGate";
import { useLanguage } from "@/context/LanguageContext";
import { LOTM_REL_EDGE_ZH, LOTM_REL_NODES_ZH } from "@/data/zh-lore";

interface RelationshipMapProps {
  selectedNodeId: string;
  onSelectNode: (id: string) => void;
}

const EDGE_COLORS = {
  ally: "#E8C476",
  nemesis: "#E85D5D",
  complex: "#B79AEF",
};

export function RelationshipMap({
  selectedNodeId,
  onSelectNode,
}: RelationshipMapProps) {
  const { lang, t } = useLanguage();

  const activeNode = useMemo(
    () =>
      RELATIONSHIP_NODES.find((n) => n.id === selectedNodeId) ??
      RELATIONSHIP_NODES[0],
    [selectedNodeId]
  );

  const connectedEdges = useMemo(
    () =>
      RELATIONSHIP_EDGES.filter(
        (e) => e.from === activeNode.id || e.to === activeNode.id
      ),
    [activeNode]
  );

  const connectedIds = useMemo(() => {
    const ids = new Set<string>([activeNode.id]);
    connectedEdges.forEach((e) => {
      ids.add(e.from);
      ids.add(e.to);
    });
    return ids;
  }, [activeNode, connectedEdges]);

  return (
    <div className="mt-8 grid items-center gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-12">
      {/* Left: Interactive Constellation Relationship Map */}
      <div className="relative overflow-hidden rounded-2xl border border-line/15 bg-[#181F2C] p-5 text-[#F5F0E8] shadow-md dark:bg-[#101219] sm:p-6 lg:col-span-7">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#C5CCDB]">
          <span className="font-semibold uppercase tracking-wider">
            {t("Klein Moretti · Constellation Web", "克莱恩·莫雷蒂 · 人物关系星图")}
          </span>
          <div className="flex items-center gap-3 font-medium">
            <span className="flex items-center gap-1.5 text-[#E8C476]">
              <span className="h-0.5 w-3 bg-[#E8C476]" /> {t("Ally", "盟友")}
            </span>
            <span className="flex items-center gap-1.5 text-[#F29B96]">
              <span className="h-0.5 w-3 bg-[#E85D5D]" /> {t("Nemesis", "死敌")}
            </span>
            <span className="flex items-center gap-1.5 text-[#CBB8F8]">
              <span className="h-0.5 w-3 border-b border-dashed border-[#B79AEF]" />{" "}
              {t("Chess", "博弈")}
            </span>
          </div>
        </div>

        <svg viewBox="0 0 640 390" className="aspect-[640/390] h-auto w-full">
          <defs>
            <filter id="nodeGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle Astrolabe Rings & Starfield */}
          <g fill="none" stroke="#DFC180" strokeOpacity="0.1" pointerEvents="none">
            <circle cx="320" cy="196" r="95" strokeDasharray="3 5" />
            <circle cx="320" cy="196" r="165" />
            <circle cx="320" cy="196" r="235" strokeDasharray="2 6" />
          </g>

          {/* Edges */}
          {RELATIONSHIP_EDGES.map((edge) => {
            const from = RELATIONSHIP_NODES.find((n) => n.id === edge.from);
            const to = RELATIONSHIP_NODES.find((n) => n.id === edge.to);
            if (!from || !to) return null;
            const isActive =
              edge.from === activeNode.id || edge.to === activeNode.id;
            return (
              <line
                key={`${edge.from}-${edge.to}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={EDGE_COLORS[edge.type]}
                strokeWidth={isActive ? 2.4 : 1.1}
                strokeOpacity={isActive ? 0.9 : 0.25}
                strokeDasharray={edge.type === "complex" ? "5 4" : undefined}
              />
            );
          })}

          {/* Nodes */}
          {RELATIONSHIP_NODES.map((node) => {
            const active = node.id === activeNode.id;
            const related = connectedIds.has(node.id);
            const ringColor =
              node.relationToKlein === "nemesis"
                ? "#E85D5D"
                : node.relationToKlein === "complex"
                ? "#B79AEF"
                : "#E8C476";
            const displayLabel = lang === "zh" ? node.zhName : node.name;
            const labelAbove = !node.isCenter && node.y < 120;
            const labelY = labelAbove ? -26 : node.isCenter ? 39 : 31;
            const pillW =
              lang === "zh"
                ? Math.max(54, displayLabel.length * 13 + 14)
                : Math.max(64, displayLabel.length * 6.8 + 16);

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => onSelectNode(node.id)}
                className="cursor-pointer"
              >
                <circle r={26} fill="transparent" />
                <circle
                  r={node.isCenter ? 24 : active ? 20 : 16}
                  fill="#101521"
                  stroke={ringColor}
                  strokeWidth={active ? 2.4 : 1.4}
                  strokeOpacity={related ? 1 : 0.45}
                  filter={active ? "url(#nodeGlow)" : undefined}
                />
                <circle
                  r={node.isCenter ? 7 : 4.5}
                  fill={ringColor}
                  opacity={related ? 1 : 0.55}
                />
                <rect
                  x={-pillW / 2}
                  y={labelY - 11.5}
                  width={pillW}
                  height={16}
                  rx="6"
                  fill="#0E131D"
                  fillOpacity="0.9"
                  stroke={active ? ringColor : "rgba(255,255,255,0.08)"}
                  strokeWidth="0.7"
                />
                <text
                  y={labelY}
                  textAnchor="middle"
                  fill={active ? "#FFF4D1" : related ? "#ECE8DF" : "#9AA3B8"}
                  fontSize="11.5"
                  fontWeight={active ? "700" : "500"}
                  fontFamily="sans-serif"
                >
                  {displayLabel}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Mobile Quick Character Strip */}
        <div className="mt-3 border-t border-white/10 pt-3 md:hidden">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#B8C0D0]">
            {t("Tap Character Node", "快速选择角色节点")}
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {RELATIONSHIP_NODES.map((node) => {
              const active = node.id === activeNode.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => onSelectNode(node.id)}
                  className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition ${
                    active
                      ? node.relationToKlein === "nemesis"
                        ? "border-[#E85D5D] bg-[#E85D5D]/25 text-[#FAD4D4]"
                        : node.relationToKlein === "complex"
                        ? "border-[#B79AEF] bg-[#B79AEF]/20 text-[#EBE2FC]"
                        : "border-[#E8C476] bg-[#E8C476]/20 text-[#FFF4D1]"
                      : "border-white/15 bg-white/5 text-[#D8D3C8]"
                  }`}
                >
                  {lang === "zh" ? node.zhName : node.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right: Character Relationship Dossier */}
      <div className="surface-plate-gold flex flex-col justify-between rounded-2xl p-5 sm:p-7 lg:col-span-5">
        {(() => {
          const nodeZh = LOTM_REL_NODES_ZH[activeNode.id];
          return (
            <>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-3 py-0.5 text-xs font-semibold uppercase tracking-wider ${
                      activeNode.relationToKlein === "nemesis"
                        ? "border-cinnabar/45 bg-cinnabar/12 text-cinnabar"
                        : activeNode.relationToKlein === "complex"
                        ? "border-purple-500/40 bg-purple-500/10 text-purple-800 dark:text-purple-200"
                        : "border-gold/45 bg-gold/12 text-gold"
                    }`}
                  >
                    {lang === "zh" && nodeZh
                      ? nodeZh.relationLabel
                      : activeNode.relationLabel}
                  </span>
                  <span className="text-xs font-medium text-ink-muted">
                    {lang === "zh" && nodeZh ? nodeZh.pathway : activeNode.pathway}
                  </span>
                </div>

                <h3 className="mt-4 font-cinzel text-2xl font-bold text-ink">
                  {lang === "zh" ? activeNode.zhName : activeNode.name}
                </h3>
                <div className="mt-1 text-xs font-medium text-gold">
                  {lang === "zh" && nodeZh ? nodeZh.role : activeNode.role}
                </div>

                <div className="mt-4">
                  <SpoilerGate
                    requiredLevel={activeNode.spoilerLevel}
                    label={t(`${activeNode.name} Bond`, `${activeNode.zhName}关系剧透`)}
                  >
                    <div className="rounded-xl border border-line/10 bg-stage/65 p-4 text-[15px] leading-relaxed text-ink-secondary">
                      {lang === "zh" && nodeZh ? nodeZh.summary : activeNode.summary}
                    </div>
                  </SpoilerGate>
                </div>
              </div>

              <div className="mt-5 border-t border-line/12 pt-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {t(
                    `Direct Constellation Links (${connectedEdges.length})`,
                    `直接关联线 (${connectedEdges.length})`
                  )}
                </div>
                <div className="mt-2.5 space-y-2">
                  {connectedEdges.map((edge) => {
                    const peerId =
                      edge.from === activeNode.id ? edge.to : edge.from;
                    const peer = RELATIONSHIP_NODES.find((n) => n.id === peerId);
                    if (!peer) return null;
                    return (
                      <button
                        key={`${edge.from}-${edge.to}`}
                        type="button"
                        onClick={() => onSelectNode(peer.id)}
                        className="flex w-full items-center justify-between rounded-xl border border-line/12 bg-stage/55 px-3.5 py-2 text-left text-sm transition hover:border-gold/45 hover:bg-stage"
                      >
                        <span className="font-medium text-ink">
                          ↔ {lang === "zh" ? peer.zhName : peer.name}
                        </span>
                        <span className="text-xs text-ink-muted">
                          {lang === "zh"
                            ? LOTM_REL_EDGE_ZH[edge.label] ?? edge.label
                            : edge.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          );
        })()}
      </div>
    </div>
  );
}
