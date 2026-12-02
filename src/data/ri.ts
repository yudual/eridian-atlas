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
}

export interface Venerable {
  name: string;
  zhName: string;
  era: string;
  path: string;
  alignment: "Righteous" | "Demonic";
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
  terrain: string;
  rulingPower: string;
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

export const RI_CORE_PRINCIPLES: RiCorePrinciple[] = [
  {
    id: "gu-dao",
    title: "Gu Are Fragments of the Great Dao",
    zhTitle: "蛊是天地真精",
    summary: "Man is the spirit of all living beings; Gu are the essence of heaven and earth.",
    detail:
      "Every Gu worm—from tiny Moonlight Gu to Rank 9 Fate Gu—encapsulates a literal law of nature. Feeding, refining, and combining them into Killer Moves demands ruthless resource logistics.",
  },
  {
    id: "resources",
    title: "No Free Power, Only Tradeoffs",
    zhTitle: "资源博弈与残酷修行",
    summary: "Without primeval stones and aperture nurturing, even an A-grade genius starves.",
    detail:
      "Gu Zhen Ren treats cultivation like harsh political economy: righteous clans monopolize spirit springs behind noble slogans while lone demonic cultivators gamble everything for a single Immortal Gu.",
  },
  {
    id: "defy-fate",
    title: "Defying Heaven’s Will & Fate",
    zhTitle: "逆天而行",
    summary: "Fate Gu scripts every creature's destiny—unless an Otherworldly Demon shatters the loom.",
    detail:
      "Only a soul born outside the Gu World possesses the half-exempt variable needed to rewrite Fate itself. Fang Yuan's entire 500-year march aims to destroy every chain above him.",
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
      "Using Hope Gu, a fifteen-year-old awakens their sea of primeval essence. Talent grades (A/B/C/D) dictate maximum aperture capacity—unless one defies heaven.",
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
      "Veteran sect warriors and caravan guards. Gu worms combine into tactical Killer Moves, turning mortals into walking arsenals.",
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
      "Legends of the Southern Border mountains. A single Rank 4 Gu Master can slaughter thousands of lower cultivators.",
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
      "The absolute ceiling of mortality. Most geniuses die here—unable to survive the terrifying tri-part Ascension Calamity needed for Rank 6.",
  },
  {
    rank: 6,
    title: "Green Grape Immortal",
    zhTitle: "六转 · 青提仙元",
    realm: "Immortal",
    essenceColor: "Green Grape",
    essenceHex: "#5BA890",
    capacity: "Blessed Land (福地)",
    powerScale: 72,
    description:
      "Shatter your mortal aperture under Heaven's Tribulation to birth an inner pocket world—a Blessed Land—capable of refining unique Immortal Gu.",
  },
  {
    rank: 7,
    title: "Red Date Immortal",
    zhTitle: "七转 · 红枣仙元",
    realm: "Immortal",
    essenceColor: "Red Date",
    essenceHex: "#C83E37",
    capacity: "Mid-Tier Immortal",
    powerScale: 82,
    description:
      "Dominant elders of Super Clans. Time inside their inner Blessed Land flows far faster, forcing constant preparation against Earthly Calamities.",
  },
  {
    rank: 8,
    title: "White Litchi Immortal",
    zhTitle: "八转 · 白荔仙元",
    realm: "Immortal",
    essenceColor: "White Litchi",
    essenceHex: "#F1ECE1",
    capacity: "Grotto-Heaven (洞天)",
    powerScale: 91,
    description:
      "Supreme overlords of the Five Regions. Only a handful exist in any era, wielding Immortal Gu Houses and shattering mountains with single strikes.",
  },
  {
    rank: 9,
    title: "Yellow Apricot Sovereign",
    zhTitle: "九转 · 黄杏仙元",
    realm: "Venerable",
    essenceColor: "Yellow Apricot",
    essenceHex: "#E8C476",
    capacity: "Invincible Venerable",
    powerScale: 100,
    description:
      "Rank 9 Venerables stand undefeated across entire eras—commanding Dao Marks across heaven and earth until only ten have ever existed in three million years.",
  },
];

export const VENERABLES: Venerable[] = [
  { name: "Primordial Origin Immortal Venerable", zhName: "元始仙尊", era: "Remote Antiquity", path: "Qi & Enslavement", alignment: "Righteous", signature: "Founded Heavenly Court and liberated humanity from variant humans." },
  { name: "Star Constellation Immortal Venerable", zhName: "星宿仙尊", era: "Remote Antiquity", path: "Wisdom & Star", alignment: "Righteous", signature: "Fused with Heaven's Will to plot three million years ahead." },
  { name: "Limitless Demon Venerable", zhName: "无极魔尊", era: "Olden Antiquity", path: "Rule Path", alignment: "Demonic", signature: "Pursued Eternal Life inside Crazed Demon Cave." },
  { name: "Reckless Savage Demon Venerable", zhName: "狂蛮魔尊", era: "Olden Antiquity", path: "Transformation & Strength", alignment: "Demonic", signature: "'Men must be cool!' Turned brute strength into art." },
  { name: "Red Lotus Demon Venerable", zhName: "红莲魔尊", era: "Medieval Antiquity", path: "Time Path", alignment: "Demonic", signature: "Shattered Fate Gu across countless regressions." },
  { name: "Genesis Lotus Immortal Venerable", zhName: "元莲仙尊", era: "Medieval Antiquity", path: "Wood & Painting", alignment: "Righteous", signature: "Master of endless Immortal Essence and Karma." },
  { name: "Thieving Heaven Demon Venerable", zhName: "盗天魔尊", era: "Late Antiquity", path: "Theft & Space", alignment: "Demonic", signature: "Otherworldly Demon from a mecha world trying to go home." },
  { name: "Giant Sun Immortal Venerable", zhName: "巨阳仙尊", era: "Late Antiquity", path: "Luck & Blood", alignment: "Righteous", signature: "Created Longevity Heaven and Luck Path." },
  { name: "Spectral Soul Demon Venerable", zhName: "幽冥魔尊", era: "Recent Era", path: "Soul & Killing", alignment: "Demonic", signature: "Defied Heaven itself to forge Sovereign Immortal Fetus Gu." },
  { name: "Paradise Earth Immortal Venerable", zhName: "乐土仙尊", era: "Recent Era", path: "Earth & Heaven", alignment: "Righteous", signature: "Healed the Five Regions and sought peace among all races." },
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
    zhTitle: "唯利与破局",
    guName: "Absolute Rationality",
    summary:
      "Fang Yuan is not a sadist—he feels neither petty rage nor hypocritical guilt. Mercy, cruelty, allies, and betrayals are all tools evaluated coldly against one impossible goal: Eternal Life.",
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
    era: "BOOK 2–3 · THREE KINGS & IMPERIAL COURT",
    title: "Hu Immortal Blessed Land & 88 True Yang",
    zhTitle: "三王传承与真阳楼",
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
    title: "Heaven Refining Demon Venerable",
    zhTitle: "炼天魔尊 · 成尊",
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
    terrain: "Primordial astral skies above all Five Regions",
    rulingPower: "Immemorial Desolate Beasts & Grotto-Heavens",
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
    terrain: "Vast windswept grasslands & Imperial Court",
    rulingPower: "Huang Jin Bloodline Tribes & Longevity Heaven",
    fangYuanArc: "Toppled Eighty-Eight True Yang Building and walked Reverse Flow River.",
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
    terrain: "Endless sand seas & oasis merchant clans",
    rulingPower: "Fang Clan, Tang Clan & Desert Super Forces",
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
    terrain: "Lush heartland governed by Ten Great Ancient Sects",
    rulingPower: "Heavenly Court (天庭)",
    fangYuanArc: "Raided Hu Immortal Blessed Land, infiltrated Fate War, and shattered Fate Gu.",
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
    terrain: "Archipelagos, Dragon Whale Grotto & undersea trenches",
    rulingPower: "Eastern Sea Immortal Clans & Lone Immortals",
    fangYuanArc: "Built his sovereign base in the Eastern Sea—rebuilding the Eastern Sea Alliance under 'Great Love'.",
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
    terrain: "Misty hundred-thousand mountains & bamboo clans",
    rulingPower: "Wu Clan, Tie Clan & Yi Tian Mountain",
    fangYuanArc: "Where the story begins on Qing Mao Mountain—and where Yi Tian Mountain reshaped the world.",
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
    title: "“Persevere, Fang Yuan!” (坚持啊，方源！)",
    zhTerm: "坚持啊方源",
    teaser: "Chapter 1,285 in Reverse Flow River is widely ranked among China's greatest web-novel climaxes.",
    deepDive:
      "When every external cheat, Gu worm, and Immortal Essence fails inside Reverse Flow River, Fang Yuan endures solely through 500 years of accumulated grit. Chinese readers flooded the chapter comments cheering on a villain solely for his terrifying willpower.",
    classicQuote: "“Because of my past self's struggles, today's me will never bow.”",
  },
  {
    id: "benefits",
    tag: "PHILOSOPHY & MEME",
    title: "All Things for “Benefits” (都是为了利益)",
    zhTerm: "唯利是图",
    teaser: "Fang Yuan evaluates love, hatred, mercy, and betrayal on the exact same cold ledger.",
    deepDive:
      "In Chinese memes, whenever Fang Yuan says something absurdly polite—or utterly ruthless—readers spam 'Benefits!' He doesn't kill for petty ego; if sparing an enemy brings higher profit, he genuinely bows and smiles.",
    classicQuote: "“Today's enemy can be tomorrow's ally—if the price is right.”",
  },
  {
    id: "great-love",
    tag: "PEAK IRONY",
    title: "Great Love Immortal Venerable (大爱仙尊)",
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
