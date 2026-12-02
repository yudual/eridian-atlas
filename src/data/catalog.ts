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
    theme: "gold",
    tagline: "22 Pathways · 9 Sefirot · Tarot Club",
    zhTagline: "22条途径 · 九大源质 · 塔罗会",
    summary:
      "Explore all 22 Beyonder Pathways across 220 sequences, uncover the 9 Sefirot, trace the Five Epochs, and inspect the Tarot Club and character bonds.",
    zhSummary:
      "完整拆解 22 条非凡途径与 220 级序列、九大源质归属、五纪元隐秘历史地层，以及灰雾之上的塔罗会与人物关系星图。",
    highlights: [
      { en: "22 Pathways / 220 Seq", zh: "22 途径 · 220 序列" },
      { en: "9 Sefirot", zh: "九大源质" },
      { en: "Five Epochs", zh: "五纪元地层" },
      { en: "Tarot Club", zh: "塔罗会卡牌" },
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
    accentHex: "#C84B43",
    theme: "cinnabar",
    tagline: "9 Gu Ranks · 10 Venerables · Five Regions",
    zhTagline: "一至九转 · 十大尊者 · 五域两天",
    summary:
      "Climb Ranks 1–9 of Gu cultivation, explore the Five Regions and Two Heavens, follow Fang Yuan’s 500-year march, and read the Legends of Ren Zu.",
    zhSummary:
      "系统梳理一至九转真元与仙元体系、古今十大尊者档案、五域两天地理格局、方源五百年逆流时间线与《人祖传》寓言。",
    highlights: [
      { en: "Ranks 1–9 Gu", zh: "一至九转境界" },
      { en: "10 Venerables", zh: "十大九转尊者" },
      { en: "Five Regions", zh: "五域两天地图" },
      { en: "Legends of Ren Zu", zh: "《人祖传》寓言" },
    ],
  },
  {
    id: "rmji",
    index: "03",
    title: "A Record of a Mortal’s Journey to Immortality",
    zhTitle: "凡人修仙传",
    author: "Wang Yu",
    zhAuthor: "忘语",
    href: null,
    status: "upcoming",
    genre: "cultivation",
    genreLabel: "Classic Xianxia",
    zhGenreLabel: "经典凡人流修仙",
    accentHex: "#6CA892",
    theme: "neutral",
    tagline: "Human Realm → Spirit Realm → Immortal Realm",
    zhTagline: "人界 · 灵界 · 仙界修真体系",
    summary:
      "Han Li’s pragmatic ascension across realms, iconic treasures, and the classic Qi-to-Mahayana cultivation hierarchy.",
    zhSummary:
      "韩立从七玄门起步跨越人界、灵界至仙界的修炼境界、核心法宝与经典阵法图谱。",
    highlights: [
      { en: "Cultivation Realms", zh: "经典修真境界" },
      { en: "Heavenly Treasures", zh: "玄天之宝" },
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
    zhGenreLabel: "中式民俗克系",
    accentHex: "#A87C7C",
    theme: "neutral",
    tagline: "Siming · Dual-Reality Delusions · Sit-Forgetting Dao",
    zhTagline: "司命体系 · 双重现实 · 坐忘道",
    summary:
      "A visual guide to Li Huowang’s fractured worlds, the Siming hierarchy, and Chinese folk-horror sects.",
    zhSummary:
      "李火旺的双重现实对照、大傩司命位格体系与坐忘道、监天司等势力图解。",
    highlights: [
      { en: "Siming Hierarchy", zh: "司命位格" },
      { en: "Dual Reality", zh: "双重世界线" },
    ],
  },
];
