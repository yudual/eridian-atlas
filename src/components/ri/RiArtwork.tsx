"use client";

import React from "react";
import { FIVE_REGIONS } from "@/data/ri";

export function CinnabarSealStamp({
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
      className={`inline-flex shrink-0 select-none items-center justify-center rounded-[5px] border-[1.5px] border-cinnabar/85 bg-cinnabar/10 font-serif font-bold text-cinnabar shadow-[inset_0_0_0_1px_rgba(174,47,41,0.18)] ${dims} ${className}`}
    >
      {char}
    </span>
  );
}

export function IconicGuArt({
  id,
  className = "h-44 w-44 sm:h-52 sm:w-52",
  lang = "en",
}: {
  id: string;
  className?: string;
  lang?: "en" | "zh";
}) {
  const srcMap: Record<string, string> = {
    cicada: "/images/art/gu-cicada.webp",
    "fixed-immortal-travel": "/images/art/gu-fixed-travel.webp",
    perseverance: "/images/art/gu-perseverance.webp",
    "sovereign-fetus": "/images/art/gu-sovereign.webp",
    "fate-gu": "/images/art/gu-fate.webp",
  };
  return (
    <img
      src={srcMap[id] ?? srcMap.cicada}
      alt={lang === "zh" ? "传世仙蛊" : id}
      width={768}
      height={768}
      loading="lazy"
      decoding="async"
      className={`${className} rounded-2xl object-cover`}
    />
  );
}

export function VenerableSealSvg({
  id,
  color,
  active,
}: {
  id: string;
  color: string;
  active: boolean;
}) {
  const cls = active ? "scale-105 opacity-100" : "opacity-85 group-hover:opacity-100";

  const frame = (inner: React.ReactNode) => (
    <svg viewBox="0 0 64 64" className={`h-12 w-12 transition-transform ${cls}`}>
      <circle cx="32" cy="32" r="28" fill="#171412" fillOpacity="0.88" stroke={color} strokeOpacity="0.65" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="24" fill="none" stroke={color} strokeOpacity="0.3" strokeWidth="0.8" strokeDasharray="2 2.5" />
      {inner}
    </svg>
  );

  switch (id) {
    case "primordial-origin":
      return frame(
        <g>
          <path d="M18 45 L22 23 L32 14 L42 23 L46 45 Z" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.4" />
          <path d="M25 45 V31 Q32 25 39 31 V45" fill="none" stroke={color} strokeWidth="1.3" />
          <circle cx="32" cy="21" r="2.2" fill="#FFF4D1" />
        </g>
      );
    case "star-constellation":
      return frame(
        <g>
          <rect x="16" y="16" width="32" height="32" rx="3" fill="none" stroke={color} strokeOpacity="0.65" strokeWidth="1.2" />
          <path d="M26 16 V48 M38 16 V48 M16 26 H48 M16 38 H48" stroke={color} strokeOpacity="0.38" strokeWidth="0.8" />
          <circle cx="26" cy="26" r="3" fill={color} />
          <circle cx="38" cy="38" r="3" fill="none" stroke="#FFF4D1" strokeWidth="1.6" />
          <circle cx="38" cy="26" r="2" fill="#FFF4D1" />
        </g>
      );
    case "limitless":
      return frame(
        <g>
          <polygon points="32,12 50,32 32,52 14,32" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="1.4" />
          <polygon points="32,19 43,32 32,45 21,32" fill="none" stroke={color} strokeWidth="1.1" />
          <circle cx="32" cy="32" r="3.5" fill="#FFF4D1" />
        </g>
      );
    case "reckless-savage":
      return frame(
        <g>
          <path d="M17 47 L23 23 L32 30 L41 23 L47 47" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M15 19 Q21 12 27 21 M49 19 Q43 12 37 21" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="32" cy="40" r="3.8" fill={color} />
        </g>
      );
    case "red-lotus":
      return frame(
        <g>
          <path d="M32 14 C39 24, 42 35, 32 47 C22 35, 25 24, 32 14 Z" fill={color} fillOpacity="0.36" stroke={color} strokeWidth="1.4" />
          <path d="M18 33 C24 27, 30 35, 32 47 C22 45, 16 39, 18 33 Z" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.2" />
          <path d="M46 33 C40 27, 34 35, 32 47 C42 45, 48 39, 46 33 Z" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.2" />
          <circle cx="32" cy="34" r="2.2" fill="#FFF4D1" />
        </g>
      );
    case "genesis-lotus":
      return frame(
        <g>
          <line x1="32" y1="50" x2="32" y2="21" stroke={color} strokeWidth="1.8" />
          <path d="M32 37 Q21 31 17 21 M32 33 Q43 27 47 19" fill="none" stroke={color} strokeWidth="1.4" />
          <circle cx="32" cy="19" r="5.5" fill={color} fillOpacity="0.28" stroke={color} strokeWidth="1.3" />
          <circle cx="17" cy="21" r="3" fill={color} />
          <circle cx="47" cy="19" r="3" fill={color} />
        </g>
      );
    case "thieving-heaven":
      return frame(
        <g>
          <polygon points="32,12 49,24 43,49 21,49 15,24" fill="none" stroke={color} strokeWidth="1.4" />
          <path d="M19 42 L45 20" stroke={color} strokeWidth="1.8" strokeDasharray="3 2" />
          <circle cx="32" cy="31" r="5.5" fill={color} fillOpacity="0.25" stroke="#FFF4D1" strokeWidth="1.2" />
        </g>
      );
    case "giant-sun":
      return frame(
        <g>
          <circle cx="32" cy="32" r="10.5" fill={color} fillOpacity="0.28" stroke={color} strokeWidth="1.6" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={32 + Math.cos(rad) * 14}
                y1={32 + Math.sin(rad) * 14}
                x2={32 + Math.cos(rad) * 21}
                y2={32 + Math.sin(rad) * 21}
                stroke={color}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            );
          })}
        </g>
      );
    case "spectral-soul":
      return frame(
        <g>
          <path d="M32 13 C41 24, 44 35, 37 46 C34 49, 30 49, 27 46 C20 35, 23 24, 32 13 Z" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="1.4" />
          <circle cx="28" cy="32" r="2" fill="#FFF4D1" />
          <circle cx="36" cy="32" r="2" fill="#FFF4D1" />
          <path d="M27 39 H37" stroke={color} strokeWidth="1.4" />
        </g>
      );
    default:
      return frame(
        <g>
          <path d="M14 45 L26 25 L35 36 L43 27 L50 45 Z" fill={color} fillOpacity="0.24" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="32" cy="18" r="4.5" fill="none" stroke="#FFF4D1" strokeWidth="1.4" />
        </g>
      );
  }
}

export function FiveRegionsMapSvg({
  activeRegionId,
  onSelectRegion,
  lang,
}: {
  activeRegionId: string;
  onSelectRegion: (id: string) => void;
  lang: "en" | "zh";
}) {
  const regionShapes: Record<
    string,
    {
      d: string;
      lx: number;
      ly: number;
      detail: React.ReactNode;
      landmark: { x: number; y: number; zh: string; en: string };
    }
  > = {
    "two-heavens": {
      d: "M34 34 C120 14, 360 14, 446 34 C452 50, 446 68, 434 76 C332 60, 148 60, 46 76 C34 68, 28 50, 34 34 Z",
      lx: 240,
      ly: 46,
      landmark: { x: 132, y: 44, zh: "白昼·黑夜古天", en: "Immemorial Skies" },
      detail: (
        <g opacity="0.78">
          <path d="M240 20 V68" stroke="rgb(var(--rgb-ink-muted))" strokeDasharray="3 3" strokeWidth="1" />
          <circle cx="74" cy="46" r="7" fill="#F5F0E8" fillOpacity="0.82" />
          <circle cx="406" cy="46" r="7" fill="#181513" stroke="#9B9285" strokeWidth="1.2" />
          {["#C83E37", "#D9925B", "#E3B85A", "#7C9B6E", "#5BA890", "#6898C4", "#9A74C8"].map(
            (hex, i) => (
              <polygon
                key={hex}
                points={`${170 + i * 22},71 ${175 + i * 22},66 ${180 + i * 22},72`}
                fill={hex}
                opacity="0.85"
              />
            )
          )}
        </g>
      ),
    },
    northern: {
      d: "M138 88 C184 74, 296 74, 342 88 C356 108, 352 134, 336 144 C272 152, 208 152, 144 144 C128 134, 124 108, 138 88 Z",
      lx: 240,
      ly: 112,
      landmark: { x: 298, y: 100, zh: "疯魔窟", en: "Crazed Cave" },
      detail: (
        <g stroke="#E3B85A" strokeWidth="1.1" opacity="0.7" fill="none">
          <path d="M156 126 Q188 116 218 126 M262 128 Q294 118 326 128" />
          {/* 88 True Yang Pagoda Silhouette */}
          <path d="M174 106 L181 87 L188 106 Z M177 96 H185" fill="#E3B85A" fillOpacity="0.3" />
        </g>
      ),
    },
    western: {
      d: "M34 134 C72 122, 114 134, 126 150 C138 192, 134 242, 118 266 C82 276, 48 268, 34 246 C20 208, 22 162, 34 134 Z",
      lx: 78,
      ly: 196,
      landmark: { x: 76, y: 226, zh: "青鬼沙漠", en: "Green Ghost" },
      detail: (
        <g stroke="#D9925B" strokeWidth="1.1" opacity="0.65" fill="none">
          <path d="M40 162 Q72 148 108 164" />
          <path d="M42 180 Q78 166 114 182" />
          <path d="M44 214 Q74 202 108 216" />
        </g>
      ),
    },
    central: {
      d: "M146 154 C198 144, 282 144, 334 154 C346 184, 346 226, 334 252 C282 262, 198 262, 146 252 C134 226, 134 184, 146 154 Z",
      lx: 240,
      ly: 204,
      landmark: { x: 240, y: 174, zh: "天庭", en: "Heavenly Court" },
      detail: (
        <g opacity="0.78">
          <circle cx="240" cy="174" r="12" fill="none" stroke="#C83E37" strokeWidth="1.1" strokeDasharray="2 2" />
          <circle cx="240" cy="174" r="6" fill="#C83E37" fillOpacity="0.22" stroke="#E8C476" strokeWidth="0.9" />
          <path d="M160 228 Q174 206 190 228 Q204 210 218 228 M262 228 Q276 206 292 228 Q306 210 320 228" fill="none" stroke="#C83E37" strokeWidth="1.1" />
        </g>
      ),
    },
    eastern: {
      d: "M354 148 C392 132, 430 124, 446 142 C460 184, 458 228, 442 262 C410 274, 372 272, 354 254 C344 220, 344 180, 354 148 Z",
      lx: 400,
      ly: 196,
      landmark: { x: 402, y: 226, zh: "龙鲸洞天", en: "Dragon Whale" },
      detail: (
        <g stroke="#5BA890" strokeWidth="1.1" opacity="0.72" fill="none">
          <path d="M362 162 Q382 154 402 162 T438 162" />
          <path d="M360 178 Q382 170 404 178 T440 178" />
          <circle cx="420" cy="214" r="3.5" fill="#5BA890" fillOpacity="0.5" />
          <circle cx="382" cy="242" r="2.2" fill="#5BA890" fillOpacity="0.5" />
        </g>
      ),
    },
    southern: {
      d: "M130 268 C196 276, 284 276, 350 268 C358 294, 338 324, 306 332 C262 342, 218 342, 174 332 C142 324, 122 294, 130 268 Z",
      lx: 240,
      ly: 304,
      landmark: { x: 184, y: 316, zh: "青茅山", en: "Qing Mao" },
      detail: (
        <g stroke="#7C9B6E" strokeWidth="1.2" opacity="0.75" fill="none">
          <path d="M148 292 L160 276 L172 292 L186 274 L198 292" />
          <path d="M282 292 L294 276 L306 292 L318 274 L330 292" />
        </g>
      ),
    },
  };

  return (
    <svg viewBox="0 0 480 380" className="aspect-[480/380] h-auto w-full select-none">
      {/* Antique Scroll Frame */}
      <rect x="8" y="8" width="464" height="364" rx="12" fill="none" stroke="rgb(var(--rgb-cinnabar))" strokeOpacity="0.26" strokeWidth="1.2" />
      <rect x="14" y="14" width="452" height="352" rx="8" fill="none" stroke="rgb(var(--rgb-line))" strokeOpacity="0.1" strokeWidth="0.8" />

      {/* Ornate Compass Seal */}
      <g transform="translate(42, 102)" opacity="0.78">
        <circle cx="0" cy="0" r="13" fill="none" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="1" />
        <circle cx="0" cy="0" r="9" fill="none" stroke="rgb(var(--rgb-gold))" strokeDasharray="2 2" strokeWidth="0.8" />
        <polygon points="0,-11 3,-2 -3,-2" fill="rgb(var(--rgb-cinnabar))" />
        <polygon points="0,11 3,2 -3,2" fill="rgb(var(--rgb-ink-muted))" />
        <text x="0" y="-16" textAnchor="middle" fill="rgb(var(--rgb-cinnabar))" fontSize="8.5" fontWeight="700">
          {lang === "zh" ? "北" : "N"}
        </text>
      </g>

      {/* Regional Walls (界壁) */}
      <g stroke="rgb(var(--rgb-cinnabar))" strokeWidth="1.3" strokeDasharray="5 3" opacity="0.42" fill="none">
        <path d="M136 149 Q240 140 344 149" />
        <path d="M136 258 Q240 268 344 258" />
        <path d="M134 148 Q128 204 134 258" />
        <path d="M346 148 Q352 204 346 258" />
      </g>

      {FIVE_REGIONS.map((reg) => {
        const shape = regionShapes[reg.id];
        if (!shape) return null;
        const active = reg.id === activeRegionId;
        return (
          <g
            key={reg.id}
            className="cursor-pointer transition-opacity"
            onClick={() => onSelectRegion(reg.id)}
          >
            <path
              d={shape.d}
              fill={reg.color}
              fillOpacity={active ? 0.34 : 0.13}
              stroke={reg.color}
              strokeWidth={active ? 2.2 : 1.2}
              strokeOpacity={active ? 1 : 0.65}
            />
            {shape.detail}
            <text
              x={shape.lx}
              y={shape.ly}
              textAnchor="middle"
              fill={active ? "rgb(var(--rgb-ink))" : "rgb(var(--rgb-ink-secondary))"}
              fontSize={reg.id === "two-heavens" ? "11.5" : "12.5"}
              fontWeight={active ? "700" : "600"}
              fontFamily="sans-serif"
            >
              {lang === "zh" ? reg.zhName : reg.name}
            </text>
            <circle
              cx={shape.landmark.x}
              cy={shape.landmark.y}
              r={active ? 3.4 : 2.3}
              fill={reg.color}
              stroke="rgb(var(--rgb-canvas))"
              strokeWidth="1"
            />
            {active && (
              <text
                x={shape.landmark.x}
                y={shape.landmark.y + 12}
                textAnchor="middle"
                fill="rgb(var(--rgb-ink-muted))"
                fontSize="8.8"
                fontWeight="600"
              >
                {lang === "zh" ? shape.landmark.zh : shape.landmark.en}
              </text>
            )}
          </g>
        );
      })}

      {/* River of Time Footer Strip */}
      <g transform="translate(0, 348)">
        <path
          d="M36 6 Q138 -2 240 6 T444 6"
          fill="none"
          stroke="#5BA890"
          strokeWidth="1.4"
          strokeDasharray="5 3"
          opacity="0.72"
        />
        <text
          x="240"
          y="18"
          textAnchor="middle"
          fill="rgb(var(--rgb-ink-muted))"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="0.12em"
        >
          {lang === "zh"
            ? "五域为宇 · 光阴长河为宙 · 界壁阻道"
            : "FIVE REGIONS (SPACE) · RIVER OF TIME (TIME) · REGIONAL WALLS"}
        </text>
      </g>
    </svg>
  );
}

export function RenZuWoodblockSvg({ id }: { id: string }) {
  const frame = (inner: React.ReactNode) => (
    <svg viewBox="0 0 64 44" className="h-9 w-12 shrink-0">
      <rect x="2" y="2" width="60" height="40" rx="6" fill="rgb(var(--rgb-stage))" stroke="#5BA890" strokeOpacity="0.4" strokeWidth="1" />
      {inner}
    </svg>
  );

  if (id === "hope") {
    return frame(
      <g>
        <path d="M10 13 L26 34 H38 L54 13" fill="none" stroke="rgb(var(--rgb-ink-muted))" strokeWidth="1.2" />
        <circle cx="32" cy="22" r="7" fill="#5BA890" fillOpacity="0.25" stroke="#5BA890" strokeWidth="1.3" />
        <path d="M32 15 V29 M25 22 H39" stroke="#E8C476" strokeWidth="1" opacity="0.85" />
        <circle cx="32" cy="22" r="2.2" fill="#FFF3D6" />
      </g>
    );
  }
  if (id === "rules") {
    return frame(
      <g>
        <circle cx="25" cy="22" r="10.5" fill="none" stroke="#5BA890" strokeWidth="1.4" />
        <rect x="28" y="12" width="18" height="20" rx="2" fill="none" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="1.4" />
        <circle cx="25" cy="22" r="2" fill="#5BA890" />
        <circle cx="37" cy="22" r="2" fill="rgb(var(--rgb-cinnabar))" />
      </g>
    );
  }
  return frame(
    <g>
      <path d="M8 27 Q20 17 32 27 T56 27" fill="none" stroke="#5BA890" strokeWidth="1.5" />
      <path d="M12 33 Q24 25 36 33 T54 33" fill="none" stroke="#5BA890" strokeWidth="1.1" opacity="0.6" />
      <polygon points="32,8 37,21 27,21" fill="rgb(var(--rgb-cinnabar))" fillOpacity="0.88" />
    </g>
  );
}

export function ManAndGuScaleSvg({ lang }: { lang: "en" | "zh" }) {
  return (
    <svg viewBox="0 0 300 130" className="h-28 w-full max-w-[300px]">
      {/* Ornate Bronze Stand & Cloud Scroll Base */}
      <path d="M108 114 Q150 104 192 114" fill="none" stroke="rgb(var(--rgb-gold))" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="98" y1="118" x2="202" y2="118" stroke="rgb(var(--rgb-gold))" strokeOpacity="0.55" strokeWidth="1.2" />
      <line x1="150" y1="22" x2="150" y2="110" stroke="rgb(var(--rgb-gold))" strokeWidth="2.2" />
      {/* Top Finial */}
      <circle cx="150" cy="18" r="4.5" fill="rgb(var(--rgb-cinnabar))" stroke="rgb(var(--rgb-gold))" strokeWidth="1.2" />

      {/* Level Ceremonial Beam */}
      <path d="M58 32 Q150 24 242 32" fill="none" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="58" cy="32" r="3" fill="rgb(var(--rgb-gold))" />
      <circle cx="242" cy="32" r="3" fill="rgb(var(--rgb-gold))" />

      {/* Left Pan: Man Seal */}
      <line x1="58" y1="32" x2="36" y2="74" stroke="rgb(var(--rgb-ink-muted))" strokeWidth="1" strokeDasharray="2 1.5" />
      <line x1="58" y1="32" x2="80" y2="74" stroke="rgb(var(--rgb-ink-muted))" strokeWidth="1" strokeDasharray="2 1.5" />
      <path d="M32 74 Q58 84 84 74 Z" fill="rgb(var(--rgb-gold))" fillOpacity="0.24" stroke="rgb(var(--rgb-gold))" strokeWidth="1.3" />
      <circle cx="58" cy="57" r="12" fill="rgb(var(--rgb-surface))" stroke="rgb(var(--rgb-gold))" strokeWidth="1.4" />
      <text x="58" y="61" textAnchor="middle" fill="rgb(var(--rgb-ink))" fontSize={lang === "zh" ? "13" : "9.5"} fontWeight="700" fontFamily="serif">
        {lang === "zh" ? "人" : "MAN"}
      </text>
      <text x="58" y="98" textAnchor="middle" fill="rgb(var(--rgb-ink-secondary))" fontSize="10" fontWeight="700">
        {lang === "zh" ? "万物之灵" : "SPIRIT OF ALL"}
      </text>

      {/* Right Pan: Gu Seal */}
      <line x1="242" y1="32" x2="220" y2="74" stroke="rgb(var(--rgb-ink-muted))" strokeWidth="1" strokeDasharray="2 1.5" />
      <line x1="242" y1="32" x2="264" y2="74" stroke="rgb(var(--rgb-ink-muted))" strokeWidth="1" strokeDasharray="2 1.5" />
      <path d="M216 74 Q242 84 268 74 Z" fill="rgb(var(--rgb-cinnabar))" fillOpacity="0.24" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="1.3" />
      <circle cx="242" cy="57" r="12" fill="rgb(var(--rgb-surface))" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="1.4" />
      <text x="242" y="61" textAnchor="middle" fill="rgb(var(--rgb-cinnabar))" fontSize={lang === "zh" ? "13" : "9.5"} fontWeight="700" fontFamily="serif">
        {lang === "zh" ? "蛊" : "GU"}
      </text>
      <text x="242" y="98" textAnchor="middle" fill="rgb(var(--rgb-cinnabar))" fontSize="10" fontWeight="700">
        {lang === "zh" ? "天地真精" : "ESSENCE OF DAO"}
      </text>
    </svg>
  );
}
