"use client";

import React from "react";
import {
  DAO_ARTIFACTS,
  DAO_POLARITIES,
  DANUO_REGIONS,
  SIMING_PANTHEON,
  type TripleWorldEvent,
} from "@/data/dao";

export function TalismanSealStamp({
  char,
  size = "md",
  className = "",
}: {
  char: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dims =
    size === "sm"
      ? "h-6 w-6 text-[11px]"
      : size === "lg"
      ? "h-10 w-10 text-base"
      : "h-7 w-7 text-xs";

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 select-none items-center justify-center rounded-[5px] border-[1.5px] border-talisman/85 bg-talisman/12 font-serif font-bold text-talisman shadow-[inset_0_0_0_1px_rgba(143,45,66,0.2)] ${dims} ${className}`}
    >
      {char}
    </span>
  );
}

export function DaoArtifactArt({
  id,
  className = "h-44 w-44 sm:h-52 sm:w-52",
  lang = "en",
}: {
  id: string;
  className?: string;
  lang?: "en" | "zh";
}) {
  const item = DAO_ARTIFACTS.find((a) => a.id === id);
  const src = item?.imageSrc ?? "/images/art/dao-art-veil.webp";
  const alt = item
    ? lang === "zh"
      ? item.name.zh
      : item.name.en
    : "Dao artifact";

  return (
    <img
      src={src}
      alt={alt}
      width={768}
      height={768}
      loading="lazy"
      decoding="async"
      className={`${className} rounded-2xl border border-talisman/25 object-cover shadow-lg`}
    />
  );
}

export function SimingTotemSvg({
  id,
  color,
  active,
}: {
  id: string;
  color: string;
  active: boolean;
}) {
  const cls = active
    ? "scale-105 opacity-100"
    : "opacity-85 group-hover:opacity-100";

  const frame = (inner: React.ReactNode) => (
    <svg viewBox="0 0 64 64" className={`h-12 w-12 transition-transform ${cls}`}>
      <circle
        cx="32"
        cy="32"
        r="28"
        fill="#151013"
        fillOpacity="0.92"
        stroke={color}
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
      <circle
        cx="32"
        cy="32"
        r="23.5"
        fill="none"
        stroke={color}
        strokeOpacity="0.28"
        strokeWidth="0.8"
        strokeDasharray="2 2.5"
      />
      {inner}
    </svg>
  );

  switch (id) {
    case "fushengtian":
      return frame(
        <g>
          <path
            d="M15 20 L32 49 L49 20 Z"
            fill="#0A0608"
            stroke={color}
            strokeWidth="1.4"
          />
          <path
            d="M21 21 L24 27 L27 21 L30 28 L33 21 L36 28 L39 21 L42 27 L44 21"
            fill="none"
            stroke="#F4D3D8"
            strokeWidth="1.1"
          />
          <circle cx="32" cy="31" r="2.2" fill={color} />
        </g>
      );
    case "danuo":
      return frame(
        <g>
          <path
            d="M20 18 Q32 13 44 18 L46 38 Q32 50 18 38 Z"
            fill={color}
            fillOpacity="0.14"
            stroke={color}
            strokeWidth="1.3"
          />
          <circle cx="26" cy="26" r="2" fill="#FFF3D6" />
          <circle cx="38" cy="26" r="2" fill="#FFF3D6" />
          <circle cx="26" cy="33" r="1.6" fill={color} />
          <circle cx="38" cy="33" r="1.6" fill={color} />
          <path d="M26 40 H38" stroke="#FFF3D6" strokeWidth="1.2" />
        </g>
      );
    case "jizai":
      return frame(
        <g>
          <path
            d="M22 46 Q24 28 32 23 Q40 28 42 46 Z"
            fill={color}
            fillOpacity="0.18"
            stroke={color}
            strokeWidth="1.3"
          />
          <circle cx="32" cy="24" r="5" fill="none" stroke="#F8DCE0" strokeWidth="1.2" />
          <path
            d="M25 18 L22 12 M29 16 L28 10 M35 16 L36 10 M39 18 L42 12"
            stroke={color}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <rect x="30.5" y="22.5" width="3" height="3" fill={color} />
        </g>
      );
    case "sanqing":
      return frame(
        <g>
          <circle cx="32" cy="24" r="6" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.2" />
          <circle cx="24" cy="34" r="5.5" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.2" />
          <circle cx="40" cy="34" r="5.5" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.2" />
          <path d="M24 34 L32 24 L40 34 Z" fill="none" stroke="#D9F5F2" strokeWidth="0.9" strokeDasharray="1.5 1.5" />
        </g>
      );
    case "doulao":
      return frame(
        <g>
          <circle cx="32" cy="32" r="13" fill="none" stroke={color} strokeWidth="1.3" />
          <path
            d="M32 19 A6.5 6.5 0 0 1 32 32 A6.5 6.5 0 0 0 32 45 A13 13 0 0 1 32 19 Z"
            fill="#F2ECE9"
            fillOpacity="0.82"
          />
          <circle cx="32" cy="25.5" r="1.8" fill="#151013" />
          <circle cx="32" cy="38.5" r="1.8" fill="#F2ECE9" />
        </g>
      );
    case "bahui":
      return frame(
        <g>
          <path
            d="M21 29 C18 20, 30 16, 35 23 C43 18, 48 29, 41 36 C44 45, 31 48, 25 41 C17 44, 15 34, 21 29 Z"
            fill={color}
            fillOpacity="0.2"
            stroke={color}
            strokeWidth="1.3"
          />
          <circle cx="28" cy="30" r="2.1" fill="#180D0C" stroke="#F8C8C0" strokeWidth="0.9" />
          <circle cx="37" cy="32" r="2.1" fill="#180D0C" stroke="#F8C8C0" strokeWidth="0.9" />
          <path d="M27 38 Q32 35 37 38" stroke="#F8C8C0" strokeWidth="1.1" fill="none" />
        </g>
      );
    case "wusheng":
      return frame(
        <g>
          <path d="M32 18 Q25 27 32 37 Q39 27 32 18 Z" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.2" />
          <path d="M22 25 Q22 36 31 38 Q28 29 22 25 Z" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.1" />
          <path d="M42 25 Q42 36 33 38 Q36 29 42 25 Z" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.1" />
          <circle cx="32" cy="22" r="1.6" fill="#F9D5DE" />
          <path d="M20 43 Q32 48 44 43" fill="none" stroke={color} strokeWidth="1.2" />
        </g>
      );
    case "mahakala":
      return frame(
        <g>
          <circle cx="32" cy="32" r="12" fill="#0B0C10" stroke={color} strokeWidth="1.3" />
          <path d="M22 22 L42 42 M42 22 L22 42" stroke={color} strokeOpacity="0.5" strokeWidth="1" />
          <circle cx="32" cy="32" r="4" fill="none" stroke="#CBD5E1" strokeWidth="1.2" />
        </g>
      );
    case "wuzhi":
      return frame(
        <g>
          <circle cx="32" cy="28" r="7" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.3" />
          <path d="M20 44 Q32 35 44 44" fill="none" stroke={color} strokeWidth="1.3" />
          <path d="M18 32 L24 31 M46 32 L40 31 M20 22 L26 25 M44 22 L38 25" stroke={color} strokeWidth="1.1" />
          <circle cx="32" cy="26" r="1.6" fill="#FFE6C2" />
        </g>
      );
    case "jiangxiangshou":
      return frame(
        <g>
          <path d="M22 44 L24 22 L32 16 L40 22 L42 44 Z" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.3" />
          <path d="M27 28 L30 30 M37 28 L34 30" stroke="#FFE2DC" strokeWidth="1.3" />
          <path d="M26 37 H38 M28 34 V40 M32 34 V40 M36 34 V40" stroke="#FFE2DC" strokeWidth="1" />
        </g>
      );
    case "yuer":
      return frame(
        <g>
          <path d="M32 16 V48" stroke={color} strokeWidth="1.4" />
          <path d="M24 20 H40 L37 44 L32 39 L27 44 Z" fill="#100E16" stroke={color} strokeWidth="1.2" />
          <circle cx="32" cy="27" r="2.2" fill="#E6E1F2" />
        </g>
      );
    default:
      return frame(
        <g>
          <path d="M32 16 V48 M21 27 H43" stroke={color} strokeWidth="1.3" />
          <circle cx="32" cy="27" r="6" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.2" />
        </g>
      );
  }
}

const ARCH_POSITIONS: Record<string, { x: number; y: number }> = {
  fushengtian: { x: 64, y: 54 },
  danuo: { x: 310, y: 40 },
  jizai: { x: 256, y: 74 },
  sanqing: { x: 364, y: 72 },
  doulao: { x: 186, y: 90 },
  bahui: { x: 122, y: 122 },
  wusheng: { x: 432, y: 88 },
  mahakala: { x: 492, y: 118 },
  wuzhi: { x: 74, y: 156 },
  jiangxiangshou: { x: 544, y: 152 },
  yuer: { x: 310, y: 124 },
  zuoqiuyong: { x: 520, y: 218 },
};

export function DomedSkyPantheonSvg({
  selectedId,
  onSelect,
  lang,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
  lang: "en" | "zh";
}) {
  return (
    <svg
      viewBox="0 0 620 290"
      className="h-auto w-full select-none"
      role="img"
      aria-label={
        lang === "zh"
          ? "白玉京天穹司命与天道脐带交互图"
          : "Baiyu Capital Sky Dome and Umbilical Cords"
      }
    >
      <defs>
        <radialGradient id="daoSkyGlow" cx="50%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#3B272B" stopOpacity="0.65" />
          <stop offset="65%" stopColor="#161013" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#0E0A0C" stopOpacity="1" />
        </radialGradient>
        <linearGradient id="domeArchGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C89B54" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#DFC180" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#C89B54" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      <rect width="620" height="290" rx="14" fill="url(#daoSkyGlow)" />

      {/* Stars outside the Gate of Yak */}
      {[
        [104, 34],
        [152, 22],
        [218, 28],
        [404, 24],
        [462, 34],
        [528, 48],
        [564, 82],
        [44, 108],
      ].map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r={idx % 2 === 0 ? 1.4 : 0.9}
          fill="#DFC180"
          fillOpacity="0.45"
        />
      ))}

      {/* Domed Sky Arch (Baiyu Capital boundary) */}
      <path
        d="M 28 242 Q 310 18 592 242"
        fill="none"
        stroke="url(#domeArchGrad)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M 46 242 Q 310 38 574 242"
        fill="none"
        stroke="#DFC180"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {/* Mortal horizon line */}
      <line
        x1="28"
        y1="242"
        x2="592"
        y2="242"
        stroke="#B88E56"
        strokeOpacity="0.35"
        strokeWidth="1.2"
      />
      <text
        x="310"
        y="265"
        textAnchor="middle"
        className="fill-[#B8A8A0] text-[10px] tracking-[0.18em]"
      >
        {lang === "zh"
          ? "凡间下界 · 心蟠与五重并行历史（点击穹顶司命或脐带查看详情）"
          : "MORTAL PLANE · TWISTED ONES (XINPAN) & FIVE HISTORIES"}
      </text>

      {/* Umbilical cords connecting Simings to Mortal anchors */}
      {SIMING_PANTHEON.map((entry) => {
        const pos = ARCH_POSITIONS[entry.id];
        if (!pos) return null;
        const active = selectedId === entry.id;
        const targetX =
          entry.id === "fushengtian" ? 210 : pos.x;
        const targetY = entry.id === "fushengtian" ? 96 : 242;

        return (
          <g key={`cord-${entry.id}`}>
            <path
              d={`M ${pos.x} ${pos.y + 10} Q ${(pos.x + targetX) / 2 + (pos.x > 310 ? -10 : 10)} ${(pos.y + targetY) / 2} ${targetX} ${targetY}`}
              fill="none"
              stroke={entry.accentColor}
              strokeOpacity={active ? 0.94 : 0.42}
              strokeWidth={active ? 2.2 : 1.15}
              strokeDasharray={entry.id === "fushengtian" ? "3 3" : "5 4"}
              className={active ? "animate-dash-flow" : ""}
            />
            {entry.id !== "fushengtian" && (
              <circle
                cx={targetX}
                cy={242}
                r={active ? 4 : 2.5}
                fill={entry.accentColor}
                fillOpacity={0.92}
              />
            )}
          </g>
        );
      })}

      {/* Outer Horror indicator label */}
      <text
        x="64"
        y="25"
        textAnchor="middle"
        className="fill-[#D47A88] text-[9.5px] font-semibold tracking-wider"
      >
        {lang === "zh" ? "三界之外" : "OUTER REALM"}
      </text>

      {/* Siming nodes */}
      {SIMING_PANTHEON.map((entry) => {
        const pos = ARCH_POSITIONS[entry.id];
        if (!pos) return null;
        const active = selectedId === entry.id;
        const label =
          lang === "zh"
            ? entry.name.zh.split(" ")[0]
            : entry.name.en.split(" ")[0];

        return (
          <g
            key={entry.id}
            className="cursor-pointer"
            onClick={() => onSelect(entry.id)}
          >
            {active && (
              <circle
                cx={pos.x}
                cy={pos.y}
                r="22"
                fill={entry.accentColor}
                fillOpacity="0.18"
                stroke={entry.accentColor}
                strokeWidth="1.2"
              />
            )}
            <circle
              cx={pos.x}
              cy={pos.y}
              r={active ? 15 : 12.5}
              fill="#191216"
              stroke={entry.accentColor}
              strokeOpacity={active ? 1 : 0.78}
              strokeWidth={active ? 2 : 1.3}
            />
            <text
              x={pos.x}
              y={pos.y + 4}
              textAnchor="middle"
              fill="#F6EDE9"
              className="font-serif text-[11px] font-bold"
            >
              {entry.sealChar}
            </text>
            <text
              x={pos.x}
              y={pos.y + 26}
              textAnchor="middle"
              fill={active ? "#F9DDE2" : "#CFC3BE"}
              className="text-[9.5px] font-medium"
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function DaoPolarityGraphSvg({ lang }: { lang: "en" | "zh" }) {
  return (
    <div className="space-y-2.5 rounded-xl bg-[#140F12] p-4 text-[#F3EAE6]">
      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D47A88]">
        <span>
          {lang === "zh"
            ? "五十天道极性对立图谱（大衍五十，天道占四十九）"
            : "Dual-Polarity Daos (49 Heavenly Daos + 1 Human Dao)"}
        </span>
        <span className="text-[#98C9C3]">
          {lang === "zh" ? "可拆解抢夺" : "Split & Seizable"}
        </span>
      </div>

      <div className="space-y-2">
        {DAO_POLARITIES.map((pair) => (
          <div
            key={pair.id}
            className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2"
          >
            <div className="flex items-center justify-between gap-2 text-xs font-semibold">
              <span className="text-[#9CE0D8]">
                {lang === "zh" ? pair.positive.zh : pair.positive.en}
              </span>
              <span className="h-[1px] flex-1 bg-gradient-to-r from-[#70B8B0]/60 via-white/25 to-[#D47A88]/60" />
              <span className="text-[#F0AAB6]">
                {lang === "zh" ? pair.negative.zh : pair.negative.en}
              </span>
            </div>
            <p className="mt-1 text-[11.5px] leading-relaxed text-[#C2B7B4]">
              {lang === "zh" ? pair.holderNote.zh : pair.holderNote.en}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CangQiangLadderSvg({
  activeStep,
  onSelectStep,
  lang,
}: {
  activeStep: number;
  onSelectStep: (step: number) => void;
  lang: "en" | "zh";
}) {
  const steps = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <svg
      viewBox="0 0 560 225"
      className="h-auto w-full select-none"
      role="img"
      aria-label={
        lang === "zh"
          ? "袄景教苍蜣登阶十阶交互图"
          : "Ao Jing Cang-Qiang Ten-Step Ascension Diagram"
      }
    >
      <rect width="560" height="225" rx="12" fill="#130E11" />
      {/* Ba-Hui gaze aura */}
      <circle
        cx="492"
        cy="36"
        r="24"
        fill="#C84B43"
        fillOpacity={0.12 + activeStep * 0.025}
        stroke="#D47A88"
        strokeOpacity="0.6"
        strokeWidth="1.2"
      />
      <circle cx="486" cy="34" r="2.2" fill="#F8D2CE" />
      <circle cx="498" cy="36" r="2.2" fill="#F8D2CE" />
      <text
        x="492"
        y="74"
        textAnchor="middle"
        className="fill-[#E89AA4] text-[10px] font-semibold"
      >
        {lang === "zh" ? "巴虺注视" : "Ba-Hui Gaze"}
      </text>

      {/* Ten illuminated steps */}
      {steps.map((s) => {
        const x = 32 + (s - 1) * 44;
        const y = 188 - (s - 1) * 14;
        const isCurrent = s === activeStep;
        const isReached = s <= activeStep;
        const isMilestone = s === 1 || s === 3 || s === 5 || s === 10;

        return (
          <g
            key={s}
            className="cursor-pointer"
            onClick={() => onSelectStep(s)}
          >
            <line
              x1={x}
              y1={y}
              x2={x + 42}
              y2={y}
              stroke={isCurrent ? "#F7B6BE" : isReached ? "#D47A88" : "#5A474D"}
              strokeWidth={isCurrent ? 3.5 : 2.2}
            />
            {s < 10 && (
              <line
                x1={x + 42}
                y1={y}
                x2={x + 42}
                y2={y - 14}
                stroke={isReached ? "#D47A88" : "#443439"}
                strokeWidth="1.6"
              />
            )}
            <circle
              cx={x + 21}
              cy={y + 12}
              r={isMilestone ? 7.5 : 6}
              fill={isCurrent ? "#8F2D42" : isReached ? "#331920" : "#1C1417"}
              stroke={isMilestone ? "#DFC180" : "#D47A88"}
              strokeOpacity={isReached ? 0.95 : 0.4}
              strokeWidth="1.1"
            />
            <text
              x={x + 21}
              y={y + 15.5}
              textAnchor="middle"
              className="fill-[#F5EAE6] font-mono text-[9px] font-bold"
            >
              {s}
            </text>
          </g>
        );
      })}

      {/* Climber figure standing on active step */}
      {(() => {
        const cx = 32 + (activeStep - 1) * 44 + 21;
        const cy = 188 - (activeStep - 1) * 14;
        return (
          <g>
            <circle
              cx={cx}
              cy={cy - 24}
              r="5"
              fill="none"
              stroke="#FFE3B8"
              strokeWidth="1.8"
            />
            <line
              x1={cx}
              y1={cy - 19}
              x2={cx}
              y2={cy - 7}
              stroke="#FFE3B8"
              strokeWidth="1.8"
            />
            <line
              x1={cx}
              y1={cy - 15}
              x2={cx + 7}
              y2={cy - 11}
              stroke="#FFE3B8"
              strokeWidth="1.5"
            />
            <line
              x1={cx}
              y1={cy - 7}
              x2={cx - 4}
              y2={cy}
              stroke="#FFE3B8"
              strokeWidth="1.5"
            />
            <line
              x1={cx}
              y1={cy - 7}
              x2={cx + 4}
              y2={cy}
              stroke="#FFE3B8"
              strokeWidth="1.5"
            />
          </g>
        );
      })()}

      <text
        x="22"
        y="26"
        className="fill-[#DFC180] text-[10.5px] font-semibold"
      >
        {lang === "zh"
          ? "点击阶梯：第 3 阶大长老 · 第 5 阶火旺极限 · 第 10 阶传说成圣"
          : "Tap steps: 3rd Grand Elder · 5th Li's Limit · 10th Mythic Sainthood"}
      </text>
    </svg>
  );
}

export function TripleWorldHelixSvg({
  events,
  activeT,
  yawDeg,
  onSelectEvent,
  lang,
}: {
  events: TripleWorldEvent[];
  activeT: number;
  yawDeg: number;
  onSelectEvent: (ev: TripleWorldEvent) => void;
  lang: "en" | "zh";
}) {
  // Isometric 3D -> 2D projection helper with adjustable yaw
  const yaw = (yawDeg * Math.PI) / 180;
  const pitch = 0.48;
  const project = (x: number, y: number, z: number) => {
    // x: time axis [-1..1], y: depth [-1..1], z: vertical [-1..1]
    const rx = x * Math.cos(yaw) - y * Math.sin(yaw);
    const ry = x * Math.sin(yaw) + y * Math.cos(yaw);
    const sx = Number((285 + rx * 112).toFixed(1));
    const sy = Number((172 - z * 72 + ry * Math.sin(pitch) * 62).toFixed(1));
    return [sx, sy] as const;
  };

  const samples = 72;
  const turns = 3.2;
  const helixPts: string[] = [];
  const xyRingPts: string[] = [];
  const xzModernPts: string[] = [];
  const yzDanuoPts: string[] = [];

  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const theta = t * Math.PI * 2 * turns;
    const x = -0.82 + t * 1.64; // linear time axis
    const y = 0.44 * Math.cos(theta);
    const z = 0.44 * Math.sin(theta);

    const [hx, hy] = project(x, y, z);
    helixPts.push(`${i === 0 ? "M" : "L"}${hx.toFixed(1)},${hy.toFixed(1)}`);

    // Projection 1: Back YZ-like plane (x = -1.05): timeless circle = Baiyu Capital
    const [bx, by] = project(-1.05, y, z);
    xyRingPts.push(`${i === 0 ? "M" : "L"}${bx.toFixed(1)},${by.toFixed(1)}`);

    // Projection 2: Side wall (y = 0.95): sine wave = Da Nuo World
    const [dx, dy] = project(x, 0.95, z);
    yzDanuoPts.push(`${i === 0 ? "M" : "L"}${dx.toFixed(1)},${dy.toFixed(1)}`);

    // Projection 3: Floor plane (z = -0.95): sine wave = Modern World
    const [mx, my] = project(x, y, -0.95);
    xzModernPts.push(`${i === 0 ? "M" : "L"}${mx.toFixed(1)},${my.toFixed(1)}`);
  }

  const activeTheta = activeT * Math.PI * 2 * turns;
  const ax = -0.82 + activeT * 1.64;
  const ay = 0.44 * Math.cos(activeTheta);
  const az = 0.44 * Math.sin(activeTheta);
  const [ahx, ahy] = project(ax, ay, az);
  const [abx, aby] = project(-1.05, ay, az);
  const [adx, ady] = project(ax, 0.95, az);
  const [amx, amy] = project(ax, ay, -0.95);

  // Cube corners for axis frame
  const c000 = project(-1.05, -0.95, -0.95);
  const c100 = project(1.05, -0.95, -0.95);
  const c010 = project(-1.05, 0.95, -0.95);
  const c110 = project(1.05, 0.95, -0.95);
  const c001 = project(-1.05, -0.95, 0.95);
  const c011 = project(-1.05, 0.95, 0.95);
  const c111 = project(1.05, 0.95, 0.95);

  return (
    <svg
      viewBox="0 0 580 325"
      className="h-auto w-full select-none"
      role="img"
      aria-label={
        lang === "zh"
          ? "白玉京、大傩与现代世界三维螺旋正交投影图"
          : "3D Helix & Orthogonal Projections of Baiyu, Da Nuo & Modern Worlds"
      }
    >
      <rect width="580" height="325" rx="14" fill="#120E11" />

      {/* Orthogonal projection walls */}
      <polygon
        points={`${c000[0]},${c000[1]} ${c010[0]},${c010[1]} ${c011[0]},${c011[1]} ${c001[0]},${c001[1]}`}
        fill="#DFC180"
        fillOpacity="0.04"
        stroke="#DFC180"
        strokeOpacity="0.22"
        strokeDasharray="3 3"
      />
      <polygon
        points={`${c010[0]},${c010[1]} ${c110[0]},${c110[1]} ${c111[0]},${c111[1]} ${c011[0]},${c011[1]}`}
        fill="#D47A88"
        fillOpacity="0.04"
        stroke="#D47A88"
        strokeOpacity="0.22"
        strokeDasharray="3 3"
      />
      <polygon
        points={`${c000[0]},${c000[1]} ${c100[0]},${c100[1]} ${c110[0]},${c110[1]} ${c010[0]},${c010[1]}`}
        fill="#70B8B0"
        fillOpacity="0.04"
        stroke="#70B8B0"
        strokeOpacity="0.22"
        strokeDasharray="3 3"
      />

      {/* Projected shadows */}
      <path d={xyRingPts.join(" ")} fill="none" stroke="#DFC180" strokeOpacity="0.72" strokeWidth="1.6" />
      <path d={yzDanuoPts.join(" ")} fill="none" stroke="#D47A88" strokeOpacity="0.72" strokeWidth="1.5" />
      <path d={xzModernPts.join(" ")} fill="none" stroke="#70B8B0" strokeOpacity="0.72" strokeWidth="1.5" />

      {/* Dashed projection rays from active 3D point to all 3 planes */}
      <line x1={ahx} y1={ahy} x2={abx} y2={aby} stroke="#DFC180" strokeOpacity="0.5" strokeDasharray="3 3" />
      <line x1={ahx} y1={ahy} x2={adx} y2={ady} stroke="#D47A88" strokeOpacity="0.5" strokeDasharray="3 3" />
      <line x1={ahx} y1={ahy} x2={amx} y2={amy} stroke="#70B8B0" strokeOpacity="0.5" strokeDasharray="3 3" />

      {/* Central 3D Helix Body */}
      <path d={helixPts.join(" ")} fill="none" stroke="#8EB8FF" strokeWidth="2.6" strokeOpacity="0.9" />

      {/* Event markers on the helix */}
      {events.map((ev) => {
        const th = ev.t * Math.PI * 2 * turns;
        const [ex, ey] = project(
          -0.82 + ev.t * 1.64,
          0.44 * Math.cos(th),
          0.44 * Math.sin(th)
        );
        const near = Math.abs(ev.t - activeT) < 0.04;
        return (
          <g
            key={ev.id}
            className="cursor-pointer"
            onClick={() => onSelectEvent(ev)}
          >
            <circle
              cx={ex}
              cy={ey}
              r={near ? 6.5 : 4.5}
              fill={near ? "#F6C2CC" : "#283650"}
              stroke="#DCEBFF"
              strokeWidth="1.3"
            />
          </g>
        );
      })}

      {/* Synchronized active beads */}
      <circle cx={ahx} cy={ahy} r="5.5" fill="#FFFFFF" stroke="#8EB8FF" strokeWidth="2" />
      <circle cx={abx} cy={aby} r="4.2" fill="#DFC180" />
      <circle cx={adx} cy={ady} r="4.2" fill="#D47A88" />
      <circle cx={amx} cy={amy} r="4.2" fill="#70B8B0" />

      {/* Safe Corner Legend Badges (never collide with 3D curves at any yaw) */}
      <g>
        <rect x="14" y="10" width="204" height="22" rx="6" fill="#1C1518" fillOpacity="0.92" stroke="#DFC180" strokeOpacity="0.35" />
        <circle cx="26" cy="21" r="3.5" fill="#DFC180" />
        <text x="35" y="24.5" className="fill-[#DFC180] text-[10px] font-semibold">
          {lang === "zh" ? "白玉京（无往无前闭合环）" : "Baiyu Capital (Timeless Loop)"}
        </text>

        <rect x="380" y="10" width="186" height="22" rx="6" fill="#1C1518" fillOpacity="0.92" stroke="#D47A88" strokeOpacity="0.35" />
        <circle cx="392" cy="21" r="3.5" fill="#D47A88" />
        <text x="401" y="24.5" className="fill-[#F0AAB6] text-[10px] font-semibold">
          {lang === "zh" ? "大傩世界（侧面正弦波）" : "Da Nuo (Side Wave)"}
        </text>

        <rect x="125" y="294" width="330" height="22" rx="6" fill="#1C1518" fillOpacity="0.92" stroke="#70B8B0" strokeOpacity="0.35" />
        <circle cx="139" cy="305" r="3.5" fill="#70B8B0" />
        <text x="149" y="308.5" className="fill-[#8FD6CE] text-[10px] font-semibold">
          {lang === "zh" ? "现代投影世界（底面波 · 同源不同相）" : "Modern Ward Projection (Floor Wave · Same Source)"}
        </text>
      </g>
    </svg>
  );
}

export function DragonVeinClockSvg({
  intactCount,
  lang,
}: {
  intactCount: number;
  lang: "en" | "zh";
}) {
  const pillars = Array.from({ length: 16 }, (_, i) => i);
  const hoursLeft = intactCount * 2;
  const tiltDeg = Math.max(0, (16 - intactCount) * 0.95);

  return (
    <svg
      viewBox="0 0 360 210"
      className="h-auto w-full select-none"
      role="img"
      aria-label={
        lang === "zh"
          ? "十六时辰龙脉撑天轮盘"
          : "16-Dragon-Vein Sky Support Dial"
      }
    >
      <rect width="360" height="210" rx="12" fill="#130E11" />

      {/* Ground horizon */}
      <line x1="26" y1="176" x2="334" y2="176" stroke="#8F6E42" strokeOpacity="0.45" strokeWidth="1.4" />

      {/* Sky Canopy tilting as dragon veins break */}
      <g transform={`rotate(${tiltDeg} 180 54)`}>
        <ellipse
          cx="180"
          cy="54"
          rx="124"
          ry="24"
          fill="#DFC180"
          fillOpacity="0.12"
          stroke="#DFC180"
          strokeOpacity="0.68"
          strokeWidth="1.5"
        />
        <ellipse
          cx="180"
          cy="54"
          rx="54"
          ry="10"
          fill="#130E11"
          stroke="#DFC180"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
      </g>

      {/* 16 Dragon Vein Light Pillars */}
      {pillars.map((idx) => {
        const angle = (idx / 16) * Math.PI * 2;
        const px = Number((180 + Math.cos(angle) * 108).toFixed(1));
        const pyTop = Number((54 + Math.sin(angle) * 18).toFixed(1));
        const alive = idx < intactCount;

        return (
          <line
            key={idx}
            x1={px}
            y1={pyTop}
            x2={px}
            y2={176}
            stroke={alive ? "#DFC180" : "#3E2F34"}
            strokeOpacity={alive ? 0.68 : 0.3}
            strokeWidth={alive ? 3.4 : 1.4}
            strokeDasharray={alive ? undefined : "3 4"}
          />
        );
      })}

      {/* Readout */}
      <text x="180" y="198" textAnchor="middle" className="fill-[#F0DCE0] text-[11px] font-semibold">
        {lang === "zh"
          ? `存续龙脉 ${intactCount} / 16 条 · 单日仅余 ${hoursLeft} 小时`
          : `${intactCount} / 16 Veins Intact · ${hoursLeft} Hours Per Day`}
      </text>
    </svg>
  );
}

export function DaNuoTopologyMapSvg({
  selectedId,
  onSelect,
  activeLayer,
  lang,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
  activeLayer: "all" | "first" | "second" | "third" | "outer";
  lang: "en" | "zh";
}) {
  return (
    <svg
      viewBox="0 0 560 330"
      className="h-auto w-full select-none"
      role="img"
      aria-label={
        lang === "zh"
          ? "大傩五重并行历史示意拓扑图"
          : "Da Nuo Five Parallel Histories Topological Map"
      }
    >
      <rect width="560" height="330" rx="14" fill="#130E11" />

      {/* Subtle sea & steppe contours */}
      <path
        d="M 420 180 Q 465 215 440 285 L 545 285 L 545 145 Q 480 140 420 180 Z"
        fill="#223642"
        fillOpacity="0.45"
        stroke="#4689A8"
        strokeOpacity="0.25"
      />
      <ellipse
        cx="265"
        cy="155"
        rx="170"
        ry="112"
        fill="#24191D"
        fillOpacity="0.58"
        stroke="#B88B72"
        strokeOpacity="0.24"
      />

      {/* Overlapping Parallel History Rings (Qi & Tianchen) */}
      <ellipse
        cx="286"
        cy="148"
        rx="145"
        ry="88"
        fill="none"
        stroke="#6990C2"
        strokeOpacity={activeLayer === "second" ? 0.8 : 0.25}
        strokeWidth="1.4"
        strokeDasharray="5 4"
      />
      <ellipse
        cx="392"
        cy="176"
        rx="82"
        ry="58"
        fill="none"
        stroke="#4F9A7B"
        strokeOpacity={activeLayer === "third" ? 0.8 : 0.25}
        strokeWidth="1.4"
        strokeDasharray="3 4"
      />

      {/* Region Nodes */}
      {DANUO_REGIONS.map((reg) => {
        const x = (reg.mapX / 100) * 520 + 20;
        const y = (reg.mapY / 100) * 290 + 18;
        const active = selectedId === reg.id;
        const dimmed =
          activeLayer !== "all" && reg.historyLayer !== activeLayer;

        // Offset Great Qi badge slightly so it doesn't sit directly on top of Shangjing dot
        const dx = reg.id === "great-qi" ? 30 : 0;
        const dy = reg.id === "great-qi" ? -16 : 0;

        return (
          <g
            key={reg.id}
            className="cursor-pointer"
            opacity={dimmed ? 0.28 : 1}
            onClick={() => onSelect(reg.id)}
          >
            {active && (
              <circle
                cx={x + dx}
                cy={y + dy}
                r="17"
                fill={reg.color}
                fillOpacity="0.24"
                stroke={reg.color}
                strokeWidth="1.2"
              />
            )}
            <circle
              cx={x + dx}
              cy={y + dy}
              r={active ? 8.5 : 6.5}
              fill={reg.color}
              stroke="#120E11"
              strokeWidth="1.5"
            />
            <text
              x={x + dx}
              y={y + dy + 20}
              textAnchor="middle"
              className="fill-[#EFE5E1] text-[10px] font-semibold"
            >
              {lang === "zh" ? reg.name.zh.split("（")[0] : reg.name.en.split(" (")[0]}
            </text>
          </g>
        );
      })}

      {/* Topological disclaimer */}
      <text x="16" y="314" className="fill-[#A59894] text-[9.5px]">
        {lang === "zh"
          ? "注：原著未给出精确经纬坐标，本图为依官方相对拓扑绘制的示意星舆图（大梁上京叠建于大齐幽都之上）。"
          : "Schematic topology (no official lat/long map exists in canon; Great Liang's Shangjing overlays Great Qi's Youdu)."}
      </text>
    </svg>
  );
}
