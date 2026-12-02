"use client";

import React, { useMemo } from "react";
import { RELATIONSHIP_EDGES, RELATIONSHIP_NODES } from "@/data/lotm";
import { SpoilerGate } from "@/components/SpoilerGate";
import { useSound } from "@/context/SoundContext";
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
  const { playChime } = useSound();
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
      {/* Left: Interactive SVG Constellation Relationship Map */}
      <div className="surface-stage relative overflow-hidden rounded-2xl p-4 sm:p-6 lg:col-span-7">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#8E93A4]">
          <span>{t("KLEIN MORETTI · CONSTELLATION WEB", "克莱恩·莫雷蒂 · 人物关系星图")}</span>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-gold">
              <span className="h-0.5 w-3 bg-gold" /> {t("Ally", "盟友")}
            </span>
            <span className="flex items-center gap-1 text-red-300">
              <span className="h-0.5 w-3 bg-crimson-bright" /> {t("Nemesis", "死敌")}
            </span>
            <span className="flex items-center gap-1 text-purple-300">
              <span className="h-0.5 w-3 border-b border-dashed border-purple-300" />{" "}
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
                strokeWidth={isActive ? 2.2 : 1}
                strokeOpacity={isActive ? 0.85 : 0.2}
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

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => {
                  playChime();
                  onSelectNode(node.id);
                }}
                className="cursor-pointer"
              >
                <circle
                  r={26}
                  fill="transparent"
                />
                <circle
                  r={node.isCenter ? 24 : active ? 20 : 16}
                  fill="#090B12"
                  stroke={ringColor}
                  strokeWidth={active ? 2.4 : 1.3}
                  strokeOpacity={related ? 1 : 0.35}
                  filter={active ? "url(#nodeGlow)" : undefined}
                />
                <circle
                  r={node.isCenter ? 7 : 4.5}
                  fill={ringColor}
                  opacity={related ? 1 : 0.45}
                />
                <text
                  y={node.isCenter ? 39 : 31}
                  textAnchor="middle"
                  fill={active ? "#FFF4D1" : related ? "#E4DFD3" : "#74798D"}
                  fontSize="12"
                  fontWeight={active ? "700" : "500"}
                  fontFamily="sans-serif"
                >
                  {lang === "zh" ? node.zhName : node.name}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Mobile Quick Character Strip (for comfortable thumb selection) */}
        <div className="mt-3 border-t border-white/10 pt-3 md:hidden">
          <div className="mb-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#8E93A4]">
            {t("Tap Character Node", "快速选择角色节点")}
          </div>
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
            {RELATIONSHIP_NODES.map((node) => {
              const active = node.id === activeNode.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => {
                    playChime();
                    onSelectNode(node.id);
                  }}
                  className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                    active
                      ? node.relationToKlein === "nemesis"
                        ? "border-crimson-bright bg-crimson/25 text-red-100"
                        : node.relationToKlein === "complex"
                        ? "border-purple-400 bg-purple-950/50 text-purple-200"
                        : "border-gold bg-gold/15 text-gold-bright"
                      : "border-white/10 bg-white/[0.03] text-[#B8B4AA]"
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
      <div className="surface-plate-gold flex flex-col justify-between rounded-2xl p-4 sm:p-6 lg:col-span-5">
        {(() => {
          const nodeZh = LOTM_REL_NODES_ZH[activeNode.id];
          return (
            <>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                      activeNode.relationToKlein === "nemesis"
                        ? "border-crimson-bright/60 bg-crimson/20 text-red-200"
                        : activeNode.relationToKlein === "complex"
                        ? "border-purple-400/60 bg-purple-950/40 text-purple-200"
                        : "border-gold/50 bg-gold/15 text-gold-bright"
                    }`}
                  >
                    {lang === "zh" && nodeZh
                      ? nodeZh.relationLabel
                      : activeNode.relationLabel}
                  </span>
                  <span className="font-mono text-[10px] text-[#8E93A4]">
                    {lang === "zh" && nodeZh ? nodeZh.pathway : activeNode.pathway}
                  </span>
                </div>

                <h3 className="mt-4 font-cinzel text-2xl font-bold text-[#F7F3EA]">
                  {lang === "zh" ? activeNode.zhName : activeNode.name}
                </h3>
                <div className="mt-0.5 font-mono text-xs text-gold/80">
                  {lang === "zh"
                    ? `${activeNode.name} · ${nodeZh?.role ?? activeNode.role}`
                    : `${activeNode.zhName} · ${activeNode.role}`}
                </div>

                <div className="mt-4">
                  <SpoilerGate
                    requiredLevel={activeNode.spoilerLevel}
                    label={t(`${activeNode.name} Bond`, `${activeNode.zhName}关系剧透`)}
                  >
                    <div className="rounded-xl border border-white/10 bg-[#08090D]/80 p-4 text-sm leading-relaxed text-[#D8D3C8]">
                      {lang === "zh" && nodeZh ? nodeZh.summary : activeNode.summary}
                    </div>
                  </SpoilerGate>
                </div>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E93A4]">
                  {t(
                    `Direct Constellation Links (${connectedEdges.length})`,
                    `直接关联线 (${connectedEdges.length})`
                  )}
                </div>
                <div className="mt-2.5 space-y-1.5">
                  {connectedEdges.map((edge) => {
                    const peerId =
                      edge.from === activeNode.id ? edge.to : edge.from;
                    const peer = RELATIONSHIP_NODES.find((n) => n.id === peerId);
                    if (!peer) return null;
                    return (
                      <button
                        key={`${edge.from}-${edge.to}`}
                        type="button"
                        onClick={() => {
                          playChime();
                          onSelectNode(peer.id);
                        }}
                        className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-left text-xs transition hover:border-gold/40"
                      >
                        <span className="font-medium text-[#F4F1EA]">
                          ↔ {lang === "zh" ? peer.zhName : peer.name}
                        </span>
                        <span className="font-mono text-[10px] text-[#9AA0B4]">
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
