import type { NovelThemeKey } from "@/lib/exhibition";

export type NovelGenre = "mystery" | "cultivation" | "horror";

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
  theme: NovelThemeKey;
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
  },
  {
    id: "dao-bizarre",
    index: "03",
    title: "Dao of the Bizarre Immortal",
    zhTitle: "道诡异仙",
    shortTitle: "Dao Bizarre",
    zhShortTitle: "道诡",
    author: "Foxtail Quill",
    zhAuthor: "狐尾的笔",
    href: "/novels/dao-of-the-bizarre-immortal",
    status: "live",
    featured: true,
    genre: "horror",
    genreLabel: "Folk Horror Xianxia",
    zhGenreLabel: "民俗克系修仙",
    scaleLabel: { en: "5 Vols · 1,021 Ch.", zh: "五卷 · 1021 章" },
    accentHex: "#D47A88",
    accentLightHex: "#8F2D42",
    theme: "talisman",
    tagline: "50 Heavenly Daos · 5 Histories · Dual Reality",
    zhTagline: "五十天道 · 五重历史 · 真假双界",
    summary:
      "Siming pantheon, triple-world projection helix, five parallel histories, and Li Huowang's fractured path.",
    zhSummary:
      "白玉京司命位格、三维投影宇宙、五重并行历史与李火旺真假交织之路。",
    coverImage: "/images/art/dao-hero.webp",
    highlights: [
      { en: "Siming Pantheon", zh: "司命图谱" },
      { en: "Triple-World Helix", zh: "三界投影" },
      { en: "Folk Horror", zh: "民俗考据" },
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

export function getNextLiveNovel(
  currentId: string
): NovelCatalogItem | undefined {
  const live = getLiveNovels();
  if (live.length < 2) return undefined;
  const idx = live.findIndex((item) => item.id === currentId);
  if (idx === -1) return live[0];
  return live[(idx + 1) % live.length];
}

export function getNovelTheme(novelId?: string | null): NovelThemeKey {
  if (!novelId) return "gold";
  return getNovelById(novelId)?.theme ?? "gold";
}
