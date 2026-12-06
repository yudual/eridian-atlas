export type NovelGenre = "mystery" | "cultivation" | "horror";

export interface ChapterNavItem {
  id: string;
  label: string;
  zhLabel: string;
}

export const GENRE_META: Record<NovelGenre, { en: string; zh: string }> = {
  mystery: { en: "Mystery & Occult", zh: "诡秘悬疑" },
  cultivation: { en: "Xianxia & Cultivation", zh: "仙侠修真" },
  horror: { en: "Folk Horror", zh: "民俗诡异" },
};

export interface NovelCatalogItem {
  id: string;
  index: string;
  title: string;
  zhTitle: string;
  shortTitle: string;
  zhShortTitle: string;
  author: string;
  zhAuthor: string;
  href: string | null;
  status: "live" | "upcoming";
  featured?: boolean;
  genre: NovelGenre;
  genreLabel: string;
  zhGenreLabel: string;
  scaleLabel: { en: string; zh: string };
  accentHex: string;
  accentLightHex: string;
  theme: "gold" | "cinnabar" | "neutral";
  tagline: string;
  zhTagline: string;
  summary: string;
  zhSummary: string;
  highlights: { en: string; zh: string }[];
  chapters?: ChapterNavItem[];
  /** Future slot for custom character/key-art illustration */
  coverImage?: string;
}

export const NOVEL_CATALOG: NovelCatalogItem[] = [
  {
    id: "lotm",
    index: "01",
    title: "Lord of the Mysteries",
    zhTitle: "诡秘之主",
    shortTitle: "LotM",
    zhShortTitle: "诡秘",
    author: "Cuttlefish That Loves Diving",
    zhAuthor: "爱潜水的乌贼",
    href: "/novels/lord-of-the-mysteries",
    status: "live",
    featured: true,
    genre: "mystery",
    genreLabel: "Xuanhuan · Mystery",
    zhGenreLabel: "西幻 · 诡秘悬疑",
    scaleLabel: { en: "8 Vols · 1,432 Ch.", zh: "八卷 · 1432 章" },
    accentHex: "#DFC180",
    accentLightHex: "#94681E",
    theme: "gold",
    tagline: "22 Pathways · 9 Sefirot · Tarot Club",
    zhTagline: "22条途径 · 九大源质 · 塔罗会",
    summary:
      "22 Pathways, 9 Sefirot, and Tarot Club dossiers—mapped in visual clarity.",
    zhSummary:
      "22 条非凡途径、九大源质与塔罗会图鉴，一图看懂全部设定。",
    coverImage: "/images/art/lotm-hero.webp",
    highlights: [
      { en: "22 Pathways", zh: "22 条途径" },
      { en: "9 Sefirot", zh: "九大源质" },
      { en: "Tarot Club", zh: "塔罗会图鉴" },
    ],
    chapters: [
      { id: "overview", label: "Overview", zhLabel: "概览" },
      { id: "pathways", label: "Pathways", zhLabel: "22途径" },
      { id: "sefirot", label: "Sefirot", zhLabel: "九大源质" },
      { id: "epochs", label: "Epochs", zhLabel: "五纪元" },
      { id: "tarot-club", label: "Tarot Club", zhLabel: "塔罗会" },
      { id: "culture", label: "Culture", zhLabel: "圈内文化" },
    ],
  },
  {
    id: "ri",
    index: "02",
    title: "Reverend Insanity",
    zhTitle: "蛊真人",
    shortTitle: "Reverend Insanity",
    zhShortTitle: "蛊真人",
    author: "Gu Zhen Ren",
    zhAuthor: "蛊真人",
    href: "/novels/reverend-insanity",
    status: "live",
    featured: true,
    genre: "cultivation",
    genreLabel: "Dark Xianxia",
    zhGenreLabel: "黑暗仙侠 · 蛊道",
    scaleLabel: { en: "6 Books · 2,334 Ch.", zh: "六卷 · 2334 章" },
    accentHex: "#D95850",
    accentLightHex: "#AE2F29",
    theme: "cinnabar",
    tagline: "9 Gu Ranks · 10 Venerables · Five Regions",
    zhTagline: "一至九转 · 十大尊者 · 五域两天",
    summary:
      "Ranks 1–9 Gu progression, Ten Venerables, Five Regions map, and Fang Yuan’s 500-year march.",
    zhSummary:
      "一至九转修仙梯、十大尊者、五域两天舆图与方源五百年逆流路。",
    coverImage: "/images/art/ri-hero.webp",
    highlights: [
      { en: "Ranks 1–9 Gu", zh: "一至九转" },
      { en: "10 Venerables", zh: "十大尊者" },
      { en: "Legends of Ren Zu", zh: "人祖传寓言" },
    ],
    chapters: [
      { id: "overview", label: "Overview", zhLabel: "概览" },
      { id: "nine-ranks", label: "Nine Ranks", zhLabel: "一至九转" },
      { id: "gu-system", label: "Gu & Paths", zhLabel: "名蛊杀招" },
      { id: "fang-yuan", label: "Fang Yuan", zhLabel: "方源与诗词" },
      { id: "culture", label: "Culture", zhLabel: "读者文化" },
    ],
  },
  {
    id: "rmji",
    index: "03",
    title: "A Record of a Mortal’s Journey",
    zhTitle: "凡人修仙传",
    shortTitle: "RMJI",
    zhShortTitle: "凡人",
    author: "Wang Yu",
    zhAuthor: "忘语",
    href: null,
    status: "upcoming",
    genre: "cultivation",
    genreLabel: "Classic Xianxia",
    zhGenreLabel: "经典凡人流",
    scaleLabel: { en: "3 Realms · Classic", zh: "人灵仙三界 · 经典" },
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
    shortTitle: "Dao Bizarre",
    zhShortTitle: "道诡",
    author: "Foxtail’s Pen",
    zhAuthor: "狐尾的笔",
    href: null,
    status: "upcoming",
    genre: "horror",
    genreLabel: "Folk Horror Xianxia",
    zhGenreLabel: "民俗克系修仙",
    scaleLabel: { en: "Folk Horror · Completed", zh: "民俗克系 · 已完结" },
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

export function getLiveNovels(): NovelCatalogItem[] {
  return NOVEL_CATALOG.filter((item) => item.status === "live" && Boolean(item.href));
}

export function getUpcomingNovels(): NovelCatalogItem[] {
  return NOVEL_CATALOG.filter((item) => item.status === "upcoming");
}

export function getFeaturedNovels(limit = 4): NovelCatalogItem[] {
  const live = getLiveNovels();
  const featured = live.filter((item) => item.featured);
  const pool = featured.length > 0 ? featured : live;
  return pool.slice(0, limit);
}

export function getNovelById(id: string): NovelCatalogItem | undefined {
  return NOVEL_CATALOG.find((item) => item.id === id);
}

export function getNovelByPathname(
  pathname: string | null
): NovelCatalogItem | undefined {
  if (!pathname) return undefined;
  return NOVEL_CATALOG.find(
    (item) => Boolean(item.href) && pathname.startsWith(item.href as string)
  );
}
