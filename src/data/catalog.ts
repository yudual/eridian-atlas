export type NovelGenre = "mystery" | "cultivation" | "horror";

export interface NovelCatalogItem {
  id: string;
  index: string;
  title: string;
  zhTitle: string;
  author: string;
  zhAuthor: string;
  href: string | null;
  status: "live" | "upcoming";
  genre: NovelGenre;
  genreLabel: string;
  zhGenreLabel: string;
  accentHex: string;
  accentLightHex: string;
  theme: "gold" | "cinnabar" | "neutral";
  tagline: string;
  zhTagline: string;
  summary: string;
  zhSummary: string;
  highlights: { en: string; zh: string }[];
  /** Future slot for custom character/key-art illustration */
  coverImage?: string;
}

export const NOVEL_CATALOG: NovelCatalogItem[] = [
  {
    id: "lotm",
    index: "01",
    title: "Lord of the Mysteries",
    zhTitle: "诡秘之主",
    author: "Cuttlefish That Loves Diving",
    zhAuthor: "爱潜水的乌贼",
    href: "/novels/lord-of-the-mysteries",
    status: "live",
    genre: "mystery",
    genreLabel: "Xuanhuan · Mystery",
    zhGenreLabel: "西幻 · 诡秘悬疑",
    accentHex: "#DFC180",
    accentLightHex: "#94681E",
    theme: "gold",
    tagline: "22 Pathways · 9 Sefirot · Tarot Club",
    zhTagline: "22条途径 · 九大源质 · 塔罗会",
    summary:
      "22 Pathways, 9 Sefirot, and Tarot Club dossiers—mapped in spoiler-safe clarity.",
    zhSummary:
      "22 条非凡途径、九大源质与塔罗会图鉴，一图看懂且全程防剧透。",
    coverImage: "/images/art/lotm-hero.png",
    highlights: [
      { en: "22 Pathways", zh: "22 条途径" },
      { en: "9 Sefirot", zh: "九大源质" },
      { en: "Tarot Club", zh: "塔罗会图鉴" },
    ],
  },
  {
    id: "ri",
    index: "02",
    title: "Reverend Insanity",
    zhTitle: "蛊真人",
    author: "Gu Zhen Ren",
    zhAuthor: "蛊真人",
    href: "/novels/reverend-insanity",
    status: "live",
    genre: "cultivation",
    genreLabel: "Dark Xianxia",
    zhGenreLabel: "黑暗仙侠 · 蛊道",
    accentHex: "#D95850",
    accentLightHex: "#AE2F29",
    theme: "cinnabar",
    tagline: "9 Gu Ranks · 10 Venerables · Five Regions",
    zhTagline: "一至九转 · 十大尊者 · 五域两天",
    summary:
      "Ranks 1–9 Gu progression, Ten Venerables, Five Regions map, and Fang Yuan’s 500-year march.",
    zhSummary:
      "一至九转修仙梯、十大尊者、五域两天舆图与方源五百年逆流路。",
    coverImage: "/images/art/ri-hero.png",
    highlights: [
      { en: "Ranks 1–9 Gu", zh: "一至九转" },
      { en: "10 Venerables", zh: "十大尊者" },
      { en: "Legends of Ren Zu", zh: "人祖传寓言" },
    ],
  },
  {
    id: "rmji",
    index: "03",
    title: "A Record of a Mortal’s Journey",
    zhTitle: "凡人修仙传",
    author: "Wang Yu",
    zhAuthor: "忘语",
    href: null,
    status: "upcoming",
    genre: "cultivation",
    genreLabel: "Classic Xianxia",
    zhGenreLabel: "经典凡人流",
    accentHex: "#68BBA2",
    accentLightHex: "#1F6A54",
    theme: "neutral",
    tagline: "Human · Spirit · Immortal Realms",
    zhTagline: "人界 · 灵界 · 仙界",
    summary:
      "Han Li’s grounded realm-by-realm cultivation path, iconic treasures, and classic formations.",
    zhSummary:
      "韩立跨越人界、灵界至仙界的修真境界、法宝与经典阵法图谱。",
    highlights: [
      { en: "Realms Guide", zh: "修真境界" },
      { en: "Treasures", zh: "核心法宝" },
    ],
  },
  {
    id: "dao-bizarre",
    index: "04",
    title: "Dao of the Bizarre Immortal",
    zhTitle: "道诡异仙",
    author: "Foxtail’s Pen",
    zhAuthor: "狐尾的笔",
    href: null,
    status: "upcoming",
    genre: "horror",
    genreLabel: "Folk Horror Xianxia",
    zhGenreLabel: "民俗克系修仙",
    accentHex: "#B58383",
    accentLightHex: "#875353",
    theme: "neutral",
    tagline: "Siming · Dual Reality · Sit-Forgetting",
    zhTagline: "司命 · 双重现实 · 坐忘道",
    summary:
      "Li Huowang’s fractured realities, the Siming hierarchy, and folk-horror cultivation sects.",
    zhSummary:
      "李火旺的双重现实对照、大傩司命位格与坐忘道、监天司势力图解。",
    highlights: [
      { en: "Siming Tiers", zh: "司命位格" },
      { en: "Dual Reality", zh: "双重世界" },
    ],
  },
];
