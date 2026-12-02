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
  switch (id) {
    case "cicada":
      return (
        <svg viewBox="0 0 220 220" className={className} aria-label="Spring Autumn Cicada">
          <defs>
            <radialGradient id="cicada-halo" cx="50%" cy="46%" r="50%">
              <stop offset="0%" stopColor="#5BA890" stopOpacity="0.28" />
              <stop offset="60%" stopColor="#C83E37" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="cicada-wing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8FD8BE" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#E8C476" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#5BA890" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="cicada-body" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#C83E37" />
              <stop offset="45%" stopColor="#8A5E34" />
              <stop offset="100%" stopColor="#3B2B1E" />
            </linearGradient>
            <filter id="cicada-glow" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <circle cx="110" cy="108" r="96" fill="url(#cicada-halo)" />

          {/* Outer Chronological Rings */}
          <circle
            cx="110"
            cy="108"
            r="92"
            fill="none"
            stroke="rgb(var(--rgb-cinnabar))"
            strokeWidth="1"
            strokeDasharray="4 5"
            opacity="0.55"
            className="origin-[110px_108px] animate-spin-slow"
          />
          <circle
            cx="110"
            cy="108"
            r="80"
            fill="none"
            stroke="rgb(var(--rgb-gold))"
            strokeWidth="1.2"
            strokeDasharray="14 6 2 6"
            opacity="0.65"
            className="origin-[110px_108px] animate-spin-reverse-slow"
          />
          <circle
            cx="110"
            cy="108"
            r="66"
            fill="none"
            stroke="rgb(var(--rgb-jade))"
            strokeWidth="0.9"
            opacity="0.38"
          />

          {/* 12 Time Ticks */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 110 + Math.cos(angle) * 76;
            const y1 = 108 + Math.sin(angle) * 76;
            const x2 = 110 + Math.cos(angle) * 82;
            const y2 = 108 + Math.sin(angle) * 82;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="rgb(var(--rgb-gold))"
                strokeWidth={i % 3 === 0 ? "1.8" : "1"}
                opacity="0.7"
              />
            );
          })}

          {/* River of Time waves at bottom */}
          <path
            d="M28 164 Q60 150 92 162 T156 160 T192 164"
            fill="none"
            stroke="#5BA890"
            strokeWidth="1.5"
            strokeDasharray="5 3"
            opacity="0.7"
          />
          <path
            d="M38 174 Q74 162 110 173 T182 172"
            fill="none"
            stroke="rgb(var(--rgb-cinnabar))"
            strokeWidth="1.2"
            opacity="0.5"
          />

          {/* Hindwings */}
          <path
            d="M102 104 C68 104, 52 134, 68 152 C80 162, 98 142, 104 122 Z"
            fill="url(#cicada-wing)"
            stroke="#8FD8BE"
            strokeWidth="1.1"
            opacity="0.85"
          />
          <path
            d="M118 104 C152 104, 168 134, 152 152 C140 162, 122 142, 116 122 Z"
            fill="url(#cicada-wing)"
            stroke="#8FD8BE"
            strokeWidth="1.1"
            opacity="0.85"
          />

          {/* Forewings with detailed venation */}
          <path
            d="M100 78 C54 44, 24 68, 36 104 C44 126, 76 132, 102 104 Z"
            fill="url(#cicada-wing)"
            stroke="#E8C476"
            strokeWidth="1.4"
          />
          <path
            d="M120 78 C166 44, 196 68, 184 104 C176 126, 144 132, 118 104 Z"
            fill="url(#cicada-wing)"
            stroke="#E8C476"
            strokeWidth="1.4"
          />
          {/* Wing veins */}
          <g stroke="#E8C476" strokeWidth="0.8" opacity="0.72" fill="none">
            <path d="M98 84 C72 70, 50 76, 40 94" />
            <path d="M98 90 C74 88, 56 96, 46 110" />
            <path d="M99 96 C78 104, 66 112, 62 120" />
            <path d="M64 76 L72 96 M50 86 L62 106" />

            <path d="M122 84 C148 70, 170 76, 180 94" />
            <path d="M122 90 C146 88, 164 96, 174 110" />
            <path d="M121 96 C142 104, 154 112, 158 120" />
            <path d="M156 76 L148 96 M170 86 L158 106" />
          </g>

          {/* Antennae */}
          <path
            d="M104 60 Q94 42 84 38 M116 60 Q126 42 136 38"
            fill="none"
            stroke="#E8C476"
            strokeWidth="1.3"
            strokeLinecap="round"
          />

          {/* Cicada Carapace & Segmented Abdomen */}
          <ellipse
            cx="110"
            cy="112"
            rx="15"
            ry="38"
            fill="url(#cicada-body)"
            stroke="#E8C476"
            strokeWidth="1.5"
          />
          {/* Abdomen Segments */}
          <g stroke="#E8C476" strokeWidth="0.9" opacity="0.65" fill="none">
            <path d="M97 104 Q110 110 123 104" />
            <path d="M96 114 Q110 120 124 114" />
            <path d="M98 124 Q110 130 122 124" />
            <path d="M101 134 Q110 139 119 134" />
          </g>
          {/* Pronotum shield */}
          <path
            d="M96 78 Q110 66 124 78 L120 96 Q110 100 100 96 Z"
            fill="#5BA890"
            fillOpacity="0.35"
            stroke="#E8C476"
            strokeWidth="1.2"
          />
          {/* Head & Glowing Cinnabar Eyes */}
          <path
            d="M99 68 Q110 56 121 68 L119 78 Q110 81 101 78 Z"
            fill="#2E2219"
            stroke="#E8C476"
            strokeWidth="1.3"
          />
          <circle cx="99" cy="68" r="4.2" fill="#E34B42" filter="url(#cicada-glow)" />
          <circle cx="121" cy="68" r="4.2" fill="#E34B42" filter="url(#cicada-glow)" />
          <circle cx="98.5" cy="67.2" r="1.3" fill="#FFF3D6" />
          <circle cx="120.5" cy="67.2" r="1.3" fill="#FFF3D6" />

          {/* Classical Seal Mark */}
          <g transform="translate(172, 168)">
            <rect x="0" y="0" width="24" height="24" rx="3" fill="none" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="1.4" />
            <text x="12" y="16" textAnchor="middle" fill="rgb(var(--rgb-cinnabar))" fontSize={lang === "zh" ? "12" : "9"} fontWeight="700" fontFamily="serif">
              {lang === "zh" ? "宙" : "TM"}
            </text>
          </g>
        </svg>
      );

    case "fixed-immortal-travel":
      return (
        <svg viewBox="0 0 220 220" className={className} aria-label="Fixed Immortal Travel Gu">
          <defs>
            <radialGradient id="fit-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#68BBA2" stopOpacity="0.4" />
              <stop offset="65%" stopColor="#2E7866" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="fit-wing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A6F0D8" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#1F6A54" stopOpacity="0.32" />
            </linearGradient>
          </defs>

          <circle cx="110" cy="110" r="95" fill="url(#fit-glow)" />

          {/* Spatial Rift Rings */}
          <ellipse
            cx="110"
            cy="112"
            rx="84"
            ry="26"
            fill="none"
            stroke="#68BBA2"
            strokeWidth="1.3"
            strokeDasharray="6 4"
            transform="rotate(-24 110 112)"
          />
          <ellipse
            cx="110"
            cy="112"
            rx="84"
            ry="26"
            fill="none"
            stroke="#E8C476"
            strokeWidth="1.1"
            strokeDasharray="3 5"
            opacity="0.7"
            transform="rotate(24 110 112)"
          />

          {/* Teleport Coordinates Nodes */}
          <circle cx="42" cy="154" r="5" fill="#E8C476" opacity="0.85" />
          <circle cx="178" cy="68" r="5" fill="#8FD8BE" />
          <path
            d="M42 154 Q110 110 178 68"
            fill="none"
            stroke="#A6F0D8"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Emerald Jade Butterfly */}
          <path
            d="M110 98 C74 42, 26 60, 44 102 C56 124, 88 122, 110 108 Z"
            fill="url(#fit-wing)"
            stroke="#A6F0D8"
            strokeWidth="1.6"
          />
          <path
            d="M110 98 C146 42, 194 60, 176 102 C164 124, 132 122, 110 108 Z"
            fill="url(#fit-wing)"
            stroke="#A6F0D8"
            strokeWidth="1.6"
          />
          <path
            d="M110 110 C78 118, 60 156, 84 166 C98 170, 108 144, 110 120 Z"
            fill="url(#fit-wing)"
            stroke="#68BBA2"
            strokeWidth="1.4"
          />
          <path
            d="M110 110 C142 118, 160 156, 136 166 C122 170, 112 144, 110 120 Z"
            fill="url(#fit-wing)"
            stroke="#68BBA2"
            strokeWidth="1.4"
          />

          {/* Core Body & Emerald Light */}
          <ellipse cx="110" cy="108" rx="6" ry="28" fill="#1F6A54" stroke="#E8C476" strokeWidth="1.4" />
          <circle cx="110" cy="82" r="4" fill="#E8C476" />
          <circle cx="64" cy="88" r="2.2" fill="#FFF4D1" />
          <circle cx="156" cy="88" r="2.2" fill="#FFF4D1" />
          <circle cx="164" cy="54" r="1.8" fill="#A6F0D8" />
          <circle cx="54" cy="138" r="1.8" fill="#E8C476" />

          <g transform="translate(172, 168)">
            <rect x="0" y="0" width="24" height="24" rx="3" fill="none" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="1.4" />
            <text x="12" y="16" textAnchor="middle" fill="rgb(var(--rgb-cinnabar))" fontSize={lang === "zh" ? "12" : "9"} fontWeight="700" fontFamily="serif">
              {lang === "zh" ? "宇" : "SP"}
            </text>
          </g>
        </svg>
      );

    case "perseverance":
      return (
        <svg viewBox="0 0 220 220" className={className} aria-label="Perseverance Gu">
          <defs>
            <linearGradient id="pers-stone" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E8C476" />
              <stop offset="40%" stopColor="#C83E37" />
              <stop offset="100%" stopColor="#261B1A" />
            </linearGradient>
          </defs>

          <circle cx="110" cy="110" r="88" fill="none" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="1" strokeDasharray="3 4" opacity="0.55" />

          {/* Crashing Reverse Flow River Waves */}
          <path d="M22 138 Q56 112 88 136 T152 134 T198 140" fill="none" stroke="#5BA890" strokeWidth="2.4" />
          <path d="M18 154 Q52 132 88 152 T158 150 T202 156" fill="none" stroke="#8FD8BE" strokeWidth="1.6" opacity="0.7" />
          <path d="M28 170 Q70 156 110 168 T192 170" fill="none" stroke="#5BA890" strokeWidth="1.4" opacity="0.55" />
          {/* Backward current arrows */}
          <path d="M74 126 L56 126 M62 121 L56 126 L62 131" fill="none" stroke="#8FD8BE" strokeWidth="1.3" opacity="0.8" />
          <path d="M164 126 L146 126 M152 121 L146 126 L152 131" fill="none" stroke="#8FD8BE" strokeWidth="1.3" opacity="0.8" />

          {/* Unyielding Monolith / Perseverance Core */}
          <polygon
            points="110,36 138,76 128,158 92,158 82,76"
            fill="url(#pers-stone)"
            stroke="#E8C476"
            strokeWidth="1.6"
          />
          <polygon points="110,56 122,82 110,136 98,82" fill="#FFF3D6" fillOpacity="0.16" />
          <circle cx="110" cy="90" r="9" fill="#C83E37" stroke="#FFF3D6" strokeWidth="1.5" />
          <circle cx="110" cy="90" r="3.5" fill="#FFF3D6" />

          <g transform="translate(172, 168)">
            <rect x="0" y="0" width="24" height="24" rx="3" fill="none" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="1.4" />
            <text x="12" y="16" textAnchor="middle" fill="rgb(var(--rgb-cinnabar))" fontSize={lang === "zh" ? "12" : "9"} fontWeight="700" fontFamily="serif">
              {lang === "zh" ? "坚" : "WL"}
            </text>
          </g>
        </svg>
      );

    case "sovereign-fetus":
      return (
        <svg viewBox="0 0 220 220" className={className} aria-label="Sovereign Immortal Fetus Gu">
          <circle cx="110" cy="110" r="88" fill="none" stroke="#E8C476" strokeWidth="1.2" strokeDasharray="5 4" opacity="0.7" />
          <circle cx="110" cy="110" r="68" fill="none" stroke="#C83E37" strokeWidth="1" opacity="0.55" />

          {/* Nine Non-Conflicting Dao Orbit Nodes */}
          {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 110 + Math.cos(rad) * 68;
            const cy = 110 + Math.sin(rad) * 68;
            const palette = [
              "#C83E37",
              "#5BA890",
              "#E8C476",
              "#7BAEEB",
              "#9A74C8",
              "#D9925B",
              "#F1ECE1",
              "#7C9B6E",
              "#B54D43",
            ];
            return (
              <circle
                key={deg}
                cx={cx}
                cy={cy}
                r="5.5"
                fill={palette[idx]}
                stroke="#131210"
                strokeWidth="1.2"
              />
            );
          })}

          {/* Lotus Crown & Sovereign Embryo */}
          <path
            d="M110 52 C126 74, 144 96, 134 128 C126 150, 94 150, 86 128 C76 96, 94 74, 110 52 Z"
            fill="#E8C476"
            fillOpacity="0.22"
            stroke="#E8C476"
            strokeWidth="1.6"
          />
          <path
            d="M66 124 C78 104, 96 104, 110 124 C124 104, 142 104, 154 124 C138 148, 82 148, 66 124 Z"
            fill="#C83E37"
            fillOpacity="0.25"
            stroke="#E8C476"
            strokeWidth="1.4"
          />
          <circle cx="110" cy="108" r="14" fill="#FFF3D6" fillOpacity="0.85" stroke="#E8C476" strokeWidth="2" />
          <circle cx="110" cy="108" r="5" fill="#C83E37" />

          <g transform="translate(172, 168)">
            <rect x="0" y="0" width="24" height="24" rx="3" fill="none" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="1.4" />
            <text x="12" y="16" textAnchor="middle" fill="rgb(var(--rgb-cinnabar))" fontSize={lang === "zh" ? "12" : "9"} fontWeight="700" fontFamily="serif">
              {lang === "zh" ? "胎" : "SF"}
            </text>
          </g>
        </svg>
      );

    default:
      // Fate Gu
      return (
        <svg viewBox="0 0 220 220" className={className} aria-label="Fate Gu">
          {/* Web of Destiny */}
          {[32, 56, 80].map((r) => (
            <polygon
              key={r}
              points={[0, 1, 2, 3, 4, 5, 6, 7]
                .map((i) => {
                  const a = (i * 45 * Math.PI) / 180;
                  return `${110 + Math.cos(a) * r},${110 + Math.sin(a) * r}`;
                })
                .join(" ")}
              fill="none"
              stroke="rgb(var(--rgb-ink-muted))"
              strokeWidth="1"
              opacity="0.45"
            />
          ))}
          {[0, 45, 90, 135].map((deg) => {
            const a = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={110 - Math.cos(a) * 84}
                y1={110 - Math.sin(a) * 84}
                x2={110 + Math.cos(a) * 84}
                y2={110 + Math.sin(a) * 84}
                stroke="rgb(var(--rgb-ink-muted))"
                strokeWidth="0.9"
                opacity="0.45"
              />
            );
          })}

          {/* Black & White Spider Core */}
          <path d="M110 78 A32 32 0 0 0 110 142 Z" fill="#1C1A17" stroke="#9A74C8" strokeWidth="1.5" />
          <path d="M110 78 A32 32 0 0 1 110 142 Z" fill="#F5F0E8" stroke="#9A74C8" strokeWidth="1.5" />

          {/* Red Lotus & Fang Yuan's Crimson Fissure */}
          <path
            d="M78 62 L106 98 L100 112 L138 158"
            fill="none"
            stroke="#C83E37"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <g transform="translate(172, 168)">
            <rect x="0" y="0" width="24" height="24" rx="3" fill="none" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="1.4" />
            <text x="12" y="16" textAnchor="middle" fill="rgb(var(--rgb-cinnabar))" fontSize={lang === "zh" ? "12" : "9"} fontWeight="700" fontFamily="serif">
              {lang === "zh" ? "命" : "FT"}
            </text>
          </g>
        </svg>
      );
  }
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
  const cls = active ? "scale-110 opacity-100" : "opacity-80 group-hover:opacity-100";

  switch (id) {
    case "primordial-origin":
      return (
        <svg viewBox="0 0 64 64" className={`h-11 w-11 transition-transform ${cls}`}>
          <circle cx="32" cy="32" r="24" fill="none" stroke={color} strokeWidth="1.6" />
          <path d="M18 44 L22 22 L32 14 L42 22 L46 44 Z" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.5" />
          <path d="M24 44 L24 30 Q32 24 40 30 L40 44" fill="none" stroke={color} strokeWidth="1.5" />
          <circle cx="32" cy="21" r="2.5" fill={color} />
        </svg>
      );
    case "star-constellation":
      return (
        <svg viewBox="0 0 64 64" className={`h-11 w-11 transition-transform ${cls}`}>
          <rect x="14" y="14" width="36" height="36" rx="4" fill="none" stroke={color} strokeWidth="1.4" />
          <line x1="26" y1="14" x2="26" y2="50" stroke={color} strokeWidth="0.9" opacity="0.5" />
          <line x1="38" y1="14" x2="38" y2="50" stroke={color} strokeWidth="0.9" opacity="0.5" />
          <line x1="14" y1="26" x2="50" y2="26" stroke={color} strokeWidth="0.9" opacity="0.5" />
          <line x1="14" y1="38" x2="50" y2="38" stroke={color} strokeWidth="0.9" opacity="0.5" />
          <circle cx="26" cy="26" r="3.5" fill={color} />
          <circle cx="38" cy="38" r="3.5" fill="none" stroke={color} strokeWidth="1.8" />
          <circle cx="38" cy="26" r="2" fill={color} />
        </svg>
      );
    case "limitless":
      return (
        <svg viewBox="0 0 64 64" className={`h-11 w-11 transition-transform ${cls}`}>
          <polygon points="32,10 52,32 32,54 12,32" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.6" />
          <polygon points="32,18 44,32 32,46 20,32" fill="none" stroke={color} strokeWidth="1.3" />
          <circle cx="32" cy="32" r="4" fill={color} />
        </svg>
      );
    case "reckless-savage":
      return (
        <svg viewBox="0 0 64 64" className={`h-11 w-11 transition-transform ${cls}`}>
          <path d="M16 48 L22 22 L32 30 L42 22 L48 48" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M14 18 Q20 10 26 20 M50 18 Q44 10 38 20" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <circle cx="32" cy="40" r="4.5" fill={color} />
        </svg>
      );
    case "red-lotus":
      return (
        <svg viewBox="0 0 64 64" className={`h-11 w-11 transition-transform ${cls}`}>
          <circle cx="32" cy="32" r="24" fill="none" stroke={color} strokeWidth="1.2" strokeDasharray="4 3" />
          <path d="M32 14 C39 24, 42 34, 32 46 C22 34, 25 24, 32 14 Z" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="1.5" />
          <path d="M18 32 C24 26, 30 34, 32 46 C22 44, 16 38, 18 32 Z" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.3" />
          <path d="M46 32 C40 26, 34 34, 32 46 C42 44, 48 38, 46 32 Z" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.3" />
        </svg>
      );
    case "genesis-lotus":
      return (
        <svg viewBox="0 0 64 64" className={`h-11 w-11 transition-transform ${cls}`}>
          <line x1="32" y1="52" x2="32" y2="20" stroke={color} strokeWidth="2" />
          <path d="M32 36 Q20 30 16 20 M32 32 Q44 26 48 18" fill="none" stroke={color} strokeWidth="1.5" />
          <circle cx="32" cy="18" r="6" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="1.4" />
          <circle cx="16" cy="20" r="3.5" fill={color} />
          <circle cx="48" cy="18" r="3.5" fill={color} />
        </svg>
      );
    case "thieving-heaven":
      return (
        <svg viewBox="0 0 64 64" className={`h-11 w-11 transition-transform ${cls}`}>
          <polygon points="32,10 50,24 44,50 20,50 14,24" fill="none" stroke={color} strokeWidth="1.6" />
          <path d="M20 42 L44 20" stroke={color} strokeWidth="2" strokeDasharray="3 2" />
          <circle cx="32" cy="31" r="6" fill={color} fillOpacity="0.28" stroke={color} strokeWidth="1.4" />
        </svg>
      );
    case "giant-sun":
      return (
        <svg viewBox="0 0 64 64" className={`h-11 w-11 transition-transform ${cls}`}>
          <circle cx="32" cy="32" r="12" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="1.8" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={32 + Math.cos(rad) * 16}
                y1={32 + Math.sin(rad) * 16}
                x2={32 + Math.cos(rad) * 24}
                y2={32 + Math.sin(rad) * 24}
                stroke={color}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      );
    case "spectral-soul":
      return (
        <svg viewBox="0 0 64 64" className={`h-11 w-11 transition-transform ${cls}`}>
          <path d="M32 10 C42 22, 46 34, 38 46 C35 50, 29 50, 26 46 C18 34, 22 22, 32 10 Z" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="1.6" />
          <circle cx="27" cy="32" r="2.2" fill={color} />
          <circle cx="37" cy="32" r="2.2" fill={color} />
          <path d="M26 40 L38 40" stroke={color} strokeWidth="1.5" />
        </svg>
      );
    default:
      // Paradise Earth
      return (
        <svg viewBox="0 0 64 64" className={`h-11 w-11 transition-transform ${cls}`}>
          <path d="M12 46 L26 24 L36 36 L44 26 L52 46 Z" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="32" cy="18" r="5" fill="none" stroke={color} strokeWidth="1.5" />
        </svg>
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
      d: "M30 24 Q220 8 410 24 L402 68 Q220 52 38 68 Z",
      lx: 220,
      ly: 46,
      landmark: { x: 132, y: 42, zh: "白昼·黑夜古天", en: "Immemorial Skies" },
      detail: (
        <g opacity="0.72">
          {/* Split Black & White Heavens */}
          <line x1="220" y1="16" x2="220" y2="58" stroke="rgb(var(--rgb-ink-muted))" strokeDasharray="3 3" strokeWidth="1" />
          <circle cx="72" cy="43" r="6" fill="#F5F0E8" fillOpacity="0.7" />
          <circle cx="368" cy="43" r="6" fill="#1A1714" stroke="#8E867B" strokeWidth="1" />
          {/* 7 Shattered Ancient Heaven Shards */}
          {["#C83E37", "#D9925B", "#E3B85A", "#7C9B6E", "#5BA890", "#6898C4", "#9A74C8"].map(
            (hex, i) => (
              <polygon
                key={hex}
                points={`${152 + i * 22},66 ${157 + i * 22},62 ${162 + i * 22},67`}
                fill={hex}
                opacity="0.8"
              />
            )
          )}
        </g>
      ),
    },
    northern: {
      d: "M138 78 Q220 68 302 78 L314 134 Q220 140 126 134 Z",
      lx: 220,
      ly: 108,
      landmark: { x: 266, y: 94, zh: "疯魔窟", en: "Crazed Cave" },
      detail: (
        <g stroke="#E3B85A" strokeWidth="1" opacity="0.65" fill="none">
          <path d="M150 118 Q175 110 200 118 M232 122 Q262 114 292 122" />
          {/* 88 True Yang Pagoda mini icon */}
          <polygon points="172,98 178,84 184,98" fill="#E3B85A" fillOpacity="0.4" />
        </g>
      ),
    },
    western: {
      d: "M30 126 L116 138 L124 246 L34 238 Q22 184 30 126 Z",
      lx: 76,
      ly: 186,
      landmark: { x: 74, y: 214, zh: "青鬼沙漠", en: "Green Ghost" },
      detail: (
        <g stroke="#D9925B" strokeWidth="1" opacity="0.6" fill="none">
          <path d="M40 156 Q68 144 96 158" />
          <path d="M44 172 Q76 160 108 174" />
          <path d="M42 206 Q72 196 102 208" />
        </g>
      ),
    },
    central: {
      d: "M134 144 Q220 138 306 144 L308 232 Q220 238 132 232 Z",
      lx: 220,
      ly: 190,
      landmark: { x: 220, y: 162, zh: "天庭", en: "Heavenly Court" },
      detail: (
        <g opacity="0.72">
          <circle cx="220" cy="162" r="10" fill="none" stroke="#C83E37" strokeWidth="1.1" strokeDasharray="2 2" />
          <path d="M152 214 L164 198 L176 214 M262 214 L274 198 L286 214" fill="none" stroke="#C83E37" strokeWidth="1" />
        </g>
      ),
    },
    eastern: {
      d: "M324 136 L408 126 Q418 184 406 240 L318 246 Z",
      lx: 364,
      ly: 186,
      landmark: { x: 366, y: 214, zh: "龙鲸洞天", en: "Dragon Whale" },
      detail: (
        <g stroke="#5BA890" strokeWidth="1" opacity="0.65" fill="none">
          <path d="M332 156 Q350 150 368 156 T398 156" />
          <path d="M334 172 Q352 166 370 172 T396 172" />
          <circle cx="382" cy="204" r="3" fill="#5BA890" />
        </g>
      ),
    },
    southern: {
      d: "M122 246 Q220 250 318 246 L296 300 Q220 310 144 300 Z",
      lx: 220,
      ly: 277,
      landmark: { x: 168, y: 288, zh: "青茅山", en: "Qing Mao" },
      detail: (
        <g stroke="#7C9B6E" strokeWidth="1.2" opacity="0.7" fill="none">
          <path d="M144 264 L154 252 L164 264 L174 254 L184 264" />
          <path d="M258 264 L268 252 L278 264 L288 254 L298 264" />
        </g>
      ),
    },
  };

  return (
    <svg viewBox="0 0 440 344" className="aspect-[440/344] h-auto w-full select-none">
      {/* Cartographic Scroll Frame */}
      <rect
        x="8"
        y="8"
        width="424"
        height="328"
        rx="12"
        fill="none"
        stroke="rgb(var(--rgb-cinnabar))"
        strokeOpacity="0.25"
        strokeWidth="1.2"
      />
      <rect
        x="14"
        y="14"
        width="412"
        height="316"
        rx="8"
        fill="none"
        stroke="rgb(var(--rgb-line))"
        strokeOpacity="0.1"
        strokeWidth="0.8"
      />

      {/* Compass Rose top-left */}
      <g transform="translate(36, 94)" opacity="0.72">
        <circle cx="0" cy="0" r="11" fill="none" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="1" />
        <polygon points="0,-9 2.5,-2 -2.5,-2" fill="rgb(var(--rgb-cinnabar))" />
        <polygon points="0,9 2.5,2 -2.5,2" fill="rgb(var(--rgb-ink-muted))" />
        <text x="0" y="-14" textAnchor="middle" fill="rgb(var(--rgb-cinnabar))" fontSize="8" fontWeight="700">
          {lang === "zh" ? "北" : "N"}
        </text>
      </g>

      {/* Regional Walls (界壁) glowing dashed dividers */}
      <g stroke="rgb(var(--rgb-cinnabar))" strokeWidth="1.4" strokeDasharray="4 3" opacity="0.45" fill="none">
        <path d="M124 139 L316 139" />
        <path d="M126 240 L314 240" />
        <path d="M124 138 L128 242" />
        <path d="M316 138 L312 242" />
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
              fontSize={reg.id === "two-heavens" ? "11" : "12"}
              fontWeight={active ? "700" : "600"}
              fontFamily="sans-serif"
            >
              {lang === "zh" ? reg.zhName : reg.name}
            </text>
            {/* Landmark Pin */}
            <circle
              cx={shape.landmark.x}
              cy={shape.landmark.y}
              r={active ? 3.2 : 2.2}
              fill={reg.color}
              stroke="rgb(var(--rgb-canvas))"
              strokeWidth="1"
            />
            {active && (
              <text
                x={shape.landmark.x}
                y={shape.landmark.y + 11}
                textAnchor="middle"
                fill="rgb(var(--rgb-ink-muted))"
                fontSize="8.5"
                fontWeight="600"
              >
                {lang === "zh" ? shape.landmark.zh : shape.landmark.en}
              </text>
            )}
          </g>
        );
      })}

      {/* River of Time Footer Strip */}
      <g transform="translate(0, 316)">
        <path
          d="M34 8 Q128 0 220 8 T406 8"
          fill="none"
          stroke="#5BA890"
          strokeWidth="1.4"
          strokeDasharray="5 3"
          opacity="0.7"
        />
        <text
          x="220"
          y="16"
          textAnchor="middle"
          fill="rgb(var(--rgb-ink-muted))"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="0.12em"
        >
          {lang === "zh"
            ? "五域为宇 · 光阴长河为宙 · 界壁愈强阻道愈狠"
            : "FIVE REGIONS (SPACE) · RIVER OF TIME (TIME) · REGIONAL WALLS"}
        </text>
      </g>
    </svg>
  );
}

export function RenZuWoodblockSvg({ id }: { id: string }) {
  if (id === "hope") {
    return (
      <svg viewBox="0 0 64 44" className="h-10 w-14 shrink-0">
        <path d="M6 12 L24 38 L40 38 L58 12" fill="none" stroke="rgb(var(--rgb-ink-muted))" strokeWidth="1.4" />
        <circle cx="32" cy="24" r="6" fill="#5BA890" fillOpacity="0.28" stroke="#5BA890" strokeWidth="1.4" />
        <circle cx="32" cy="24" r="2.2" fill="#FFF3D6" />
      </svg>
    );
  }
  if (id === "rules") {
    return (
      <svg viewBox="0 0 64 44" className="h-10 w-14 shrink-0">
        <circle cx="26" cy="22" r="12" fill="none" stroke="#5BA890" strokeWidth="1.4" />
        <rect x="28" y="12" width="20" height="20" fill="none" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="1.4" />
        <circle cx="26" cy="22" r="2" fill="#5BA890" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 44" className="h-10 w-14 shrink-0">
      <path d="M6 26 Q18 16 32 26 T58 26" fill="none" stroke="#5BA890" strokeWidth="1.6" />
      <path d="M10 34 Q22 24 36 34 T56 34" fill="none" stroke="#5BA890" strokeWidth="1.1" opacity="0.6" />
      <polygon points="32,8 38,20 26,20" fill="rgb(var(--rgb-cinnabar))" fillOpacity="0.85" />
    </svg>
  );
}

export function ManAndGuScaleSvg({ lang }: { lang: "en" | "zh" }) {
  return (
    <svg viewBox="0 0 280 120" className="h-28 w-full max-w-[280px]">
      {/* Balance Stand */}
      <line x1="140" y1="22" x2="140" y2="104" stroke="rgb(var(--rgb-gold))" strokeWidth="1.8" />
      <line x1="108" y1="104" x2="172" y2="104" stroke="rgb(var(--rgb-gold))" strokeWidth="2" strokeLinecap="round" />
      {/* Beam */}
      <line x1="56" y1="30" x2="224" y2="30" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="2" />
      <circle cx="140" cy="30" r="3.5" fill="rgb(var(--rgb-cinnabar))" />

      {/* Left Pan: Man */}
      <line x1="56" y1="30" x2="40" y2="68" stroke="rgb(var(--rgb-ink-muted))" strokeWidth="1" />
      <line x1="56" y1="30" x2="72" y2="68" stroke="rgb(var(--rgb-ink-muted))" strokeWidth="1" />
      <path d="M36 68 L76 68 L70 76 L42 76 Z" fill="rgb(var(--rgb-gold))" fillOpacity="0.25" stroke="rgb(var(--rgb-gold))" strokeWidth="1.2" />
      <circle cx="56" cy="49" r="4" fill="rgb(var(--rgb-ink))" />
      <path d="M51 64 L53 54 L59 54 L61 64" fill="rgb(var(--rgb-ink))" />
      <text x="56" y="92" textAnchor="middle" fill="rgb(var(--rgb-ink-secondary))" fontSize="10" fontWeight="700">
        {lang === "zh" ? "人 · 万物之灵" : "MAN"}
      </text>

      {/* Right Pan: Gu */}
      <line x1="224" y1="30" x2="208" y2="68" stroke="rgb(var(--rgb-ink-muted))" strokeWidth="1" />
      <line x1="224" y1="30" x2="240" y2="68" stroke="rgb(var(--rgb-ink-muted))" strokeWidth="1" />
      <path d="M204 68 L244 68 L238 76 L210 76 Z" fill="rgb(var(--rgb-cinnabar))" fillOpacity="0.25" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="1.2" />
      <ellipse cx="224" cy="59" rx="10" ry="5" fill="#5BA890" fillOpacity="0.55" stroke="rgb(var(--rgb-cinnabar))" strokeWidth="1.3" />
      <line x1="219" y1="54" x2="219" y2="64" stroke="rgb(var(--rgb-ink))" strokeWidth="0.9" />
      <line x1="224" y1="54" x2="224" y2="64" stroke="rgb(var(--rgb-ink))" strokeWidth="0.9" />
      <line x1="229" y1="54" x2="229" y2="64" stroke="rgb(var(--rgb-ink))" strokeWidth="0.9" />
      <text x="224" y="92" textAnchor="middle" fill="rgb(var(--rgb-cinnabar))" fontSize="10" fontWeight="700">
        {lang === "zh" ? "蛊 · 天地真精" : "GU"}
      </text>
    </svg>
  );
}

/**
 * Original Oriental ink-wash vector portraits & scene plates inspired by
 * Gu Yue Fang Yuan's black robes, glowing Spring Autumn Cicada, and emerald
 * Fixed Immortal Travel butterfly—100% vector, zero external image dependencies.
 */
export function FangYuanInkPlateSvg({
  variant,
  lang,
}: {
  variant: "cicada" | "fixed-travel" | "portrait";
  lang: "en" | "zh";
}) {
  const uid = `fy-${variant}`;

  return (
    <svg
      viewBox="0 0 320 400"
      className="h-full w-full select-none"
      aria-label={`Gu Yue Fang Yuan · ${variant}`}
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={variant === "fixed-travel" ? "#1E2624" : "#151413"} />
          <stop offset="55%" stopColor={variant === "portrait" ? "#262523" : "#1B1917"} />
          <stop offset="100%" stopColor="#0E0D0C" />
        </linearGradient>
        <radialGradient id={`${uid}-aura`} cx="50%" cy={variant === "portrait" ? "34%" : "64%"} r="46%">
          <stop
            offset="0%"
            stopColor={
              variant === "fixed-travel"
                ? "#7DF0BE"
                : variant === "cicada"
                ? "#F6E2B3"
                : "#C83E37"
            }
            stopOpacity={variant === "portrait" ? "0.14" : "0.45"}
          />
          <stop offset="55%" stopColor="#5BA890" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-robe`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#272524" />
          <stop offset="50%" stopColor="#171615" />
          <stop offset="100%" stopColor="#0B0A0A" />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E6DFD3" />
          <stop offset="100%" stopColor="#BEB5A7" />
        </linearGradient>
        <filter id={`${uid}-glow`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Atmospheric Ink Background */}
      <rect x="0" y="0" width="320" height="400" fill={`url(#${uid}-bg)`} />
      <rect x="0" y="0" width="320" height="400" fill={`url(#${uid}-aura)`} />

      {/* Distant Misty Mountain Silhouettes & Pines (especially for Fixed Immortal Travel) */}
      <path
        d="M0 245 L58 178 L112 224 L176 160 L248 214 L320 172 L320 310 L0 310 Z"
        fill="#242C29"
        fillOpacity={variant === "fixed-travel" ? "0.48" : "0.22"}
      />
      {variant === "fixed-travel" && (
        <g fill="#19211E" opacity="0.65">
          <polygon points="28,310 42,248 56,310" />
          <polygon points="48,310 60,262 72,310" />
          <polygon points="266,310 282,252 298,310" />
        </g>
      )}

      {/* Ink Brush Radiance Streaks for Cicada Chiaroscuro */}
      {variant === "cicada" && (
        <g stroke="#EFE4CF" strokeOpacity="0.22" strokeLinecap="round">
          {[-68, -48, -30, -14, 0, 16, 34, 52, 70].map((deg, idx) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const x2 = 160 + Math.cos(rad) * (75 + (idx % 3) * 22);
            const y2 = 258 + Math.sin(rad) * (75 + (idx % 3) * 22);
            return (
              <line
                key={deg}
                x1="160"
                y1="258"
                x2={x2}
                y2={y2}
                strokeWidth={idx % 2 === 0 ? "1.3" : "0.8"}
              />
            );
          })}
        </g>
      )}

      {/* Long Ink-Black Hair Back Layer */}
      <path
        d="M160 44 C112 44, 88 92, 82 170 C76 244, 56 320, 40 398 L280 398 C264 320, 244 244, 238 170 C232 92, 208 44, 160 44 Z"
        fill="#0D0C0C"
      />

      {/* Flowing Black Hanfu Robes & Crossed Collar */}
      <path
        d="M98 184 Q160 198 222 184 L286 400 L34 400 Z"
        fill={`url(#${uid}-robe)`}
        stroke="#36322E"
        strokeWidth="1"
      />
      {/* Inner White/Jade Collar Trim (fixed-travel) or Dark Overlap */}
      <path
        d="M126 178 L160 228 L194 178 L184 174 L160 210 L136 174 Z"
        fill={variant === "fixed-travel" ? "#D8D2C5" : "#24211E"}
        opacity="0.9"
      />
      {/* Robe Diagonal Fold & Sash */}
      <path
        d="M126 178 L196 310 M194 178 L118 335"
        fill="none"
        stroke="#3D3833"
        strokeWidth="1.4"
        opacity="0.7"
      />
      <path
        d="M106 340 Q160 352 214 340 L218 358 Q160 368 102 358 Z"
        fill="#1F2B28"
        opacity={variant === "fixed-travel" ? "0.9" : "0.45"}
      />

      {/* Neck & Pale Composed Face */}
      <path d="M144 148 L144 192 L160 208 L176 192 L176 148 Z" fill={`url(#${uid}-skin)`} opacity="0.88" />
      <path
        d="M132 92 C132 72, 188 72, 188 92 C189 124, 180 148, 160 158 C140 148, 131 124, 132 92 Z"
        fill={`url(#${uid}-skin)`}
      />

      {/* Hair Parting & Side Locks Framing Face */}
      <path
        d="M160 54 C144 54, 128 66, 124 96 C120 132, 122 220, 114 290 C124 250, 128 164, 134 106 C140 86, 152 80, 160 74 C168 80, 180 86, 186 106 C192 164, 196 250, 206 290 C198 220, 200 132, 196 96 C192 66, 176 54, 160 54 Z"
        fill="#0B0A0A"
      />
      {/* Delicate Loose Wisps */}
      <path
        d="M134 104 Q126 140 132 182 M186 104 Q194 140 188 182 M104 140 Q76 230 56 330 M216 140 Q244 230 264 330"
        fill="none"
        stroke="#22201E"
        strokeWidth="1.2"
        opacity="0.7"
      />

      {/* Calm Deep Obsidian Eyes, Brows & Indifferent Mouth */}
      <g stroke="#181615" fill="none" strokeLinecap="round">
        <path d="M138 107 L152 110" strokeWidth="1.3" opacity="0.8" />
        <path d="M182 107 L168 110" strokeWidth="1.3" opacity="0.8" />
        <path d="M138 116 Q145 113 152 116" strokeWidth="1.6" />
        <path d="M168 116 Q175 113 182 116" strokeWidth="1.6" />
        <ellipse cx="145" cy="117" rx="3.2" ry="2" fill="#121110" stroke="none" />
        <ellipse cx="175" cy="117" rx="3.2" ry="2" fill="#121110" stroke="none" />
        <path d="M160 118 L159 134 L162 135" strokeWidth="1" opacity="0.55" />
        <path d="M153 144 Q160 143 167 144" strokeWidth="1.2" opacity="0.8" />
      </g>

      {/* Variant-Specific Foregrounds */}
      {variant === "cicada" && (
        <g>
          {/* Open Palm Holding Glowing Spring Autumn Cicada */}
          <path
            d="M114 294 Q138 272 164 274 L198 278 Q210 282 204 292 L176 306 Q142 316 116 306 Z"
            fill="#C7BFB2"
            stroke="#2B2724"
            strokeWidth="1.2"
          />
          <path d="M162 280 L198 283 M162 288 L194 290 M158 295 L186 297" stroke="#4D4640" strokeWidth="0.9" />
          {/* Luminous Cicada */}
          <g transform="translate(160, 256)" filter={`url(#${uid}-glow)`}>
            <ellipse cx="0" cy="0" rx="20" ry="9" fill="#E8C476" fillOpacity="0.28" />
            <path d="M-4 -2 C-20 -16, -28 -4, -14 6 Z" fill="#A6F0D8" fillOpacity="0.55" stroke="#E8C476" strokeWidth="1" />
            <path d="M4 -2 C20 -16, 28 -4, 14 6 Z" fill="#A6F0D8" fillOpacity="0.55" stroke="#E8C476" strokeWidth="1" />
            <ellipse cx="0" cy="1" rx="5.5" ry="12" fill="#3B2B1E" stroke="#E8C476" strokeWidth="1.2" />
            <circle cx="-2.5" cy="-8" r="1.6" fill="#E34B42" />
            <circle cx="2.5" cy="-8" r="1.6" fill="#E34B42" />
          </g>
        </g>
      )}

      {variant === "fixed-travel" && (
        <g>
          {/* Extended Palm Receiving Emerald Butterfly */}
          <path
            d="M122 288 Q154 296 184 282 L208 268 Q215 270 212 278 L192 298 Q162 314 126 302 Z"
            fill="#CFC7B9"
            stroke="#2D2926"
            strokeWidth="1.1"
          />
          {/* Glowing Emerald Fixed Immortal Travel Butterfly */}
          <g transform="translate(174, 246)" filter={`url(#${uid}-glow)`}>
            <circle cx="0" cy="0" r="24" fill="#68BBA2" fillOpacity="0.32" />
            <path d="M0 0 C-18 -24, -34 -10, -22 8 C-14 16, -4 10, 0 4 Z" fill="#8BF5CE" fillOpacity="0.82" stroke="#D7FFF0" strokeWidth="1" />
            <path d="M0 0 C18 -24, 34 -10, 22 8 C14 16, 4 10, 0 4 Z" fill="#8BF5CE" fillOpacity="0.82" stroke="#D7FFF0" strokeWidth="1" />
            <path d="M0 4 C-12 10, -16 24, -6 26 C-1 26, 0 14, 0 8 Z" fill="#5BA890" fillOpacity="0.8" />
            <path d="M0 4 C12 10, 16 24, 6 26 C1 26, 0 14, 0 8 Z" fill="#5BA890" fillOpacity="0.8" />
            <ellipse cx="0" cy="5" rx="2" ry="11" fill="#1F6A54" />
          </g>

          {/* Classical Vertical Calligraphy Accent */}
          {lang === "zh" ? (
            <g fill="#EAE3D5" fillOpacity="0.82" fontFamily="serif" fontSize="14" fontWeight="600">
              {["荡", "魂", "山", "上", "石", "人", "泪"].map((ch, idx) => (
                <text key={ch + idx} x="56" y={108 + idx * 20} textAnchor="middle">
                  {ch}
                </text>
              ))}
              {["定", "仙", "游", "走", "魔", "向", "北"].map((ch, idx) => (
                <text key={ch + idx} x="32" y={128 + idx * 20} textAnchor="middle">
                  {ch}
                </text>
              ))}
            </g>
          ) : (
            <g fill="#EAE3D5" fillOpacity="0.65" fontFamily="monospace" fontSize="9" fontWeight="600" letterSpacing="0.16em">
              <text x="36" y="120" textAnchor="middle" transform="rotate(-90 36 120)">
                FIXED IMMORTAL TRAVEL
              </text>
              <text x="56" y="164" textAnchor="middle" transform="rotate(-90 56 164)">
                RANK VI · SPACE PATH
              </text>
            </g>
          )}
        </g>
      )}

      {variant === "portrait" && (
        <g>
          {/* Subtle Floating Ink Mist + Cinnabar Seal */}
          <path
            d="M36 290 Q110 264 168 286 T292 276"
            fill="none"
            stroke="#C83E37"
            strokeOpacity="0.28"
            strokeWidth="1.4"
          />
          <g transform="translate(30, 32)">
            <rect x="0" y="0" width="26" height="26" rx="4" fill="#AE2F29" fillOpacity="0.18" stroke="#C83E37" strokeWidth="1.4" />
            <text x="13" y="18" textAnchor="middle" fill="#E87A72" fontSize="13" fontWeight="700" fontFamily="serif">
              {lang === "zh" ? "魔" : "FY"}
            </text>
          </g>
        </g>
      )}

      {/* Archival Inner Hairline Border */}
      <rect
        x="10"
        y="10"
        width="300"
        height="380"
        rx="10"
        fill="none"
        stroke="#E8C476"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
    </svg>
  );
}
