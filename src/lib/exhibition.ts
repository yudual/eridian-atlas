export interface BilingualText {
  en: string;
  zh: string;
}

export type ExhibitionWingId = "overview" | "system" | "world" | "cast" | "guide";

export type NovelThemeKey = "gold" | "cinnabar" | "jade" | "talisman" | "neutral";

export interface ExhibitionWingMeta {
  id: ExhibitionWingId;
  index: string;
  en: string;
  zh: string;
}

export const EXHIBITION_WINGS: ExhibitionWingMeta[] = [
  { id: "overview", index: "01", en: "Overview", zh: "概览" },
  { id: "system", index: "02", en: "System", zh: "体系" },
  { id: "world", index: "03", en: "World", zh: "世界" },
  { id: "cast", index: "04", en: "Cast", zh: "人物" },
  { id: "guide", index: "05", en: "Guide", zh: "导读" },
];

export interface ExhibitionThemeTokens {
  text: string;
  hoverText: string;
  groupHoverText: string;
  bgDot: string;
  borderActive: string;
  borderSoft: string;
  borderHover: string;
  pillActive: string;
  badge: string;
  chipActive: string;
  callout: string;
  quoteBorder: string;
  formulaTag: string;
  plate: string;
  btn: string;
  progressGradient: string;
  cssVar: string;
  secondaryCssVar: string;
  ambientEmberRgb: string;
  ambientDustRgb: string;
}

export const THEME_TOKENS: Record<NovelThemeKey, ExhibitionThemeTokens> = {
  gold: {
    text: "text-gold",
    hoverText: "hover:text-gold",
    groupHoverText: "group-hover:text-gold",
    bgDot: "bg-gold",
    borderActive: "border-gold",
    borderSoft: "border-gold/30",
    borderHover: "hover:border-gold/50",
    pillActive: "border-gold/45 bg-gold/12",
    badge: "bg-gold/15 text-gold",
    chipActive: "border-gold/45 bg-gold/12 text-gold",
    callout: "border-gold/30 bg-gold/5",
    quoteBorder: "border-gold",
    formulaTag: "border-gold/30 bg-gold/10 text-gold",
    plate: "surface-plate-gold",
    btn: "btn-luxury-gold",
    progressGradient: "from-gold-dim via-gold to-gold-bright",
    cssVar: "--rgb-gold",
    secondaryCssVar: "--rgb-crimson",
    ambientEmberRgb: "232, 196, 118",
    ambientDustRgb: "180, 192, 220",
  },
  cinnabar: {
    text: "text-cinnabar",
    hoverText: "hover:text-cinnabar",
    groupHoverText: "group-hover:text-cinnabar",
    bgDot: "bg-cinnabar",
    borderActive: "border-cinnabar",
    borderSoft: "border-cinnabar/30",
    borderHover: "hover:border-cinnabar/45",
    pillActive: "border-cinnabar/45 bg-cinnabar/12",
    badge: "bg-cinnabar/12 text-cinnabar",
    chipActive: "border-cinnabar/45 bg-cinnabar/12 text-cinnabar",
    callout: "border-cinnabar/30 bg-cinnabar/5",
    quoteBorder: "border-cinnabar",
    formulaTag: "border-cinnabar/30 bg-cinnabar/10 text-cinnabar",
    plate: "surface-plate-cinnabar",
    btn: "btn-luxury-cinnabar",
    progressGradient: "from-cinnabar via-cinnabar to-jade",
    cssVar: "--rgb-cinnabar",
    secondaryCssVar: "--rgb-jade",
    ambientEmberRgb: "200, 62, 55",
    ambientDustRgb: "140, 175, 165",
  },
  jade: {
    text: "text-jade",
    hoverText: "hover:text-jade",
    groupHoverText: "group-hover:text-jade",
    bgDot: "bg-jade",
    borderActive: "border-jade",
    borderSoft: "border-jade/30",
    borderHover: "hover:border-jade/45",
    pillActive: "border-jade/45 bg-jade/12",
    badge: "bg-jade/15 text-jade",
    chipActive: "border-jade/45 bg-jade/12 text-jade",
    callout: "border-jade/30 bg-jade/5",
    quoteBorder: "border-jade",
    formulaTag: "border-jade/30 bg-jade/10 text-jade",
    plate: "surface-plate-jade",
    btn: "btn-luxury-jade",
    progressGradient: "from-jade via-jade to-gold",
    cssVar: "--rgb-jade",
    secondaryCssVar: "--rgb-gold",
    ambientEmberRgb: "104, 187, 162",
    ambientDustRgb: "223, 193, 128",
  },
  talisman: {
    text: "text-talisman",
    hoverText: "hover:text-talisman",
    groupHoverText: "group-hover:text-talisman",
    bgDot: "bg-talisman",
    borderActive: "border-talisman",
    borderSoft: "border-talisman/30",
    borderHover: "hover:border-talisman/45",
    pillActive: "border-talisman/45 bg-talisman/12",
    badge: "bg-talisman/12 text-talisman",
    chipActive: "border-talisman/45 bg-talisman/12 text-talisman",
    callout: "border-talisman/30 bg-talisman/5",
    quoteBorder: "border-talisman",
    formulaTag: "border-talisman/30 bg-talisman/10 text-talisman",
    plate: "surface-plate-talisman",
    btn: "btn-luxury-talisman",
    progressGradient: "from-talisman via-talisman to-ether",
    cssVar: "--rgb-talisman",
    secondaryCssVar: "--rgb-ether",
    ambientEmberRgb: "212, 122, 136",
    ambientDustRgb: "120, 178, 172",
  },
  neutral: {
    text: "text-ink",
    hoverText: "hover:text-ink",
    groupHoverText: "group-hover:text-ink",
    bgDot: "bg-ink-muted",
    borderActive: "border-line/35",
    borderSoft: "border-line/15",
    borderHover: "hover:border-line/30",
    pillActive: "border-line/25 bg-stage",
    badge: "bg-stage text-ink-secondary",
    chipActive: "border-line/30 bg-stage text-ink",
    callout: "border-line/15 bg-stage/60",
    quoteBorder: "border-line/30",
    formulaTag: "border-line/20 bg-stage text-ink-secondary",
    plate: "surface-plate",
    btn: "btn-luxury-gold",
    progressGradient: "from-line/40 via-ink-muted to-ink",
    cssVar: "--rgb-gold",
    secondaryCssVar: "--rgb-line",
    ambientEmberRgb: "223, 193, 128",
    ambientDustRgb: "180, 192, 220",
  },
};

export function getNovelThemeTokens(theme?: NovelThemeKey): ExhibitionThemeTokens {
  return THEME_TOKENS[theme ?? "gold"] ?? THEME_TOKENS.gold;
}
