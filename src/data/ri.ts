import type { SpoilerLevel } from "@/context/SpoilerContext";

export interface GuRank {
  rank: number;
  title: string;
  zhTitle: string;
  realm: "Mortal" | "Ascension" | "Immortal" | "Venerable";
  essenceColor: string;
  essenceHex: string;
  capacity: string;
  powerScale: number;
  description: string;
  tribulationNote?: string;
}

export interface Venerable {
  id: string;
  name: string;
  zhName: string;
  sealChar: string;
  era: string;
  path: string;
  alignment: "Righteous" | "Demonic";
  color: string;
  signature: string;
}

export interface RenZuParable {
  id: string;
  title: string;
  zhTitle: string;
  guFeatured: string;
  teaser: string;
  parable: string;
  meaning: string;
}

export interface FangYuanMoment {
  id: string;
  title: string;
  zhTitle: string;
  guName: string;
  summary: string;
  quote: string;
}

export interface FangYuanPoem {
  id: string;
  title: string;
  zhTitle: string;
  chapterRef: string;
  zhChapterRef: string;
  category: "canon" | "fandom";
  lines: string[];
  zhLines: string[];
  context: string;
  zhContext: string;
  spoilerLevel: SpoilerLevel;
}

export interface RiCorePrinciple {
  id: string;
  title: string;
  zhTitle: string;
  summary: string;
  detail: string;
}

export interface TimelineMilestone {
  id: string;
  era: string;
  title: string;
  zhTitle: string;
  rank: string;
  summary: string;
  spoilerLevel: SpoilerLevel;
}

export interface FiveRegion {
  id: string;
  name: string;
  zhName: string;
  wallName: string;
  wallZhName: string;
  terrain: string;
  rulingPower: string;
  landmarks: string;
  fangYuanArc: string;
  spoilerLevel: SpoilerLevel;
  color: string;
  svgPath: string;
  labelX: number;
  labelY: number;
}

export interface RiCultureMeme {
  id: string;
  tag: string;
  title: string;
  zhTerm: string;
  teaser: string;
  deepDive: string;
  classicQuote: string;
}

export interface ApertureGrade {
  id: string;
  grade: string;
  zhGrade: string;
  capacityRange: string;
  zhCapacityRange: string;
  ceiling: string;
  zhCeiling: string;
  percent: number;
  color: string;
  note: string;
  zhNote: string;
}

export interface IconicGuWorm {
  id: string;
  name: string;
  zhName: string;
  rank: string;
  zhRank: string;
  path: string;
  zhPath: string;
  sealChar: string;
  accent: string;
  spoilerLevel: SpoilerLevel;
  ability: string;
  zhAbility: string;
  nurtureCost: string;
  zhNurtureCost: string;
  iconicScene: string;
  zhIconicScene: string;
}

export interface AttainmentStage {
  level: number;
  title: string;
  zhTitle: string;
  summary: string;
  zhSummary: string;
  example: string;
  zhExample: string;
}

export interface CombatPillar {
  id: string;
  role: string;
  zhRole: string;
  guExample: string;
  zhGuExample: string;
  killerMoveExample: string;
  zhKillerMoveExample: string;
  desc: string;
  zhDesc: string;
}

export const RI_CORE_PRINCIPLES: RiCorePrinciple[] = [
  {
    id: "gu-dao",
    title: "Gu Are Fragments of the Great Dao",
    zhTitle: "蛊是天地真精",
    summary: "Man is the spirit of all living beings; Gu are the essence of heaven and earth.",
    detail:
      "Every Gu worm—from tiny Moonlight Gu to Rank 9 Fate Gu—encapsulates a living Dao Mark law. Mastering them hinges on three lifelong words: Nurture (feeding), Refine (recipes), and Use (primeval or immortal essence).",
  },
  {
    id: "resources",
    title: "Nurture, Refine, Use — Ruthless Tradeoffs",
    zhTitle: "养 · 炼 · 用 与资源博弈",
    summary: "Gu Recipes are harder currency than spirit stones; one recipe can buy a life.",
    detail:
      "Gu Zhen Ren treats cultivation like cold political economy: righteous clans monopolize spirit springs behind noble slogans while lone demonic cultivators gamble everything for a single Immortal Gu—which is strictly one-of-a-kind across the world.",
  },
  {
    id: "defy-fate",
    title: "Defying Heaven’s Will & Fate",
    zhTitle: "逆天而行 · 粉碎宿命",
    summary: "Fate Gu scripts every creature's destiny—unless an Otherworldly Demon shatters the loom.",
    detail:
      "Only a soul born outside the Gu World possesses the half-exempt variable needed to rewrite Fate itself. Fang Yuan's 500-year march aims to break every chain above him—including Tribulations, Lifespan, and Heaven's Will.",
  },
];

export const GU_RANKS: GuRank[] = [
  {
    rank: 1,
    title: "Green Copper Primeval",
    zhTitle: "一转 · 青铜真元",
    realm: "Mortal",
    essenceColor: "Green Copper",
    essenceHex: "#4F8F77",
    capacity: "Aperture Awakening",
    powerScale: 10,
    description:
      "Using Hope Gu, a fifteen-year-old awakens their inner sea of primeval essence. Talent grades (A/B/C/D and the mythical Ten Extreme Physiques) dictate maximum capacity—unless one defies heaven.",
  },
  {
    rank: 2,
    title: "Red Iron Primeval",
    zhTitle: "二转 · 赤铁真元",
    realm: "Mortal",
    essenceColor: "Red Iron",
    essenceHex: "#B54D43",
    capacity: "Clan Backbone",
    powerScale: 20,
    description:
      "Veteran sect warriors and caravan guards. Gu worms begin combining into tactical Killer Moves, turning mortals into walking arsenals.",
  },
  {
    rank: 3,
    title: "White Silver Primeval",
    zhTitle: "三转 · 白银真元",
    realm: "Mortal",
    essenceColor: "White Silver",
    essenceHex: "#CBD2DC",
    capacity: "Clan Elders",
    powerScale: 32,
    description:
      "The ruling pillar of mortal clans. Advancing past Rank 3 requires tempering the aperture walls through brutal battle and resource monopolies.",
  },
  {
    rank: 4,
    title: "Yellow Gold Primeval",
    zhTitle: "四转 · 黄金真元",
    realm: "Mortal",
    essenceColor: "Yellow Gold",
    essenceHex: "#E3B85A",
    capacity: "Clan Leaders",
    powerScale: 45,
    description:
      "Legends of the Southern Border mountains. A single Rank 4 peak Gu Master can slaughter thousands of lower cultivators.",
  },
  {
    rank: 5,
    title: "Purple Crystal Primeval",
    zhTitle: "五转 · 紫晶真元",
    realm: "Mortal",
    essenceColor: "Purple Crystal",
    essenceHex: "#9A74C8",
    capacity: "Peak Mortal",
    powerScale: 58,
    description:
      "The absolute ceiling of mortality. Most geniuses die here—unable to survive the terrifying tri-part Ascension Calamity (Heaven, Earth, Human Qi) needed for Rank 6.",
  },
  {
    rank: 6,
    title: "Green Grape Immortal",
    zhTitle: "六转 · 青提仙元",
    realm: "Immortal",
    essenceColor: "Green Grape",
    essenceHex: "#5BA890",
    capacity: "Blessed Land",
    powerScale: 72,
    description:
      "Shatter your mortal aperture under Heaven's Tribulation to birth an inner pocket world—a Blessed Land. Even a single bead of Immortal Essence converts into infinite mortal essence.",
    tribulationNote: "Earthly Calamity / 10 yrs · Heavenly Tribulation / 100 yrs",
  },
  {
    rank: 7,
    title: "Red Date Immortal",
    zhTitle: "七转 · 红枣仙元",
    realm: "Immortal",
    essenceColor: "Red Date",
    essenceHex: "#C83E37",
    capacity: "100× Green Grape",
    powerScale: 82,
    description:
      "Dominant elders of Super Clans. Each step in Immortal Essence is a 100-fold leap in potency, while Earthly and Heavenly Tribulations arrive faster inside their accelerated aperture.",
    tribulationNote: "Earthly / 10 yrs · Heavenly / 50 yrs · Grand / 100 yrs",
  },
  {
    rank: 8,
    title: "White Litchi Immortal",
    zhTitle: "八转 · 白荔仙元",
    realm: "Immortal",
    essenceColor: "White Litchi",
    essenceHex: "#F1ECE1",
    capacity: "Grotto-Heaven",
    powerScale: 91,
    description:
      "Supreme overlords below the Venerables. Their aperture becomes an expansive Grotto-Heaven, yet each Myriad Tribulation can wipe out centuries of accumulation.",
    tribulationNote: "Heavenly / 10 yrs · Grand / 50 yrs · Myriad / 100 yrs",
  },
  {
    rank: 9,
    title: "Yellow Apricot Sovereign",
    zhTitle: "九转 · 黄杏仙元",
    realm: "Venerable",
    essenceColor: "Yellow Apricot",
    essenceHex: "#E8C476",
    capacity: "Dao Lord · Venerable",
    powerScale: 100,
    description:
      "Invincible Dao Lords who refine all Dao Marks of their path across heaven and earth. Only 10 existed across three million years—until Fang Yuan shattered Fate and ascended as the 11th.",
    tribulationNote: "Grand / 10 yrs · Myriad / 50 yrs · Chaotic Disaster / 100 yrs",
  },
];

export const APERTURE_GRADES: ApertureGrade[] = [
  {
    id: "ten-extreme",
    grade: "Ten Extreme Physiques",
    zhGrade: "十绝体",
    capacityRange: "100% Pure Essence",
    zhCapacityRange: "十成真元 · 绝世天骄",
    ceiling: "Rank 6+ (or explode)",
    zhCeiling: "必成蛊仙 / 爆体而亡",
    percent: 100,
    color: "#E8C476",
    note: "Mythical apertures brimming with 100% primeval essence—like Ancient Moon Desolate Yin or Verdant Great Sun. Unstoppable growth, yet fatal if not ascended in time.",
    zhNote: "古月阴荒、太日阳莽等十绝奇体，十成满窍真元，修行一日千里却极易被空窍撑爆。",
  },
  {
    id: "grade-a",
    grade: "Grade A Aptitude",
    zhGrade: "甲等资质",
    capacityRange: "80% – 99%",
    zhCapacityRange: "八成至九成九",
    ceiling: "Rank 5 Peak",
    zhCeiling: "可冲击五转巅峰",
    percent: 88,
    color: "#5BA890",
    note: "Clan prodigies prized by super forces. With ample spirit stones, reaching Rank 5 peak and attempting Immortal Ascension is a realistic destiny.",
    zhNote: "家族倾力培养的核心天骄，只要资源不断，足以稳步修至五转巅峰并尝试升仙。",
  },
  {
    id: "grade-b",
    grade: "Grade B Aptitude",
    zhGrade: "乙等资质",
    capacityRange: "60% – 79%",
    zhCapacityRange: "六成至七成九",
    ceiling: "Rank 3 – 4",
    zhCeiling: "多止步三至四转",
    percent: 68,
    color: "#7BAEEB",
    note: "Reliable clan elders and sect backbones. Without rare aptitude-raising Gu, hitting Rank 5 demands extreme fortune.",
    zhNote: "各大山寨的长老与中流砥柱，无特殊奇遇通常难以突破四转门槛。",
  },
  {
    id: "grade-c",
    grade: "Grade C Aptitude (Fang Yuan)",
    zhGrade: "丙等资质（方源开局）",
    capacityRange: "40% – 59%",
    zhCapacityRange: "四成至五成九",
    ceiling: "Rank 2 – 3",
    zhCeiling: "常人多困于二转",
    percent: 46,
    color: "#C83E37",
    note: "Fang Yuan's starting body (44% aperture) on Qing Mao Mountain—mocked by his clan until he plundered Man-Beast Life Burial Gu and Liquor Worm to rewrite his ceiling.",
    zhNote: "方源重生后的四成四丙等残躯，被族人视作庸才，却靠血颅蛊、人兽葬生蛊等狠辣手段硬生生改命。",
  },
  {
    id: "grade-d",
    grade: "Grade D Aptitude",
    zhGrade: "丁等资质",
    capacityRange: "20% – 39%",
    zhCapacityRange: "二成至三成九",
    ceiling: "Rank 1 – 2",
    zhCeiling: "连蛊都难以喂饱",
    percent: 28,
    color: "#8E867B",
    note: "Trapped at the bottom of the Gu World—barely holding enough essence to feed a single Rank 1 Gu worm.",
    zhNote: "底层挣扎的凡俗资质，空窍真元稀薄，往往连温养两只一转蛊虫都捉襟见肘。",
  },
];

export const VENERABLES: Venerable[] = [
  { id: "primordial-origin", name: "Primordial Origin Immortal Venerable", zhName: "元始仙尊", sealChar: "始", era: "Remote Antiquity", path: "Qi & Enslavement", alignment: "Righteous", color: "#5BA890", signature: "Founded Heavenly Court and liberated humanity from variant humans." },
  { id: "star-constellation", name: "Star Constellation Immortal Venerable", zhName: "星宿仙尊", sealChar: "星", era: "Remote Antiquity", path: "Wisdom & Star", alignment: "Righteous", color: "#7BAEEB", signature: "Fused with Heaven's Will to plot three million years ahead." },
  { id: "limitless", name: "Limitless Demon Venerable", zhName: "无极魔尊", sealChar: "极", era: "Olden Antiquity", path: "Rule Path", alignment: "Demonic", color: "#9A74C8", signature: "Pursued Eternal Life inside Crazed Demon Cave with unfathomable Dao Marks." },
  { id: "reckless-savage", name: "Reckless Savage Demon Venerable", zhName: "狂蛮魔尊", sealChar: "狂", era: "Olden Antiquity", path: "Transformation & Strength", alignment: "Demonic", color: "#D9925B", signature: "'Men must be cool!' Turned brute strength and beast totems into supreme art." },
  { id: "red-lotus", name: "Red Lotus Demon Venerable", zhName: "红莲魔尊", sealChar: "莲", era: "Medieval Antiquity", path: "Time Path", alignment: "Demonic", color: "#C83E37", signature: "Creator of Spring Autumn Cicada who damaged Fate Gu across countless regressions." },
  { id: "genesis-lotus", name: "Genesis Lotus Immortal Venerable", zhName: "元莲仙尊", sealChar: "元", era: "Medieval Antiquity", path: "Wood & Painting", alignment: "Righteous", color: "#7C9B6E", signature: "Master of endless Immortal Essence, Karma Divine Tree, and Divine Emperor City." },
  { id: "thieving-heaven", name: "Thieving Heaven Demon Venerable", zhName: "盗天魔尊", sealChar: "盗", era: "Late Antiquity", path: "Theft & Space", alignment: "Demonic", color: "#6898C4", signature: "Otherworldly Demon from a mecha world trying to steal a way back home." },
  { id: "giant-sun", name: "Giant Sun Immortal Venerable", zhName: "巨阳仙尊", sealChar: "阳", era: "Late Antiquity", path: "Luck & Blood", alignment: "Righteous", color: "#E3B85A", signature: "Built Longevity Heaven and the Eighty-Eight True Yang Building in Northern Plains." },
  { id: "spectral-soul", name: "Spectral Soul Demon Venerable", zhName: "幽冥魔尊", sealChar: "魂", era: "Recent Era", path: "Soul & Killing", alignment: "Demonic", color: "#B54D43", signature: "Defied Heaven itself to forge Sovereign Immortal Fetus Gu across ten millennia." },
  { id: "paradise-earth", name: "Paradise Earth Immortal Venerable", zhName: "乐土仙尊", sealChar: "土", era: "Recent Era", path: "Earth & Heaven", alignment: "Righteous", color: "#9DB589", signature: "Healed the Five Regions and sought coexistence between humans and variant races." },
];

export const ICONIC_GU_WORMS: IconicGuWorm[] = [
  {
    id: "cicada",
    name: "Spring Autumn Cicada",
    zhName: "春秋蝉",
    rank: "Rank 6 · Vital Gu",
    zhRank: "六转仙蛊 · 本命蛊",
    path: "Time Path",
    zhPath: "宙道（光阴）",
    sealChar: "蝉",
    accent: "#5BA890",
    spoilerLevel: "safe",
    ability: "Carries the user's will backward upstream along the River of Time to rebirth in the past—at the price of detonating this life's entire accumulation.",
    zhAbility: "携带宿主的意志逆着光阴长河上游穿梭重来；飞一次便是重活一世，代价是先把这一世输干净。",
    nurtureCost: "Feeds on water of the River of Time",
    zhNurtureCost: "以光阴长河支流河水喂养",
    iconicScene: "Fang Yuan's first self-detonation atop Yi Tian Mountain, rewinding 500 years back to 15-year-old Qing Mao Mountain.",
    zhIconicScene: "前世被正道围攻绝境自爆，逆流五百年回到青茅山十五岁开窍前夕。",
  },
  {
    id: "fixed-immortal-travel",
    name: "Fixed Immortal Travel",
    zhName: "定仙游",
    rank: "Rank 6 Immortal Gu",
    zhRank: "六转空间仙蛊",
    path: "Space Path",
    zhPath: "宇道（传送）",
    sealChar: "游",
    accent: "#68BBA2",
    spoilerLevel: "mid",
    ability: "Teleports the user instantaneously to any memorized location across the Five Regions—ignoring vast distances once a clear mental image exists.",
    zhAbility: "只要心中有明确画面，即可无视万里山水瞬间传送至五域任意记忆坐标，天下大可去得。",
    nurtureCost: "Feeds on emerald green light / jade radiance",
    zhNurtureCost: "吞噬翠绿仙光与稀有玉精",
    iconicScene: "Refined in a legendary mortal gamble atop San Cha Mountain, letting Fang Yuan escape Righteous & Demonic overlords into Hu Immortal Blessed Land.",
    zhIconicScene: "三王山绝境强炼成仙蛊，高歌“今日暂且展翼去，明朝登仙笞凤凰”，飞入狐仙福地彻底跳出棋盘。",
  },
  {
    id: "perseverance",
    name: "Perseverance Gu",
    zhName: "坚持蛊",
    rank: "Rank 7 Legend Gu",
    zhRank: "七转传说仙蛊",
    path: "Human / Rule Path",
    zhPath: "人道 · 律道",
    sealChar: "坚",
    accent: "#C83E37",
    spoilerLevel: "mid",
    ability: "Cannot be refined by conventional recipes—only forged when a cultivator conquers Reverse Flow River purely on unbending human willpower.",
    zhAbility: "无法靠常规蛊方炼制，唯有在万仙退却的逆流河中不藉外力、只凭心志踏浪走到尽头方能成蛊。",
    nurtureCost: "Sustained by resolve & Reverse Flow water",
    zhNurtureCost: "以百折不挠之道心与逆流河水共鸣",
    iconicScene: "Chapter 1,285: Hunted by Rank 8 immortals with all Gu disabled, Fang Yuan walks forward into eternity and becomes Reverse Flow Protection Seal's core.",
    zhIconicScene: "第 1285 章逆流河绝境，所有外物失效之际方源炼成坚持蛊，随后创出逆流护身印硬抗八转。",
  },
  {
    id: "sovereign-fetus",
    name: "Sovereign Immortal Fetus Gu",
    zhName: "至尊仙胎蛊",
    rank: "Rank 9 (Used at Rank 6)",
    zhRank: "九转耗材仙蛊",
    path: "Human · Heaven",
    zhPath: "人道 · 全流派兼容",
    sealChar: "胎",
    accent: "#E8C476",
    spoilerLevel: "full",
    ability: "Creates a supreme Sovereign Immortal Body whose Dao Marks never conflict across paths—allowing multi-path cultivation with zero internal backlash.",
    zhAbility: "夺取天地造化重塑肉身，体内所有流派道痕互不排斥，打破“异流派道痕互斥削弱”的铁律。",
    nurtureCost: "Requires annexing Immortal Apertures to survive",
    zhNurtureCost: "必须不断吞并他人福地洞天以延缓饥饿反噬",
    iconicScene: "Spectral Soul spent 100,000 years refining it at Yi Tian Mountain—only for Fang Yuan to snatch it at the final heartbeat.",
    zhIconicScene: "幽冥魔尊谋划十万年炼成，却在义天山巅被方源截胡夺走，奠定日后多道兼修成尊之基。",
  },
  {
    id: "fate-gu",
    name: "Fate Gu",
    zhName: "宿命蛊",
    rank: "Rank 9 Immortal Gu",
    zhRank: "九转天道仙蛊",
    path: "Heaven Path",
    zhPath: "天道（宿命）",
    sealChar: "命",
    accent: "#9A74C8",
    spoilerLevel: "full",
    ability: "The spider-like loom of Heaven's Will that scripts birth, death, rise, and fall—guaranteeing humanity's reign yet forbidding Eternal Life.",
    zhAbility: "天意执掌众生轨迹的终极棋子，保障人族兴盛三百万年，却也把“永生”与“逆命”彻底锁死。",
    nurtureCost: "Nurtured by Heaven's Will & Heavenly Court",
    zhNurtureCost: "由天意与天庭历代仙尊以人道愿力供养",
    iconicScene: "Damaged by Red Lotus Demon Venerable and utterly destroyed by Fang Yuan in the Fate War, liberating all Five Regions.",
    zhIconicScene: "先被红莲魔尊击伤，最终在宿命大战中被方源彻底炼毁，从此天下再无既定之命。",
  },
];

export const COMBAT_PILLARS: CombatPillar[] = [
  {
    id: "attack",
    role: "Attack",
    zhRole: "攻伐 · 爆发",
    guExample: "Moonlight Gu / Strength Gu",
    zhGuExample: "月光蛊 / 全力以赴蛊",
    killerMoveExample: "Dragon Breath / Dragon Hammer",
    zhKillerMoveExample: "龙御上宾 · 撼世龙锤",
    desc: "Direct lethal projection—from Rank 1 crescent moonblades to Rank 8 Immortal Killer Moves capable of shattering mountains.",
    zhDesc: "从一转弯月刃到八转破山裂海的仙道杀招，负责撕开敌方防御并一锤定音。",
  },
  {
    id: "defense",
    role: "Defense",
    zhRole: "防御 · 护身",
    guExample: "Jade Skin Gu / Golden Bell",
    zhGuExample: "玉皮蛊 / 金钟蛊",
    killerMoveExample: "Reverse Flow Protection Seal",
    zhKillerMoveExample: "逆流护身印 / 九纹龙护身",
    desc: "Absorbs, deflects, or reflects damage—turning an Immortal's body into an unbreakable fortress.",
    zhDesc: "抵消、卸力甚至反伤攻击；方源的“逆流护身印”曾让八转攻势尽数反弹。",
  },
  {
    id: "movement",
    role: "Movement",
    zhRole: "移动 · 闪避",
    guExample: "Fixed Immortal Travel",
    zhGuExample: "定仙游 / 剑遁蛊",
    killerMoveExample: "Myriad Self Sword Escape",
    zhKillerMoveExample: "剑遁 / 游龙穿梭",
    desc: "Decides who initiates battle and who escapes alive—often worth more than raw firepower in chaotic ambushes.",
    zhDesc: "决定进退主动权的关键维度；炼成定仙游后，即便强敌环伺也能瞬间抽身。",
  },
  {
    id: "healing",
    role: "Healing",
    zhRole: "治疗 · 续航",
    guExample: "Nine-Leaf Vitality Grass",
    zhGuExample: "九叶生机草 / 人如故",
    killerMoveExample: "Man As Before",
    zhKillerMoveExample: "人如故 · 枯木生春",
    desc: "Restores flesh, soul, and primeval wounds mid-fight so a Gu Master outlasts attrition.",
    zhDesc: "战场上快速修复肉身与魂魄损伤；宙道仙蛊“人如故”甚至能直接回溯伤势。",
  },
  {
    id: "investigation",
    role: "Investigation",
    zhRole: "侦查 · 反隐",
    guExample: "Earth Hearing Grass",
    zhGuExample: "地听肉耳草 / 明察秋毫",
    killerMoveExample: "Chen Long Clear Sight",
    zhKillerMoveExample: "沉龙撤瞳 · 天机探查",
    desc: "Exposes stealth, illusions, and ambushes—without investigation, even a Rank 8 dies blind.",
    zhDesc: "破除隐匿与幻阵，防止被暗算偷袭；战场信息差往往决定生死。",
  },
  {
    id: "control",
    role: "Control & Restraint",
    zhRole: "控制 · 封锁",
    guExample: "Rule & Regulation / Smoke Gu",
    zhGuExample: "规矩蛊 / 浓烟蛊",
    killerMoveExample: "Thick Smoke Annihilation",
    zhKillerMoveExample: "浓烟寂灭 · 龙威镇压",
    desc: "Restricts enemy movement, disrupts killer move activation, or locks down an entire battlefield.",
    zhDesc: "封锁对手行动、打断杀招催动或削弱敌方节奏，是完整战斗体系的粘合剂。",
  },
];

export const ATTAINMENT_STAGES: AttainmentStage[] = [
  {
    level: 1,
    title: "Ordinary",
    zhTitle: "普通",
    summary: "Uses Gu worms and standard killer moves by rote memory.",
    zhSummary: "按部就班催动单一蛊虫或套用前人现成杀招。",
    example: "Average clan Gu Master",
    zhExample: "普通家族蛊师",
  },
  {
    level: 2,
    title: "Master",
    zhTitle: "大师",
    summary: "Intuitive instinct in one path; modifies simple killer moves on the fly.",
    zhSummary: "对本流派产生直觉，可在实战中临场微调杀招。",
    example: "Veteran Rank 5 / early Rank 6",
    zhExample: "资深五转或初入六转",
  },
  {
    level: 3,
    title: "Grandmaster",
    zhTitle: "宗师",
    summary: "Cross-path mimicry: replicates effects of other paths using one's own Dao.",
    zhSummary: "一通百通，能用本流派杀招模拟出其他流派的效果。",
    example: "Elite Rank 7 Immortal",
    zhExample: "七转精锐蛊仙",
  },
  {
    level: 4,
    title: "Great Grandmaster",
    zhTitle: "大宗师",
    summary: "Can mobilize natural Heaven & Earth Dao Marks outside one's own aperture.",
    zhSummary: "可借用外界天地自然道痕辅助施法，战力发生质变。",
    example: "Top Rank 8 overlord",
    zhExample: "八转巅峰巨头",
  },
  {
    level: 5,
    title: "Quasi-Supreme",
    zhTitle: "准无上大宗师",
    summary: "Stands at the pinnacle of all recorded history—one step shy of surpassing the world.",
    zhSummary: "摸透古往今来本流派全部成果，距离突破天地极限仅一步之遥。",
    example: "Fang Yuan in Time Path",
    zhExample: "方源（宙道准无上）",
  },
  {
    level: 6,
    title: "Supreme Grandmaster",
    zhTitle: "无上大宗师",
    summary: "Creates innovations never before seen in Heaven & Earth—mandatory to become Venerable.",
    zhSummary: "推陈出新、开辟天地间前所未有的新境——晋升九转尊者的硬性门槛之一。",
    example: "Required for Rank 9",
    zhExample: "成尊四大条件之一",
  },
  {
    level: 7,
    title: "Dao Lord",
    zhTitle: "道主（九转尊者）",
    summary: "Refines all natural Dao Marks of their path across the Five Regions to run Rank 9 moves effortlessly.",
    zhSummary: "可感知并炼化天地间本流派所有自然道痕，引动天地之力自行运转九转杀招。",
    example: "Fang Yuan (Refinement Dao Lord)",
    zhExample: "方源（炼道道主）",
  },
];

export const FANG_YUAN_POEMS: FangYuanPoem[] = [
  {
    id: "refine-heaven",
    title: "Refine Gu, Refine Human, Refine Heaven",
    zhTitle: "《早岁已知世事艰》（成尊诗）",
    chapterRef: "Ch. 2,212–2,214 · Crazed Demon Cave",
    zhChapterRef: "第 2212–2214 章 · 疯魔窟成尊",
    category: "canon",
    lines: [
      "In my youth I knew the hardships of the world,",
      "Yet I still aspired to soar above the clouds.",
      "A journey of cold winds and uncertainty,",
      "A lone traveler experiences a life of ups and downs.",
      "A heart of steel forged from countless setbacks,",
      "A lifetime of effort to forge one sword.",
      "Today my sword aims beyond the clouds,",
      "Refine Gu! Refine Human! Refine Heaven!!",
    ],
    zhLines: [
      "早岁已知世事艰，仍许飞鸿荡云间。",
      "一路寒风身如絮，命海沉浮客独行。",
      "千磨万击心铸铁，殚精竭虑铸一剑。",
      "今朝剑指叠云处，炼蛊炼人还炼天！",
    ],
    context: "Recited by Fang Yuan as he outwits Star Constellation and Giant Sun to become Heaven Refining Demon Venerable—and shamelessly crowns himself 'Great Love Immortal Venerable'.",
    zhContext: "方源在疯魔窟第九层算计星宿与巨阳两位尊者、强势登临九转“炼天魔尊”（自封“大爱仙尊”）时所吟，全书最震撼的巅峰宣言。",
    spoilerLevel: "full",
  },
  {
    id: "fixed-travel-poem",
    title: "Song of Fixed Immortal Travel",
    zhTitle: "《定仙游》成仙脱困长吟",
    chapterRef: "Ch. 405 · San Cha Mountain",
    zhChapterRef: "第 405 章 · 三王山强炼定仙游",
    category: "canon",
    lines: [
      "Today I spread my wings and fly away,",
      "Tomorrow I ascend to whip the phoenix!",
      "Immortal masters of ages fade into the wind,",
      "The Three Kings of yore sleep beneath green mounds.",
      "Even Yang Mang fell—who has never tasted defeat?",
      "Gather the remnants and reign once more as king!",
      "Casting my line into the Milky Way to scoop dragon and fish,",
      "Walking alone against Heaven, surveying the eight wilds.",
    ],
    zhLines: [
      "今日暂且展翼去，明朝登仙笞凤凰。",
      "千古地仙随风逝，昔日三王归青冢。",
      "阳莽憾陨谁无败？卷土重来再称王。",
      "天河一挂淘龙鱼，逆天独行顾八荒。",
      "今日暂且展翼去，明朝登仙笞凤凰！",
    ],
    context: "Still a mortal Rank 4, Fang Yuan refines Rank 6 Fixed Immortal Travel Gu right under the noses of multiple factions and teleports cleanly into Hu Immortal Blessed Land.",
    zhContext: "彼时仍是四转凡人的方源在群雄环伺的绝境中强炼六转仙蛊“定仙游”，直飞中洲狐仙福地，彻底跳出棋盘。",
    spoilerLevel: "mid",
  },
  {
    id: "reverse-flow-monologue",
    title: "Only Perseverance Remains",
    zhTitle: "逆流河独白 · 坚持蛊",
    chapterRef: "Ch. 1,285 · Reverse Flow River",
    zhChapterRef: "第 1285 章 · 逆流河上的坚持",
    category: "canon",
    lines: [
      "I had once screamed, gradually I lost my voice.",
      "I had once cried, gradually I lost my tears.",
      "I had once grieved, gradually I became able to withstand everything.",
      "I had once rejoiced, gradually I became unmoved by the world.",
      "And now—all I have left is an expressionless face,",
      "My gaze is as tough as a monolith,",
      "Only perseverance remains in my heart!",
    ],
    zhLines: [
      "我曾经呐喊过，渐渐的我发不出声音；",
      "我曾经哭泣过，渐渐的我不再流泪；",
      "我曾经喜悦过，渐渐的我看到平淡；",
      "我曾经痴迷过，渐渐的我从容面对。",
      "如今，我剩下的只有面无表情，我的目光如磐石般坚硬，",
      "我的心中只剩下——坚持！",
    ],
    context: "Every Gu worm, killer move, and Immortal Essence fails inside Reverse Flow River. Relying purely on 500 years of will, Fang Yuan refines Legend-grade Perseverance Gu.",
    zhContext: "在一切蛊虫与仙元尽数失效的逆流河中，方源仅凭五百年磨砺的道心逆水而行，当场炼成传说中的坚持蛊。",
    spoilerLevel: "mid",
  },
  {
    id: "luopo-valley-ode",
    title: "The Ballad of Luo Po Valley (Reader Tribute)",
    zhTitle: "《落魄谷》（书友传唱纪传诗）",
    chapterRef: "Fandom Classic · Full-Arc Summary",
    zhChapterRef: "书友二创经典 · 概括方源全书历程",
    category: "fandom",
    lines: [
      "Cold winds blow through Luo Po Valley;",
      "Spring Autumn Cicada cries, and the youth returns.",
      "At Dang Hun Mountain, stone men shed tears;",
      "Fixed Immortal Travel bears the demon northward.",
      "On Reverse Flow River, myriad immortals retreat;",
      "Love cannot rival tears of perseverance.",
      "Fate was woven in heaven, yet shattered in defeat—",
      "Venerables may regret; I, Fang Yuan, regret nothing.",
    ],
    zhLines: [
      "落魄谷中寒风吹，春秋蝉鸣少年归。",
      "荡魂山处石人泪，定仙游走魔向北。",
      "逆流河上万仙退，爱情不敌坚持泪。",
      "宿命天成命中败，仙尊悔，而我不悔。",
    ],
    context: "A beloved reader-written poem summarizing every major turning point from Luo Po Valley and Spring Autumn Cicada to Fixed Immortal Travel, Reverse Flow River, and Fate War.",
    zhContext: "中文网文圈流传极广的书友纪传诗，八句串联起落魄谷、春秋蝉、荡魂山、定仙游、逆流河与宿命大战全部名场面。",
    spoilerLevel: "full",
  },
  {
    id: "lone-snow-poem",
    title: "Walking Alone in White Snow",
    zhTitle: "《白雪独行》",
    chapterRef: "Vol. 1 · Qing Mao Mountain",
    zhChapterRef: "第一卷 · 青茅山早年心境",
    category: "canon",
    lines: [
      "White snow blankets all as far as the eye can see;",
      "Between heaven and earth, I walk alone.",
      "Walking alone with no ties or burdens,",
      "A solitary shadow comes and goes at will.",
    ],
    zhLines: [
      "白雪尽皑皑，天地我独行。",
      "独行无牵挂，孤影任去来。",
    ],
    context: "Early Qing Mao Mountain verse reflecting Fang Yuan's complete detachment from clan, bloodline, and mortal approval.",
    zhContext: "青茅山时期方源斩断亲情、世俗与家族束缚后的孤绝心境写照。",
    spoilerLevel: "safe",
  },
];

export const FANG_YUAN_MOMENTS: FangYuanMoment[] = [
  {
    id: "cicada",
    title: "500-Year Regression",
    zhTitle: "春秋蝉逆流光阴",
    guName: "Spring Autumn Cicada (Rank 6)",
    summary:
      "Cornered by righteous sects after 500 years of ruthless survival, Fang Yuan detonates himself to send his will 500 years backward along the River of Time—restarting as a 15-year-old C-grade talent with absolute clarity.",
    quote: "Because I have lived five hundred years, nothing in this mortal clan can sway my heart.",
  },
  {
    id: "fixed-travel",
    title: "Fixed Immortal Travel Escape",
    zhTitle: "定仙游破局飞升",
    guName: "Fixed Immortal Travel (Rank 6)",
    summary:
      "Surrounded by Righteous and Demonic factions on San Cha Mountain, mortal Rank 4 Fang Yuan refines Rank 6 Fixed Immortal Travel in mid-air—escaping across continents straight into Hu Immortal Blessed Land.",
    quote: "Today I spread my wings and fly away; tomorrow I ascend to whip the phoenix!",
  },
  {
    id: "perseverance",
    title: "Reverse Flow River",
    zhTitle: "逆流河上的坚持",
    guName: "Perseverance Gu (Rank 7)",
    summary:
      "Hunted by Rank 8 Immortals in a river where Gu worms stop working and every step pushes backward, Fang Yuan walks forward purely on willpower—refining Legend-grade Perseverance Gu on the spot.",
    quote: "I had once screamed, gradually I lost my voice. I had once cried, gradually I lost my tears... Now only perseverance remains.",
  },
  {
    id: "benefits",
    title: "The Doctrine of Benefits",
    zhTitle: "唯利与“大爱”",
    guName: "Great Love Immortal Venerable",
    summary:
      "Fang Yuan is not a sadist—he feels neither petty rage nor hypocritical guilt. Mercy, cruelty, allies, and even calling himself 'Great Love Immortal Venerable' are coldly calibrated tools for Eternal Life.",
    quote: "Whether righteous or demonic, I am simply Fang Yuan—walking toward eternity without looking back.",
  },
];

export const FANG_YUAN_TIMELINE: TimelineMilestone[] = [
  {
    id: "tl-1",
    era: "PRE-REGRESSION · 500 YRS",
    title: "Blood Wing Demon & Self-Detonation",
    zhTitle: "前世五百年血翼魔尊",
    rank: "Rank 6",
    summary: "Battered across five continents for five centuries, Fang Yuan refines Spring Autumn Cicada and detonates atop Yi Tian Mountain to rewind history.",
    spoilerLevel: "safe",
  },
  {
    id: "tl-2",
    era: "BOOK 1 · QING MAO MOUNTAIN",
    title: "C-Grade Awakening & Clan Purge",
    zhTitle: "青茅山破局",
    rank: "Rank 1 → 3",
    summary: "Outmaneuvering his brother, clan elders, and Tie Ruo Nan, Fang Yuan harvests Qing Mao Mountain's heritage before escaping with Bai Ning Bing.",
    spoilerLevel: "safe",
  },
  {
    id: "tl-3",
    era: "BOOK 2–3 · SAN CHA & IMPERIAL COURT",
    title: "Fixed Immortal Travel & 88 True Yang",
    zhTitle: "定仙游入狐仙 · 真阳楼",
    rank: "Rank 4 → 6",
    summary: "Refining Fixed Immortal Travel mid-ambush and shattering Northern Plains' Imperial Court—ascending as an Immortal Zombie.",
    spoilerLevel: "mid",
  },
  {
    id: "tl-4",
    era: "BOOK 4–5 · YI TIAN & REVERSE FLOW",
    title: "Sovereign Immortal Fetus & Reverse Flow River",
    zhTitle: "至尊仙胎与逆流河",
    rank: "Rank 6 → 7",
    summary: "Stealing Spectral Soul's supreme non-conflicting Dao Mark body, then conquering Reverse Flow River on raw willpower to refine Perseverance Gu.",
    spoilerLevel: "mid",
  },
  {
    id: "tl-5",
    era: "BOOK 6 · HEAVENLY COURT",
    title: "Destroying Fate Gu",
    zhTitle: "宿命大战摧毁宿命蛊",
    rank: "Rank 8",
    summary: "Joining Red Lotus's millennia-long scheme, Fang Yuan shatters Rank 9 Fate Gu before all Five Regions—freeing every creature from scripted destiny.",
    spoilerLevel: "full",
  },
  {
    id: "tl-6",
    era: "BOOK 6 FINALE · CRAZED DEMON CAVE",
    title: "Great Love / Heaven Refining Venerable",
    zhTitle: "炼天魔尊 · 大爱仙尊",
    rank: "Rank 9 Venerable",
    summary: "Outwitting Star Constellation and Giant Sun in the Crazed Demon Cave, Fang Yuan ascends to Rank 9—declaring himself 'Great Love Immortal Venerable'.",
    spoilerLevel: "full",
  },
];

export const FIVE_REGIONS: FiveRegion[] = [
  {
    id: "two-heavens",
    name: "Black & White Two Heavens",
    zhName: "黑白两天",
    wallName: "Heavenly Wind Qi Wall",
    wallZhName: "天罡气墙",
    terrain: "Last 2 of the Immemorial 9 Heavens (7 collapsed by Ren Zu's children)",
    rulingPower: "Immemorial Desolate Beasts & Grotto-Heavens",
    landmarks: "Broken Seven-Heaven Shards · Star Constellation Chessboard",
    fangYuanArc: "Annexed countless grotto-heavens and waged multi-Venerable sky battles.",
    spoilerLevel: "full",
    color: "#8E867B",
    svgPath: "M24 16 L336 16 L336 52 L24 52 Z",
    labelX: 180,
    labelY: 38,
  },
  {
    id: "northern",
    name: "Northern Plains",
    zhName: "北原",
    wallName: "Licorice Regional Wall",
    wallZhName: "甘草界壁",
    terrain: "Vast windswept grasslands, ice plains & Crazed Demon Cave",
    rulingPower: "Huang Jin Bloodline Tribes & Longevity Heaven",
    landmarks: "88 True Yang Building · Luo Po Valley · Crazed Demon Cave",
    fangYuanArc: "Toppled Eighty-Eight True Yang Building, walked Reverse Flow River, and ascended to Rank 9 in Crazed Demon Cave.",
    spoilerLevel: "mid",
    color: "#E3B85A",
    svgPath: "M122 64 L238 64 L250 116 L110 116 Z",
    labelX: 180,
    labelY: 94,
  },
  {
    id: "western",
    name: "Western Desert",
    zhName: "西漠",
    wallName: "Raging Flame Regional Wall",
    wallZhName: "狂炎界壁",
    terrain: "Endless sand seas, flame storms & oasis merchant clans",
    rulingPower: "Fang Clan, Tang Clan & Desert Super Forces",
    landmarks: "Green Ghost Desert · Fang Clan Oasis",
    fangYuanArc: "Allied with Fang Clan as 'Suo Qi' while secretly farming Dream Realms.",
    spoilerLevel: "mid",
    color: "#D9925B",
    svgPath: "M24 108 L104 122 L110 212 L24 204 Z",
    labelX: 66,
    labelY: 164,
  },
  {
    id: "central",
    name: "Central Continent",
    zhName: "中洲",
    wallName: "Saint Sage Regional Wall",
    wallZhName: "圣贤界壁",
    terrain: "Lush heartland governed by Ten Great Ancient Sects",
    rulingPower: "Heavenly Court",
    landmarks: "Heavenly Court · Hu Immortal Blessed Land · Dang Hun Mountain",
    fangYuanArc: "Flew into Hu Immortal Blessed Land via Fixed Immortal Travel, raided Fate War, and shattered Fate Gu.",
    spoilerLevel: "safe",
    color: "#C83E37",
    svgPath: "M118 124 L242 124 L242 198 L118 198 Z",
    labelX: 180,
    labelY: 165,
  },
  {
    id: "eastern",
    name: "Eastern Sea",
    zhName: "东海",
    wallName: "Azure Water Regional Wall",
    wallZhName: "苍水界壁",
    terrain: "Archipelagos, Dragon Whale Grotto & undersea trenches",
    rulingPower: "Eastern Sea Immortal Clans & Heaven and Earth Great Love Alliance",
    landmarks: "Dragon Whale Grotto · Shark Sea · Great Love Headquarters",
    fangYuanArc: "Built his sovereign base in the Eastern Sea—rebuilding the Eastern Sea Alliance as 'Great Love Immortal Venerable'.",
    spoilerLevel: "full",
    color: "#5BA890",
    svgPath: "M250 108 L336 100 L336 208 L250 212 Z",
    labelX: 293,
    labelY: 162,
  },
  {
    id: "southern",
    name: "Southern Border",
    zhName: "南疆",
    wallName: "Miasma Regional Wall",
    wallZhName: "瘴气界壁",
    terrain: "Misty hundred-thousand mountains, toxic miasma & bamboo clans",
    rulingPower: "Wu Clan, Tie Clan & Southern Alliance",
    landmarks: "Qing Mao Mountain · San Cha Mountain · Yi Tian Mountain",
    fangYuanArc: "Where the story begins on Qing Mao Mountain—and where Yi Tian Mountain & San Cha Mountain reshaped the world.",
    spoilerLevel: "safe",
    color: "#7C9B6E",
    svgPath: "M108 206 L252 206 L236 254 L124 254 Z",
    labelX: 180,
    labelY: 235,
  },
];

export const REN_ZU_PARABLES: RenZuParable[] = [
  {
    id: "hope",
    title: "Hope Gu & The Abyss of Predicaments",
    zhTitle: "希望蛊与困境",
    guFeatured: "Hope Gu",
    teaser: "When Strength and Wisdom fled, only one tiny glowing worm stayed inside Ren Zu's heart.",
    parable:
      "When Strength and Wisdom abandoned Ren Zu in the Abyss of Predicaments, only tiny Hope Gu glowed in his heart, giving him the strength to climb out.",
    meaning: "Even in total despair, a single spark of resolve is enough to awaken one's aperture.",
  },
  {
    id: "rules",
    title: "Rules and Regulations Gu",
    zhTitle: "规矩蛊",
    guFeatured: "Rules & Regulations",
    teaser: "Why raw Strength and Wisdom obey only the person holding Rules and Regulations.",
    parable:
      "Ren Zu captured Wisdom and Strength only after taming Rules and Regulations—for without constraints, raw power devours its own master.",
    meaning: "True masters understand the rules of the world deeply enough to bend them.",
  },
  {
    id: "perseverance-parable",
    title: "The Endless Reverse Flow River",
    zhTitle: "人祖逆流",
    guFeatured: "Perseverance Gu",
    teaser: "A river that strips away every Gu worm and tests nothing but the human heart.",
    parable:
      "Countless immortals drowned trying to cross Reverse Flow River, yet Ren Zu learned that the river tests not magic—only whether your heart stops moving forward.",
    meaning: "The philosophical spine of Fang Yuan's entire journey.",
  },
];

export const RI_CULTURE_MEMES: RiCultureMeme[] = [
  {
    id: "persevere",
    tag: "ICONIC CHILLS",
    title: "“Persevere, Fang Yuan!”",
    zhTerm: "坚持啊方源",
    teaser: "Chapter 1,285 in Reverse Flow River is widely ranked among China's greatest web-novel climaxes.",
    deepDive:
      "When every external cheat, Gu worm, and Immortal Essence fails inside Reverse Flow River, Fang Yuan endures solely through 500 years of accumulated grit. Chinese readers flooded the chapter comments cheering on a villain solely for his terrifying willpower.",
    classicQuote: "“Because of my past self's struggles, today's me will never bow.”",
  },
  {
    id: "benefits",
    tag: "PHILOSOPHY & MEME",
    title: "All Things for “Benefits”",
    zhTerm: "唯利是图",
    teaser: "Fang Yuan evaluates love, hatred, mercy, and betrayal on the exact same cold ledger.",
    deepDive:
      "In Chinese memes, whenever Fang Yuan says something absurdly polite—or utterly ruthless—readers spam 'Benefits!' He doesn't kill for petty ego; if sparing an enemy brings higher profit, he genuinely bows and smiles.",
    classicQuote: "“Today's enemy can be tomorrow's ally—if the price is right.”",
  },
  {
    id: "great-love",
    tag: "PEAK IRONY",
    title: "Great Love Immortal Venerable",
    zhTerm: "大爱仙尊",
    teaser: "How the universe's deadliest Demon Venerable rebranded himself as a peace-loving philanthropist.",
    deepDive:
      "Upon reaching Rank 9, Fang Yuan shamelessly opens an Immortal Gu refining shop for the world, claiming his heart brims with 'Great Love' for all races—turning the Righteous Path's own propaganda into his funniest weapon.",
    classicQuote: "“Call me Great Love Immortal Venerable. I only wish for world peace.”",
  },
  {
    id: "hiatus-2019",
    tag: "REALITY CONTEXT",
    title: "Why Reverend Insanity Stopped at Ch. 2,334",
    zhTerm: "2019 停更始末",
    teaser: "Suspended during mainland content cleanups right as the final multi-Venerable war peaked.",
    deepDive:
      "Author Gu Zhen Ren moved on to Infinite Bloodcore and Mysteries of Immortal Puppet Master while publicly stating he hopes to someday finish Fang Yuan's ending. Despite the cliffhanger, it remains a pillar of global dark-fantasy web fiction.",
    classicQuote: "“Even unfinished, a 2,334-chapter monument stands.”",
  },
];
