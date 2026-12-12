import type { SpoilerLevel } from "@/data/lotm";

export interface Bilingual {
  en: string;
  zh: string;
}

export interface DaoStoryStage {
  id: string;
  stageTag: Bilingual;
  chapters: Bilingual;
  identity: Bilingual;
  title: Bilingual;
  summary: Bilingual;
  spoilerLevel: SpoilerLevel;
}

export interface DaoCoreLaw {
  id: string;
  formula: Bilingual;
  title: Bilingual;
  summary: Bilingual;
  detail: Bilingual;
}

export interface RealityMirrorScene {
  id: string;
  chapterRef: Bilingual;
  title: Bilingual;
  wardView: Bilingual;
  danuoView: Bilingual;
  friendlyView: Bilingual;
  note: Bilingual;
  spoilerLevel: SpoilerLevel;
}

export interface CostLedgerRow {
  id: string;
  gain: Bilingual;
  price: Bilingual;
  school: Bilingual;
}

export interface SimingTier {
  id: string;
  rank: string;
  title: Bilingual;
  desc: Bilingual;
  examples: Bilingual;
}

export interface SimingEntry {
  id: string;
  name: Bilingual;
  sealChar: string;
  tier: "greater" | "baiyu" | "flesh" | "remnant";
  tierLabel: Bilingual;
  daoConcept: Bilingual;
  polarity: Bilingual;
  appearance: Bilingual;
  sect: Bilingual;
  xinpan: Bilingual;
  modernProjection: Bilingual;
  impact: Bilingual;
  accentColor: string;
  spoilerLevel: SpoilerLevel;
}

export interface DaoPolarityPair {
  id: string;
  positive: Bilingual;
  negative: Bilingual;
  holderNote: Bilingual;
}

export interface DaoTransferChain {
  id: string;
  title: Bilingual;
  flow: Bilingual;
  mechanism: Bilingual;
  spoilerLevel: SpoilerLevel;
}

export interface ThreeHeartType {
  id: "xinsu" | "xinpan" | "xinzhuo";
  name: Bilingual;
  wuxiaworldTerm: string;
  origin: Bilingual;
  mechanism: Bilingual;
  representatives: Bilingual;
}

export interface CangQiangStep {
  step: number;
  title: Bilingual;
  toll: Bilingual;
  milestone: Bilingual;
}

export interface DaoSect {
  id: string;
  name: Bilingual;
  alignment: Bilingual;
  siming: Bilingual;
  method: Bilingual;
  price: Bilingual;
  tools: Bilingual;
  figures: Bilingual;
  accentColor: string;
  spoilerLevel: SpoilerLevel;
}

export interface DaoArtifact {
  id: string;
  name: Bilingual;
  category: "major" | "minor";
  imageSrc?: string;
  sealChar: string;
  appearance: Bilingual;
  originAndFunction: Bilingual;
  iconicScene: Bilingual;
  spoilerLevel: SpoilerLevel;
}

export interface TripleWorldEvent {
  id: string;
  t: number;
  label: Bilingual;
  baiyuView: Bilingual;
  danuoView: Bilingual;
  modernView: Bilingual;
  spoilerLevel: SpoilerLevel;
}

export interface TripleWorldMirror {
  id: string;
  baiyu: Bilingual;
  danuo: Bilingual;
  modern: Bilingual;
  note: Bilingual;
  spoilerLevel: SpoilerLevel;
}

export interface DaNuoRegion {
  id: string;
  name: Bilingual;
  historyLayer: "first" | "second" | "third" | "outer";
  layerLabel: Bilingual;
  atmosphere: Bilingual;
  powers: Bilingual;
  folkHorror: Bilingual;
  liConnection: Bilingual;
  mapX: number;
  mapY: number;
  color: string;
  spoilerLevel: SpoilerLevel;
}

export interface FolkloreOrigin {
  id: string;
  tag: Bilingual;
  title: Bilingual;
  historicalRoot: Bilingual;
  novelDistortion: Bilingual;
  horrorCore: Bilingual;
}

export interface LiTimelineNode {
  id: string;
  phase: Bilingual;
  chapters: string;
  sanityScore: number;
  identity: Bilingual;
  sanityState: Bilingual;
  cost: Bilingual;
  turningPoint: Bilingual;
  spoilerLevel: SpoilerLevel;
}

export interface DaoCharacter {
  id: string;
  name: Bilingual;
  aliases?: Bilingual;
  faction: Bilingual;
  realmLayer: "danuo" | "modern" | "cross";
  visualSpec: Bilingual;
  arc: Bilingual;
  quote: Bilingual;
  spoilerLevel: SpoilerLevel;
  accentColor: string;
  x: number;
  y: number;
}

export interface DaoRelationEdge {
  id: string;
  from: string;
  to: string;
  label: Bilingual;
  summary: Bilingual;
  kind: "bond" | "parasitic" | "mirror" | "antagonist";
  spoilerLevel: SpoilerLevel;
}

export interface DaoQuoteItem {
  id: string;
  chapter: Bilingual;
  en: string;
  zh: string;
  context: Bilingual;
  analysis: Bilingual;
  spoilerLevel: SpoilerLevel;
}

export interface DaoMemeItem {
  id: string;
  tag: Bilingual;
  meta: Bilingual;
  title: Bilingual;
  summary: Bilingual;
  detail: Bilingual;
  quote: Bilingual;
  spoilerLevel: SpoilerLevel;
}

export interface DaoMythBuster {
  id: string;
  myth: Bilingual;
  truth: Bilingual;
}

export interface DaoSafeFaq {
  id: string;
  q: Bilingual;
  a: Bilingual;
}

export interface DaoQuizQuestion {
  id: string;
  prompt: Bilingual;
  options: {
    id: string;
    text: Bilingual;
    weights: Record<string, number>;
  }[];
}

export interface DaoQuizResult {
  id: string;
  title: Bilingual;
  sect: Bilingual;
  sealChar: string;
  costWarning: Bilingual;
  trollResistance: number;
  summary: Bilingual;
}

export const DAO_STORY_STAGES: DaoStoryStage[] = [
  {
    id: "stage-1",
    stageTag: { en: "ACT I · VOL. I", zh: "第一幕 · 清风求生" },
    chapters: { en: "Ch. 1–91", zh: "第 1–91 章" },
    identity: {
      en: "Psychiatric Teen / Pill Ingredient 'Xuan Yang'",
      zh: "白塔少年 / 清风观药引“玄阳”",
    },
    title: {
      en: "Zephyr Temple & Dual Reality",
      zh: "清风观炼丹炉与真假初迷",
    },
    summary: {
      en: "Every blink shifts Li Huowang between White Tower Asylum and a blood-slick cave where living captives are boiled into pills. Seeing his master can't read, he feeds him a lethal forged formula and flees—only to carry Dan Yangzi's remnant inside his flesh.",
      zh: "一闭眼是惨白病房，一睁眼便是活人炼丹的阴冷溶洞。识破师父丹阳子目不识丁后，李火旺编造毒方将其炸碎，带师弟妹逃出清风观，却从此被那缕不散的半仙残魂死死寄生。",
    },
    spoilerLevel: "safe",
  },
  {
    id: "stage-2",
    stageTag: { en: "ACT II · VOL. II", zh: "第二幕 · 痛楚登阶" },
    chapters: { en: "Ch. 92–174", zh: "第 92–174 章" },
    identity: {
      en: "Pain Cultivator / Strayed One (Xinsu)",
      zh: "痛苦修士 / 心素初醒",
    },
    title: {
      en: "Twelfth Lunar Month & Baiyu Gate",
      zh: "腊月十八破防与牦之门除患",
    },
    summary: {
      en: "Chasing a red entity into a modern kindergarten leaves his white-haired mother kneeling at gunpoint. Back in Da Nuo, he claims the chained Bronze Coin Veil, carves himself via Profound Records, and lets Baiyu Simings obliterate Dan Yangzi.",
      zh: "追猎红祟“腊月十八”闯入幼儿园，母亲跪地痛哭彻底击碎理智。大傩侧他夺铜钱面罩、借《大千录》自残搏命，直到丹阳子夺舍冲向白玉京，在牦之门前被司命当空抹杀。",
    },
    spoilerLevel: "safe",
  },
  {
    id: "stage-3",
    stageTag: { en: "ACT III · VOL. IIIa", zh: "第三幕 · 红中裂变" },
    chapters: { en: "Ch. 175–443", zh: "第 175–443 章" },
    identity: {
      en: "Agent 'Er Jiu' / Hong Zhong / Father",
      zh: "监天司耳玖 / 坐忘道红中 / 李岁之父",
    },
    title: {
      en: "Zhuge Yuan & Implanted Memories",
      zh: "结义诸葛渊与红中记忆觉醒",
    },
    summary: {
      en: "Entering the Surveillance Bureau as 'Er Jiu,' he adopts the sentient Black Taisui Li Sui and befriends Great Qi's scholar Zhuge Yuan—only to burn Bai Lingmiao's clan by accident and lose his sworn brother shielding him in Shangjing.",
      zh: "顶名“耳玖”入大梁监天司，收养黑太岁取名李岁，与大齐说书人诸葛渊生死结义。却因现代雨夜取暖误焚白家全族；上京血夜斗姥植入“红中”记忆，诸葛渊舍命挡劫而死。",
    },
    spoilerLevel: "mid",
  },
  {
    id: "stage-4",
    stageTag: { en: "ACT IV · VOL. IIIb", zh: "第四幕 · 修真续脉" },
    chapters: { en: "Ch. 444–582", zh: "第 444–582 章" },
    identity: {
      en: "Cultivating Truth / Ji Zai's Anchor",
      zh: "修真化实 / 季灾心蟠",
    },
    title: {
      en: "Spine Sword & The Lightbulb Kill",
      zh: "太虚脊骨剑与病房扭灯泡",
    },
    summary: {
      en: "Reclaiming the Taixu Sword carved from Zhuge Yuan's bones, he masters 'Cultivating Truth' to forge conviction into reality, manifests future Siming Ji Zai, and unscrews a ward ceiling lamp to crush Shai Zi across worlds.",
      zh: "夺回挚友遗骨所炼脊骨剑，以心素“修真”将死去挚友与未来季灾修成真实；借高智坚以大齐龙脉续接大梁，并在现代病房爬上滑梯拧开灯罩，跨界攥碎骰子。",
    },
    spoilerLevel: "mid",
  },
  {
    id: "stage-5",
    stageTag: { en: "ACT V · VOL. IV", zh: "第五幕 · 潜海登京" },
    chapters: { en: "Ch. 583–813", zh: "第 583–813 章" },
    identity: {
      en: "Deputy Chief / Modern Alliance Core",
      zh: "司天少监 / 现代投影同盟",
    },
    title: {
      en: "Deathless Disaster & Sea Raid",
      zh: "不死天灾与斩龙闯白玉京",
    },
    summary: {
      en: "When Death vanishes from the sky, Dharma fanatics swallow entire kingdoms. Li Huowang storms the Dragon King's abyss to steal Dragon Qi and breach the Gate of Yak—sending Li Sui back 180 years to become Chief Xuan Pin.",
      zh: "大黑天陨落引发求死不能的“不死天灾”，法教席卷三国。李火旺潜海夺龙气首登白玉京迎击福生天触须，致女儿李岁坠入三甲子前融成玄牝；现代线则彻底揭开“投影论”。",
    },
    spoilerLevel: "full",
  },
  {
    id: "stage-6",
    stageTag: { en: "ACT VI · VOL. V", zh: "第六幕 · 迷惘补天" },
    chapters: { en: "Ch. 814–1021", zh: "第 814–1021 章" },
    identity: {
      en: "Complete Ji Zai / Reclaimer of 'Wang'",
      zh: "完整季灾 / 持迷惘守门人",
    },
    title: {
      en: "Bewilderment as the Final Shield",
      zh: "天陈问道与双线真假收束",
    },
    summary: {
      en: "After Bai Lingmiao and Xuan Pin sacrifice themselves, Ji Zai shatters the Chaos Eye to slay San Qing. Unable to outfight Fu Shengtian, he convinces himself all was an illusion—curing Bed #13 while restoring ghosts to Da Nuo.",
      zh: "白灵淼、玄牝相继献祭护道后，季灾碎神山鬼之眼斩杀三清并夺回“旺”字。面对不可敌的福生天，他以迷惘自我催眠隔绝恐惧，令现代“病好了”而易东来发疯，大傩复现鬼魂。",
    },
    spoilerLevel: "full",
  },
];

export const DAO_CORE_LAWS: DaoCoreLaw[] = [
  {
    id: "madness-as-law",
    formula: { en: "Real ⇄ Illusion", zh: "真假莫辨 · 迷惘成道" },
    title: {
      en: "When Madness Becomes Law",
      zh: "分不清真假，本身就是天道",
    },
    summary: {
      en: "Blurring reality isn't a cheap plot twist—Bewilderment is a literal cosmic pillar governing both worlds.",
      zh: "这里的精神错乱不是结尾抖机灵的反转，“迷惘”本身就是与生死、时间并列的宇宙天道。",
    },
    detail: {
      en: "In Chapter 1, hospital restraints cut into Zephyr Temple's stone floor. Later, memories planted by a trickster god summon real sleeper agents and carved mahjong tiles from six years past. By the finale, Li Huowang turns relentless self-doubt into the only shield capable of walling off outer cosmic dread.",
      zh: "开篇病房束缚带同步勒进道观骨肉；中期斗姥强行塞进脑海的“红中”过往，竟真从六年前引出暗桩与刻字麻将牌；到终局时，恰恰是“我分不清”的自我催眠，成了阻挡域外恐惧的最后防线。",
    },
  },
  {
    id: "flesh-for-miracles",
    formula: { en: "Gain = Flesh & Mind", zh: "凡借异力 · 必剜血肉" },
    title: {
      en: "Every Miracle Demands Flesh",
      zh: "借一分神通，剜一寸血肉",
    },
    summary: {
      en: "No serene qi-cycling exists here: folkloric power extracts immediate pain, lifespan, rot, or sanity.",
      zh: "大傩从没有吐纳灵气的体面修仙——每请一次神、施一次法，都要当场拿阳寿、皮肉或神智去换。",
    },
    detail: {
      en: "Profound Records demands flaying oneself to resonate with Pain; calling Wandering God requires grave dirt in the mouth and three months of life; Benevolent Nunnery nuns feast on rot; Sitting Oblivion deceives everyone until life itself becomes a joke.",
      zh: "修《大千录》要照着竹简割肉抽骨；摇铃请游老爷得口含泥土、折寿三月；安慈庵靠暴食腐物维系清净佛音；坐忘道靠耍人汲取非罡，到头来连自己的命都能当成乐子赌上。",
    },
  },
  {
    id: "broken-sky-histories",
    formula: { en: "4 Layers × 5 Histories", zh: "四层天幕 × 五重历史" },
    title: {
      en: "A Broken Sky Above Five Histories",
      zh: "天上的神疯了，地上的时间碎了",
    },
    summary: {
      en: "An outer horror's passing glance drove the upper plane mad; every heavenly struggle tears the mortal map below.",
      zh: "域外福生天只是路过看了一眼，白玉京便疯了；上位面每夺一次天道，下界便降一场天灾或撕裂出并行历史。",
    },
    detail: {
      en: "Four realms nest vertically: Fu Shengtian outside → timeless Baiyu Capital → five parallel Da Nuo histories → the modern city projection. Because Baiyu Capital has no linear time, Simings anchor mortal Twisted Ones below—forging tragic causal loops across centuries.",
      zh: "福生天悬于三界外，其下是无往亦无前的白玉京、同一疆域叠加五重历史的大傩，以及可理解维度下的现代投影。天上一夺道，凡间便死绝或永生；司命无时间，便只能在凡间种下一代代心蟠。",
    },
  },
];

export const REALITY_MIRROR_SCENES: RealityMirrorScene[] = [
  {
    id: "scene-1",
    chapterRef: { en: "Ch. 1 · Awakening", zh: "第 1 章 · 初醒" },
    title: { en: "Pill Cauldron vs. Bed #13", zh: "清风丹炉 vs. 十三号病床" },
    wardView: {
      en: "White Tower Hospital: leather straps cut into his wrists while cold fluorescent tubes buzz above Bed #13 and Dr. Yi logs another delusion.",
      zh: "白塔精神病院：束缚带紧勒手腕，头顶日光灯冷白刺眼，易东来推门记下又一次重度妄想发作。",
    },
    danuoView: {
      en: "Zephyr Temple Cavern: choking sulfur and boiled corpse-oil; maimed apprentices huddle in damp dark waiting for Dan Yangzi's cauldron.",
      zh: "清风观溶洞：硫磺与尸油刺鼻熏眼，缺眼断腿的“药引”师弟妹蜷缩墙角，挨个等着被扔进黑鼎炼丹。",
    },
    friendlyView: {
      en: "Friendly Filter: 'Master Dan Yangzi spoils his students with custom herbal stews, while Dr. Yi thoughtfully provides anti-roll sleep belts!'",
      zh: "友善滤镜：慈祥师父丹阳子天天变着法给药引同学炖补药，白塔医院贴心配置防跌落睡眠固定带，处处充满爱！",
    },
    note: {
      en: "Shock therapy and boiling flesh fire simultaneously across the barrier.",
      zh: "电击痛感与炼丹灼烧两界同步，从第一章起便不留任何安全参照系。",
    },
    spoilerLevel: "safe",
  },
  {
    id: "scene-94",
    chapterRef: { en: "Ch. 94 · Bewilderment", zh: "第 94 章 · 迷惘" },
    title: { en: "The Kindergarten Gate", zh: "幼儿园铁门前的下跪" },
    wardView: {
      en: "Clutching broken glass at a five-year-old girl's cherry hairpin as police raise pistols—until his white-haired mother collapses onto her knees weeping that she already sold their home.",
      zh: "现代雨夜冲入幼儿园，手握碎玻璃挟持戴红樱桃发卡的女童；白发母亲孙晓琴挡在警枪前贴着铁栏滑跪：“儿子，妈为了你把房子都卖了……”",
    },
    danuoView: {
      en: "Pursuing Twelfth Lunar Month—a crimson shape-shifting entity jumping through red coats, stoplights, and ribbons to overwrite his identity.",
      zh: "追猎红色邪祟腊月十八：街头红衣、尾灯、红发卡皆成其移形媒介，步步紧逼试图窃走认知抹杀自我。",
    },
    friendlyView: {
      en: "Friendly Filter: 'A devoted high schooler visits a cheerful kindergarten while sharing a tearful family hug by the gate!'",
      zh: "友善滤镜：热心青年雨夜护送幼儿园小朋友，顺便在铁栏门前与久别母亲深情相拥叙旧。",
    },
    note: {
      en: "The moment filial guilt shatters every power-fantasy expectation.",
      zh: "“妈，我分不清啊！”——全书第一次用中国式家庭重压彻底击穿读者防线。",
    },
    spoilerLevel: "safe",
  },
  {
    id: "scene-fire",
    chapterRef: { en: "Ch. 265 · Reed Marsh", zh: "第 265 章 · 芦苇荡" },
    title: { en: "Alley Lighter vs. Burning Clan", zh: "街头烤火 vs. 芦苇焚族" },
    wardView: {
      en: "Shivering in a freezing rainy alley, desperate Li Huowang flicks a lighter under scrap paper to warm his numb hands.",
      zh: "现代冷雨夜蜷缩街头，冻得发抖的李火旺打着火机点燃废纸取暖，掌心莫名泛起焦糊灼痛。",
    },
    danuoView: {
      en: "Ambushed in the reeds by Bai Lingmiao's kin, the synchronized motion ignites Profound Records' skin-sacrifice flame—burning her whole clan alive.",
      zh: "大傩芦苇荡正遭白家暗算，跨界同步引燃《大千录》献祭皮肤的烈焰，将白灵淼全族活活烧成焦炭。",
    },
    friendlyView: {
      en: "Friendly Filter: 'One thoughtful spark lights up both a chilly evening and an unforgettable family bonfire in the reeds!'",
      zh: "友善滤镜：一把小火柴同时温暖了寒夜少年与芦苇荡白氏宗族的深夜篝火晚会。",
    },
    note: {
      en: "Carved an unhealing blood feud directly between husband and wife.",
      zh: "这一场跨界误杀，在李火旺与白灵淼之间划下贯穿半部书的血仇心结。",
    },
    spoilerLevel: "mid",
  },
  {
    id: "scene-bulb",
    chapterRef: { en: "Ch. 580 · Lightbulb", zh: "第 580 章 · 扭灯泡" },
    title: { en: "Ward Ceiling vs. Imperial Palace", zh: "爬滑梯拧灯罩 vs. 皇宫攥骰子" },
    wardView: {
      en: "Climbing a plastic play-slide in hospital scrubs to unscrew the ceiling light cover and pluck out a heavy mercury-rigged die.",
      zh: "现代病房里踩上滑梯，伸手拧开天花板节能灯罩，从里面抓出一颗沉甸甸的灌汞作弊铁骰。",
    },
    danuoView: {
      en: "Giant smoke-and-flesh hands tear through Great Liang's palace sky, crushing Shai Zi's eighteen-sided iron die and saving Gao Zhijian's throne.",
      zh: "大梁皇宫上空遮天巨手撕裂云层，当空攥碎骰子的十八面铁骰，硬生生救下险些被夺舍的大梁龙脉。",
    },
    friendlyView: {
      en: "Friendly Filter: 'Helpful patient volunteers for ceiling bulb maintenance while tidying up a friendly palace board game!'",
      zh: "友善滤镜：热心患者主动协助医院检修节能灯具，顺手替大梁牌友收拾散落桌面的桌游骰子。",
    },
    note: {
      en: "Peak cross-world choreography proving neither realm is merely an idle dream.",
      zh: "全书双界转场名场面巅峰：两片世界正同步彼此动手。",
    },
    spoilerLevel: "full",
  },
];

export const COST_LEDGER_ROWS: CostLedgerRow[] = [
  {
    id: "ledger-1",
    gain: { en: "Summon Wandering God to kill", zh: "摇铃请游老爷杀敌" },
    price: { en: "Mouthful of soil + 3 months of life", zh: "口含泥土 + 折寿三个月" },
    school: { en: "Daoist Bronze Bell", zh: "道门请神" },
  },
  {
    id: "ledger-2",
    gain: { en: "Borrow a Folk Immortal's cure", zh: "借家仙神通治病" },
    price: { en: "Surrender your body for life", zh: "一辈子献身作马" },
    school: { en: "Northeastern Shamans", zh: "出马跳大神" },
  },
  {
    id: "ledger-3",
    gain: { en: "Trigger Five Elements Intercalation", zh: "催动闰置五行绝杀" },
    price: { en: "Flay skin & offer five organs", zh: "剥皮裂肉 · 献祭五脏" },
    school: { en: "Ao Jing / Profound Records", zh: "袄景教《大千录》" },
  },
  {
    id: "ledger-4",
    gain: { en: "Harvest False Qi through lies", zh: "骗人汲取非罡" },
    price: { en: "Dissolve selfhood into a prank", zh: "真我消散 · 拿命寻乐" },
    school: { en: "Sitting Oblivion Dao", zh: "坐忘道" },
  },
  {
    id: "ledger-5",
    gain: { en: "Unleash Rot tsunami chants", zh: "修六念纳垢佛音" },
    price: { en: "Gorge on rot; die if Dao fades", zh: "暴食腐物 · 天道失则暴毙" },
    school: { en: "Benevolent Nunnery", zh: "安慈庵" },
  },
  {
    id: "ledger-6",
    gain: { en: "Wall off Fu Shengtian's terror", zh: "隔绝福生天保全双界" },
    price: { en: "Eternal solitude; Yi goes mad", zh: "永堕迷惘 · 易东来代疯" },
    school: { en: "Ji Zai Finale", zh: "季灾补天" },
  },
];

export const SIMING_TIERS: SimingTier[] = [
  {
    id: "tier-greater",
    rank: "TIER I",
    title: { en: "Greater Simings", zh: "大司命" },
    desc: {
      en: "Beings who embody an entire cosmos or drift outside the Three Realms—separated from ordinary Simings by an abyss wider than gods and mortals.",
      zh: "囊括整方世界或游弋于三界之外的本源存在，其与普通司命的鸿沟，甚至大于司命与凡人。",
    },
    examples: { en: "Da Nuo · Fu Shengtian", zh: "大傩 · 福生天" },
  },
  {
    id: "tier-baiyu",
    rank: "TIER II",
    title: { en: "Baiyu Capital Simings", zh: "白玉京司命" },
    desc: {
      en: "Timeless chaos deities governing the 50 Heavenly Daos inside the Gate of Yak; each relies on mortal Twisted Ones below to hold causality.",
      zh: "居于牦之门内无时间混沌中，分管五十天道；必须靠凡间心蟠锚定因果，夺道便在下界降下天灾。",
    },
    examples: {
      en: "Ji Zai · San Qing · Doulao · Ba-Hui · Mater",
      zh: "季灾 · 三清 · 阴阳斗姥 · 巴虺 · 无生老母",
    },
  },
  {
    id: "tier-flesh",
    rank: "TIER III",
    title: { en: "Simings of Flesh", zh: "肉身司命" },
    desc: {
      en: "Rare beings walking the mortal plane who seize a complete Heavenly Dao directly without ascending to Baiyu Capital.",
      zh: "不入白玉京、却在凡间强行窃得完整天道权柄驻世的异类，足以凭国运硬撼高维。",
    },
    examples: { en: "Zuoqiu Yong (Tianchen)", zh: "左丘咏（天陈国）" },
  },
  {
    id: "tier-remnant",
    rank: "TIER IV",
    title: { en: "Minor Immortals & Remnants", zh: "小神仙与残缺天道" },
    desc: {
      en: "Outer-star immortals, abyssal Dragon Kings, Shamanic patron beasts, and shattered ancient Daos like the Chaos Eye and 80 Dragon Veins.",
      zh: "繁星天界诸仙、四海龙王、五大家仙，以及神山鬼之眼（混乱）、蟠螭龙脉（秩序）等残缺遗产。",
    },
    examples: {
      en: "Ao Mojie · Five Immortals · Chaos Eye",
      zh: "敖摩揭 · 五大家仙 · 神山鬼之眼",
    },
  },
];

export const SIMING_PANTHEON: SimingEntry[] = [
  {
    id: "fushengtian",
    name: { en: "Fu Shengtian", zh: "福生天" },
    sealChar: "惧",
    tier: "greater",
    tierLabel: { en: "Outer Greater Siming", zh: "域外大司命" },
    daoConcept: {
      en: "Pure Fear & Despair",
      zh: "纯粹恐惧与绝望",
    },
    polarity: { en: "Outer Unfathomable Horror", zh: "三界之外 · 不可名状" },
    appearance: {
      en: "An unmeasurable colossus beyond the sky whose shed 'dandruff' forms an inverted black hollow mountain ringed with jagged fangs.",
      zh: "无法用空间衡量的域外巨物，周身不断剥落如碎屑般的畸形物质，其中一块便化作倒立黑齿大山。",
    },
    sect: { en: "Outer Tentacles", zh: "域外触须" },
    xinpan: { en: "None (Outer origin)", zh: "无心蟠" },
    modernProjection: {
      en: "Desert facility, mercenaries, yellow-umbrella woman & Typhoon Agate",
      zh: "沙漠工厂、雇佣兵、黄伞女、台风玛瑙",
    },
    impact: {
      en: "Merely passing Baiyu Capital drove Da Nuo insane; invincible to brute force, it can only be sealed away behind Bewilderment.",
      zh: "仅路过白玉京便吓疯大傩；凡对其产生认知即沦为其一部分，终战逼迫季灾以迷惘隔离破局。",
    },
    accentColor: "#9D2B3B",
    spoilerLevel: "full",
  },
  {
    id: "danuo",
    name: { en: "Da Nuo", zh: "大傩" },
    sealChar: "傩",
    tier: "greater",
    tierLabel: { en: "World Greater Siming", zh: "白玉京大司命" },
    daoConcept: {
      en: "The Cosmos & All 50 Daos",
      zh: "世界本体与五十天道总纲",
    },
    polarity: { en: "Civilization ↔ Madness", zh: "救世立言 ↔ 疯癫沉沦" },
    appearance: {
      en: "An ancient ceremonial Nuo mask and chaotic world-womb threading Baiyu Capital together via glowing umbilical cords.",
      zh: "古老傩戏面具与承载白玉京万千天道的混沌基底，以无数脐带与世界相连。",
    },
    sect: { en: "Nuo Opera Rites", zh: "傩戏传承" },
    xinpan: { en: "All 50 Daos", zh: "世界本身（无单一心蟠）" },
    modernProjection: {
      en: "Attending Psychiatrist Yi Donglai",
      zh: "白塔主治医师 · 易东来",
    },
    impact: {
      en: "Once drove out twelve ghosts to teach humanity fire and speech before going mad; in the end Yi Donglai goes mad meeting unfamiliar colleagues.",
      zh: "上古救人立言，却因窥见福生天率先发疯；终局大傩恢复正常，易东来在见到陌生同事后代替世界疯癫。",
    },
    accentColor: "#C89B54",
    spoilerLevel: "full",
  },
  {
    id: "jizai",
    name: { en: "Ji Zai (Li Huowang)", zh: "季灾" },
    sealChar: "迷",
    tier: "baiyu",
    tierLabel: { en: "Baiyu Siming", zh: "白玉京司命" },
    daoConcept: {
      en: "Bewilderment (+ Truth/Falsehood)",
      zh: "迷惘天道（后夺真假）",
    },
    polarity: { en: "Bewilderment ↔ Clarity", zh: "迷惘 ↔ 清醒" },
    appearance: {
      en: "A flickering silhouette in blood-red robes and bronze coin veil, pulsing with umbilical cords linking Baiyu's other gods.",
      zh: "血红道袍与铜钱面罩之影，闪烁于存在与虚无之间，背后搏动着串联众司命的诡异脐带。",
    },
    sect: { en: "Cultivated from Future", zh: "心素修真显化" },
    xinpan: { en: "Past Li Huowang", zh: "过去的李火旺" },
    modernProjection: { en: "Li Huowang (Bed #13)", zh: "现代李火旺" },
    impact: {
      en: "Cultivated backward into existence by mortal Li Huowang; slays San Qing to reclaim 'Wang' and wraps both worlds in Bewilderment.",
      zh: "由凡间李火旺倒果为因修出未来自身；终战斩三清夺回“旺”字，以迷惘自封屏蔽外神。",
    },
    accentColor: "#D47A88",
    spoilerLevel: "mid",
  },
  {
    id: "sanqing",
    name: { en: "Three Ancient Ones", zh: "三清 / 三身旧之上" },
    sealChar: "秘",
    tier: "baiyu",
    tierLabel: { en: "Baiyu Apex Siming", zh: "白玉京顶级司命" },
    daoConcept: {
      en: "Secrets (+ Clarity, Lies & Growth)",
      zh: "秘密（兼窃清醒、谎言、生长）",
    },
    polarity: { en: "Secrets ↔ Exposure", zh: "秘密 ↔ 揭露" },
    appearance: {
      en: "Colossal translucent protoplasmic blister threaded by causal chains binding every secret in existence.",
      zh: "视之不见曰夷、听之不闻曰希，本体为由无数秘密因果链串联的半透明肿泡。",
    },
    sect: { en: "Daoism / Qi Guankou", zh: "道教 / 上极灌口" },
    xinpan: { en: "Zhuge Yuan", zh: "诸葛渊" },
    modernProjection: { en: "Qing Wanglai", zh: "清旺来" },
    impact: {
      en: "First Siming to uncover Fu Shengtian's secret, going mad in terror and hoarding Daos until slain by Ji Zai's Chaos Eye.",
      zh: "因掌秘密最先窥知福生天而疯魔，企图吞并诸道合而为一，终被季灾借混乱与死亡斩杀。",
    },
    accentColor: "#70B8B0",
    spoilerLevel: "full",
  },
  {
    id: "doulao",
    name: { en: "Doulao Taiyin", zh: "阴阳斗姥" },
    sealChar: "谎",
    tier: "baiyu",
    tierLabel: { en: "Baiyu Siming", zh: "白玉京司命" },
    daoConcept: {
      en: "Lies & Truth-Falsehood",
      zh: "谎言与真假天道",
    },
    polarity: { en: "Lies ↔ Truth", zh: "谎言 ↔ 真实" },
    appearance: {
      en: "Two colossal black-and-white Yin-Yang oceans churning overhead across the entire vault of heaven.",
      zh: "覆盖天穹、相互纠缠翻涌的黑白两片阴阳大海，以无形丝线牵动世间牌局。",
    },
    sect: { en: "Sitting Oblivion Dao", zh: "坐忘道" },
    xinpan: { en: "Shai Zi (Dice)", zh: "骰子" },
    modernProjection: { en: "Zhao Lei", zh: "赵雷" },
    impact: {
      en: "Implanted 'Hong Zhong' memories into Li Huowang during Shangjing's coup before its avatar was erased by Muddled Ones.",
      zh: "上京大战降临并篡改主角记忆植入“红中”过往，却在皇宫被生死心浊当场抹杀化身。",
    },
    accentColor: "#B4A8B8",
    spoilerLevel: "mid",
  },
  {
    id: "bahui",
    name: { en: "Ba-Hui & Sacrificial God", zh: "巴虺与牯神" },
    sealChar: "痛",
    tier: "baiyu",
    tierLabel: { en: "Twin Pain Simings", zh: "双生痛苦司命" },
    daoConcept: { en: "Suffering & Agony", zh: "痛苦天道" },
    polarity: { en: "Agony ↔ Numbness", zh: "极痛 ↔ 麻木" },
    appearance: {
      en: "Ba-Hui appears as a writhing collage of impossible shapes; Sacrificial God is a charred black idol with glowing coal eyes gazing upward in envy.",
      zh: "巴虺作多色扭曲抽象怪团；牯神为头颅焦黑、双眼烧成焦炭、嫉妒仰望神顶的黑像。",
    },
    sect: { en: "Ao Jing Sect", zh: "袄景教" },
    xinpan: { en: "Ao Jing Grand Elder", zh: "袄景教大长老" },
    modernProjection: {
      en: "Ba Shengqing & Ba Nanxu",
      zh: "巴晟清、巴楠旭姐弟",
    },
    impact: {
      en: "Fueled Li Huowang's deadliest early comebacks via self-mutilation, later standing beside Ji Zai in Baiyu Capital.",
      zh: "前期《大千录》与苍蜣登阶的力量源泉；后期在白玉京协同抗击域外入侵。",
    },
    accentColor: "#C84B43",
    spoilerLevel: "safe",
  },
  {
    id: "wusheng",
    name: { en: "Heavenly Mater", zh: "无生老母" },
    sealChar: "生",
    tier: "baiyu",
    tierLabel: { en: "Baiyu Siming", zh: "白玉京司命" },
    daoConcept: {
      en: "Compassion & Death",
      zh: "慈悲天道 / 后兼死亡",
    },
    polarity: { en: "Compassion ↔ Death", zh: "慈悲 ↔ 死亡" },
    appearance: {
      en: "A kindly elder with a crimson bindi seated atop twin lotuses with a dragon-head cane, returning behind six porcelain steeds.",
      zh: "初现如山缠满仙絮，后显化为并蒂双莲中央盘坐、眉心点红、拄龙头拐杖的慈目老妪。",
    },
    sect: { en: "White Lotus Sect", zh: "白莲教" },
    xinpan: { en: "Bai Lingmiao", zh: "白灵淼" },
    modernProjection: { en: "Yang Na", zh: "杨娜" },
    impact: {
      en: "Once betrayed and stripped of Growth; restored by Bai Lingmiao to take up the Death Dao and end the Deathless Disaster.",
      zh: "曾遭天陈贵族背叛剥夺权柄，在白灵淼相助下重获新生并接掌死亡天道，终结不死之劫。",
    },
    accentColor: "#E5A5B2",
    spoilerLevel: "full",
  },
  {
    id: "mahakala",
    name: { en: "Mahakala (Kui Lei)", zh: "魁櫑 / 大黑天" },
    sealChar: "死",
    tier: "baiyu",
    tierLabel: { en: "Baiyu Siming", zh: "白玉京司命" },
    daoConcept: { en: "Death", zh: "死亡天道" },
    polarity: { en: "Death ↔ Undeath", zh: "寂灭死亡 ↔ 求死不能" },
    appearance: {
      en: "Eternal stillness itself—three-headed, six-armed wrathful darkness whose single step slays an entire town.",
      zh: "永恒死寂的化身，三头六臂黑相，传说动一指死一村、走一步死一镇。",
    },
    sect: { en: "Antrabhara Temple", zh: "青丘酆都 · 中阴庙" },
    xinpan: { en: "Unrevealed", zh: "未明" },
    modernProjection: { en: "Qian Fu", zh: "钱福" },
    impact: {
      en: "His apparent fall (matching Qian Fu's death) stripped Death from the world, forcing mortal survivors into living hell.",
      zh: "疑似遭于儿神暗害（现代投影钱福战死），直接触发全天下求死不能的“不死天灾”。",
    },
    accentColor: "#6F788C",
    spoilerLevel: "full",
  },
  {
    id: "wuzhi",
    name: { en: "Five Dhyani Buddhas", zh: "五智如来" },
    sealChar: "肉",
    tier: "baiyu",
    tierLabel: { en: "Composite Siming", zh: "复合司命" },
    daoConcept: { en: "Flesh & Carnal Desire", zh: "血肉与肉欲天道" },
    polarity: { en: "Flesh ↔ Asceticism", zh: "血肉欲望 ↔ 枯寂" },
    appearance: {
      en: "Five Buddhas melted into one grinning sculpture of writhing flesh, a thousand meaty arms, and vertical dorsal eyes.",
      zh: "五方佛畸变合相，面露诡笑、千手缠肉，血肉不断增生裂出竖瞳。",
    },
    sect: { en: "Righteous Monastery", zh: "西京正德寺" },
    xinpan: { en: "Unrevealed", zh: "未明" },
    modernProjection: { en: "Wu Qi (likely)", zh: "或为五琦" },
    impact: {
      en: "Nearly converted Li Huowang into flesh-buddhas early on, yet later stood with Baiyu's gods against Fu Shengtian.",
      zh: "前期险将李火旺与丹阳子一同超度；白玉京终战时随众司命结阵抵御福生天。",
    },
    accentColor: "#C68C53",
    spoilerLevel: "mid",
  },
  {
    id: "jiangxiangshou",
    name: { en: "Jiang Xiangshou", zh: "将、相、首" },
    sealChar: "战",
    tier: "baiyu",
    tierLabel: { en: "Mindless War Siming", zh: "无神无念司命" },
    daoConcept: { en: "Slaughter & War", zh: "杀戮与战争天道" },
    polarity: { en: "War ↔ Peace", zh: "纷争杀伐 ↔ 止戈" },
    appearance: {
      en: "A sky-splitting chaotic giant head roaring endlessly—without mind or loyalty, standing wherever blood spills.",
      zh: "顶天立地、无时无刻不在怒吼的混沌巨颅，无形无念，永远站在纷争一边。",
    },
    sect: { en: "Military (Bingjia)", zh: "兵家" },
    xinpan: { en: "Summoned by sacrifice", zh: "百万自刎接引" },
    modernProjection: { en: "Absent", zh: "未出场" },
    impact: {
      en: "Pulled into the final battle when Xuan Pin led a million Military warriors to behead themselves for the world.",
      zh: "终战之际玄牝率天下百万兵家集体自刎，高呼“天道残缺匹夫补”将其召入战局。",
    },
    accentColor: "#B8473E",
    spoilerLevel: "full",
  },
  {
    id: "yuer",
    name: { en: "God Yu'er (Shi Du)", zh: "于儿神 / 石渎" },
    sealChar: "暗",
    tier: "baiyu",
    tierLabel: { en: "Baiyu Siming", zh: "白玉京司命" },
    daoConcept: { en: "Darkness", zh: "黑暗天道" },
    polarity: { en: "Darkness ↔ Light", zh: "黑暗天灾 ↔ 光明" },
    appearance: {
      en: "Swallowing pitch-black curtain heralded by screeching suona horns and forests of white funeral banners.",
      zh: "黑暗畸变之神，常随黑暗天灾与密野白色招魂幡、凄厉唢呐齐至。",
    },
    sect: { en: "Dharma Sect", zh: "法教" },
    xinpan: { en: "Unrevealed", zh: "未明" },
    modernProjection: { en: "Unrevealed", zh: "未明" },
    impact: {
      en: "Fueled Dharma Sect's conquest of three kingdoms until Li Huowang crushed them with Bewilderment.",
      zh: "吞并安息、南平、四齐建大黎，终因法教遭李火旺以迷惘覆灭而败退。",
    },
    accentColor: "#5E5B6E",
    spoilerLevel: "mid",
  },
  {
    id: "zuoqiuyong",
    name: { en: "Zuoqiu Yong", zh: "左丘咏" },
    sealChar: "长",
    tier: "flesh",
    tierLabel: { en: "Siming of Flesh", zh: "肉身司命" },
    daoConcept: {
      en: "Growth / Longevity (stolen)",
      zh: "生长 / 长生天道",
    },
    polarity: { en: "Growth ↔ Wither", zh: "狂飙生长 ↔ 凋零" },
    appearance: {
      en: "Androgynous green-silk figure with rouged lips pinching silver needles in orchid fingers, splitting into many avatars.",
      zh: "绿绸红唇粉面、掐莲花指捏银针的男女难辨怪相，可分化多具分身。",
    },
    sect: { en: "Tianchen Kingdom", zh: "第三重历史 · 天陈国" },
    xinpan: { en: "Walks in person", zh: "肉身驻世" },
    modernProjection: { en: "None (distinct from Changsheng Tian)", zh: "无（长生天乃赵霜点）" },
    impact: {
      en: "Clashed bitterly with Great Qi before briefly siding with the protagonists, falling at last to San Qing's ambush.",
      zh: "先与主角激战，除奸后曾转投主角方，终遭三清与福生天司命偷袭陨落。",
    },
    accentColor: "#4F9A7B",
    spoilerLevel: "full",
  },
];

export const DAO_POLARITIES: DaoPolarityPair[] = [
  {
    id: "pol-1",
    positive: { en: "Clarity (清醒)", zh: "清醒" },
    negative: { en: "Bewilderment (迷惘)", zh: "迷惘" },
    holderNote: {
      en: "Clarity was stolen by San Qing; Ji Zai kept Bewilderment to shield the cosmos.",
      zh: "清醒曾被三清窃走；季灾终局独留迷惘包裹世界。",
    },
  },
  {
    id: "pol-2",
    positive: { en: "Truth (真实)", zh: "真实" },
    negative: { en: "Lies (谎言)", zh: "谎言" },
    holderNote: {
      en: "Truth-Falsehood seized by Ji Zai; Lies stolen by San Qing from Doulao.",
      zh: "真假由季灾夺自斗姥，谎言被三清窃走。",
    },
  },
  {
    id: "pol-3",
    positive: { en: "Order (秩序)", zh: "秩序" },
    negative: { en: "Chaos (混乱)", zh: "混乱" },
    holderNote: {
      en: "Order fractured into 80 Dragon Veins; Chaos shattered into the Ghost Eye.",
      zh: "秩序裂为八十龙脉；混乱碎为神山鬼之眼。",
    },
  },
  {
    id: "pol-4",
    positive: { en: "Growth (生长)", zh: "生长" },
    negative: { en: "Death (死亡)", zh: "死亡" },
    holderNote: {
      en: "Growth passed from Zuoqiu Yong to San Qing; Death passed from Mahakala to Mater.",
      zh: "生长经左丘咏落入三清；死亡自大黑天转至无生老母。",
    },
  },
  {
    id: "pol-5",
    positive: { en: "Compassion (慈悲)", zh: "慈悲" },
    negative: { en: "Rot (腐烂)", zh: "腐烂" },
    holderNote: {
      en: "The instant Rot vanished, every Benevolent Nunnery nun dropped dead.",
      zh: "腐烂天道一失，安慈庵满门尼姑瞬间暴毙。",
    },
  },
];

export const DAO_TRANSFER_CHAINS: DaoTransferChain[] = [
  {
    id: "chain-death",
    title: { en: "Death Dao Inheritance", zh: "死亡天道易主" },
    flow: {
      en: "Mahakala falls → Deathless Disaster → Bai Lingmiao aids Mater → Death Reclaimed",
      zh: "大黑天陨落 → 不死天灾爆发 → 白灵淼助无生老母执掌死亡",
    },
    mechanism: {
      en: "Ended global undeath and empowered the Spine Sword that felled San Qing.",
      zh: "终结天下求死不能之劫，并吐附脊骨剑成为终战杀招。",
    },
    spoilerLevel: "full",
  },
  {
    id: "chain-chaos",
    title: { en: "Imperfect Breaks Perfect", zh: "以残缺破完整" },
    flow: {
      en: "Liang Vault → Doulao → Ji Zai crushes Chaos Eye → San Qing's web snaps",
      zh: "大梁皇室 → 斗姥 → 季灾捏碎混乱之眼 → 崩断三清因果链",
    },
    mechanism: {
      en: "Raw Chaos tore apart San Qing's secret links despite four stolen Daos.",
      zh: "三清纵拥四大完整权柄，仍被一口纯粹残缺的混乱瓦解因果。",
    },
    spoilerLevel: "full",
  },
  {
    id: "chain-growth",
    title: { en: "Stolen Growth Loop", zh: "生长权柄闭环" },
    flow: {
      en: "Mater betrayed → Zuoqiu Yong → San Qing → Stripped by Ji Zai",
      zh: "无生老母遭背叛 → 左丘咏窃掌天陈 → 三清夺取 → 终战剥出",
    },
    mechanism: {
      en: "Explains why Tianchen kept a golden dragon vein while White Lotus sang of Void Home.",
      zh: "解释了天陈国唯一金龙龙脉的来历与白莲教“真空家乡”传说。",
    },
    spoilerLevel: "full",
  },
];

export const THREE_HEARTS: ThreeHeartType[] = [
  {
    id: "xinsu",
    name: { en: "Xinsu", zh: "心素" },
    wuxiaworldTerm: "Strayed One",
    origin: {
      en: "Rare innate mortals trapped between real and unreal, carrying Primordial Breath within.",
      zh: "天生困于真假迷惘的罕见体质，体内自蕴先天一炁。",
    },
    mechanism: {
      en: "Practices 'Cultivating Truth': wraps Primordial Breath in total conviction to turn illusions, dead friends, or future Siming Ji Zai into real flesh. Coveted by every alchemy cult as living elixir.",
      zh: "修习“修真”功法——以双目神光裹先天一炁配合毫不怀疑的笃定，强行化假为真。天然免疫兵家煞气，却也成了邪修眼中最好的炼器材料。",
    },
    representatives: {
      en: "Li Huowang · Xu Shou (Jing Xin's son)",
      zh: "李火旺 · 许寿",
    },
  },
  {
    id: "xinpan",
    name: { en: "Xinpan", zh: "心蟠" },
    wuxiaworldTerm: "Twisted One",
    origin: {
      en: "Mortal 'past & causal seeds' anchored below by timeless Baiyu Simings (confirmed Ch. 780; distinct from Fandom Wiki's swapped pinyin).",
      zh: "无时间白玉京司命在凡间锚定的过去因果种子（司命之“过去”）。",
    },
    mechanism: {
      en: "Yields Ten Emotions & Eight Sufferings to a patron Siming and walks outside parallel histories—e.g. Zhuge Yuan pulling Great Qi's rules into Great Liang. If all Xinpan die, the Siming perishes.",
      zh: "十情八苦归于对应司命，超出五界外、不在五行中，能横跨改写两重并行历史；一旦失去所有心蟠，司命便会合道身死。",
    },
    representatives: {
      en: "Zhuge Yuan (San Qing) · Bai Lingmiao (Mater) · Shai Zi (Doulao) · Li Huowang (Ji Zai)",
      zh: "诸葛渊 · 白灵淼 · 骰子 · 李火旺",
    },
  },
  {
    id: "xinzhuo",
    name: { en: "Xinzhuo", zh: "心浊" },
    wuxiaworldTerm: "Muddled One",
    origin: {
      en: "Karmic living beings who instinctively hide memories, objects, and identities into a broken void (Wuxiaworld Ch. 361).",
      zh: "身怀业障的特殊活人，本能将记忆、年纪、外物乃至自身“藏入残缺空间”。",
    },
    mechanism: {
      en: "Forgets the previous second endlessly; yet when a Living Xinzhuo collides with a Dead Xinzhuo, their mutual concealment erases everything nearby—even Siming avatars.",
      zh: "下一秒即忘上一秒，极难修行；然而“生死心浊”一旦相遇碰撞，可将方圆一切强行藏匿抹除，连斗姥化身都能当场湮灭。",
    },
    representatives: {
      en: "Living Female & Dead Male Xinzhuo under Shangjing",
      zh: "大梁皇宫金色大阵镇压的生死心浊",
    },
  },
];

export const CANGQIANG_STEPS: CangQiangStep[] = [
  {
    step: 1,
    title: { en: "Step 1 · Gaze Awakened", zh: "第一阶 · 初引注视" },
    toll: {
      en: "Carving Profound Records into flesh under extreme bodily & mental agony.",
      zh: "肉体剧痛与精神崩溃双重叠加，首次引来巴虺注视。",
    },
    milestone: {
      en: "Ch. 95–96: Li Huowang triggers Ba-Hui's Descent in mortal desperation.",
      zh: "第 95–96 章：腊月十八绝境中首次引动巴虺再临。",
    },
  },
  {
    step: 2,
    title: { en: "Step 2 · Deepening Resonance", zh: "第二阶 · 痛觉共振" },
    toll: {
      en: "Severed nerves refuse to numb; pain amplifies across every wound.",
      zh: "竹简咒文反噬神经，每次施法需承受成倍放大的撕裂痛楚。",
    },
    milestone: {
      en: "Bridges novice bamboo-slip sacrifice toward permanent elder grafting.",
      zh: "从偶发自残迈向袄景核心门徒的痛楚阈值跃迁。",
    },
  },
  {
    step: 3,
    title: { en: "Step 3 · Grand Elder", zh: "第三阶 · 袄景大长老" },
    toll: {
      en: "Bloody bamboo roots sprout straight through chest and spine.",
      zh: "《大千录》竹简生根刺穿脏腑背脊，感官异化为嗜痛。",
    },
    milestone: {
      en: "Becomes Ba-Hui's Twisted One (Xinpan); casts Pain arts without slips.",
      zh: "成为巴虺心蟠，晋升袄景教大长老并从此可脱简施法。",
    },
  },
  {
    step: 4,
    title: { en: "Step 4 · Organ Intercalation", zh: "第四阶 · 脏腑换命" },
    toll: {
      en: "Repeatedly trades vital viscera and marrow for brief mythic bursts.",
      zh: "屡次献祭五脏换取短时破局神通，人躯几近千疮百孔。",
    },
    milestone: {
      en: "Sustains lethal duels against Bureau veterans and Dharma elders.",
      zh: "足以硬撼监天司上位修士与法教大巫的中坚痛楚阶。",
    },
  },
  {
    step: 5,
    title: { en: "Step 5 · Iron-Pouring Limit", zh: "第五阶 · 李火旺五度登阶" },
    toll: {
      en: "Molten iron poured over peeled flesh; pain sensitivity multiplied tenfold.",
      zh: "熔铁覆皮自剥、疼痛倍率数十倍暴涨，五次搏命登阶的凡躯极限。",
    },
    milestone: {
      en: "Allows mortal Li Huowang to trade agony on par with apex foes.",
      zh: "令凡人躯壳多次在必死围剿中硬换一条生路。",
    },
  },
  {
    step: 6,
    title: { en: "Step 6 · Beyond Mortal Threshold", zh: "第六阶 · 超凡痛楚深渊" },
    toll: {
      en: "Crosses past Li Huowang's fifth step; ordinary nerves collapse instantly.",
      zh: "超越五阶凡躯极限，寻常血肉凡胎至此瞬间痛死崩解。",
    },
    milestone: {
      en: "Theoretical Ao Jing ascension tier approaching Sacrificial God.",
      zh: "袄景秘传高阶推演阶位，需以异类或心素之躯强行承受。",
    },
  },
  {
    step: 7,
    title: { en: "Step 7 · Marrow & Soul Scorch", zh: "第七阶 · 骨髓焦灼之境" },
    toll: {
      en: "Every emotion and memory burns directly as fuel for Ba-Hui's gaze.",
      zh: "十情八苦与神魂记忆一并化作灼烧燃料，距彻底非人仅一步之遥。",
    },
    milestone: {
      en: "Mythic upper rung on the road toward the tenth step.",
      zh: "通往传说十阶成圣之路的高阶过渡位格。",
    },
  },
  {
    step: 8,
    title: { en: "Step 8 · Charred Idol Echo", zh: "第八阶 · 牯神焦炭余响" },
    toll: {
      en: "Body chars like Sacrificial God's idol with glowing coal eyes.",
      zh: "躯体如十字庙焦黑牯神像般焦炭化，唯余疯狂嫉妒仰望神顶。",
    },
    milestone: {
      en: "Draws dangerously close to stealing a splinter of Pain Dao.",
      zh: "极度逼近窃夺痛苦天道权柄的禁忌边缘。",
    },
  },
  {
    step: 9,
    title: { en: "Step 9 · Edge of Theft", zh: "第九阶 · 窃神临门一脚" },
    toll: {
      en: "Total dissolution of comfort; existence becomes pure sustained torment.",
      zh: "痛觉与存在完全合流，唯有借极致苦痛方能勉强锚定神智。",
    },
    milestone: {
      en: "Final threshold before the rumored Tenth Step of Flesh Sainthood.",
      zh: "传说十阶肉身成圣前的最后一道天堑。",
    },
  },
  {
    step: 10,
    title: { en: "Step 10 · Legend of Flesh Sainthood", zh: "第十阶 · 传说肉身成圣" },
    toll: {
      en: "Total convergence with Pain Dao—mythic threshold even for Elders.",
      zh: "传闻踏过十阶者可直追牯神先例，强行窃夺部分痛苦天道。",
    },
    milestone: {
      en: "Echoes Sacrificial God's ancient theft of Ba-Hui's authority.",
      zh: "呼应十字庙中牯神窃夺巴虺权柄的古老神迹。",
    },
  },
];

export const DAO_SECTS: DaoSect[] = [
  {
    id: "zephyr",
    name: { en: "Zephyr Temple", zh: "清风观" },
    alignment: { en: "Heretic Alchemy", zh: "邪修外丹" },
    siming: { en: "Nominal Three Pure Ones", zh: "名义供奉三清" },
    method: {
      en: "Captures deformed mortals ('pill ingredients') to boil living elixirs in a black cauldron.",
      zh: "掠夺天残地缺活人作药引，以黑鼎炼制人丹妄图成仙。",
    },
    price: {
      en: "Paranoia & flesh mutation; Dan Yangzi exploded over fake alchemy.",
      zh: "残暴多疑、肉身畸变；丹阳子轻信伪造丹方爆亡。",
    },
    tools: {
      en: "Bronze Bell · Eyeball Coin Sword · Fake Slate",
      zh: "青铜道铃 · 眼球铜钱剑 · 人丹",
    },
    figures: { en: "Dan Yangzi · Zheng Kun · Xuan Yang", zh: "丹阳子 · 正坤 · 早期玄阳" },
    accentColor: "#B38A58",
    spoilerLevel: "safe",
  },
  {
    id: "bureau",
    name: { en: "Surveillance Bureau", zh: "监天司" },
    alignment: { en: "Imperial Orthodoxy", zh: "官方超然机构" },
    siming: { en: "Founded by Human Emperors", zh: "上古人皇创立" },
    method: {
      en: "Recruits controllable mystics ranked by Ten Heavenly Stems, backed by Dragon Vein arrays.",
      zh: "按十天干甲至癸分阶招揽修士，借皇室龙气大阵抗击天灾、清剿坐忘道。",
    },
    price: {
      en: "Crushing duty & heavy casualties confronting Simings head-on.",
      zh: "职位越高束缚越严、直面天灾伤亡惨烈；玄牝终战献祭陨落。",
    },
    tools: {
      en: "Iron Tally · Lifespan Pills · Shimmer Mirror · Taixu Sword",
      zh: "监天司铁牌 · 阳寿丹 · 旋光镜 · 斫龙诛仙阵",
    },
    figures: { en: "Xuan Pin · Li Huowang (Er Jiu) · Fo Yulu", zh: "玄牝 · 李火旺（耳玖）· 佛玉炉" },
    accentColor: "#5C899D",
    spoilerLevel: "safe",
  },
  {
    id: "zuowang",
    name: { en: "Sitting Oblivion Dao", zh: "坐忘道" },
    alignment: { en: "Chaotic Tricksters", zh: "混乱乐子教门" },
    siming: { en: "Doulao Taiyin (unwilling tether)", zh: "关联阴阳斗姥（实则不敬）" },
    method: {
      en: "Cultivates 'Falsehood'—137 mahjong ranks harvesting False Qi by scamming high-status marks for laughs.",
      zh: "“修假”——按麻将花色定编，靠欺骗世人（尤喜高学识高位者）寻乐汲取非罡。",
    },
    price: {
      en: "Erodes all truth & self; even life is gambled away for a good prank.",
      zh: "消解真我与底线，同门亦互骗取乐，连性命都可作乐子抛弃。",
    },
    tools: {
      en: "Face-Swap Skin · Deceptive Mimicry · Mahjong & 18-Sided Die",
      zh: "换脸皮 · 《坐忘论》· 罔天宝诰 · 麻将骰子",
    },
    figures: { en: "Shai Zi · Hong Zhong (Li Huowang) · Bei Feng", zh: "骰子 · 红中（李火旺）· 北风" },
    accentColor: "#D47A88",
    spoilerLevel: "safe",
  },
  {
    id: "aojing",
    name: { en: "Ao Jing Sect", zh: "袄景教" },
    alignment: { en: "Pain Theft Cult", zh: "窃痛苦修派" },
    siming: { en: "Ba-Hui & Sacrificial God (stolen)", zh: "窃夺巴虺与牯神之力" },
    method: {
      en: "Emulates Sacrificial God by carving flesh via Profound Records to forcibly siphon Ba-Hui's Pain power.",
      zh: "并非温顺礼拜，而是效仿牯神以《大千录》自残，强行窃夺巴虺痛苦之力。",
    },
    price: {
      en: "Mutilated viscera, bamboo roots piercing ribs, pain addiction.",
      zh: "血肉残缺、竹简生根穿胸，彻底异化为嗜痛狂热者。",
    },
    tools: {
      en: "Profound Records · Cang-Qiang Steps · Intercalation",
      zh: "《大千录》· 苍蜣登阶 · 闰置五行 · 《升天册》",
    },
    figures: { en: "Li Huowang · Shou San · Jiang Yingzi", zh: "李火旺 · 手叁 · 姜英子 · 身本忧" },
    accentColor: "#C84B43",
    spoilerLevel: "safe",
  },
  {
    id: "whitelotus",
    name: { en: "White Lotus Sect", zh: "白莲教" },
    alignment: { en: "Folk Salvation", zh: "民间救世秘教" },
    siming: { en: "Heavenly Mater", zh: "无生老母" },
    method: {
      en: "Chants toward 'Void Home,' trains invulnerable Spirit-Possession mediums.",
      zh: "诵偈修心祈归“真空家乡”，实战主修起武乩/神打乩童强健肉身。",
    },
    price: {
      en: "Zealous extremism and apocalyptic martyrdom in the final war.",
      zh: "狂热救世情结易走极端；终战全教主动染煞赴死抗击外神。",
    },
    tools: {
      en: "Martial Possession · Twelve-Petal Lotus · Death Arts",
      zh: "神打乩童 · 十二品功德玉莲 · 安息神通",
    },
    figures: { en: "Bai Lingmiao (Saintess) · Lian Zhibei", zh: "白灵淼 · 连知北" },
    accentColor: "#D998A6",
    spoilerLevel: "mid",
  },
  {
    id: "righteous",
    name: { en: "Righteous Monastery", zh: "正德寺" },
    alignment: { en: "Hypocrite Orthodoxy", zh: "表里割裂佛门" },
    siming: { en: "Five Dhyani Buddhas", zh: "五智如来（血肉肉欲）" },
    method: {
      en: "Revered monks secretly break every Buddhist precept to grow flesh-grafting miracles.",
      zh: "表面香火鼎盛，实则破色戒行污秽之事祭拜血肉大佛，修习血肉增生畸变术。",
    },
    price: {
      en: "Flesh tentacles erupt from incense scars; seals infant limbs in red-water vases.",
      zh: "戒疤钻出肉触、脑后裂生竖瞳，暗制“花瓶姑娘”惨绝人寰。",
    },
    tools: {
      en: "Thousand-Armed Flesh Buddha · Black Beads · Flowing Eye",
      zh: "千手肉佛 · 普度大斋 · 流珠法眼",
    },
    figures: { en: "Abbot Xinhui · Jian Dun", zh: "心慧方丈 · 坚顿" },
    accentColor: "#A67C46",
    spoilerLevel: "safe",
  },
  {
    id: "dharma",
    name: { en: "Dharma Sect", zh: "法教" },
    alignment: { en: "Apocalyptic Conquerors", zh: "扩张型邪教" },
    siming: { en: "God Yu'er (Darkness)", zh: "于儿神 / 石渎（黑暗）" },
    method: {
      en: "Rallies starving refugees under Darkness Disasters for blood sacrifices and Dragon Vein theft.",
      zh: "借黑暗天灾聚拢灾民，由十二大巫率众行血祭巫术与列国龙脉掠夺。",
    },
    price: {
      en: "Suicidal fanaticism and grotesque mutations like mouths sprouting in armpits.",
      zh: "狂热赴死妄想（“死了变鬼下辈子当皇帝”）与严重肉身畸变。",
    },
    tools: {
      en: "White Soul Banners · Suona Horns · Wu Masks",
      zh: "白色招魂幡 · 唢呐祭仪 · “巫”字面罩",
    },
    figures: { en: "Taishan Shi · He Xinlai · Twelve Great Wu", zh: "泰山石 · 何信来 · 十二大巫" },
    accentColor: "#635E74",
    spoilerLevel: "mid",
  },
  {
    id: "nunnery",
    name: { en: "Benevolent Nunnery", zh: "安慈庵" },
    alignment: { en: "Grotesque Yet Honest", zh: "怪诞守信尼姑庵" },
    siming: { en: "Unnamed Rot Siming", zh: "腐烂司命（原著未载名）" },
    method: {
      en: "Gorges on rotten food and never washes robes shiny-black to channel decay chants.",
      zh: "暴食腐败食物、终身不沐浴，借腐烂法则施展六念佛音神通。",
    },
    price: {
      en: "Foul and greedy—yet keeps every word; dies instantly if Rot Dao disappears.",
      zh: "外貌黑胖臭懒却银货两讫；一旦腐烂天道被夺，全庵瞬间暴毙。",
    },
    tools: {
      en: "Six Mindfulness Tsunami · Divination Horns · Skin Sutra",
      zh: "六念纳垢佛音 · 胜卦牛角 · 人皮书",
    },
    figures: { en: "Abbess Jing Xin · Miao Yin · Miao Yu", zh: "静心师太 · 妙音 · 妙玉" },
    accentColor: "#788557",
    spoilerLevel: "mid",
  },
];

export const DAO_ARTIFACTS: DaoArtifact[] = [
  {
    id: "veil",
    name: { en: "Bronze Coin Veil", zh: "铜钱面罩" },
    category: "major",
    imageSrc: "/images/art/dao-art-veil.webp",
    sealChar: "钱",
    appearance: {
      en: "Ancient square-holed Daoguang bronze coins linked through their center holes by thin, weathered iron chains—fireproof and iron-hard.",
      zh: "刻有“道光通宝”的外圆内方古铜钱，以细细的旧铁链穿过方孔串联而成，质地坚硬、大火不损。",
    },
    originAndFunction: {
      en: "Taken from Hou Shu Nuo-opera killers; masks facial scars and conceals Li Huowang's Strayed One presence.",
      zh: "夺自后蜀傩戏班子；能显著降低存在感、遮蔽心素气息并掩去脸颊刀疤与空眼眶。",
    },
    iconicScene: {
      en: "Ch. 355: Vanished right off his face by a Muddled One; Ch. 969: Nearly melted Li Sui weeps recognizing the coin veil and red robe.",
      zh: "第 355 章被心浊凭空从脸上“藏走”；第 969 章李岁濒临融化之际在腥风血雨中认出熟悉的铜钱面罩而落泪。",
    },
    spoilerLevel: "safe",
  },
  {
    id: "spine-sword",
    name: { en: "Spine Sword (Taixu Sword)", zh: "心蟠脊骨剑 / 太虚剑" },
    category: "major",
    imageSrc: "/images/art/dao-art-spine.webp",
    sealChar: "骨",
    appearance: {
      en: "Blade forged from human vertebrae segments; hilt crowned by Zhuge Yuan's shrunken, clay-sealed head taped with a purple talisman.",
      zh: "剑身为诸葛渊一节节人类脊椎骨，剑柄为其缩小封泥贴紫符的头颅，收势常斜插于泥土之中。",
    },
    originAndFunction: {
      en: "Forged by Surveillance Bureau and reclaimed by Li Huowang; cleaves spatial rifts between Great Liang and Great Qi.",
      zh: "监天司炼制后被李火旺夺回；可斩裂大梁与大齐并行历史缝隙，亦是高阶修真的核心媒介。",
    },
    iconicScene: {
      en: "Ch. 758: Manifests Zhuge Yuan in pouring rain; Ch. 1021: Coated in Death Dao to cut down San Qing in collapsing Baiyu Capital.",
      zh: "第 758 章暴雨中硬忍头痛重修诸葛渊；第 1021 章往剑身吐上死亡天道，一剑斩杀三清。",
    },
    spoilerLevel: "mid",
  },
  {
    id: "daqianlu",
    name: { en: "Profound Records (Da Qian Lu)", zh: "《大千录》" },
    category: "major",
    imageSrc: "/images/art/dao-art-daqianlu.webp",
    sealChar: "录",
    appearance: {
      en: "Scroll of blood-crimson bamboo slips etched with writhing black script; in deep hosts, bloody roots sprout straight through chest and spine.",
      zh: "一卷血红色旧竹简，密刻怪异扭曲的黑色小字；深度绑定者铺开久了会直接生根刺穿胸背。",
    },
    originAndFunction: {
      en: "Looted from Hengshan Lake bandits; trades self-mutilation and organ sacrifice for Ba-Hui's Pain miracles.",
      zh: "剿灭恒山泊水匪所获；照简自残即可借巴虺神通，完成三次苍蜣登阶后可脱简施法。",
    },
    iconicScene: {
      en: "Ch. 95–96 Ba-Hui's Descent & Ch. 166 Five Elements Intercalation tearing his own viscera to survive.",
      zh: "第 95–96 章“巴虺再临”与第 166 章“闰置五行”撕裂脏腑搏命翻盘。",
    },
    spoilerLevel: "safe",
  },
  {
    id: "mahjong-die",
    name: { en: "Hong Zhong Tile & 18-Sided Die", zh: "红中麻将牌与十八面铁骰" },
    category: "major",
    imageSrc: "/images/art/dao-art-mahjong.webp",
    sealChar: "中",
    appearance: {
      en: "A Red Dragon tile slicing cleanly in half—inscribed inside with tiny 'Hong Zhong Li Huowang'—paired with Shai Zi's dark 18-sided iron die.",
      zh: "可双手一抹平裂成两半的“红中”麻将牌（内藏蝇头五字“红中李火旺”），配悬浮旋转的十八面铁骰。",
    },
    originAndFunction: {
      en: "Command token of Sitting Oblivion Dao's underground network and Shai Zi's Dragon-Vein usurpation medium.",
      zh: "坐忘道大三元“红中”号令天下暗桩信物，以及骰子植入高智坚脑中窃取龙脉的媒介。",
    },
    iconicScene: {
      en: "Ch. 439: Noodle stall boss surrenders the hidden tile, shattering Zhuge Yuan's certainty over what is real.",
      zh: "第 439 章《过去的》路边面摊亮出内刻五字，令诸葛渊直面真假记忆交织的寒意。",
    },
    spoilerLevel: "mid",
  },
  {
    id: "halberd",
    name: { en: "Black-Gold Armor & Giant Halberd", zh: "乌金战甲与千斤方天画戟" },
    category: "major",
    imageSrc: "/images/art/dao-art-halberd.webp",
    sealChar: "戟",
    appearance: {
      en: "Heavy iron mask, black-gold lamellar plates glowing ember-red in battle, and a towering 1,000-catty twin-crescent halberd.",
      zh: "魁梧女将彭龙腾重装：乌金甲片、铁面罩与一杆细长沉重的千斤方天画戟，披火冲阵时甲片烧成暗红。",
    },
    originAndFunction: {
      en: "Wargear of female Military general Peng Longteng; later wielded by her headless phantom and manifest body.",
      zh: "后蜀女将彭龙腾遗装；死后化作随行无头幻觉及修真赋体肉身，屠戮法教并助李火旺登牦之门。",
    },
    iconicScene: {
      en: "Ch. 209–211 headless duel; sea raid hurling Li Huowang through cloud strata straight into Baiyu's Gate of Yak.",
      zh: "第 209–211 章无头挥戟死战；海战中以肩为轴将李火旺甩破云层直冲白玉京。",
    },
    spoilerLevel: "mid",
  },
  {
    id: "purple-tassel",
    name: { en: "Purple-Tassel Sword", zh: "紫穗剑" },
    category: "minor",
    sealChar: "煞",
    appearance: {
      en: "Three feet two inches long, dark narrow blade with fanged beast hilt that cuts the palm and a short purple silk tassel.",
      zh: "长三尺二、宽半指，黑柄雕獠牙异兽（触手有割感），垂寸余暗紫绫。",
    },
    originAndFunction: {
      en: "Military killing-qi sword gifted by Abbess Jing Xin; fills ordinary wielders with bloodlust while Xinsu resist it.",
      zh: "四齐右家兵家煞剑（静心师太转赠）；心素可免疫煞气，白灵淼握之则悲痛化为嗜血欢愉。",
    },
    iconicScene: {
      en: "Ch. 376: Bai Lingmiao grips the sword upon learning her clan's death.",
      zh: "第 376 章白灵淼知晓灭族惨剧后紧握紫穗剑，眸中悲痛化作锋锐杀意。",
    },
    spoilerLevel: "mid",
  },
  {
    id: "bronze-bell",
    name: { en: "Wandering God Bronze Bell", zh: "青铜道铃" },
    category: "minor",
    sealChar: "铃",
    appearance: {
      en: "Dented ancient bronze Daoist bell emitting a dizzying, flat metallic chime.",
      zh: "陈旧凹陷的青铜道铃，摇之发出昏沉诡异之音。",
    },
    originAndFunction: {
      en: "Summons Wandering God (trembling edge-line spirit) provided the caller holds soil in mouth and pays three months' life.",
      zh: "摇铃召请由四周景物边缘扭曲线条构成的游老爷，须口含泥土、折寿三月且初一十五不现。",
    },
    iconicScene: {
      en: "Ch. 50: Rang under moonlight in Western Capital to clash against seven Thousand-Armed Flesh Buddhas.",
      zh: "第 50 章西京城月下摇铃召游老爷硬撼七尊千手肉佛，后赠春小满。",
    },
    spoilerLevel: "safe",
  },
  {
    id: "spindle",
    name: { en: "Muddled One Spindle", zh: "心浊纺锤" },
    category: "minor",
    sealChar: "纺",
    appearance: {
      en: "Waxy yellow ancient bone tapered at the waist, tightly wrapped in pitch-black threads like a handleless hammer.",
      zh: "蜡黄两头大中间窄的老骨，密缠极黑丝线如无柄锤头。",
    },
    originAndFunction: {
      en: "Gift from Zhuge Yuan; conceals Li Huowang's Strayed One nature from prying eyes.",
      zh: "诸葛渊所赠异宝，借心浊“藏匿”特性遮掩主角心素身份。",
    },
    iconicScene: {
      en: "Key protective charm throughout Great Liang Bureau missions before Shangjing's upheaval.",
      zh: "大梁监天司行走期间维系身份隐蔽的关键护符。",
    },
    spoilerLevel: "mid",
  },
];

export const TRIPLE_WORLD_EVENTS: TripleWorldEvent[] = [
  {
    id: "ev-1",
    t: 0.14,
    label: { en: "Ward Awakening", zh: "初醒双界" },
    baiyuView: {
      en: "Timeless Loop: Ji Zai's Bewilderment Dao flickers outside time beneath Fu Shengtian's looming shadow.",
      zh: "白玉京圆环：大傩疯魔基底之上，季灾的迷惘脐带悄然垂落凡间。",
    },
    danuoView: {
      en: "Ch. 1–22: Zephyr Temple cavern boiling living elixir; Li Huowang fakes enlightenment to blow up Dan Yangzi.",
      zh: "大傩侧：清风观活人炼丹，玄阳编造伪方炸碎丹阳子逃出生天。",
    },
    modernView: {
      en: "Modern Projection: Bed #13 restraints, Yang Na visits, Dr. Yi logs escalating schizophrenic episodes.",
      zh: "现代侧：白塔医院十三号床电击与束缚带，母亲卖房苦撑医药费。",
    },
    spoilerLevel: "safe",
  },
  {
    id: "ev-2",
    t: 0.36,
    label: { en: "Kindergarten & Reeds", zh: "腊月十八与芦苇火" },
    baiyuView: {
      en: "Pain & Bewilderment resonance: Ba-Hui answers mortal agony while Mater's Xinpan endures betrayal.",
      zh: "白玉京圆环：巴虺痛苦天道共振，无生老母心蟠血仇初种。",
    },
    danuoView: {
      en: "Ch. 94–265: Cang-Qiang Ascension erupts; reed-marsh skin-sacrifice fire burns Bai Lingmiao's clan.",
      zh: "大傩侧：苍蜣登阶引动巴虺再临；芦苇荡误焚白家全族。",
    },
    modernView: {
      en: "Modern Projection: Chasing red hairpins into a kindergarten; lighting alley scraps on a freezing rainy night.",
      zh: "现代侧：幼儿园“妈，我分不清啊”彻底破防；冷雨夜打火机取暖同步灼痛。",
    },
    spoilerLevel: "mid",
  },
  {
    id: "ev-3",
    t: 0.58,
    label: { en: "Twisting the Lightbulb", zh: "皇宫绞杀与扭灯" },
    baiyuView: {
      en: "Timeless Intersection: Future Siming Ji Zai materializes through Xinsu Cultivating Truth.",
      zh: "白玉京圆环：未来司命季灾通过心素修真显化于世。",
    },
    danuoView: {
      en: "Ch. 580: Shai Zi's Dragon Vein coup inside Great Liang palace is crushed from the sky.",
      zh: "大傩侧：高智坚续接大齐龙脉，天空巨手攥碎骰子夺舍企图。",
    },
    modernView: {
      en: "Modern Projection: Climbing a ward slide to twist open the ceiling bulb cover and extract the rigged iron die.",
      zh: "现代侧：病房内爬滑梯拧开节能灯罩，亲手抽出灌汞作弊铁骰。",
    },
    spoilerLevel: "full",
  },
  {
    id: "ev-4",
    t: 0.78,
    label: { en: "Deathless Disaster", zh: "不死天灾与投影同盟" },
    baiyuView: {
      en: "Dao Collapse: Mahakala falls; San Qing schemes to swallow Clarity, Lies & Growth.",
      zh: "白玉京圆环：大黑天疑陨触发天灾，三清加速窃道合流。",
    },
    danuoView: {
      en: "Ch. 640–810: Dharma Sect sweeps three states; Li Huowang raids Ao Mojie to breach the Gate of Yak.",
      zh: "大傩侧：法教席卷列国，李火旺潜海斩龙首登白玉京，李岁坠落三甲子前。",
    },
    modernView: {
      en: "Modern Projection: Qian Fu dies battling outer projections; Qing Wanglai, Zhao Shuangdian & Chen Hongyu ally.",
      zh: "现代侧：钱福战死，清旺来、赵霜点、陈红瑜与巴氏姐弟正式联手对抗域外投影。",
    },
    spoilerLevel: "full",
  },
  {
    id: "ev-5",
    t: 0.94,
    label: { en: "Bewilderment Seal", zh: "季灾补天终局" },
    baiyuView: {
      en: "Loop Completion: Ji Zai shatters Chaos Eye, slays San Qing, and wraps Baiyu in Bewilderment.",
      zh: "白玉京终点：碎混乱之眼斩三清夺回“旺”字，以迷惘自封屏蔽福生天。",
    },
    danuoView: {
      en: "Ch. 1021: Ghosts return on Qingming night; Li Huowang sees Li Sui's ghost and ascends in white radiance.",
      zh: "大傩终章：清明夜大傩复常重现鬼魂，李火旺见李岁鬼魂狂喜走向飞升。",
    },
    modernView: {
      en: "Modern Projection: One-eyed Li Huowang wakes 'cured'; Dr. Yi Donglai goes mad meeting Qing Wanglai & Zhao Shuangdian.",
      zh: "现代终章：独眼李火旺平静称“病好了”，易东来见到陌生白塔同事后发疯。",
    },
    spoilerLevel: "full",
  },
];

export const TRIPLE_WORLD_MIRRORS: TripleWorldMirror[] = [
  {
    id: "mir-danuo",
    baiyu: { en: "Da Nuo (World Greater Siming)", zh: "大傩（世界大司命）" },
    danuo: { en: "The Da Nuo Cosmos & Five Histories", zh: "大傩世界与五重历史" },
    modern: { en: "Dr. Yi Donglai (Psychiatrist)", zh: "易东来（主治医师）" },
    note: {
      en: "When Ji Zai returned Clarity to Da Nuo, Yi Donglai went mad in its place.",
      zh: "季灾归还清醒并将污染封入大傩，故易东来于终局见到陌生同事后发疯。",
    },
    spoilerLevel: "full",
  },
  {
    id: "mir-jizai",
    baiyu: { en: "Ji Zai (Bewilderment)", zh: "季灾（迷惘司命）" },
    danuo: { en: "Li Huowang (Da Nuo Red Robe)", zh: "大傩李火旺（红袍/红中）" },
    modern: { en: "Li Huowang (White Tower #13)", zh: "现代李火旺（十三号床）" },
    note: {
      en: "Often likened to the Three Bodies across cosmic, historical, and mortal tiers.",
      zh: "常被读者以佛家“法报化三身”类比其跨越三层维度的共生结构。",
    },
    spoilerLevel: "mid",
  },
  {
    id: "mir-sanqing",
    baiyu: { en: "Three Ancient Ones (Secrets)", zh: "三清（秘密司命）" },
    danuo: { en: "Zhuge Yuan (Qi Storyteller)", zh: "诸葛渊（大齐说书人）" },
    modern: { en: "Qing Wanglai (Researcher / Doctor)", zh: "清旺来（研究生 / 番外医生）" },
    note: {
      en: "Twin opposite mirrors of San Qing: idealist sworn brother vs. clinical ruthless projection.",
      zh: "同源三清的双重镜像：大齐赤诚理想主义心蟠 vs. 现代冷酷理性投影。",
    },
    spoilerLevel: "full",
  },
  {
    id: "mir-mater",
    baiyu: { en: "Heavenly Mater (Compassion → Death)", zh: "无生老母（慈悲→死亡）" },
    danuo: { en: "Bai Lingmiao (White Lotus Saintess)", zh: "白灵淼（白莲圣女）" },
    modern: { en: "Yang Na (Childhood Sweetheart)", zh: "杨娜（青梅竹马女友）" },
    note: {
      en: "Both love anchors endure trauma alongside Li Huowang before guiding his salvation.",
      zh: "大傩结发妻子与现代恋人分别对应同一位母性救赎司命。",
    },
    spoilerLevel: "full",
  },
  {
    id: "mir-doulao",
    baiyu: { en: "Doulao (Lies / Truth-Falsehood)", zh: "阴阳斗姥（谎言/真假）" },
    danuo: { en: "Shai Zi (Sitting Oblivion Leader)", zh: "骰子（坐忘道领袖）" },
    modern: { en: "Zhao Lei", zh: "赵雷" },
    note: {
      en: "Tethered through unseen threads and cheating dice across realms.",
      zh: "跨越两界的无形丝线与灌汞铁骰因果相连。",
    },
    spoilerLevel: "full",
  },
  {
    id: "mir-bahui",
    baiyu: { en: "Ba-Hui (Suffering)", zh: "巴虺（痛苦司命）" },
    danuo: { en: "Ao Jing Grand Elder", zh: "袄景教大长老" },
    modern: { en: "Ba Shengqing & Ba Nanxu", zh: "巴晟清、巴楠旭姐弟" },
    note: {
      en: "Modern siblings embody the split twin pain-aspects of Baiyu Capital.",
      zh: "现代巴氏姐弟共同对应痛苦天道投影，是后期重要友方战力。",
    },
    spoilerLevel: "full",
  },
  {
    id: "mir-changsheng",
    baiyu: { en: "Changsheng Tian (Moon & Night)", zh: "长生天（青丘古司命）" },
    danuo: { en: "Qing Qiu Steppe Worship", zh: "青丘草原信仰" },
    modern: { en: "Zhao Shuangdian", zh: "赵霜点" },
    note: {
      en: "Qing Qiu's Changsheng Tian is separate from Tianchen's Flesh Siming Zuoqiu Yong.",
      zh: "青丘长生天（现代赵霜点）与天陈肉身司命左丘咏并非同一存在。",
    },
    spoilerLevel: "full",
  },
];

export const DANUO_REGIONS: DaNuoRegion[] = [
  {
    id: "great-liang",
    name: { en: "Great Liang & Shangjing", zh: "大梁与上京" },
    historyLayer: "first",
    layerLabel: { en: "History I · Five States", zh: "第一重历史 · 五国之一" },
    atmosphere: {
      en: "Black-brick mountain walls thick with moss; orderly by day, strict curfew under disasters. Shangjing sits directly atop Great Qi's ancient Youdu.",
      zh: "表面秩序繁华却暗藏绝嗣危机；上京高耸黑砖城墙直接叠建在大齐古都幽都原址之上。",
    },
    powers: {
      en: "House Ji / Gao Zhijian · Surveillance Bureau · Military Elders",
      zh: "大梁皇室 · 监天司总部 · 皇宫镇阵兵家宿老",
    },
    folkHorror: {
      en: "Human-centipede mutated imperial Dragon Veins; Living & Dead Muddled Ones sealed inside the Golden Eye array.",
      zh: "“人体蜈蚣”畸变皇室龙脉、天狗食日、皇宫金色大阵囚禁生死心浊。",
    },
    liConnection: {
      en: "Served as Deputy Chief, wed Bai Lingmiao, and survived Doulao's Shangjing ambush.",
      zh: "官至丙帅/司天少监，于此迎娶白灵淼，历经“清君侧”斗姥降临血战。",
    },
    mapX: 52,
    mapY: 42,
    color: "#D47A88",
    spoilerLevel: "safe",
  },
  {
    id: "cowheart",
    name: { en: "Cowheart Village", zh: "牛心村" },
    historyLayer: "first",
    layerLabel: { en: "History I · Liang Countryside", zh: "第一重历史 · 宗罗道村落" },
    atmosphere: {
      en: "Refugee hamlet of warm hearth smoke and eerie Qingming paper-burning circles on every street.",
      zh: "流民聚居的乡土村落，清明夜满街画圈烧纸钱，兼有温情烟火与邪教暗流。",
    },
    powers: {
      en: "Bai Lotus Lineage · Lu Family Troupe · Li Huowang's Sanctuary",
      zh: "白氏宗族 · 吕家班 · 李火旺师弟妹定居点",
    },
    folkHorror: {
      en: "Underground Void Home murals beneath the Bai ancestral hall; night encirclement by hungry anomalies.",
      zh: "白家祠堂地下无生老母壁画、芦苇荡火劫、邪祟夜围白家大院。",
    },
    liConnection: {
      en: "Bai Lingmiao's homeland and the site of the final Qingming ascension.",
      zh: "白灵淼故乡与误烧白族之地；终章于此见证李岁鬼魂后走向飞升。",
    },
    mapX: 60,
    mapY: 50,
    color: "#E09B88",
    spoilerLevel: "safe",
  },
  {
    id: "nanping",
    name: { en: "Nanping & Zephyr Temple", zh: "南平与清风观" },
    historyLayer: "first",
    layerLabel: { en: "History I · Five States", zh: "第一重历史 · 五国之一" },
    atmosphere: {
      en: "Damp crimson cave temple smelling of boiling herbs; bustling Western Capital turning dead-silent after curfew.",
      zh: "清风观潮湿阴冷丹烟血腥，西京城香火极盛却入夜死寂宵禁，表里极度割裂。",
    },
    powers: {
      en: "Dan Yangzi · Righteous Monastery (Abbot Xinhui)",
      zh: "清风观（丹阳子）· 西京正德寺（心慧方丈）",
    },
    folkHorror: {
      en: "Living 'pill ingredients,' Wandering God monitoring, infant-limb 'vase maidens' & Flesh Buddha.",
      zh: "活人外丹炉、游老爷盯梢、正德寺血肉大佛与“花瓶姑娘”。",
    },
    liConnection: {
      en: "Where the nightmare begins—escaped Dan Yangzi and exposed orthodox Buddhist corruption.",
      zh: "反杀丹阳子、带出白灵淼，初次识破正统佛门腐败之地。",
    },
    mapX: 34,
    mapY: 66,
    color: "#C47D53",
    spoilerLevel: "safe",
  },
  {
    id: "siqi",
    name: { en: "Si Qi & Benevolent Nunnery", zh: "四齐与安慈庵" },
    historyLayer: "first",
    layerLabel: { en: "History I · Five States", zh: "第一重历史 · 五国之一" },
    atmosphere: {
      en: "Martial mountain lakes and foul-smelling nunneries; later annexed by Dharma Sect.",
      zh: "尚武肃杀的山泊险境，后期被法教攻灭吞并入大黎/于儿国。",
    },
    powers: {
      en: "Si Qi You Clan · Benevolent Nunnery · Hengshan Water Bandits",
      zh: "四齐右家 · 恒华山安慈庵 · 恒山泊元家水匪",
    },
    folkHorror: {
      en: "Rot-eating honest nuns; seven-pupiled River God feasting on child sacrifices.",
      zh: "食腐却守信的黑胖尼姑、七瞳巨口河伯水匪献祭。",
    },
    liConnection: {
      en: "Obtained Purple-Tassel Sword and Profound Records; returned to bury every nun after Rot Dao vanished.",
      zh: "获赠紫穗剑并夺得《大千录》；后重返此处亲手安葬因天道消失暴毙的全庵尼姑。",
    },
    mapX: 68,
    mapY: 36,
    color: "#788557",
    spoilerLevel: "safe",
  },
  {
    id: "houshu",
    name: { en: "Hou Shu", zh: "后蜀" },
    historyLayer: "first",
    layerLabel: { en: "History I · Five States", zh: "第一重历史 · 五国之一" },
    atmosphere: {
      en: "Dense forest hamlets, village opera stages, brutal military discipline turned frontline meat-grinder.",
      zh: "山林密布、乡野戏台林立、军纪残酷，后期沦为抵御法教的惨烈绞肉场。",
    },
    powers: {
      en: "Hou Shu Bureau (Grand Granny) · Penal Legions (Peng Longteng)",
      zh: "后蜀监天司（大姥姥）· 兵家贼配军（彭龙腾）",
    },
    folkHorror: {
      en: "Red-cloth wooden-masked Nuo opera troupe pulling shadows from reflections and teeth tricks.",
      zh: "红布裹头木面具诡异傩戏班子（皮影操倒影、耍牙傀儡术）。",
    },
    liConnection: {
      en: "Seized the Bronze Coin Veil and beheaded Peng Longteng in a desperate clash.",
      zh: "夺得铜钱面罩，激战并斩杀女将彭龙腾开启兵家幻觉伴行。",
    },
    mapX: 30,
    mapY: 45,
    color: "#B8473E",
    spoilerLevel: "safe",
  },
  {
    id: "qingqiu",
    name: { en: "Qing Qiu & Fengdu", zh: "青丘与地下酆都" },
    historyLayer: "first",
    layerLabel: { en: "History I · Steppe & Underworld", zh: "第一重历史 · 草原与地底" },
    atmosphere: {
      en: "Endless grasslands above; tilted subterranean caverns opening into underworld sea and hanging temples.",
      zh: "地上苍茫草原牧帐，地下幽深岩洞直通诡异海水与倒悬钟乳石宏伟古刹。",
    },
    powers: {
      en: "Changsheng Tian Worshippers · Lion Dance Palace · Antrabhara Temple",
      zh: "长生天草原信众 · 舞狮宫 · 中阴庙喇嘛",
    },
    folkHorror: {
      en: "Humans turned into sacrificial sheep inside bronze cauldrons, human-limbed white lion puppets, hanged-ghost woods.",
      zh: "活人变羊祭鼎、人手人脚白布舞狮、吊死鬼林“绳儿子”、倒挂中阴庙。",
    },
    liConnection: {
      en: "Rescued Sun Baolu and swallowed/adopted the giant Black Taisui who became Li Sui.",
      zh: "入地府救孙宝禄，击败罗教韩符并吞噬收养巨型黑太岁（李岁）。",
    },
    mapX: 46,
    mapY: 22,
    color: "#70B8B0",
    spoilerLevel: "mid",
  },
  {
    id: "great-qi",
    name: { en: "Great Qi (Youdu)", zh: "大齐" },
    historyLayer: "second",
    layerLabel: { en: "History II · Unfallen Empire", zh: "第二重历史 · 疆域等同五国" },
    atmosphere: {
      en: "Rigid Confucian empire starved by locust swarms and court rot; shares exact geography with Liang's five broken states.",
      zh: "礼法森严却饥荒蝗灾连年的庞大古帝国，与大梁等五国并存于同一疆域的不同历史维。",
    },
    powers: {
      en: "Minglun Confucian Hall · Qi Mo · Imperial House (Gao Zhijian)",
      zh: "明轮堂 · 齐墨 · 大齐皇室（高智坚原型）",
    },
    folkHorror: {
      en: "Ever-shifting Shangji Guankou (San Qing projection) and cross-era refugee tides.",
      zh: "唯大齐独有的千变秘境“上极灌口”、时空错位灾民潮。",
    },
    liConnection: {
      en: "Homeland of Zhuge Yuan; Li Huowang tore spatial rifts via Spine Sword to rescue refugees and fight Tianchen.",
      zh: "挚友诸葛渊故国；李火旺借脊骨剑跨界送出高智坚、赈灾并率大齐残军死守。",
    },
    mapX: 52,
    mapY: 42,
    color: "#6990C2",
    spoilerLevel: "mid",
  },
  {
    id: "tianchen",
    name: { en: "Tianchen Kingdom", zh: "天陈国" },
    historyLayer: "third",
    layerLabel: { en: "History III · Flesh Siming", zh: "第三重历史 · 天陈" },
    atmosphere: {
      en: "Flat northern plains and grand rivers ruled by golden-dragon order yet hollowed by ancient betrayal.",
      zh: "上半疆域平川大江纵横，看似秩序井然实则建基于背叛无生老母的旧史。",
    },
    powers: {
      en: "Siming of Flesh Zuoqiu Yong · Unspeakable Army",
      zh: "肉身司命左丘咏 · 说不得大军",
    },
    folkHorror: {
      en: "Only unmutated Golden Dragon Vein; stilt-walking opera-garbed deformed soldiers.",
      zh: "唯一形态正常的“金色真龙”龙脉、穿戏服踩高跷的“说不得大军”。",
    },
    liConnection: {
      en: "Fierce enemy turned temporary ally before Zuoqiu Yong fell to San Qing's ambush.",
      zh: "为护大齐与之死战，一度借骰子与白灵淼重创其龙脉，后曾短暂归顺主角方。",
    },
    mapX: 74,
    mapY: 56,
    color: "#4F9A7B",
    spoilerLevel: "full",
  },
  {
    id: "sea-dragon",
    name: { en: "The Sea & Dragon Temple", zh: "海外海域与龙王庙" },
    historyLayer: "outer",
    layerLabel: { en: "Outer Sea · Gate Approach", zh: "外海区域" },
    atmosphere: {
      en: "Bitter azure abyss hiding a monstrous mound of dragon flesh during the Deathless Disaster, plus distant Rakshasa Isles.",
      zh: "冰冷深邃的海底与海上罗刹国，不死天灾期间巨型龙肉堆砌其间。",
    },
    powers: {
      en: "Dragon King Ao Mojie · Twelve Great Wu Ambushers",
      zh: "四海龙王敖摩揭 · 法教十二大巫",
    },
    folkHorror: {
      en: "Bronze dragon-slaying tree hung with living dragon meat; pitch-black rift straight to Baiyu's Gate of Yak.",
      zh: "挂满活体龙肉的青铜巨树“斫龙诛仙阵”、直通天穹黑缝的牦之门。",
    },
    liConnection: {
      en: "Stole Dragon Qi to resist Siming suppression and was hurled through clouds to assault Baiyu Capital.",
      zh: "偷袭敖摩揭夺取龙气免疫天道压制，借彭龙腾甩入牦之门首登白玉京。",
    },
    mapX: 84,
    mapY: 72,
    color: "#4689A8",
    spoilerLevel: "full",
  },
];

export const FOLKLORE_ORIGINS: FolkloreOrigin[] = [
  {
    id: "folk-danuo",
    tag: { en: "RITES OF ZHOU", zh: "周礼大傩" },
    title: { en: "Da Nuo Exorcism & Fangxiangshi", zh: "大傩祭祀与方相氏" },
    historicalRoot: {
      en: "Rites of Zhou describes Fangxiangshi wearing bearskin and a four-eyed golden mask leading 120 youths to beat drums and expel plague.",
      zh: "《周礼》载方相氏戴黄金四目面具、率众击鼓逐疫，后演化为湘赣黔民间傩戏面具赋权。",
    },
    novelDistortion: {
      en: "Elevated into the cosmic Greater Siming 'Da Nuo,' while Li Huowang walks in blood-soaked robes behind chained bronze coins.",
      zh: "升格为世界大司命“大傩”，主角戴冷硬铜钱面罩独行；驱邪之神自己先疯了，天下便再无干净之地。",
    },
    horrorCore: {
      en: "When the Exorcist Goes Mad: the very guardian meant to banish plague loses its mind after glimpsing Fu Shengtian.",
      zh: "驱邪者先发疯：当本该维持秩序的神明疯掉，凡人连该恨谁都找不到。",
    },
  },
  {
    id: "folk-shaman",
    tag: { en: "NORTHEAST SHAMANISM", zh: "东北出马仙" },
    title: { en: "Spirit-Possession & Second Deity", zh: "出马仙与跳大神" },
    historicalRoot: {
      en: "Northern shamanism serving Fox, Weasel, Hedgehog, Snake, and Rat 'Five Immortals' via a possessed medium and a drum-singing 'Second Deity.'",
      zh: "北方萨满遗俗，供奉“狐黄白柳灰”五大家仙，分神附体之“大神”与敲文王鼓通灵之“二神”。",
    },
    novelDistortion: {
      en: "Li Zhi's stiff red-veiled 'wife' leaks yellow-green slime; Bai Lingmiao splits her own Ten Emotions to birth a Second Deity.",
      zh: "李志身侧红盖头二神僵硬渗出黄绿黏液；白灵淼切分自身十情八苦生出二神。",
    },
    horrorCore: {
      en: "Predatory Patronage: folk immortals never treat worshippers as kin—only waiting to harvest rare Strayed Ones.",
      zh: "乡土仙家从不把信徒当同类：香火供奉换来的不是庇佑，而是待价而沽的收割。",
    },
  },
  {
    id: "folk-zuowang",
    tag: { en: "ZHUANGZI × MAHJONG", zh: "庄子坐忘 × 麻将" },
    title: { en: "Sitting Oblivion & Mahjong Cult", zh: "麻将赌俗与《坐忘论》" },
    historicalRoot: {
      en: "Zhuangzi and Tang master Sima Chengzhen taught 'Sitting in Oblivion'—letting go of ego to unite with quiet Dao; mahjong grew as street chance.",
      zh: "《庄子》与司马承祯《坐忘论》原讲“离形去知、收心真观”；麻将骰子则是市井博戏。",
    },
    novelDistortion: {
      en: "Inverted into 137 chaotic tricksters ranked by mahjong tiles—chanting Daoist verses while scamming gods for sheer kicks.",
      zh: "反讽为按条饼万、大三元与骰子分阶的癫狂教门，“为了耍，百无禁忌”，连囍神与巴虺都敢耍。",
    },
    horrorCore: {
      en: "Weaponized Gaslighting: inside a fragile narrator's mind, playful lies shatter every anchor the reader trusts.",
      zh: "信息全失真：把清净忘我翻转成钓鱼投毒，强迫主角与读者同步丧失判断锚点。",
    },
  },
  {
    id: "folk-whitelotus",
    tag: { en: "SECRET SOCIETIES", zh: "明清秘密结社" },
    title: { en: "White Lotus, Luo Sect & Void Home", zh: "白莲教、罗教与真空家乡" },
    historicalRoot: {
      en: "Ming Luo Sifu coined 'Eternal Mother, True Void Homeland,' uniting desperate peasants under apocalyptic salvation sects.",
      zh: "明代罗思孚著《五部六册》立“无生老母，真空家乡”救赎口诀，汇聚底层苦难群众。",
    },
    novelDistortion: {
      en: "White Lotus, Luo Sect, and brutal Dharma Sect coexist; Bai Lingmiao turns Saintess while Yang Na mirrors her below.",
      zh: "书中并存白莲、罗教与狂热法教，将底层救世女神实体化为高维司命。",
    },
    horrorCore: {
      en: "When Hunger Breeds Fanatics: famine and broken laws turn simple hope for shelter into suicidal zealotry.",
      zh: "苦难尽头的狂热：天灾与秩序崩塌如何把朴素求生愿望，扭曲成群体殉道机器。",
    },
  },
  {
    id: "folk-alchemy",
    tag: { en: "THREE CORPSES & PAIN", zh: "三尸外丹与袄景" },
    title: { en: "Three Corpses, Alchemy & Ao Jing", zh: "道教三尸、外丹术与袄景教" },
    historicalRoot: {
      en: "Daoist texts describe Three Corpses driving delusion inside the dantian; Tang China absorbed Zoroastrianism & Nestorianism.",
      zh: "《抱朴子》载三丹田驻“上中下三尸”，须“斩三尸”成仙；作者化裁祆教与景教创造“袄景教”。",
    },
    novelDistortion: {
      en: "Dan Yangzi boils crippled mortals into 'living elixirs'; Ao Jing turns asceticism into flaying oneself to steal Ba-Hui's agony.",
      zh: "丹阳子掠天残地缺炼活人外丹；袄景教将修行颠覆为献祭五脏、熔铁剥皮的痛楚神学。",
    },
    horrorCore: {
      en: "The Price of Flesh: power scales strictly with bodily ruin—the stronger you grow, the less human remains.",
      zh: "异化修仙即异化人性：力量越暴涨，人越不像人。",
    },
  },
  {
    id: "folk-shadow",
    tag: { en: "SHADOW PUPPETS & TABOO", zh: "皮影与红白喜丧" },
    title: { en: "Shadow Theater & Deadly Weddings", zh: "皮影镇邪与红白喜丧倒置" },
    historicalRoot: {
      en: "Clan halls hired opera troupes to ward evil; folk taboos strictly segregated red wedding joy from white funeral mourning.",
      zh: "民间宗祠请戏班酬神驱邪、灯影操偶；民俗严分红喜白丧，忌讳撞煞。",
    },
    novelDistortion: {
      en: "Ch. 151 window-paper shadow puppets thrust black paper-cut tentacles into the room; crimson bridal veils hide grinning corpse-gods.",
      zh: "第 151 章二维窗纸皮影伸出带窗花纹路的黑色触手；大红盖头与喜宴频频翻转成死亡陷阱。",
    },
    horrorCore: {
      en: "When Red Weddings Turn Deadly: turning China's warmest festive symbols into immediate visceral dread.",
      zh: "喜丧倒置：将最熟悉的大红灯笼、草台唱戏与红盖头直接翻面成不可控的惊悚现场。",
    },
  },
];

export const LI_HUOWANG_TIMELINE: LiTimelineNode[] = [
  {
    id: "tl-1",
    phase: { en: "01 · Zephyr Pill Cauldron", zh: "一、清风观药引反杀" },
    chapters: "Ch. 1–22",
    sanityScore: 42,
    identity: {
      en: "Psychiatric Teen / 'Xuan Yang'",
      zh: "休学高中生 / 玄阳",
    },
    sanityState: {
      en: "Convinced Da Nuo is pure hallucination until forced to swallow Black Taisui.",
      zh: "深信大傩只是重度幻觉，试图靠保持清醒逃离炼丹地狱。",
    },
    cost: {
      en: "Witnessed peers boiled alive; ingested Black Taisui parasite.",
      zh: "目睹同伴被活人炼丹，被迫吞下黑太岁压制癔症。",
    },
    turningPoint: {
      en: "Exposed Dan Yangzi's illiteracy, forged a toxic elixir recipe to blow him up, and led survivors out.",
      zh: "识破丹阳子不识字，套取毒物名目伪造升仙丹方将其炸碎，带白灵淼等逃出清风观。",
    },
    spoilerLevel: "safe",
  },
  {
    id: "tl-2",
    phase: { en: "02 · Twelfth Lunar Collapse", zh: "二、腊月十八崩溃" },
    chapters: "Ch. 22–173",
    sanityScore: 18,
    identity: {
      en: "Vagrant Host of Dan Yangzi",
      zh: "流亡道士 / 丹阳子宿主",
    },
    sanityState: {
      en: "Total fracture after chasing 'Twelfth Lunar Month' into a kindergarten and seeing his mother kneel.",
      zh: "现实与大傩剧烈重叠，“妈，我分不清啊！”后陷入彻底撕裂崩溃。",
    },
    cost: {
      en: "Slit his own throat twice to force Dan Yangzi's aid; mother sold their house; sacrificed five viscera.",
      zh: "两度抹脖逼出丹阳子反杀；现代母亲卖房治病；混战献祭五脏施展闰置五行。",
    },
    turningPoint: {
      en: "Survived Sitting Oblivion impostors and reclaimed his body when Baiyu Simings erased Dan Yangzi.",
      zh: "历经三方死战，丹阳子夺舍冲向白玉京反遭司命抹杀，肉身重归己手。",
    },
    spoilerLevel: "safe",
  },
  {
    id: "tl-3",
    phase: { en: "03 · Bureau & Cowheart Fire", zh: "三、顶名耳玖与牛心村" },
    chapters: "Ch. 174–450",
    sanityScore: 54,
    identity: {
      en: "Agent 'Er Jiu' / Husband / Father",
      zh: "监天司耳玖 / 夫君 / 李岁之父",
    },
    sanityState: {
      en: "Brief domestic warmth with Bai Lingmiao & Li Sui, shadowed by phantoms of slain foes.",
      zh: "牛心村短暂安稳与亲情锚点，但彭龙腾、金山找等亡者常驻为心素幻觉。",
    },
    cost: {
      en: "Inadvertently burned Bai Lingmiao's entire clan alive by lighting a modern alley fire.",
      zh: "现代雨夜取暖同步焚毁白家全族，夫妻撕开难以弥合的血仇心结。",
    },
    turningPoint: {
      en: "Slayed Peng Longteng in Hou Shu and adopted the sentient Black Taisui who named herself Li Sui.",
      zh: "边关斩杀女将彭龙腾；青丘收养黑太岁孕育灵智认父成“李岁”。",
    },
    spoilerLevel: "mid",
  },
  {
    id: "tl-4",
    phase: { en: "04 · Zhuge Yuan & Spine Sword", zh: "四、遇诸葛渊与寻齐" },
    chapters: "Ch. 340–520",
    sanityScore: 46,
    identity: {
      en: "Sworn Brother / Spine Sword Wielder",
      zh: "诸葛渊结义兄弟 / 脊骨剑持剑人",
    },
    sanityState: {
      en: "Zhuge Yuan's phantom brings warm reason—until finding his bones forged into a sword sparks fury.",
      zh: "诸葛渊幻觉带来最温暖的慰藉，见挚友遗骨被炼剑则引发滔天怒火。",
    },
    cost: {
      en: "Zhuge Yuan died blocking Doulao's avatar during Shangjing's coup.",
      zh: "诸葛渊在上京“清君侧”危局舍命挡劫身亡。",
    },
    turningPoint: {
      en: "Seized Spine Sword to tear open Great Qi and uncovered dimwit Gao Zhijian's identity as Great Qi's emperor.",
      zh: "夺回脊骨剑劈开大齐裂隙，揭开昔日傻师弟高智坚乃大齐小皇帝的惊天身世。",
    },
    spoilerLevel: "mid",
  },
  {
    id: "tl-5",
    phase: { en: "05 · Hong Zhong & Lightbulb Kill", zh: "五、红中裂变与扭灯泡" },
    chapters: "Ch. 565–585",
    sanityScore: 28,
    identity: {
      en: "Hong Zhong / Cultivated Ji Zai",
      zh: "坐忘道红中 / 季灾心蟠",
    },
    sanityState: {
      en: "Identity fractures over implanted Hong Zhong memories, yet he turns madness into a weapon.",
      zh: "自我认同全面撕裂，却反过来驾驭癫狂碾压强敌。",
    },
    cost: {
      en: "Witnessed Shangjing civilians slaughtered; strained trust with Zhuge Yuan's lingering spirit.",
      zh: "目睹上京平民遭屠，屡次以苍蜣登阶自虐，与诸葛渊残灵生出裂痕。",
    },
    turningPoint: {
      en: "Linked Great Qi's Dragon Vein into Liang and unscrewed the ward bulb cover to crush Shai Zi across worlds.",
      zh: "助高智坚以大齐龙脉续接大梁，病房爬滑梯拧开灯罩跨界绞杀骰子。",
    },
    spoilerLevel: "full",
  },
  {
    id: "tl-6",
    phase: { en: "06 · Last Pillar & Xuan Pin", zh: "六、抗法教与玄牝真相" },
    chapters: "Ch. 586–980",
    sanityScore: 34,
    identity: {
      en: "Deputy Chief / Modern Alliance Core",
      zh: "司天少监 / 现代联盟核心",
    },
    sanityState: {
      en: "Shifts from survival to tragic duty ('One Li Huowang suffering is enough') amid crushing losses.",
      zh: "从求生转向悲壮担当（“一个李火旺受苦就够了”），在至亲接连陨落中苦撑。",
    },
    cost: {
      en: "Qian Fu murdered; Yang Na depressed; Li Sui confirmed as Xuan Pin before sacrificing herself; Bai Lingmiao ascends.",
      zh: "钱福遇害、杨娜抑郁；李岁证实即玄牝并献祭身死；含泪亲送白灵淼飞升。",
    },
    turningPoint: {
      en: "Unmasked Qing Wanglai as corrupted San Qing; reached Seven-Wheel mastery yet cried through corpses for Suisui.",
      zh: "识破清旺来乃被污染的三清投影；七轮修真大成却在尸山血海间茫然呼唤女儿。",
    },
    spoilerLevel: "full",
  },
  {
    id: "tl-7",
    phase: { en: "07 · Bewilderment Finale", zh: "七、终局补天与双线收束" },
    chapters: "Ch. 1017–1023 + Extras",
    sanityScore: 68,
    identity: {
      en: "Complete Ji Zai / 'Cured' Patient #13",
      zh: "完整季灾 / 现代“痊愈”青年",
    },
    sanityState: {
      en: "Modern side wakes 'cured'; Da Nuo side weeps then ascends joyfully seeing loved ones' ghosts.",
      zh: "现代平静称“病好了”，大傩侧见白灵淼与李岁化鬼相伴后于强光中飞升。",
    },
    cost: {
      en: "Cannot resurrect the dead alive; becomes eternal vessel of Bewilderment while Yi Donglai takes the madness.",
      zh: "无法令逝者生还，独自承接迷惘屏障；现代易东来代承污染发疯。",
    },
    turningPoint: {
      en: "Slew San Qing, shielded reality via self-hypnosis—while Qing Wanglai's Extra flips the entire tale into clinical therapy.",
      zh: "斩三清夺回“旺”字、以迷惘屏蔽福生天；《番外：清旺来》另抛白塔监狱诊疗视角悬置真假。",
    },
    spoilerLevel: "full",
  },
];

export const DAO_CHARACTERS: DaoCharacter[] = [
  {
    id: "li-huowang",
    name: { en: "Li Huowang", zh: "李火旺" },
    aliases: { en: "Xuan Yang · Er Jiu · Hong Zhong · Ji Zai", zh: "玄阳 · 耳玖 · 红中 · 季灾" },
    faction: { en: "Ao Jing · Bureau · Sitting Oblivion", zh: "袄景教 · 监天司 · 坐忘道" },
    realmLayer: "cross",
    visualSpec: {
      en: "Blood-soaked red Daoist robes, diagonal scar across a missing eye, bronze coin veil on thin iron chains, Spine Sword & black taisui tattoos.",
      zh: "血透红道袍，左上至右下狰狞刀疤缺一目，细铁链铜钱面罩，背负脊骨剑与紫穗剑，双臂潜伏黑太岁暗纹。",
    },
    arc: {
      en: "Kind-hearted teen forged by dual-world torture into a fierce protector who shields both realities behind eternal Bewilderment.",
      zh: "本性阳光重情，在两界撕裂中被迫以痛换力、疯狂求生，终以自身迷惘化作庇护苍生的最后屏障。",
    },
    quote: {
      en: "“One Li Huowang suffering in this world is already enough.”",
      zh: "“这人世间一个李火旺受苦就够了。”",
    },
    spoilerLevel: "safe",
    accentColor: "#D47A88",
    x: 50,
    y: 48,
  },
  {
    id: "bai-lingmiao",
    name: { en: "Bai Lingmiao", zh: "白灵淼（二神）" },
    aliases: { en: "White Lotus Saintess", zh: "白莲圣女 / 无生老母心蟠" },
    faction: { en: "White Lotus · Shamanism", zh: "出马仙 · 白莲教" },
    realmLayer: "danuo",
    visualSpec: {
      en: "Porcelain-pale albino maiden with long white hair and pink eyes; shadowed by a crimson-veiled Second Deity with black nails and drum.",
      zh: "白化病雪肤白发粉眸少女，身侧浮现红盖头黑长甲“二神”虚影与文王鼓，曾持紫穗剑并化并蒂莲圣女。",
    },
    arc: {
      en: "Grows from fragile captive into Li Huowang's wife, endures clan-burning grief, and claims independent faith to ascend in the final war.",
      zh: "从清风观柔弱药引蜕变为结发妻子，历经灭族心结与独立信仰觉醒，终战主动染煞并含泪告别飞升。",
    },
    quote: {
      en: "“Senior Brother Li, I cannot lean on you forever—even flawed faith beats having none.”",
      zh: "“李师兄，我不能总靠你的，哪怕白莲教的东西再不好，哪也比没有的强。”",
    },
    spoilerLevel: "safe",
    accentColor: "#E5A5B2",
    x: 24,
    y: 26,
  },
  {
    id: "zhuge-yuan",
    name: { en: "Zhuge Yuan", zh: "诸葛渊" },
    aliases: { en: "Great Qi Storyteller · San Qing Xinpan", zh: "大齐说书人 / 三清心蟠" },
    faction: { en: "Great Qi · San Qing", zh: "大齐 · 三清体系" },
    realmLayer: "danuo",
    visualSpec: {
      en: "Fair-skinned scholar in azure robes holding a folding fan brushed 'Heaven Born My Talent,' almanac & judge brush at waist.",
      zh: "头戴儒巾一袭青衫，手持“天生我才”折扇，腰悬判官笔与蜡黄《六曜通书》；殉难后遗骨炼作太虚脊骨剑。",
    },
    arc: {
      en: "Approached Li Huowang to steal his almanac, became his truest sworn brother, died saving him in Shangjing, and guided him as a warm phantom.",
      zh: "因偷黄历相识却真情结义，上京舍身相救后化作最温暖理性的心素幻觉，直到大齐得救执念消散。",
    },
    quote: {
      en: "“Why must life have a 'why'! I wished to do it, so I did!”",
      zh: "“人生在世哪有那么多为何！小生想做，便就做了！”",
    },
    spoilerLevel: "mid",
    accentColor: "#70B8B0",
    x: 18,
    y: 44,
  },
  {
    id: "li-sui",
    name: { en: "Li Sui", zh: "李岁" },
    aliases: { en: "Black Taisui · Suisui", zh: "黑太岁 / 岁岁" },
    faction: { en: "Li Family", zh: "李火旺养女" },
    realmLayer: "danuo",
    visualSpec: {
      en: "Refined classical girl wearing silk robes—beneath whose sleeves and hem damp pitch-black taisui tentacles quietly curl.",
      zh: "清秀灵动古装少女发髻精致，衣袖与裙摆下隐约探出湿滑漆黑的黑太岁触须。",
    },
    arc: {
      en: "Born from the slime parasite suppressing Li Huowang's visions, she became his warmest anchor before pouring all Dragon Qi to fall 180 years back.",
      zh: "由压制幻觉的黑太岁孕育灵智认父，成为乱世最温暖的亲情港湾，白玉京一战倾尽龙气坠入三甲子前。",
    },
    quote: {
      en: "“Dad, what kind of world do you want this to become?”",
      zh: "“爹，你想让这个世界变得怎么样？你觉得现在不好吗？”",
    },
    spoilerLevel: "mid",
    accentColor: "#9F84A6",
    x: 22,
    y: 66,
  },
  {
    id: "xuan-pin",
    name: { en: "Xuan Pin", zh: "玄牝" },
    aliases: { en: "Bureau Chief · Time-Displaced Li Sui", zh: "司天监 / 坠落过去的李岁" },
    faction: { en: "Surveillance Bureau", zh: "大梁监天司" },
    realmLayer: "danuo",
    visualSpec: {
      en: "Flowing crimson official robes riddled with rotating compound-eye holes, built around a towering core of 312 human heads.",
      zh: "流动红云般的孔洞红道袍内密布复眼瞳孔，躯体由 312 颗人头构筑思考头塔，袍底游走漆黑触手。",
    },
    arc: {
      en: "Cold puppeteer revealed as time-displaced Li Sui merged with past Bureau Chiefs—sacrificing herself and a million soldiers to summon Jiang Xiangshou.",
      zh: "揭晓实为坠落两百年前并融合前两任司天监的李岁；终战献祭自身与百万兵家召唤将相首而彻底消亡。",
    },
    quote: {
      en: "“Am I still Li Huowang's daughter? Is this sorrow I feel for him?”",
      zh: "“我还是李火旺的女儿吗？我是在替他悲伤吗？”",
    },
    spoilerLevel: "full",
    accentColor: "#B34358",
    x: 16,
    y: 84,
  },
  {
    id: "dan-yangzi",
    name: { en: "Dan Yangzi", zh: "丹阳子" },
    aliases: { en: "Yang Danzi · Zephyr Master", zh: "羊蛋子 / 清风观主" },
    faction: { en: "Zephyr Temple", zh: "清风观" },
    realmLayer: "danuo",
    visualSpec: {
      en: "74-year-old hawk-eyed Taoist in filthy robes and black-nailed hands; semi-immortal form sprouts three heads, tentacles & an umbilical cord.",
      zh: "七十四岁鹰隼老道，污袍黑指；半仙畸变态生出三头羽身、蠕动触手及直通李火旺身躯的透明脐带。",
    },
    arc: {
      en: "Illiterate tyrant who murdered his own master and boiled human elixirs; hijacked Li Huowang's body up to Baiyu Capital only to be erased.",
      zh: "底层受压反智的暴力狂，揭开吃人诡道的悲剧起点；夺舍飞向白玉京反遭司命彻底抹杀。",
    },
    quote: {
      en: "“This Daoist Master has finally made it!!”",
      zh: "“本道爷我成了！！”",
    },
    spoilerLevel: "safe",
    accentColor: "#B38A58",
    x: 34,
    y: 12,
  },
  {
    id: "shai-zi",
    name: { en: "Shai Zi (Dice)", zh: "骰子" },
    aliases: { en: "Sitting Oblivion Overlord", zh: "坐忘道领袖" },
    faction: { en: "Sitting Oblivion Dao", zh: "坐忘道" },
    realmLayer: "cross",
    visualSpec: {
      en: "Faceless trickster shifting skins around a floating 18-sided iron die and orbiting flesh-mahjong tiles.",
      zh: "无固定真容，核心符号为悬浮旋转的十八面铁骰子与环绕四周的血肉麻将牌群像。",
    },
    arc: {
      en: "Toppled a kingdom through lies; tried to steal Great Liang's Dragon Vein until crushed by Li Huowang's cross-world lightbulb twist.",
      zh: "凭骗局覆灭一国而登顶坐忘道；皇宫夺舍龙脉遭“扭灯泡”跨界绞杀，另一“双骰子”后期投靠清旺来。",
    },
    quote: {
      en: "“I'll help whoever's winning.”",
      zh: "“谁赢我帮谁。”",
    },
    spoilerLevel: "mid",
    accentColor: "#D47A88",
    x: 36,
    y: 86,
  },
  {
    id: "peng-longteng",
    name: { en: "Peng Longteng", zh: "彭龙腾" },
    faction: { en: "Hou Shu Military", zh: "后蜀兵家" },
    realmLayer: "danuo",
    visualSpec: {
      en: "Towering female general in heavy black-gold iron armor and mask wielding a 1,000-catty crescent halberd—later fighting as a headless flame phantom.",
      zh: "身材高大魁梧的女性兵家将领，戴铁面罩、披乌金战甲、持千斤方天画戟；死后化作无头浴火幻觉战友。",
    },
    arc: {
      en: "Rival slain in Hou Shu who persisted as a phantom, fought beside him against Dharma Sect, and sharpened his doubt over 'Cultivating Falsehood.'",
      zh: "从生死死敌化作潜意识战神与认知警钟，海战中一戟将李火旺甩入白玉京牦之门。",
    },
    quote: {
      en: "“You aren't Cultivating Truth at all—you're only cultivating falsehood.”",
      zh: "“你根本就不是修真，你只是在修假罢了。”",
    },
    spoilerLevel: "mid",
    accentColor: "#C85D43",
    x: 34,
    y: 54,
  },
  {
    id: "gao-zhijian",
    name: { en: "Gao Zhijian", zh: "高智坚 / 高志坚" },
    aliases: { en: "Simpleton · Emperor of Liang & Qi", zh: "傻子 · 大梁大齐共主" },
    faction: { en: "Liang & Qi Throne", zh: "清风观 → 两朝皇室" },
    realmLayer: "danuo",
    visualSpec: {
      en: "1.9m bald iron-tower giant hauling heavy wolf-fang mace in silver plate, later draped in bleak black-gold imperial dragon robes.",
      zh: "一米九以上魁梧巨汉，银甲扛狼牙棒，后期着玄黑金纹帝王龙袍、褪尽憨态尽显冷峻威仪。",
    },
    arc: {
      en: "Time-thrown child Emperor of Great Qi raised as a simpleton; devoured Spirit-Anomaly flesh to cure his idiocy and shoulder two crumbling empires.",
      zh: "实为大齐小皇帝，为替师兄扛起江山不惜吞食灵孽肉克服痴傻、签下《染煞令》直面末劫。",
    },
    quote: {
      en: "“Train.”",
      zh: "“练！”",
    },
    spoilerLevel: "mid",
    accentColor: "#D1A95A",
    x: 26,
    y: 74,
  },
  {
    id: "lu-family",
    name: { en: "Lu Family Troupe", zh: "吕状元一家" },
    aliases: { en: "Lu Zhuangyuan & Lu Xiucai", zh: "吕状元 · 吕秀才" },
    faction: { en: "Cowheart Folk", zh: "民间戏班 / 牛心村" },
    realmLayer: "danuo",
    visualSpec: {
      en: "Wrinkled hunched troupe master counting copper coins by a chipped prop chest; his once-timid son Lu Xiucai standing steady in Qingming light.",
      zh: "满脸褶皱微驼背的班主老人提着斑驳戏箱与两条腊肉；小儿子吕秀才后期洗去怯懦立于清明微光中。",
    },
    arc: {
      en: "Embodies stubborn grassroots dignity amid ruin; Lu Xiucai matures heroically and hails Li Huowang's ascension in the ending.",
      zh: "乱世蝼蚁众生的烟火缩影；吕秀才于《染煞令》蜕变，并于终章高呼见证师父成仙。",
    },
    quote: {
      en: "“This old man thought of a way—maybe we can pick up the scraps around the theater troupes to get by.”",
      zh: "“老汉我想到了一个法子，兴许能从这些戏班子边上，捡点掉剩下的过活。”",
    },
    spoilerLevel: "safe",
    accentColor: "#A68C6B",
    x: 12,
    y: 56,
  },
  {
    id: "li-zhi",
    name: { en: "Li Zhi", zh: "李志" },
    faction: { en: "Northeastern Shamans", zh: "民间出马仙" },
    realmLayer: "danuo",
    visualSpec: {
      en: "Weather-beaten shaman carrying a Wenwang drum and hidden Lifespan Pills, trailed by a stiff red-veiled 'wife' leaking yellow-green slime.",
      zh: "风尘仆仆的乡野神汉，手执文王鼓贴身藏阳寿丹，身侧跟着嘴角渗黄绿黏液的红盖头二神。",
    },
    arc: {
      en: "First to reveal the 'Xinsu' secret before his patron Fox-Weasel immortals hijacked him to ambush Li Huowang at Half-Moon Ditch.",
      zh: "首位道破“心素”隐秘的民俗引路人，终遭家仙操控反噬败亡，揭示仙家从不视信徒为同类。",
    },
    quote: {
      en: "“Master Li, once you spell it out, there's no fun left—you're a cultivator yourself...”",
      zh: "“李真人啊，你这说开了就没意思了，你也是修道之人……”",
    },
    spoilerLevel: "safe",
    accentColor: "#8FA874",
    x: 12,
    y: 16,
  },
  {
    id: "yang-na",
    name: { en: "Yang Na", zh: "杨娜" },
    aliases: { en: "Nana · Mater's Projection", zh: "娜娜 / 无生老母投影" },
    faction: { en: "Modern City", zh: "现代世界" },
    realmLayer: "modern",
    visualSpec: {
      en: "Fair modern student with waterfall black hair, red uniform or turtleneck sweater, and a single classical jade earring.",
      zh: "乌黑长直发垂肩、着红校服或黑白高领毛衣的现代少女，左耳垂晃动一枚古典翡翠耳坠，后期因抑郁略显憔悴。",
    },
    arc: {
      en: "Steadfast childhood sweetheart scarred by depression during Li's breakdown, awakening as Heavenly Mater's projection before healing in the end.",
      zh: "以凡人之躯守望疯癫爱人的现世锚点，遭误伤患抑郁后觉醒无生老母投影并肩抗敌，终局痊愈。",
    },
    quote: {
      en: "“Huowang, I truly like you—but even liking someone takes both of us to keep alive.”",
      zh: "“火旺，我喜欢你，真的真的很喜欢，可是这种喜欢也是需要我们一起维护的。”",
    },
    spoilerLevel: "safe",
    accentColor: "#E5A5B2",
    x: 80,
    y: 30,
  },
  {
    id: "qing-wanglai",
    name: { en: "Qing Wanglai", zh: "清旺来" },
    aliases: { en: "San Qing Projection · Extra's Doctor", zh: "三清投影 / 番外白塔医生" },
    faction: { en: "Modern Alliance → San Qing", zh: "现代联盟 → 三清本体" },
    realmLayer: "modern",
    visualSpec: {
      en: "Slim-framed glasses, composed smile, crisp white lab coat twirling a die—radiating clinical sterility.",
      zh: "细框眼镜斯文青年学者/白大褂精神科医生，习惯轻推镜框淡笑把玩骰子，周身笼罩手术室般临床压迫感。",
    },
    arc: {
      en: "Ally revealed as San Qing's cold projection scheming dual-world collapse; slain at Baiyu Capital, yet his Extra flips the entire tale into therapy.",
      zh: "由盟友揭露为污染三清投影而被斩杀；《番外：清旺来》反转为用“妄想代入疗法”治愈 13 号病人的医生。",
    },
    quote: {
      en: "“It's all fake!!”",
      zh: "“都是假的！！”",
    },
    spoilerLevel: "full",
    accentColor: "#70B8B0",
    x: 82,
    y: 66,
  },
];

export const DAO_RELATION_EDGES: DaoRelationEdge[] = [
  {
    id: "e-dan",
    from: "li-huowang",
    to: "dan-yangzi",
    label: { en: "Master / Parasite", zh: "师徒 / 寄生反杀" },
    summary: {
      en: "Pill slave → fake-elixir explosion → parasitic semi-immortal → obliterated by Baiyu Siming.",
      zh: "药引奴役 → 伪丹炸碎 → 半仙寄生夺舍 → 借白玉京司命彻底抹杀。",
    },
    kind: "parasitic",
    spoilerLevel: "safe",
  },
  {
    id: "e-bai",
    from: "li-huowang",
    to: "bai-lingmiao",
    label: { en: "Spouses / Blood Rift", zh: "夫妻 / 血仇救赎" },
    summary: {
      en: "Escaped Zephyr together → wed → reed-fire tragedy → reconciled & escorted her ascension.",
      zh: "清风共难 → 结为夫妻 → 误杀白族生隙 → 含泪亲送飞升。",
    },
    kind: "bond",
    spoilerLevel: "safe",
  },
  {
    id: "e-lizhi",
    from: "li-huowang",
    to: "li-zhi",
    label: { en: "Folk Mentor / Ambush", zh: "民俗引路 / 反噬" },
    summary: {
      en: "Revealed Xinsu secret before patron immortals hijacked him for ambush.",
      zh: "点破心素秘密后遭家仙控制暗算败亡，遗言指引安慈庵。",
    },
    kind: "antagonist",
    spoilerLevel: "safe",
  },
  {
    id: "e-lu",
    from: "li-huowang",
    to: "lu-family",
    label: { en: "Protected / Mentor", zh: "庇护 / 师徒烟火" },
    summary: {
      en: "Protected wandering troupe to Cowheart Village; Lu Xiucai witnessed his final ascension.",
      zh: "途中庇护吕家班落户牛心村，吕秀才蜕变并于结局见证飞升。",
    },
    kind: "bond",
    spoilerLevel: "safe",
  },
  {
    id: "e-yang",
    from: "li-huowang",
    to: "yang-na",
    label: { en: "Modern Anchor", zh: "青梅竹马 / 现世锚点" },
    summary: {
      en: "Stood by his hospital bed, scarred by depression, awakened as Mater's projection & healed.",
      zh: "病榻守望 → 误伤患抑郁 → 觉醒无生老母投影并肩抗敌 → 痊愈。",
    },
    kind: "bond",
    spoilerLevel: "safe",
  },
  {
    id: "e-zhuge",
    from: "li-huowang",
    to: "zhuge-yuan",
    label: { en: "Sworn Brothers / Phantom", zh: "结义挚友 / 脊骨剑" },
    summary: {
      en: "Approached for almanac → swore brotherhood → died saving him → became Spine Sword & guide.",
      zh: "偷黄历结缘 → 佛骨庙结义 → 舍命相救 → 化脊骨剑与温暖幻觉。",
    },
    kind: "bond",
    spoilerLevel: "mid",
  },
  {
    id: "e-lisui",
    from: "li-huowang",
    to: "li-sui",
    label: { en: "Parasite → Daughter", zh: "寄生 → 异种父女" },
    summary: {
      en: "Black Taisui gained sentience, called him Dad, and poured Dragon Qi to fall 180 years back.",
      zh: "黑太岁孕育灵智认父，献尽龙气跌落三甲子前。",
    },
    kind: "bond",
    spoilerLevel: "mid",
  },
  {
    id: "e-shai",
    from: "li-huowang",
    to: "shai-zi",
    label: { en: "Hong Zhong vs. Leader", zh: "红中 vs 骰子老大" },
    summary: {
      en: "Trickster overlord crushed across planes when Li unscrewed the ward lamp cover.",
      zh: "坐忘道同门死敌，于现代病房“扭灯泡”跨界绞杀。",
    },
    kind: "antagonist",
    spoilerLevel: "mid",
  },
  {
    id: "e-peng",
    from: "li-huowang",
    to: "peng-longteng",
    label: { en: "Foe → Phantom Ally", zh: "死敌 → 浴火战友" },
    summary: {
      en: "Beheaded in Hou Shu → lingered as phantom → fought Dharma Sect & hurled him to Baiyu.",
      zh: "边关斩杀 → 无头幻觉 → 赋体并肩作战，一语点醒“修假”。",
    },
    kind: "parasitic",
    spoilerLevel: "mid",
  },
  {
    id: "e-gao",
    from: "li-huowang",
    to: "gao-zhijian",
    label: { en: "Senior Brother / Emperor", zh: "师兄妹 → 扶持称帝" },
    summary: {
      en: "Named the dimwit apprentice, uncovered his Qi throne, and linked his Dragon Vein to Liang.",
      zh: "赐名护佑清风傻师弟，揭示大齐小皇帝身份并助登大梁。",
    },
    kind: "bond",
    spoilerLevel: "mid",
  },
  {
    id: "e-xuan",
    from: "li-huowang",
    to: "xuan-pin",
    label: { en: "Puppeteer → Daughter Loop", zh: "冷酷上司 → 宿命父女" },
    summary: {
      en: "Revealed as time-displaced Li Sui merged with past Bureau Chiefs, dying to summon Jiang Xiangshou.",
      zh: "实为两百年前的女儿李岁，终战献祭护道身死。",
    },
    kind: "parasitic",
    spoilerLevel: "full",
  },
  {
    id: "e-loop",
    from: "li-sui",
    to: "xuan-pin",
    label: { en: "Same Soul Causal Loop", zh: "时空闭环 · 同一本体" },
    summary: {
      en: "Fell 180 years backward, merged into Xuan Pin, and traveled back as a boy to encourage young Li Sui.",
      zh: "跌落三甲子前融为玄牝，曾化男童回溯鼓励幼年自己。",
    },
    kind: "mirror",
    spoilerLevel: "full",
  },
  {
    id: "e-mater-mirror",
    from: "bai-lingmiao",
    to: "yang-na",
    label: { en: "Twin Mater Mirrors", zh: "无生老母双界镜像" },
    summary: {
      en: "Heavenly Mater's Da Nuo Xinpan and Modern projection respectively.",
      zh: "分别为白玉京司命无生老母在大傩的心蟠与现代投影。",
    },
    kind: "mirror",
    spoilerLevel: "full",
  },
  {
    id: "e-sanqing-mirror",
    from: "zhuge-yuan",
    to: "qing-wanglai",
    label: { en: "Twin San Qing Mirrors", zh: "三清古今暗黑镜像" },
    summary: {
      en: "Idealistic Xinpan Zhuge Yuan vs. cold rational modern projection Qing Wanglai.",
      zh: "同源三清体系：前者赤诚理想主义，后者冷酷理性手术刀。",
    },
    kind: "mirror",
    spoilerLevel: "full",
  },
  {
    id: "e-qing",
    from: "li-huowang",
    to: "qing-wanglai",
    label: { en: "Ally → Final Nemesis", zh: "盟友 → 终敌 / 医患反转" },
    summary: {
      en: "Slain atop Baiyu Capital; Qing Wanglai's Extra reverses the finale into psychiatric therapy.",
      zh: "共抗福生天后决战击杀；番外反转为治愈 13 号病人的医生。",
    },
    kind: "antagonist",
    spoilerLevel: "full",
  },
];

export const DAO_QUOTES: DaoQuoteItem[] = [
  {
    id: "q-cant-tell",
    chapter: { en: "Ch. 94 · Bewilderment", zh: "第 94 章 · 迷惘" },
    en: "“Mom!! I can't tell!! I truly can't tell what's real anymore!!”",
    zh: "“妈！！我分不清！！我是真的分不清啊啊啊！！”",
    context: {
      en: "Cornered in a kindergarten clutching broken glass while his white-haired mother drops to her knees before armed police.",
      zh: "追猎腊月十八至现代幼儿园挟持女童，满头白发的母亲在警枪前下跪哀求：“为了你我已经把房子都卖了。”",
    },
    analysis: {
      en: "Shatters the reader's portal-fantasy safety net with raw East Asian filial guilt and vertigo.",
      zh: "用最具痛感的底层现实重击彻底击穿爽文心理防线，全网公认破防名场面。",
    },
    spoilerLevel: "safe",
  },
  {
    id: "q-ascend",
    chapter: { en: "Ch. 19 / 169 · Zephyr", zh: "第 19 / 169 章 · 成了" },
    en: "“So that's it! This Daoist Master has attained enlightenment—I've made it!!”",
    zh: "“原来如此，道爷我悟了我悟了！！……本道爷我成了！！”",
    context: {
      en: "Echoes from Li Huowang's mock chant baiting Dan Yangzi to the old madman's doomed lunge at Baiyu Capital.",
      zh: "从李火旺假丹诱敌戏仿，递进至丹阳子畸变冲向南天门与白玉京前的癫狂嘶吼。",
    },
    analysis: {
      en: "Fuses black comedy, superstition, and imminent grotesque doom into the novel's signature cry.",
      zh: "将戏谑、癫狂与盲从反讽熔为一炉，成为读者圈传唱度最高的台词之一。",
    },
    spoilerLevel: "safe",
  },
  {
    id: "q-survive",
    chapter: { en: "Early Arc · Survival Creed", zh: "前期核心独白" },
    en: "“I will survive, and I will protect those I care for. What I cannot beg for, I will steal; what I cannot steal, I will seize; and what I cannot seize, I will take by crooked means!”",
    zh: "“我要自保，我也要保护我想保护的人，求不到就偷，偷不到就抢，抢不到就来阴的！”",
    context: {
      en: "Li Huowang's hard-won survival ethic forged after escaping Zephyr Temple's cannibalistic world.",
      zh: "逃离清风观后在弱肉强食的吃人修仙界淬炼出的草莽生存哲学。",
    },
    analysis: {
      en: "Ruthless means anchored by fierce loyalty to the living people beside him.",
      zh: "手段不择阴狠，锚点却始终死锁在“保护想保护的人”。",
    },
    spoilerLevel: "safe",
  },
  {
    id: "q-three-flowers",
    chapter: { en: "Ch. 130 · Death", zh: "第 130 章 · 死" },
    en: "“Three Flowers crowning the head are mere phantoms; clouds beneath the feet are never real. Every grand dream must end in waking; rootless and boundless, all returns to dust.”",
    zh: "“三花聚顶本是幻，脚下腾云亦非真。大梦一场终须醒，无根无极本归尘。”",
    context: {
      en: "Chanted in unison by six Sitting Oblivion elders with flesh-mahjong faces to melt Dan Yangzi out of the sky.",
      zh: "六位面部化作血肉麻将牌的坐忘道伪装长老齐掐法诀诵出，当空融化扑杀而来的畸变丹阳子。",
    },
    analysis: {
      en: "Deconstructs classic Xianxia's loftiest immortality tropes using classical Daoist cadence as a lethal curse.",
      zh: "以古雅道门韵律将传统修仙最高荣耀无情解构为虚无泡影。",
    },
    spoilerLevel: "mid",
  },
  {
    id: "q-humans",
    chapter: { en: "Ch. 425 · Shangjing Blood Night", zh: "第 425 章 · 上京血夜" },
    en: "“What is a human life worth in your eyes?! They are people—living, breathing human beings!”",
    zh: "“人命在你们面前，到底算什么！他们都是人！活生生的人！”",
    context: {
      en: "Roared from snowy Shangjing rooftops as Bureau agents and Sitting Oblivion fanatics butchered bystanders.",
      zh: "雪夜屋脊上见监天司与坐忘道厮杀将平民如草芥般屠戮，指着整座上京城怒骂。",
    },
    analysis: {
      en: "Reveals the unbreakable moral spine beneath his madness: ordinary folk never shrink into numbers.",
      zh: "即便精神早已支离破碎，依然守住“百姓也是活生生的人”的硬核底线。",
    },
    spoilerLevel: "mid",
  },
  {
    id: "q-enough",
    chapter: { en: "Ch. 648 · Dharma Riot", zh: "第 648 章 · 法教暴乱" },
    en: "“This thing wants to inflict every torment I have ever endured upon every soul on earth! ... One Li Huowang suffering in this world is already enough.”",
    zh: "“这东西想把自己曾经经历过的折磨，分享给全世界的每一个人！……这人世间一个李火旺受苦就够了。”",
    context: {
      en: "Vowed atop burning Shangjing as God Yu'er weaponized despair to infect ordinary citizens.",
      zh: "法教暴乱席卷上京、唤醒人群内心恶意之际，李火旺动机骤然升华。",
    },
    analysis: {
      en: "Turns personal trauma not into misanthropic revenge, but fierce tragic compassion.",
      zh: "将自身承受的全部非人折磨化作“不愿他人再历此痛”的悲悯，铸就悲剧英雄格调。",
    },
    spoilerLevel: "mid",
  },
  {
    id: "q-reshape",
    chapter: { en: "Ch. 884 · Starlit Talk", zh: "第 884 章 · 星空夜谈" },
    en: "“Haven't you noticed? This world isn't fixed—both history and the Heavenly Dao have been altered before... As long as we grow strong enough, we can reshape all of it.”",
    zh: "“你没发现吗？这个世界并不是固定的，无论是历史还是天道，都是改变过的……只要我们有足够的能力，那我们就能把所有的一切改造成我们想要的样子。”",
    context: {
      en: "Spoken beneath the stars to Li Sui while even viewing old tyrant Dan Yangzi as a product of an absurd cosmos.",
      zh: "星空下与养女夜谈，甚至对早年死敌丹阳子生出“是这荒唐世界造就了他”的苍凉洞察。",
    },
    analysis: {
      en: "Elevates the hero from passive survival to cosmic rebellion against structurally insane Daos.",
      zh: "穿透个体善恶看清结构性荒诞，在绝望中燃起主动改天换地的意志。",
    },
    spoilerLevel: "full",
  },
  {
    id: "q-suisui",
    chapter: { en: "Ch. 965 · Jiang Xiangshou", zh: "第 965 章 · 将相首" },
    en: "“Suisui! Suisui!! ... Suisui! Where are you?!”",
    zh: "“岁岁！岁岁！！……岁岁！你在哪！！”",
    context: {
      en: "At the pinnacle of Seven-Wheel Cultivating Truth, searching endlessly through oceans of corpses for his vanished daughter.",
      zh: "修真七轮大成位列人间绝巅，却孤身在无边尸山血海间彷徨翻找养女身影。",
    },
    analysis: {
      en: "Devastating contrast between godlike power and a helpless father's panic.",
      zh: "强弱极度反差：纵有撕裂天道伟力，在至亲离散瞬间仍只是茫然无助的父亲。",
    },
    spoilerLevel: "full",
  },
];

export const DAO_MEMES: DaoMemeItem[] = [
  {
    id: "meme-cant-tell",
    tag: { en: "MEME 01 · REALITY CHECK", zh: "热梗 01 · 破防名场面" },
    meta: { en: "Ch. 94", zh: "第 94 章" },
    title: { en: "“Mom, I Can't Tell!”", zh: "“妈，我分不清啊！”" },
    summary: {
      en: "The internet's universal cry whenever reality feels too absurd or AI-generated to trust.",
      zh: "面对荒诞新闻或真假难辨瞬间时，评论区刷屏度最高的暗号。",
    },
    detail: {
      en: "For global readers: imagine Shutter Island colliding with East Asian filial guilt—his mother sold the family home to pay asylum bills, breaking his illusions far harder than any monster.",
      zh: "相当于《禁闭岛》叠加“母亲卖房苦撑病儿”的愧疚重击——压垮他的不是幻觉，而是不忍伤害至亲的撕裂感。",
    },
    quote: {
      en: "“Mom!! I truly can't tell what's real anymore!!”",
      zh: "“妈！！我分不清！！我是真的分不清啊啊啊！！”",
    },
    spoilerLevel: "safe",
  },
  {
    id: "meme-ascended",
    tag: { en: "MEME 02 · MANIC EUPHORIA", zh: "热梗 02 · 又癫又喜" },
    meta: { en: "Ch. 19 / 169", zh: "第 19 / 169 章" },
    title: { en: "“I'VE ASCENDED!!” (Dao Ye Wo Cheng Le)", zh: "“道爷我成了！”" },
    summary: {
      en: "Warped from Dan Yangzi's doomed boast into a meme for gacha pulls and 3 a.m. coding wins.",
      zh: "脱离道教尊称原义，演变为抽卡出货或熬夜完工时“又乐又疯”的表情包。",
    },
    detail: {
      en: "Fans mash Dan Yangzi's manic cry with 'Three Flowers! Southern Heaven Gate! Baiyu Capital!'—hilarious precisely because blind euphoria precedes grotesque implosion.",
      zh: "有声剧与二创常将之与“三花聚顶、南天门、白玉京”剪成一段，黑色反差极具感染力。",
    },
    quote: {
      en: "“WE ARE SO BACK (unhinged cultivation edition)!”",
      zh: "“三花聚顶！南天门，白玉京，我都看见了！本道爷我成了！！”",
    },
    spoilerLevel: "safe",
  },
  {
    id: "meme-zuowang",
    tag: { en: "MEME 03 · CULT OF TROLLING", zh: "热梗 03 · 耍人文化" },
    meta: { en: "Ch. 137+", zh: "第 137 章起" },
    title: { en: "“YOU Are Sitting Oblivion Dao!”", zh: "“你才是坐忘道！”" },
    summary: {
      en: "Readers adopt mahjong handles like 'Blank Tile—Totally Trustworthy' to swap fake spoilers.",
      zh: "读者取名“坐忘道·白板值得信赖”，在评论区集体编造假剧透互坑。",
    },
    detail: {
      en: "Think of it as turning Joker-style internet trolling into a formal Xianxia cult—calling someone Sitting Oblivion literally means 'Stop gaslighting me!'",
      zh: "把混乱乐子人与网络钓鱼升格为正式修仙教门；指认“你才是坐忘道”等同于“别再煤气灯我了”。",
    },
    quote: {
      en: "“For the sake of fun, nothing is taboo—not even scamming gods.”",
      zh: "“为了耍，百无禁忌——坐忘道·红中从不骗人。”",
    },
    spoilerLevel: "mid",
  },
  {
    id: "meme-18th",
    tag: { en: "MEME 04 · RED ENTITY", zh: "热梗 04 · 记忆篡改" },
    meta: { en: "Ch. 92–94", zh: "第 92–94 章" },
    title: { en: "“Twelfth Lunar Month Made It Up”", zh: "“都是腊月十八编出来的”" },
    summary: {
      en: "Fourth-wall jokes claiming the crimson entity wiped memories so we merely think we're reading fiction.",
      zh: "打破第四面墙二创：戏称“其实是腊月十八偷走记忆，让我们误以为在看小说”。",
    },
    detail: {
      en: "Comparable to SCP Foundation cognitohazards—jokingly invoked whenever real life feels freshly edited by something wearing red.",
      zh: "类似 SCP 模因认知危害，每逢现实离谱事件即可刷屏调侃。",
    },
    quote: {
      en: "“Don't stare at anything red on the street.”",
      zh: "“别盯街上任何红色的东西。”",
    },
    spoilerLevel: "safe",
  },
  {
    id: "meme-veil",
    tag: { en: "MEME 05 · GRIMDARK ICON", zh: "热梗 05 · 红袍面罩" },
    meta: { en: "Iconography", zh: "标志造型" },
    title: { en: "Brother Huo's Coin Veil & Red Robes", zh: "铜钱面罩与红袍“火子哥”" },
    summary: {
      en: "China's premier folk-gothic silhouette—crossing over into Naraka: Bladepoint and Ghost Story.",
      zh: "漫展热门 Cosplay 造型，并跨界联动《永劫无间》白塔病房与《新倩女幽魂》。",
    },
    detail: {
      en: "Like Bloodborne's grimdark silhouette rendered in Daoist funeral coins and blood-soaked linen—turning wealth coins into a mask of trauma.",
      zh: "相当于中式民俗版《血源诅咒》美学，把传统辟邪古铜钱重塑为遮掩创伤的战装。",
    },
    quote: {
      en: "“Chained bronze coins—red cords never existed in canon.”",
      zh: "“道光通宝细旧铁链串联，血透红袍不曾洗。”",
    },
    spoilerLevel: "safe",
  },
  {
    id: "meme-verse",
    tag: { en: "MEME 06 · BATTLE HYMN", zh: "热梗 06 · 破法战歌" },
    meta: { en: "Ch. 130", zh: "第 130 章" },
    title: { en: "“Three Flowers Are Mere Phantoms”", zh: "“三花聚顶本是幻”" },
    summary: {
      en: "The four-line Daoist chant used across voice-acting reels and folk-horror edits as a war hymn.",
      zh: "配音圈、混剪与中式恐怖 BGM 中最高频的“战歌级”破法念白。",
    },
    detail: {
      en: "In classic Xianxia, 'Three Flowers Gathering at the Crown' is ultimate enlightenment. Turning it into a curse that melts an ascending cultivator is pure shock.",
      zh: "向传统修仙最高理想泼下的一盆克苏鲁虚无冰水，节奏工整且极具反讽张力。",
    },
    quote: {
      en: "“Rootless and boundless, all returns to dust.”",
      zh: "“大梦一场终须醒，无根无极本归尘。”",
    },
    spoilerLevel: "mid",
  },
  {
    id: "meme-sufferer",
    tag: { en: "MEME 07 · CROSSOVER", zh: "热梗 07 · 天选受苦人" },
    meta: { en: "r/MartialMemes", zh: "海内外整活" },
    title: { en: "Chosen Sufferer × Fang Yuan × Subaru", zh: "天选受苦人跨界整活" },
    summary: {
      en: "Global memes pair Li Huowang and Fang Yuan as the wildest 'therapy counselors' for Re:Zero's Subaru.",
      zh: "海外 r/MartialMemes 社区自发玩出“方源与李火旺给菜月昴做心理治疗”跨次元热梗。",
    },
    detail: {
      en: "Five Cang-Qiang Ascensions and molten-iron skinning earned Li Huowang encyclopedia tags for 'Naturally Unhinged.'",
      zh: "五度苍蜣登阶与熔铁自剥令其获封“天然疯”“干什么都不 OOC”的受难标杆。",
    },
    quote: {
      en: "“What if LOTM and Reverend Insanity had a folk-horror child?”",
      zh: "“假如《诡秘之主》与《蛊真人》结合出一位中式受苦英雄。”",
    },
    spoilerLevel: "safe",
  },
];

export const DAO_OVERSEAS_STATS = {
  sampleSize: 110,
  source: "NovelUpdates Community Ratings & Reddit Threads",
  fiveStarPct: 61,
  lowStarPct: 23,
  midStarPct: 16,
  praiseDrivers: [
    {
      en: "Unfiltered unreliable narrator—readers feel like they're genuinely losing sanity alongside Li Huowang.",
      zh: "极具沉浸感的精神病主角塑造：读者自述“真切感觉正随主角一同发疯”。",
    },
    {
      en: "Anti-trope folkloric horror combat & conceptual endgame ('What if LOTM & RI had a child?').",
      zh: "彻底反套路的东方克苏鲁斗法与概念战（海外常比作《诡秘》+《蛊真人》之子）。",
    },
    {
      en: "Cinematic cross-world transitions in late arcs, plus Zhuge Yuan and 'cute' Li Sui.",
      zh: "后期多视角跨界切换被赞“绝对电影感”，诸葛渊知己情与李岁父女线深受喜爱。",
    },
  ],
  dropRisks: [
    {
      en: "High-intensity 'suffering fatigue' around Ch. 135–200 (relentless mutilation + modern family guilt).",
      zh: "135–200 章高烈度“虐主疲劳”：自残密度叠加现代母亲与女友的绝望拉扯极耗心神。",
    },
    {
      en: "Mid-arc town-hopping fatigue (Ch. 350–400) & frustration with constant deception.",
      zh: "中期（350–400 章）换地图循环感及对主角屡遭欺骗的挫败感。",
    },
    {
      en: "Folkloric translation barrier (unreadable via MTL—must read Wuxiaworld) & polarized fast ending.",
      zh: "中式民俗与唱词极度依赖人工精翻（机翻不可读），以及终局收尾引发的两极解读。",
    },
  ],
};

export const DAO_MYTH_BUSTERS: DaoMythBuster[] = [
  {
    id: "mb-1",
    myth: {
      en: "“Sitting Oblivion Dao worships San Qing, or turns any lie into reality.”",
      zh: "常见误解 1：“坐忘道信奉三清，或只要说谎就能化假为真。”",
    },
    truth: {
      en: "Sitting Oblivion is tethered to Doulao (Lies/Truth-Falsehood)—and isn't even loyal to her. Only Strayed Ones (Xinsu) turn belief into reality via Cultivating Truth; Sitting Oblivion harvests False Qi through trolling.",
      zh: "原著里坐忘道关联的是阴阳斗姥（且并不真心敬奉），与三清毫无隶属；能“化假为真”的是心素修真功法，坐忘道靠骗人寻乐汲取非罡。",
    },
  },
  {
    id: "mb-2",
    myth: {
      en: "“Zhuge Yuan was Li Huowang's modern college senior, or purely a hallucination from day one.”",
      zh: "常见误解 2：“诸葛渊是李火旺现代学长，或自始至终只是幻觉。”",
    },
    truth: {
      en: "Zhuge Yuan was a real Great Qi storyteller and San Qing's Xinpan. He only became a Xinsu phantom after dying to shield Li Huowang in Shangjing.",
      zh: "诸葛渊是大齐真实说书人及三清心蟠，在皇宫舍身挡斗姥身亡后才化作心素幻觉，绝非现代学长。",
    },
  },
  {
    id: "mb-3",
    myth: {
      en: "“Xinsu, Xinpan, and Xinzhuo are all congenital mental illnesses.”",
      zh: "常见误解 3：“心素、心蟠、心浊都是天生精神病（或混用拼音译名）。”",
    },
    truth: {
      en: "Xinsu carries innate Primordial Breath; Xinzhuo hides memories/items in a void; Xinpan is a Siming's mortal causal anchor (Twisted One). Note that Fandom Wiki swapped Xinpan/Xinzhuo labels.",
      zh: "心素天生蕴先天一炁，心浊向残缺空间藏物忘事，心蟠则是司命在凡间的因果种子；部分海外 Wiki 曾把 Xinpan 与 Xinzhuo 拼音对调。",
    },
  },
  {
    id: "mb-4",
    myth: {
      en: "“The ending proves 1,000 chapters were all a dream—or everyone comes back alive.”",
      zh: "常见误解 4：“大结局证明全书全是幻觉，或全员复活大团圆。”",
    },
    truth: {
      en: "Neither is true. Dr. Yi Donglai going mad upon seeing unfamiliar 'colleagues' proves the projection mechanics. Bai Lingmiao, Zhuge Yuan & Li Sui died and did NOT resurrect alive—Li sees Li Sui's ghost once normal ghosts return.",
      zh: "绝非纯梦醒（易东来见陌生同事发疯即为明证），亦非全员复活——白灵淼、诸葛渊、李岁皆已战死，只是天地复常后重现鬼魂（现代结局修订补写了母亲回归）。",
    },
  },
  {
    id: "mb-5",
    myth: {
      en: "“Ao Jing Sect devoutly worships Ba-Hui, or Ba-Hui rules Rot.”",
      zh: "常见误解 5：“袄景教虔诚崇拜巴虺，或巴虺掌管腐烂。”",
    },
    truth: {
      en: "Ba-Hui & Sacrificial God rule Suffering/Pain, not Rot. Ao Jing cultivators imitate Sacrificial God by violently stealing Ba-Hui's power through agony.",
      zh: "巴虺执掌痛苦天道；袄景教徒效仿牯神以极致痛苦强行窃夺巴虺权柄，而非温顺崇拜。",
    },
  },
  {
    id: "mb-6",
    myth: {
      en: "“Visiting Great Qi simply means traveling 1,000 years backward on one timeline.”",
      zh: "常见误解 6：“去大齐只是沿着单一时间线穿越回一千年前。”",
    },
    truth: {
      en: "Da Nuo holds five parallel histories sharing the same land (Shangjing stands atop Youdu). The Spine Sword slices across overlaid historical dimensions.",
      zh: "大傩共有五重并行历史（大齐从未灭亡，上京叠建于幽都之上），脊骨剑撕开的是并行历史线间的空间裂隙。",
    },
  },
  {
    id: "mb-7",
    myth: {
      en: "“Changsheng Tian is Zuoqiu Yong, and the Rot Siming is called Immaculate Arhat.”",
      zh: "常见误解 7：“长生天就是左丘咏，腐烂司命名叫无垢罗汉。”",
    },
    truth: {
      en: "Changsheng Tian belongs to Qing Qiu (modern Zhao Shuangdian), distinct from Tianchen's Flesh Siming Zuoqiu Yong. The Rot Siming has no canon name.",
      zh: "长生天为青丘古司命（投影赵霜点），与天陈肉身司命左丘咏无关；腐烂司命在原著中明确无名。",
    },
  },
  {
    id: "mb-8",
    myth: {
      en: "“Peng Longteng is a male saber warrior, the Coin Veil uses red cords, and there is a Boundless Sea.”",
      zh: "常见误解 8：“彭龙腾使大刀、铜钱面罩用红绳串、地图有无边海。”",
    },
    truth: {
      en: "Peng Longteng is a towering female general wielding a 1,000-catty crescent halberd; the Coin Veil uses thin old metal chains; canon never uses the proper noun 'Boundless Sea.'",
      zh: "彭龙腾系穿乌金甲持方天画戟的女性将领；铜钱面罩以细旧铁链串联；官方目录与正文未见“无边海”专名。",
    },
  },
];

export const DAO_SAFE_FAQS: DaoSafeFaq[] = [
  {
    id: "faq-1",
    q: {
      en: "Will 1,000 chapters end in a cheap 'it was all a dream' twist?",
      zh: "主角到底是真穿越了，还是最后会变成“全是一场梦”？",
    },
    a: {
      en: "No cheap dream-copout. 'Which world is real and why they bleed into each other' is the central mystery driving the whole epic until a far grander answer emerges.",
      zh: "不必担心廉价梦醒俗套。“两个世界谁真谁假、为何互通”是贯穿全书的悬疑主骨架，因果映射层层嵌套，终局远比单纯梦境说宏大。",
    },
  },
  {
    id: "faq-2",
    q: {
      en: "I heard the book is brutally gory and exhausting—can sensitive readers handle it?",
      zh: "听说这本书非常血腥压抑、甚至会让人“看疯”？",
    },
    a: {
      en: "Set expectations carefully: its core tags are folkloric horror, mental illness, and relentless self-harm combat. Pace it slowly rather than bingeing 50 chapters late at night.",
      zh: "标签包含暗黑民俗恐怖与高烈度自残斗法。虽有坐忘道黑色幽默调剂，但前期情绪压迫感极强，建议分段慢读，避开深夜硬刷。",
    },
  },
  {
    id: "faq-3",
    q: {
      en: "When does the story click? Which chapters serve as the best test?",
      zh: "看到大概第几章能判断合不合自己电波？",
    },
    a: {
      en: "Chapters 1–22 establish Zephyr Temple's grim tone, while Chapters 92–96 ('Twelfth Lunar Month') are the definitive make-or-break litmus test.",
      zh: "前 22 章即可感受诡异外丹求生基调；海内外公认的试金石是第 92–96 章“腊月十八”篇，读完若震撼共情便已对上电波。",
    },
  },
  {
    id: "faq-4",
    q: {
      en: "Do international readers need prior Daoist or Mahjong background, and which translation is best?",
      zh: "对道教或出马仙不了解能看懂吗？英文版推荐哪一版？",
    },
    a: {
      en: "You can follow the visceral dread without prior study. English readers should strictly read Wuxiaworld's human translation by Chacha and Char; machine translation breaks its rituals and verse.",
      zh: "不影响核心惊悚冲击，补充民俗背景后趣味翻倍；英文读者强烈建议选 Wuxiaworld 译者 Chacha 与 Char 的正版精翻，勿用纯机翻。",
    },
  },
  {
    id: "faq-5",
    q: {
      en: "What is the romance structure? Is it a harem or sweet wish-fulfillment?",
      zh: "这本书是单女主、双女主还是后宫？",
    },
    a: {
      en: "Zero harem. Li Huowang holds one pivotal woman in each world—Bai Lingmiao in Da Nuo and Yang Na in the modern city—both tied to survival and trauma rather than sugary romance.",
      zh: "绝非后宫爽文。李火旺在古代与现代各有一位核心女性角色（白灵淼与杨娜），感情线偏现实粗粝与命运共生，而非甜宠恋爱。",
    },
  },
  {
    id: "faq-6",
    q: {
      en: "Novel, manhua, audio drama, or the 2026 donghua 'Huo Wang'—where should I start?",
      zh: "小说、漫画、有声剧和 3D 动画《火旺》，新人从哪个媒介入坑最好？",
    },
    a: {
      en: "Start with the original web novel for unmatched psychological immersion, or sample a few manhua chapters to test the aesthetic before diving into the prose.",
      zh: "原著小说最能还原与主角同步丧失锚点的沉浸感；想先试水氛围也可看几话漫画，读完原著再补多人有声剧或 3D 动画《火旺》。",
    },
  },
  {
    id: "faq-7",
    q: {
      en: "Is the story fully finished, and why do readers debate the ending?",
      zh: "小说彻底完结了吗？为什么大结局讨论这么激烈？",
    },
    a: {
      en: "Completed cleanly in May 2023 (~2.21M characters, 1,021–1,024 chapters plus extras). Multiple closing perspectives leave open room between salvation and delusion.",
      zh: "已于 2023 年 5 月完结，不存在断更烂尾；终章及番外刻意设置多重视角哲学留白，读完正文再看番外可自行裁决。",
    },
  },
];

export const DAO_QUIZ_QUESTIONS: DaoQuizQuestion[] = [
  {
    id: "qq-1",
    prompt: {
      en: "Waking up strapped to a hospital bed while smelling sulfur from a hidden cave—what is your first move?",
      zh: "睁眼是白塔医院的束缚带，闭眼却是炼丹溶洞的腥臭与惨叫，你的第一反应是？",
    },
    options: [
      {
        id: "a",
        text: {
          en: "Test every crack until I learn which side obeys real rules—or break both.",
          zh: "反复试探两边规则破绽，就算发疯也要把真相扯出来",
        },
        weights: { xinsu: 3, bureau: 2 },
      },
      {
        id: "b",
        text: {
          en: "Forge a convincing fake scripture so my captor blows himself up.",
          zh: "摸清老道文盲底细，随口胡诌一套升仙伪方骗他自爆",
        },
        weights: { zuowang: 3, xinsu: 1 },
      },
      {
        id: "c",
        text: {
          en: "Pay whatever pain buys enough strength to walk out alive today.",
          zh: "只要能活下去并护住身边人，剜肉剥皮我也认了",
        },
        weights: { aojing: 3, military: 1 },
      },
      {
        id: "d",
        text: {
          en: "Stay quiet, watch the hierarchy, and never gamble without leverage.",
          zh: "沉住气摸清人脉与规矩，绝不打没有把握的牌",
        },
        weights: { bureau: 3, whitelotus: 1 },
      },
    ],
  },
  {
    id: "qq-2",
    prompt: {
      en: "A ragged troupe warns that tonight's temple opera will draw something hungry. What price do you pay?",
      zh: "草台戏班提醒今夜祠堂开锣恐召来饿祟，你拿什么去破局？",
    },
    options: [
      {
        id: "a",
        text: {
          en: "Hold grave dirt in my teeth and trade three months' lifespan to ring the bell.",
          zh: "口含泥土折寿三月，直接摇铃请游老爷硬碰硬",
        },
        weights: { bureau: 2, aojing: 2 },
      },
      {
        id: "b",
        text: {
          en: "Swap a mask onto the troupe boss and fool both ghost and audience.",
          zh: "给戏班老板换张脸皮，连邪祟带看客一起耍得团团转",
        },
        weights: { zuowang: 3 },
      },
      {
        id: "c",
        text: {
          en: "Steady everyone with shared prayer—faith exists to keep ordinary folk brave.",
          zh: "诵偈稳住惊惶众生，哪怕微弱也要护住同伴",
        },
        weights: { whitelotus: 3 },
      },
      {
        id: "d",
        text: {
          en: "Smash straight through the paper shadows with heavy iron and zero hesitation.",
          zh: "拎起千斤画戟直接砸穿戏台与窗纸，以杀伐破邪",
        },
        weights: { military: 3 },
      },
    ],
  },
  {
    id: "qq-3",
    prompt: {
      en: "A scholar hands you a forbidden secret that drives listeners mad the moment it is spoken.",
      zh: "青衫说书人递来一个“说出口就会发疯”的禁忌秘密，你怎么处置？",
    },
    options: [
      {
        id: "a",
        text: {
          en: "Believe it so fiercely that even falsehood bends into solid steel.",
          zh: "笃信不疑到连虚幻都要被迫化实，握紧手里这把剑",
        },
        weights: { xinsu: 3 },
      },
      {
        id: "b",
        text: {
          en: "Map every projection node coldly—even if allies become pieces on the board.",
          zh: "冷静拆解其投影规律与因果链，哪怕牺牲棋子也在所不惜",
        },
        weights: { bureau: 2, sanqing: 3 },
      },
      {
        id: "c",
        text: {
          en: "Invent three fake versions and auction them to rival sects.",
          zh: "当场编出三个假版本卖给不同宗门，坐看他们互相厮杀",
        },
        weights: { zuowang: 3 },
      },
      {
        id: "d",
        text: {
          en: "Carve the clue into my own arm—words lie, only scars stay honest.",
          zh: "用剧痛把线索烙在皮肉上——人话会骗人，伤痕不会",
        },
        weights: { aojing: 3 },
      },
    ],
  },
  {
    id: "qq-4",
    prompt: {
      en: "When Death vanishes from the sky and white funeral banners surround the city, where do you stand?",
      zh: "当死亡天道消失、满野白色招魂幡在唢呐声中合围而来时，你站在哪边？",
    },
    options: [
      {
        id: "a",
        text: {
          en: "Hold the city wall alone—one person suffering is enough; civilians are living humans.",
          zh: "“他们都是活生生的人！”孤身顶在城头护住身后烟火",
        },
        weights: { xinsu: 2, bureau: 3 },
      },
      {
        id: "b",
        text: {
          en: "Charge in burning armor and roar against a broken heaven.",
          zh: "铁甲燃火挥戟冲阵，匹夫一怒亦敢补残天",
        },
        weights: { military: 3 },
      },
      {
        id: "c",
        text: {
          en: "Step forward willingly so survivors may finally rest in peace.",
          zh: "哪怕自身染煞飞升，也要为世人求一个能够安息的结局",
        },
        weights: { whitelotus: 3 },
      },
      {
        id: "d",
        text: {
          en: "Suspect even this apocalypse is one layer inside a larger design.",
          zh: "怀疑眼前的灭世浩劫本身也是更大棋局或诊疗的一环",
        },
        weights: { sanqing: 3, zuowang: 1 },
      },
    ],
  },
  {
    id: "qq-5",
    prompt: {
      en: "A vendor hands you a Red Dragon tile that splits cleanly in half—bearing your own name inside.",
      zh: "街边摊主颤抖着递出一枚内刻你名字的裂开“红中”麻将牌，你的选择是？",
    },
    options: [
      {
        id: "a",
        text: {
          en: "Keep walking—even if reality fractures, my promise to loved ones isn't fake.",
          zh: "闭眼继续走——就算世界真假难辨，我要护着的人绝不松手",
        },
        weights: { xinsu: 3, whitelotus: 1 },
      },
      {
        id: "b",
        text: {
          en: "Pocket the tile and grin: 'Even I didn't know how well I pranked myself!'",
          zh: "收起牌面咧嘴一笑：“好家伙，连我自己都一起耍进去了！”",
        },
        weights: { zuowang: 3 },
      },
      {
        id: "c",
        text: {
          en: "Seal it in the Bureau vault—every rewritten timeline leaves a receipt.",
          zh: "立刻封存归档监天司——任何篡改历史的因果都必留痕迹",
        },
        weights: { bureau: 3, sanqing: 1 },
      },
      {
        id: "d",
        text: {
          en: "Crush the tile in my palm—no trickster or Siming writes my fate.",
          zh: "一掌捏碎麻将牌——不管背后坐着哪尊司命，命运由我自己扛",
        },
        weights: { military: 2, aojing: 2 },
      },
    ],
  },
];

export const DAO_QUIZ_RESULTS: Record<string, DaoQuizResult> = {
  xinsu: {
    id: "xinsu",
    title: { en: "Strayed One · Cultivating Truth", zh: "心素 · 迷惘修真者" },
    sect: { en: "Ji Zai's Mortal Anchor", zh: "先天一炁 / 季灾心蟠" },
    sealChar: "素",
    costWarning: {
      en: "Endless reality vertigo & coveted as living elixir by every cult.",
      zh: "必付代价：终生困于真假迷惘，且全身血肉皆被邪修觊觎炼器。",
    },
    trollResistance: 74,
    summary: {
      en: "Like Li Huowang, your stubborn conviction bends illusion into steel. You refuse to abandon living people even when your own memories cannot be trusted.",
      zh: "你如李火旺般以笃定信念化假为真——哪怕自身记忆都真假莫辨，也死守“保护眼前人”的底线不肯退半步。",
    },
  },
  zuowang: {
    id: "zuowang",
    title: { en: "Sitting Oblivion · Three Dragons", zh: "坐忘道 · 大三元" },
    sect: { en: "Tethered to Doulao Taiyin", zh: "麻将百无禁忌 / 阴阳斗姥" },
    sealChar: "耍",
    costWarning: {
      en: "Gradual erasure of genuine selfhood until even death becomes a punchline.",
      zh: "必付代价：真我逐渐消解，连同门与自己的性命都会沦为赌桌笑料。",
    },
    trollResistance: 96,
    summary: {
      en: "You turn a mad world into a card table—spotting bluffs instantly and out-scamming monsters at their own game.",
      zh: "你把疯癫世界本身当成牌桌，既能看穿骗局，也敢借一纸假方把强敌耍得人仰马翻——唯独要小心别把自己也骗进去。",
    },
  },
  aojing: {
    id: "aojing",
    title: { en: "Ao Jing · Cang-Qiang Climber", zh: "袄景教 · 苍蜣登阶者" },
    sect: { en: "Siphoning Ba-Hui's Pain", zh: "《大千录》/ 窃痛派" },
    sealChar: "痛",
    costWarning: {
      en: "Self-inflicted torment, organ sacrifice, and crimson roots piercing your chest.",
      zh: "必付代价：每借一分神通皆需肉身与精神双重剧痛，竹简生根穿背。",
    },
    trollResistance: 62,
    summary: {
      en: "When diplomacy fails, you trade agony directly for survival. Nobody hurts you harder than your own resolve.",
      zh: "你不信奉虚无缥缈的救世祷词，在绝境中敢于亲手向痛苦神明窃取翻盘之力，狠劲足以震慑任何追兵。",
    },
  },
  bureau: {
    id: "bureau",
    title: { en: "Surveillance Bureau · Iron Tally", zh: "监天司 · 甲字镇守" },
    sect: { en: "Human Emperor's Order", zh: "大梁监天司 / 龙脉守护" },
    sealChar: "监",
    costWarning: {
      en: "Crushing duty, shortened lifespan, and holding the crumbling sky after elders fall.",
      zh: "必付代价：高位之下尽是惨烈伤亡，往往须独自扛起摇摇欲坠的残局。",
    },
    trollResistance: 82,
    summary: {
      en: "You hold the line with cold records, Dragon Vein arrays, and quiet accountability when higher heavens go insane.",
      zh: "你偏向秩序、档案与集体防线——越是天灾横行、礼崩乐坏，越需要有人守住凡人活下去的最后规矩。",
    },
  },
  whitelotus: {
    id: "whitelotus",
    title: { en: "White Lotus · Twin-Lotus Saint", zh: "白莲教 · 并蒂圣女脉" },
    sect: { en: "Heavenly Mater (Compassion & Death)", zh: "无生老母心蟠" },
    sealChar: "莲",
    costWarning: {
      en: "Bearing collective sorrow and risking fanaticism when despair closes in.",
      zh: "必付代价：需背负众生苦厄，若被极端救世狂热吞噬则易走偏。",
    },
    trollResistance: 68,
    summary: {
      en: "Your strength grows out of empathy rather than cynicism—believing faith exists to lend ordinary people courage in the dark.",
      zh: "你的坚韧源于共情而非冷漠，相信信仰不是逃避痛苦的借口，而是暗夜里予人勇气的灯火。",
    },
  },
  military: {
    id: "military",
    title: { en: "Military · Halberd & Killing Qi", zh: "兵家 · 乌金甲戟将" },
    sect: { en: "Jiang Xiangshou's Warpath", zh: "将相首 / 沙场铁血" },
    sealChar: "战",
    costWarning: {
      en: "Corrosive battle-madness and fighting on even beyond decapitation.",
      zh: "必付代价：煞气易噬心性，至死方休的沙场死斗从无退路。",
    },
    trollResistance: 79,
    summary: {
      en: "Subtle illusions break against a thousand-catty halberd. You cut through folkloric traps by sheer martial ferocity.",
      zh: "一切阴谋诡计在千斤方天画戟面前皆如纸糊，你是战场上宁折不弯、哪怕化作无头幻觉仍能横扫千军的铁血柱石。",
    },
  },
  sanqing: {
    id: "sanqing",
    title: { en: "Three Ancient Ones · Causal Observer", zh: "三清系 · 因果观测者" },
    sect: { en: "Secrets & Projection Mapping", zh: "大齐明轮堂 / 现代观测组" },
    sealChar: "秘",
    costWarning: {
      en: "Knowing too much risks freezing into cold ruthless detachment.",
      zh: "必付代价：窥破太多高维秘密，极易滑向冷酷视苍生为筹码的深渊。",
    },
    trollResistance: 91,
    summary: {
      en: "Like Zhuge Yuan's insight or Qing Wanglai's scalpel, you always seek the hidden equation behind apparent madness.",
      zh: "你兼具诸葛渊的通透与清旺来的冷静推演，习惯穿透表象直击投影结构——惟愿守住初心，莫沦为冰冷的另一面。",
    },
  },
};
