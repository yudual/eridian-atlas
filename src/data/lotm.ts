import type { SpoilerLevel } from "@/context/SpoilerContext";

export type SequenceTier = "Low" | "Mid" | "Demigod" | "Angel" | "True God";

export interface SequenceItem {
  seq: number;
  name: string;
  zhName: string;
  tier: SequenceTier;
  power: string;
  actingTip?: string;
  notableCharacter: string;
  characterSpoiler: SpoilerLevel;
}

export interface Pathway {
  id: string;
  name: string;
  zhName: string;
  sefirahId: string;
  color: string;
  shortRole: string;
  archetype: string;
  pillarIndex: number;
  sequences: SequenceItem[];
}

export interface Sefirah {
  id: string;
  name: string;
  zhName: string;
  domain: string;
  greatOldOne: string;
  pillarStatus: string;
  pathwayIds: string[];
  color: string;
  description: string;
  analogy: string;
  spoilerLevel: SpoilerLevel;
}

export interface EpochData {
  id: string;
  number: string;
  name: string;
  zhName: string;
  eraIconType: "chaos" | "monsters" | "cataclysm" | "emperors" | "iron";
  officialScripture: string;
  buriedTruth: string;
  keyEvent: string;
  spoilerLevel: SpoilerLevel;
}

export interface OrthodoxDeity {
  name: string;
  zhName: string;
  pathway: string;
  betrayedASG: boolean;
  note: string;
}

export interface TarotSeat {
  id: string;
  codename: string;
  zhCodename: string;
  seatPosition: "head" | "left-1" | "left-2" | "left-3" | "left-4" | "right-1" | "right-2" | "right-3" | "right-4" | "right-5";
  pathway: string;
  publicPersona: string;
  quote: string;
  hiddenIdentity: string;
  identitySpoiler: SpoilerLevel;
  faction: string;
  cnNickname: string;
}

export interface CultureEntry {
  id: string;
  tag: string;
  title: string;
  zhTerm: string;
  summary: string;
  insight: string;
  sourceVol: string;
  classicLine: string;
}

export interface RoadmapVolume {
  vol: number;
  title: string;
  chapters: string;
  vibe: string;
  spoilerTip: string;
  pacingLevel: number;
  pacingLabel: string;
}

export interface RelationshipNode {
  id: string;
  name: string;
  zhName: string;
  role: string;
  pathway: string;
  x: number;
  y: number;
  isCenter?: boolean;
  relationToKlein: "center" | "ally" | "nemesis" | "complex";
  relationLabel: string;
  summary: string;
  spoilerLevel: SpoilerLevel;
}

export interface RelationshipEdge {
  from: string;
  to: string;
  type: "ally" | "nemesis" | "complex";
  label: string;
}

export interface CoreRule {
  id: string;
  title: string;
  zhTitle: string;
  summary: string;
  detail: string;
}

export const CORE_RULES: CoreRule[] = [
  {
    id: "acting",
    title: "The Acting Method",
    zhTitle: "扮演法",
    summary: "You don't just drink a potion—you perform its title until its remnant will submits.",
    detail:
      "Every Beyonder potion leaves behind the shattered psyche of its previous owner. Forcefully digesting it invites madness. By faithfully living out your Sequence name (a Clown must smile through tragedy; a Spectator observes without interfering), the potion fuses seamlessly with your spirit.",
  },
  {
    id: "conservation",
    title: "Law of Conservation",
    zhTitle: "非凡特性守恒定律",
    summary: "Power is never created or destroyed—only recycled from dead Beyonders.",
    detail:
      "The total number of Sequence 1 and Sequence 0 seats in the universe is strictly finite. When a Beyonder dies, their Beyonder characteristic condenses back into physical form. Advancement at the peak is a zero-sum game of survival.",
  },
  {
    id: "madness",
    title: "Losing Control",
    zhTitle: "失控风险",
    summary: "Knowledge itself is radioactive; knowing too much can dissolve your sanity on the spot.",
    detail:
      "In this world, higher Sequences radiate spiritual corruption. Skipping sequences, switching to an incompatible pathway, or simply gazing at a True God without protection warps flesh into mindless monsters.",
  },
];

export const PATHWAYS: Pathway[] = [
  {
    id: "fool",
    name: "Fool",
    zhName: "愚者途径",
    sefirahId: "sefirah-castle",
    color: "#F3D37A",
    shortRole: "Divination, marionettes, paper substitutes & miracles",
    archetype: "Illusionist & Fate Weaver",
    pillarIndex: 0,
    sequences: [
      { seq: 9, name: "Seer", zhName: "占卜家", tier: "Low", power: "Spirit vision, dream & pendulum divination, danger intuition.", actingTip: "Reveal mysteries carefully; never act omniscient.", notableCharacter: "Klein Moretti", characterSpoiler: "safe" },
      { seq: 8, name: "Clown", zhName: "小丑", tier: "Low", power: "Superhuman agility, paper-card darts, uncanny facial control.", actingTip: "Laugh at fate even when helplessness crushes you.", notableCharacter: "Klein Moretti", characterSpoiler: "safe" },
      { seq: 7, name: "Magician", zhName: "魔术师", tier: "Low", power: "Air bullets, flame jumping, damage transfer, paper substitutes.", actingTip: "Never perform unprepared; leave the audience in awe.", notableCharacter: "Klein Moretti", characterSpoiler: "safe" },
      { seq: 6, name: "Faceless", zhName: "无面人", tier: "Mid", power: "Flesh-level shapeshifting, voice mimicry, persona weaving.", notableCharacter: "Gehrman Sparrow", characterSpoiler: "mid" },
      { seq: 5, name: "Marionettist", zhName: "秘偶大师", tier: "Mid", power: "Seize Spirit Body Threads to turn living foes into silent puppets.", notableCharacter: "Rosago / Klein", characterSpoiler: "mid" },
      { seq: 4, name: "Bizarro Sorcerer", zhName: "诡法师", tier: "Demigod", power: "Share senses and swap positions instantly across hundreds of marionettes.", notableCharacter: "Zaratul Jr.", characterSpoiler: "mid" },
      { seq: 3, name: "Scholar of Yore", zhName: "古代学者", tier: "Demigod", power: "Summon historical projections of allies, artifacts, and past selves from the fog of history.", notableCharacter: "Klein Moretti", characterSpoiler: "full" },
      { seq: 2, name: "Miracle Invoker", zhName: "奇迹师", tier: "Angel", power: "Grant wishes and manifest literal miracles by accumulating miracle power.", notableCharacter: "Merlin Hermes", characterSpoiler: "full" },
      { seq: 1, name: "Attendant of Mysteries", zhName: "诡秘侍者", tier: "Angel", power: "Grafting—stitch concepts, locations, and destinies together.", notableCharacter: "Antigonus", characterSpoiler: "full" },
      { seq: 0, name: "The Fool", zhName: "愚者", tier: "True God", power: "Authority over Fooling—blind history, logic, fate, and divine wills.", notableCharacter: "Klein Moretti", characterSpoiler: "full" },
    ],
  },
  {
    id: "error",
    name: "Error",
    zhName: "错误途径",
    sefirahId: "sefirah-castle",
    color: "#9DE2EE",
    shortRole: "Theft of thoughts, parasitism & exploiting cosmic bugs",
    archetype: "Cosmic Trickster",
    pillarIndex: 1,
    sequences: [
      { seq: 9, name: "Marauder", zhName: "偷盗者", tier: "Low", power: "Sleight-of-hand mastery, heightened spatial perception.", notableCharacter: "Hazel Macht", characterSpoiler: "mid" },
      { seq: 8, name: "Swindler", zhName: "诈骗师", tier: "Low", power: "Persuasive aura, flawless social deception, silver tongue.", notableCharacter: "Lanevus (claimed)", characterSpoiler: "safe" },
      { seq: 7, name: "Cryptologist", zhName: "解密学者", tier: "Low", power: "Rapidly decode esoteric scripts, hidden traps, and mystic rituals.", notableCharacter: "Pallez (past)", characterSpoiler: "mid" },
      { seq: 6, name: "Prometheus", zhName: "盗火人", tier: "Mid", power: "Temporarily steal a target's active Beyonder abilities.", notableCharacter: "Amon Avatar", characterSpoiler: "mid" },
      { seq: 5, name: "Dream Stealer", zhName: "窃梦家", tier: "Mid", power: "Steal fleeting thoughts, intent, and dreamscapes mid-combat.", notableCharacter: "Qonas Kilgor (dual)", characterSpoiler: "mid" },
      { seq: 4, name: "Parasite", zhName: "寄生者", tier: "Demigod", power: "Split into Worms of Time to hijack bodies and memories.", notableCharacter: "Pallez Zoroast", characterSpoiler: "mid" },
      { seq: 3, name: "Mentor of Deceit", zhName: "欺瞒导师", tier: "Demigod", power: "Distort rules of contracts, rituals, and physics through loopholes.", notableCharacter: "Jacob Family Elders", characterSpoiler: "full" },
      { seq: 2, name: "Trojan Horse of Destiny", zhName: "命运木马", tier: "Angel", power: "Steal someone's fate, identity, and ritualistic destiny.", notableCharacter: "Amon", characterSpoiler: "mid" },
      { seq: 1, name: "Worm of Time", zhName: "时之虫", tier: "Angel", power: "Steal lifespan, freeze moments, and rewind personal timelines.", notableCharacter: "Amon", characterSpoiler: "full" },
      { seq: 0, name: "Error", zhName: "错误", tier: "True God", power: "Authority over Bugs & Loopholes in cosmic laws themselves.", notableCharacter: "Amon (briefly)", characterSpoiler: "full" },
    ],
  },
  {
    id: "door",
    name: "Door",
    zhName: "门途径",
    sefirahId: "sefirah-castle",
    color: "#D3A6F4",
    shortRole: "Space teleportation, sealing & replicating powers",
    archetype: "Spatial Sovereign",
    pillarIndex: 2,
    sequences: [
      { seq: 9, name: "Apprentice", zhName: "学徒", tier: "Low", power: "Pass effortlessly through walls and locked doors.", notableCharacter: "Fors Wall", characterSpoiler: "safe" },
      { seq: 8, name: "Trickmaster", zhName: "戏法大师", tier: "Low", power: "Flash, fog, electric spark, and tumbling utility spells.", notableCharacter: "Fors Wall", characterSpoiler: "safe" },
      { seq: 7, name: "Astrologer", zhName: "占星人", tier: "Low", power: "Starlight astrolabe divination, crystal ball scrying.", notableCharacter: "Fors Wall", characterSpoiler: "safe" },
      { seq: 6, name: "Scribe", zhName: "记录官", tier: "Mid", power: "Record and replay other Beyonders' powers inside a tome.", notableCharacter: "Fors Wall", characterSpoiler: "mid" },
      { seq: 5, name: "Traveler", zhName: "旅行家", tier: "Mid", power: "Blink short distances and traverse the perilous Spirit World.", notableCharacter: "Fors Wall", characterSpoiler: "mid" },
      { seq: 4, name: "Secrets Sorcerer", zhName: "秘法师", tier: "Demigod", power: "Conjure concealed pocket spaces and spatial exile prisons.", notableCharacter: "Botis", characterSpoiler: "mid" },
      { seq: 3, name: "Wanderer", zhName: "漫游者", tier: "Demigod", power: "Traverse the Astral World and step onto distant planets.", notableCharacter: "Abraham Family", characterSpoiler: "full" },
      { seq: 2, name: "Planeswalker", zhName: "旅法师", tier: "Angel", power: "Replicate concepts and turn into pure spatial coordinates.", notableCharacter: "Fors Wall (end)", characterSpoiler: "full" },
      { seq: 1, name: "Key of Stars", zhName: "星之匙", tier: "Angel", power: "Transform into living starlight and unlock any dimensional barrier.", notableCharacter: "Bethel Abraham", characterSpoiler: "full" },
      { seq: 0, name: "Door", zhName: "门", tier: "True God", power: "Authority over Space, Seals, and all mystic passages.", notableCharacter: "Mr. Door (Bethel)", characterSpoiler: "full" },
    ],
  },
  {
    id: "visionary",
    name: "Visionary",
    zhName: "空想家途径",
    sefirahId: "chaos-sea",
    color: "#EAE6DF",
    shortRole: "Psychological manipulation, dragon forms & writing reality",
    archetype: "Mind Architect",
    pillarIndex: 3,
    sequences: [
      { seq: 9, name: "Spectator", zhName: "观众", tier: "Low", power: "Read micro-expressions, posture, and hidden emotional tells.", actingTip: "Observe the play; never step onto the stage.", notableCharacter: "Audrey Hall", characterSpoiler: "safe" },
      { seq: 8, name: "Telepathist", zhName: "读心者", tier: "Low", power: "Sense surface emotions and mental color shifts.", notableCharacter: "Audrey Hall", characterSpoiler: "safe" },
      { seq: 7, name: "Psychiatrist", zhName: "心理医生", tier: "Low", power: "Frenzy, Placate, and induce Dragon Might awe.", notableCharacter: "Audrey Hall", characterSpoiler: "safe" },
      { seq: 6, name: "Hypnotist", zhName: "催眠师", tier: "Mid", power: "Plant long-term subconscious cues and battle hypnosis.", notableCharacter: "Audrey Hall", characterSpoiler: "mid" },
      { seq: 5, name: "Dreamwalker", zhName: "梦境行者", tier: "Mid", power: "Enter, weave, and assassinate inside collective dreams.", notableCharacter: "Hvin Rambis", characterSpoiler: "mid" },
      { seq: 4, name: "Manipulator", zhName: "操纵师", tier: "Demigod", power: "Rewrite memories and weave invisible mind-control webs.", notableCharacter: "Audrey Hall", characterSpoiler: "mid" },
      { seq: 3, name: "Dream Weaver", zhName: "织梦人", tier: "Demigod", power: "Turn collective subconscious imagination into physical reality.", notableCharacter: "Ariehogg", characterSpoiler: "full" },
      { seq: 2, name: "Discerner", zhName: "洞察者", tier: "Angel", power: "Trace the Sea of Collective Subconscious across entire kingdoms.", notableCharacter: "Hermes", characterSpoiler: "full" },
      { seq: 1, name: "Author", zhName: "作家", tier: "Angel", power: "Write coincidences that reality obeys as inevitable plot.", notableCharacter: "Adam", characterSpoiler: "mid" },
      { seq: 0, name: "Visionary", zhName: "空想家", tier: "True God", power: "Envisioning—bring thought directly into existence.", notableCharacter: "Adam / Ankewelt", characterSpoiler: "full" },
    ],
  },
  {
    id: "sun",
    name: "Sun",
    zhName: "太阳途径",
    sefirahId: "chaos-sea",
    color: "#F9D07E",
    shortRole: "Purifying light, sacred contracts & burning away corruption",
    archetype: "Purifier & Oathkeeper",
    pillarIndex: 4,
    sequences: [
      { seq: 9, name: "Bard", zhName: "歌颂者", tier: "Low", power: "Inspiring hymns that boost courage and steady spirits.", notableCharacter: "Derrick Berg", characterSpoiler: "safe" },
      { seq: 8, name: "Light Suppliant", zhName: "祈光人", tier: "Low", power: "Summon holy flashes to repel wraiths and shadows.", notableCharacter: "Derrick Berg", characterSpoiler: "safe" },
      { seq: 7, name: "Solar High Priest", zhName: "太阳神官", tier: "Low", power: "Holy Water, Cleansing, and Sun Halos.", notableCharacter: "Derrick Berg", characterSpoiler: "safe" },
      { seq: 6, name: "Notary", zhName: "公证人", tier: "Mid", power: "Bind oaths with divine weight and amplify ally buffs.", notableCharacter: "Derrick Berg", characterSpoiler: "mid" },
      { seq: 5, name: "Priest of Light", zhName: "光之祭司", tier: "Mid", power: "Beam of Pure Light and Golden Armor.", notableCharacter: "Derrick Berg", characterSpoiler: "mid" },
      { seq: 4, name: "Unshadowed", zhName: "无暗者", tier: "Demigod", power: "Unshadowed Spear and extraction of corrupting characteristics.", notableCharacter: "Derrick Berg", characterSpoiler: "full" },
      { seq: 3, name: "Justice Mentor", zhName: "正义导师", tier: "Demigod", power: "Pass inescapable judgment on oathbreakers and darkness.", notableCharacter: "Sun Church Cardinals", characterSpoiler: "full" },
      { seq: 2, name: "Lightseeker", zhName: "逐光者", tier: "Angel", power: "Manifest miniature blazing suns and absolute purification.", notableCharacter: "Elder Sun Angels", characterSpoiler: "full" },
      { seq: 1, name: "White Angel", zhName: "纯白天使", tier: "Angel", power: "Purify space itself and incinerate concepts of filth.", notableCharacter: "Aucuses (ancient)", characterSpoiler: "full" },
      { seq: 0, name: "Sun", zhName: "太阳", tier: "True God", power: "Authority over Light, Contract, and Eternal Radiance.", notableCharacter: "Eternal Blazing Sun", characterSpoiler: "safe" },
    ],
  },
  {
    id: "tyrant",
    name: "Tyrant",
    zhName: "暴君途径",
    sefirahId: "chaos-sea",
    color: "#6DB8F0",
    shortRole: "Oceanic fury, lightning storms & sonic shockwaves",
    archetype: "Storm Sovereign",
    pillarIndex: 5,
    sequences: [
      { seq: 9, name: "Sailor", zhName: "水手", tier: "Low", power: "Superhuman balance, night vision, and endless swimming stamina.", notableCharacter: "Alger Wilson", characterSpoiler: "safe" },
      { seq: 8, name: "Folk of Rage", zhName: "暴怒之民", tier: "Low", power: "Channel anger into explosive physical strength.", notableCharacter: "Alger Wilson", characterSpoiler: "safe" },
      { seq: 7, name: "Seafarer", zhName: "航海家", tier: "Low", power: "Command winds, read storms, and unleash Water Blades.", notableCharacter: "Alger Wilson", characterSpoiler: "safe" },
      { seq: 6, name: "Wind-blessed", zhName: "风眷者", tier: "Mid", power: "Soar on wind currents and strike with Lightning.", notableCharacter: "Alger Wilson", characterSpoiler: "mid" },
      { seq: 5, name: "Ocean Songster", zhName: "海洋歌者", tier: "Mid", power: "Siren songs that shatter minds and summon Thunderstorms.", notableCharacter: "Alger Wilson", characterSpoiler: "mid" },
      { seq: 4, name: "Cataclysmic Interrer", zhName: "灾难主祭", tier: "Demigod", power: "Summon localized tsunamis, tempests, and lightning spears.", notableCharacter: "Jahn Kottman", characterSpoiler: "mid" },
      { seq: 3, name: "Sea King", zhName: "海王", tier: "Demigod", power: "Rule vast ocean domains and call down Electromagnetic Storms.", notableCharacter: "Calamity Cohinem", characterSpoiler: "full" },
      { seq: 2, name: "Calamity", zhName: "天灾", tier: "Angel", power: "Embody natural catastrophe across land and sea.", notableCharacter: "Leodero (ancient)", characterSpoiler: "full" },
      { seq: 1, name: "Thunder God", zhName: "雷神", tier: "Angel", power: "Wield judgment-grade stellar lightning at light speed.", notableCharacter: "Leodero (ancient)", characterSpoiler: "full" },
      { seq: 0, name: "Tyrant", zhName: "暴君", tier: "True God", power: "Authority over Oceans, Storms, and Tyranny.", notableCharacter: "Lord of Storms (Leodero)", characterSpoiler: "safe" },
    ],
  },
  {
    id: "white-tower",
    name: "White Tower",
    zhName: "白塔途径",
    sefirahId: "chaos-sea",
    color: "#E4E9F5",
    shortRole: "Deduction, spell crafting & omniscience",
    archetype: "Grand Polymath",
    pillarIndex: 6,
    sequences: [
      { seq: 9, name: "Reader", zhName: "阅读者", tier: "Low", power: "Photographic recall and instant comprehension of complex texts.", notableCharacter: "Edwina Edwards", characterSpoiler: "safe" },
      { seq: 8, name: "Student of Ratiocination", zhName: "推理学员", tier: "Low", power: "Holmesian forensic deduction and clue synthesis.", notableCharacter: "Isengard Stanton", characterSpoiler: "safe" },
      { seq: 7, name: "Detective", zhName: "守知者", tier: "Low", power: "Combat intuition, marksmanship, and mystical spell analysis.", notableCharacter: "Isengard Stanton", characterSpoiler: "safe" },
      { seq: 6, name: "Polymath", zhName: "博学者", tier: "Mid", power: "Analyze and imitate other pathways' spells on sight.", notableCharacter: "Edwina Edwards", characterSpoiler: "mid" },
      { seq: 5, name: "Mysticism Magister", zhName: "秘术导师", tier: "Mid", power: "Invent custom hybrid spells by combining arcane principles.", notableCharacter: "Edwina Edwards", characterSpoiler: "mid" },
      { seq: 4, name: "Prophet", zhName: "预言家", tier: "Demigod", power: "Calculate inevitable futures from cascading logic chains.", notableCharacter: "Church of Knowledge Elders", characterSpoiler: "full" },
      { seq: 3, name: "Cognizer", zhName: "洞悉者", tier: "Demigod", power: "See straight through illusions, disguises, and hidden weaknesses.", notableCharacter: "Church of Knowledge Elders", characterSpoiler: "full" },
      { seq: 2, name: "Wisdom Angel", zhName: "智天使", tier: "Angel", power: "Construct conceptual wisdom domains and absolute counter-spells.", notableCharacter: "Herabergen (ancient)", characterSpoiler: "full" },
      { seq: 1, name: "Omniscient Eye", zhName: "全知之眼", tier: "Angel", power: "Witness events anywhere across history and reality via knowledge.", notableCharacter: "Herabergen (ancient)", characterSpoiler: "full" },
      { seq: 0, name: "White Tower", zhName: "白塔", tier: "True God", power: "Authority over Omniscience and Universal Law.", notableCharacter: "God of Knowledge & Wisdom", characterSpoiler: "safe" },
    ],
  },
  {
    id: "hanged-man",
    name: "Hanged Man",
    zhName: "倒吊人途径",
    sefirahId: "chaos-sea",
    color: "#B4647B",
    shortRole: "Shadow grazing, flesh mutation & devouring souls",
    archetype: "Shadow Zealot",
    pillarIndex: 7,
    sequences: [
      { seq: 9, name: "Secrets Suppliant", zhName: "秘祈人", tier: "Low", power: "Sense hidden malice and hear whispers of ancient entities.", notableCharacter: "Old Neil (brief)", characterSpoiler: "safe" },
      { seq: 8, name: "Listener", zhName: "倾听者", tier: "Low", power: "Directly eavesdrop on True Gods—often driving listeners mad.", notableCharacter: "Aurora Order", characterSpoiler: "safe" },
      { seq: 7, name: "Shadow Ascetic", zhName: "隐修士", tier: "Low", power: "Turn shadows into solid blades and hide inside darkness.", notableCharacter: "Mr. A", characterSpoiler: "safe" },
      { seq: 6, name: "Rose Bishop", zhName: "蔷薇主教", tier: "Mid", power: "Flesh Magic—reshape blood, organs, and survive decapitation.", notableCharacter: "Mr. A", characterSpoiler: "mid" },
      { seq: 5, name: "Shepherd", zhName: "牧羊人", tier: "Mid", power: "Graze 7 souls inside your body and wield all their Beyonder powers.", notableCharacter: "Mr. A / Lovia", characterSpoiler: "mid" },
      { seq: 4, name: "Black Knight", zhName: "黑骑士", tier: "Demigod", power: "Corrupting shadow domain and abyssal degenerate strikes.", notableCharacter: "Botis / Lovia", characterSpoiler: "mid" },
      { seq: 3, name: "Trinity Templar", zhName: "三首圣堂", tier: "Demigod", power: "Split into Spirit, Soul, and Flesh avatars acting independently.", notableCharacter: "Aurora Oracles", characterSpoiler: "full" },
      { seq: 2, name: "Profane Presbyter", zhName: "亵渎长老", tier: "Angel", power: "Invert divine authorities and twist sacred rituals.", notableCharacter: "True Creator Angels", characterSpoiler: "full" },
      { seq: 1, name: "Dark Angel", zhName: "暗天使", tier: "Angel", power: "Degeneration, Shadow, and Sacrifice on a planetary scale.", notableCharacter: "Sasrir", characterSpoiler: "full" },
      { seq: 0, name: "Hanged Man", zhName: "倒吊人", tier: "True God", power: "Bear all sins and graze all authorities.", notableCharacter: "True Creator", characterSpoiler: "safe" },
    ],
  },
  {
    id: "darkness",
    name: "Darkness",
    zhName: "黑暗途径",
    sefirahId: "eternal-darkness",
    color: "#8B7CE8",
    shortRole: "Concealment, slumber songs & erasing existence",
    archetype: "Mistress of Concealment",
    pillarIndex: 8,
    sequences: [
      { seq: 9, name: "Sleepless", zhName: "不眠者", tier: "Low", power: "Only need 2 hours of sleep; stronger and sharper after nightfall.", notableCharacter: "Dunn Smith", characterSpoiler: "safe" },
      { seq: 8, name: "Midnight Poet", zhName: "午夜诗人", tier: "Low", power: "Recite soothing or terrifying poems that lull targets to sleep.", notableCharacter: "Leonard Mitchell", characterSpoiler: "safe" },
      { seq: 7, name: "Nightmare", zhName: "梦魇", tier: "Low", power: "Drag enemies into shared nightmares and read subconscious secrets.", notableCharacter: "Dunn Smith", characterSpoiler: "safe" },
      { seq: 6, name: "Soul Assurer", zhName: "安魂师", tier: "Mid", power: "Calm rampaging spirits and fortify teammates against madness.", notableCharacter: "Leonard Mitchell", characterSpoiler: "mid" },
      { seq: 5, name: "Spirit Warlock", zhName: "灵巫", tier: "Mid", power: "Command spirits and weave shadow teleportation.", notableCharacter: "Leonard Mitchell", characterSpoiler: "mid" },
      { seq: 4, name: "Nightwatcher", zhName: "守夜人", tier: "Demigod", power: "Generate Concealment screens blocking divination and True Gods.", notableCharacter: "Crestet Cesimir", characterSpoiler: "mid" },
      { seq: 3, name: "Horror Bishop", zhName: "恐惧主教", tier: "Demigod", power: "Manifest absolute dread and summon horror manifestations.", notableCharacter: "Arianna", characterSpoiler: "full" },
      { seq: 2, name: "Servant of Concealment", zhName: "隐秘之仆", tier: "Angel", power: "Hide entire regions, secrets, and battles from reality itself.", notableCharacter: "Arianna", characterSpoiler: "full" },
      { seq: 1, name: "Knight of Misfortune", zhName: "厄运骑士", tier: "Angel", power: "Weave misfortune and eternal slumber across battlefields.", notableCharacter: "Amanises (ancient)", characterSpoiler: "full" },
      { seq: 0, name: "Darkness", zhName: "黑暗", tier: "True God", power: "Authority over Concealment, Rest, and Eternal Night.", notableCharacter: "Evernight Goddess", characterSpoiler: "safe" },
    ],
  },
  {
    id: "death",
    name: "Death",
    zhName: "死神途径",
    sefirahId: "eternal-darkness",
    color: "#99A2B8",
    shortRole: "Undead legions, spirit gates & pale finality",
    archetype: "Underworld Ferryman",
    pillarIndex: 9,
    sequences: [
      { seq: 9, name: "Corpse Collector", zhName: "收尸人", tier: "Low", power: "Speak with the dead and resist corpse poison.", notableCharacter: "Frye", characterSpoiler: "safe" },
      { seq: 8, name: "Gravedigger", zhName: "掘墓人", tier: "Low", power: "Detect undead and strike directly at spirit bodies.", notableCharacter: "Frye", characterSpoiler: "safe" },
      { seq: 7, name: "Spirit Medium", zhName: "通灵者", tier: "Low", power: "Channel ghosts for intel and tame undead servants.", notableCharacter: "Daly Simone", characterSpoiler: "safe" },
      { seq: 6, name: "Spirit Guide", zhName: "死灵导师", tier: "Mid", power: "Command high-tier wraiths and summon Underworld doors.", notableCharacter: "Daly Simone", characterSpoiler: "mid" },
      { seq: 5, name: "Gatekeeper", zhName: "看门人", tier: "Mid", power: "Hold a personal Underworld gate inside your ribcage.", notableCharacter: "Azik Eggers (weakened)", characterSpoiler: "safe" },
      { seq: 4, name: "Undying", zhName: "不死者", tier: "Demigod", power: "Resurrect every sixty years (losing memories unless anchored).", notableCharacter: "Azik Eggers", characterSpoiler: "mid" },
      { seq: 3, name: "Ferryman", zhName: "摆渡人", tier: "Demigod", power: "Navigate the River of Eternal Darkness and reap souls.", notableCharacter: "Haiter", characterSpoiler: "full" },
      { seq: 2, name: "Death Consul", zhName: "死亡执政官", tier: "Angel", power: "Enforce pale death decrees that kill concepts and summons.", notableCharacter: "Azik Eggers", characterSpoiler: "mid" },
      { seq: 1, name: "Pale Emperor", zhName: "苍白皇帝", tier: "Angel", power: "Command infinite undead empires and enslave souls.", notableCharacter: "Salinger (ancient)", characterSpoiler: "full" },
      { seq: 0, name: "Death", zhName: "死神", tier: "True God", power: "Authority over Endings and the Underworld.", notableCharacter: "Salinger", characterSpoiler: "mid" },
    ],
  },
  {
    id: "twilight-giant",
    name: "Twilight Giant",
    zhName: "黄昏巨人途径",
    sefirahId: "eternal-darkness",
    color: "#E39F71",
    shortRole: "Colossal melee might, twilight decay & unbreakable guard",
    archetype: "Titan Vanguard",
    pillarIndex: 10,
    sequences: [
      { seq: 9, name: "Warrior", zhName: "战士", tier: "Low", power: "Peak human strength, weapon mastery, and combat instinct.", notableCharacter: "Colin Iliad (past)", characterSpoiler: "safe" },
      { seq: 8, name: "Pugilist", zhName: "格斗家", tier: "Low", power: "Close-quarters supremacy and explosive reflexes.", notableCharacter: "Lovia's guard", characterSpoiler: "safe" },
      { seq: 7, name: "Weapon Master", zhName: "武器大师", tier: "Low", power: "Wield any weapon or Beyonder item with lethal precision.", notableCharacter: "Colin Iliad (past)", characterSpoiler: "safe" },
      { seq: 6, name: "Dawn Paladin", zhName: "黎明骑士", tier: "Mid", power: "Conjure Sword of Dawn and Dawn Armor.", notableCharacter: "Colin Iliad (past)", characterSpoiler: "mid" },
      { seq: 5, name: "Guardian", zhName: "守护者", tier: "Mid", power: "Create a Shield of Dawn blocking curses and heavy spells.", notableCharacter: "Little Sun's mentors", characterSpoiler: "mid" },
      { seq: 4, name: "Demon Hunter", zhName: "猎魔者", tier: "Demigod", power: "Mind-reading combat eye, demonic weakness tracking, twilight blades.", notableCharacter: "Colin Iliad", characterSpoiler: "mid" },
      { seq: 3, name: "Silver Knight", zhName: "银骑士", tier: "Demigod", power: "Mercury teleportation and blinding silver sword storms.", notableCharacter: "Colin Iliad (peak)", characterSpoiler: "full" },
      { seq: 2, name: "Glory", zhName: "荣耀者", tier: "Angel", power: "Project indestructible twilight cages and glorious shields.", notableCharacter: "Aurmir (ancient)", characterSpoiler: "full" },
      { seq: 1, name: "Hand of God", zhName: "神明之手", tier: "Angel", power: "Manifest titan palms that crush space and decay all matter.", notableCharacter: "Badheil (ancient)", characterSpoiler: "full" },
      { seq: 0, name: "Twilight Giant", zhName: "黄昏巨人", tier: "True God", power: "Authority over Twilight, Decay, and Guardian Might.", notableCharacter: "God of Combat", characterSpoiler: "safe" },
    ],
  },
  {
    id: "demoness",
    name: "Demoness",
    zhName: "魔女途径",
    sefirahId: "city-of-calamity",
    color: "#E48AB6",
    shortRole: "Black flames, frost, plague & fatal charm",
    archetype: "Calamity Enchantress",
    pillarIndex: 11,
    sequences: [
      { seq: 9, name: "Assassin", zhName: "刺客", tier: "Low", power: "Feather-light agility, lethal stealth, shadow ambushes.", notableCharacter: "Trissy", characterSpoiler: "safe" },
      { seq: 8, name: "Instigator", zhName: "教唆者", tier: "Low", power: "Whisper malice to ignite riots and betrayal.", notableCharacter: "Trissy", characterSpoiler: "safe" },
      { seq: 7, name: "Witch", zhName: "女巫", tier: "Low", power: "Black Flame, Frost, invisibility—and mandatory transformation to female.", actingTip: "Embrace allure and manipulation.", notableCharacter: "Trissy Cheek", characterSpoiler: "safe" },
      { seq: 6, name: "Pleasure", zhName: "欢愉", tier: "Mid", power: "Thread-like spider silk, irresistible charm, mirror substitution.", notableCharacter: "Demoness of Pleasure", characterSpoiler: "mid" },
      { seq: 5, name: "Affliction", zhName: "痛苦", tier: "Mid", power: "Spread invisible plagues and curse targets through mirrors.", notableCharacter: "Shermane", characterSpoiler: "mid" },
      { seq: 4, name: "Despair", zhName: "绝望", tier: "Demigod", power: "Trigger city-wide plagues and soul-crushing despair.", notableCharacter: "Panatiya", characterSpoiler: "mid" },
      { seq: 3, name: "Unaging", zhName: "不老", tier: "Demigod", power: "Eternal youth, mirror immortality, petrifying gaze.", notableCharacter: "Katarina Pelle", characterSpoiler: "full" },
      { seq: 2, name: "Catastrophe", zhName: "灾难", tier: "Angel", power: "Command snowstorms, volcanic eruptions, and pestilence.", notableCharacter: "Demoness Sect Angels", characterSpoiler: "full" },
      { seq: 1, name: "Apocalypse", zhName: "末日", tier: "Angel", power: "Mirror-world collapse and world-ending calamity.", notableCharacter: "Cheek (past)", characterSpoiler: "full" },
      { seq: 0, name: "Demoness", zhName: "原初魔女", tier: "True God", power: "Authority over Calamity, Plague, and Yin Reflection.", notableCharacter: "Primordial Demoness", characterSpoiler: "mid" },
    ],
  },
  {
    id: "red-priest",
    name: "Red Priest",
    zhName: "红祭司途径",
    sefirahId: "city-of-calamity",
    color: "#E86C65",
    shortRole: "War flames, army synergy & Iron-Blooded conquest",
    archetype: "War Marshal",
    pillarIndex: 12,
    sequences: [
      { seq: 9, name: "Hunter", zhName: "猎人", tier: "Low", power: "Enhanced senses, trap mastery, and wilderness tracking.", notableCharacter: "Anderson Hood", characterSpoiler: "mid" },
      { seq: 8, name: "Provoker", zhName: "挑衅者", tier: "Low", power: "Taunts that shatter enemy composure and force reckless mistakes.", actingTip: "Master the art of infuriating your prey.", notableCharacter: "Danitz", characterSpoiler: "mid" },
      { seq: 7, name: "Pyromaniac", zhName: "纵火家", tier: "Low", power: "Fireballs, flame cloaks, and explosive heat control.", notableCharacter: "Danitz", characterSpoiler: "mid" },
      { seq: 6, name: "Conspirer", zhName: "阴谋家", tier: "Mid", power: "Orchestrate multi-layered traps and white-hot flame spears.", notableCharacter: "Anderson Hood", characterSpoiler: "mid" },
      { seq: 5, name: "Reaper", zhName: "收割者", tier: "Mid", power: "Spot fatal weak points on any foe and execute mercilessly.", notableCharacter: "Anderson Hood", characterSpoiler: "mid" },
      { seq: 4, name: "Iron-blooded Knight", zhName: "铁血骑士", tier: "Demigod", power: "Link an army's strength and spirit into one unstoppable war machine.", notableCharacter: "Medici-Sauron-Einhorn", characterSpoiler: "mid" },
      { seq: 3, name: "War Bishop", zhName: "战争主教", tier: "Demigod", power: "Command battlefields through flame domains and tactical resonance.", notableCharacter: "Red Angel Medici", characterSpoiler: "full" },
      { seq: 2, name: "Weather Warlock", zhName: "天气术士", tier: "Angel", power: "Turn entire skies into blizzards, lightning, or firestorms.", notableCharacter: "Sauron/Einhorn Angels", characterSpoiler: "full" },
      { seq: 1, name: "Conqueror", zhName: "征服者", tier: "Angel", power: "Subjugate armies, laws, and flame into total conquest.", notableCharacter: "Alista Tudor (switched)", characterSpoiler: "full" },
      { seq: 0, name: "Red Priest", zhName: "红祭司", tier: "True God", power: "Authority over War, Destruction, and Collective Might.", notableCharacter: "Alista Tudor (ancient)", characterSpoiler: "full" },
    ],
  },
  {
    id: "hermit",
    name: "Hermit",
    zhName: "隐者途径",
    sefirahId: "knowledge-moor",
    color: "#B79AEF",
    shortRole: "Mystic fairy tales, starlight & hidden knowledge",
    archetype: "Esoteric Sage",
    pillarIndex: 13,
    sequences: [
      { seq: 9, name: "Mystery Pryer", zhName: "窥秘人", tier: "Low", power: "Read mystical traces—but 'Do as you wish, do no harm' or attract whispers.", actingTip: "Pry carefully; knowledge stares back.", notableCharacter: "Old Neil", characterSpoiler: "safe" },
      { seq: 8, name: "Melee Scholar", zhName: "格斗学者", tier: "Low", power: "Blend mystic rituals seamlessly with martial strikes.", notableCharacter: "Cattleya (past)", characterSpoiler: "safe" },
      { seq: 7, name: "Warlock", zhName: "巫师", tier: "Low", power: "Cast classic elemental, curse, and astral spells.", notableCharacter: "Cattleya (past)", characterSpoiler: "safe" },
      { seq: 6, name: "Scrolls Professor", zhName: "卷轴教授", tier: "Mid", power: "Inscribe instant spell scrolls and preserve arcane lore.", notableCharacter: "Cattleya", characterSpoiler: "mid" },
      { seq: 5, name: "Constellations Master", zhName: "星象师", tier: "Mid", power: "Turn into pure starlight and summon stellar beams.", notableCharacter: "Cattleya", characterSpoiler: "mid" },
      { seq: 4, name: "Mysticologist", zhName: "神秘学家", tier: "Demigod", power: "Turn fairy tales and myths (Snow White, Little Match Girl) into lethal magic.", notableCharacter: "Bernadette Gustav", characterSpoiler: "mid" },
      { seq: 3, name: "Clairvoyant", zhName: "预言大师", tier: "Demigod", power: "Information-based foresight across timelines.", notableCharacter: "Bernadette Gustav", characterSpoiler: "full" },
      { seq: 2, name: "Sage", zhName: "贤者", tier: "Angel", power: "Transform into living information and command esoteric rules.", notableCharacter: "Hidden Sage (entity)", characterSpoiler: "full" },
      { seq: 1, name: "Knowledge Emperor", zhName: "知识皇帝", tier: "Angel", power: "Inject overwhelming mystical information to shatter enemies.", notableCharacter: "Moses Ascetic Order", characterSpoiler: "full" },
      { seq: 0, name: "Hermit", zhName: "隐者", tier: "True God", power: "Authority over Hidden Knowledge and Mystic Laws.", notableCharacter: "Vacant / Hidden Sage", characterSpoiler: "full" },
    ],
  },
  {
    id: "paragon",
    name: "Paragon",
    zhName: "完美者途径",
    sefirahId: "knowledge-moor",
    color: "#DFBA89",
    shortRole: "Steampunk machinery, alchemy & Sealed Artifacts",
    archetype: "Divine Artificer",
    pillarIndex: 14,
    sequences: [
      { seq: 9, name: "Savant", zhName: "通识者", tier: "Low", power: "Master mechanics, chemistry, and engineering overnight.", notableCharacter: "Roselle Gustav (initial)", characterSpoiler: "safe" },
      { seq: 8, name: "Archaeologist", zhName: "考古学家", tier: "Low", power: "Read ancient ruins, traps, and forgotten histories.", notableCharacter: "Roselle Gustav", characterSpoiler: "safe" },
      { seq: 7, name: "Appraiser", zhName: "鉴定师", tier: "Low", power: "Identify Sealed Artifacts' powers and negative side effects.", notableCharacter: "Church of Steam", characterSpoiler: "safe" },
      { seq: 6, name: "Artisan", zhName: "工匠", tier: "Mid", power: "Forge mystical firearms, steam armor, and Beyonder charms.", notableCharacter: "Cielf / Stiano's craft", characterSpoiler: "mid" },
      { seq: 5, name: "Astronomer", zhName: "星象学家", tier: "Mid", power: "Draw down cosmic forces into mechanical formations.", notableCharacter: "Roselle (past)", characterSpoiler: "mid" },
      { seq: 4, name: "Alchemist", zhName: "炼金术士", tier: "Demigod", power: "Transmute life, metal, and create artificial golems.", notableCharacter: "Craft Elders", characterSpoiler: "full" },
      { seq: 3, name: "Arcane Scholar", zhName: "奥秘学者", tier: "Demigod", power: "Decode physical laws of the world into arcane blueprints.", notableCharacter: "Church of Steam", characterSpoiler: "full" },
      { seq: 2, name: "Knowledge Magister", zhName: "知识导师", tier: "Angel", power: "Bend matter and energy through supreme scientific alchemy.", notableCharacter: "Stiano (past)", characterSpoiler: "full" },
      { seq: 1, name: "Illuminator", zhName: "启蒙者", tier: "Angel", power: "Spark industrial & cosmic revolutions; refine artifacts without flaws.", notableCharacter: "Stiano (past)", characterSpoiler: "full" },
      { seq: 0, name: "Paragon", zhName: "完美者", tier: "True God", power: "Authority over Civilization, Craft, and Alchemy.", notableCharacter: "God of Steam & Machinery", characterSpoiler: "safe" },
    ],
  },
  {
    id: "wheel-of-fortune",
    name: "Wheel of Fortune",
    zhName: "命运之轮途径",
    sefirahId: "key-of-light",
    color: "#EED68C",
    shortRole: "Probability manipulation, sheer luck & timeline resets",
    archetype: "Child of Fate",
    pillarIndex: 15,
    sequences: [
      { seq: 9, name: "Monster", zhName: "怪物", tier: "Low", power: "Terrifying intuition that hears things best left unheard.", notableCharacter: "Ademisaul", characterSpoiler: "safe" },
      { seq: 8, name: "Robot", zhName: "机器", tier: "Low", power: "Razor-sharp calculation, total emotional stillness, gun mastery.", notableCharacter: "Enzo", characterSpoiler: "mid" },
      { seq: 7, name: "Lucky One", zhName: "幸运儿", tier: "Low", power: "Absurd good luck—bullets jam, allies stumble onto treasures.", notableCharacter: "Will Auceptin", characterSpoiler: "safe" },
      { seq: 6, name: "Calamity Priest", zhName: "灾祸教士", tier: "Mid", power: "Trigger freak accidents—lightning strikes, falling chandeliers.", notableCharacter: "Life School of Thought", characterSpoiler: "mid" },
      { seq: 5, name: "Winner", zhName: "赢家", tier: "Mid", power: "Bank luck over days to force improbable victories.", notableCharacter: "Enzo", characterSpoiler: "mid" },
      { seq: 4, name: "Misfortune Mage", zhName: "厄运法师", tier: "Demigod", power: "Bankrupt an enemy's luck and rain lethal bad odds.", notableCharacter: "Life School Elders", characterSpoiler: "full" },
      { seq: 3, name: "Chaoswalker", zhName: "混乱行者", tier: "Demigod", power: "Turn combat into unpredictable chaos favoring only the caster.", notableCharacter: "Ouroboros' rivals", characterSpoiler: "full" },
      { seq: 2, name: "Soothsayer", zhName: "先知", tier: "Angel", power: "Read the River of Fate and pre-emptively dodge destiny.", notableCharacter: "Will Auceptin (regressed)", characterSpoiler: "mid" },
      { seq: 1, name: "Snake of Mercury", zhName: "水银之蛇", tier: "Angel", power: "Reboot time and loop events until you win.", notableCharacter: "Will Auceptin / Ouroboros", characterSpoiler: "mid" },
      { seq: 0, name: "Wheel of Fortune", zhName: "命运之轮", tier: "True God", power: "Authority over Luck, Probability, and Cyclical Fate.", notableCharacter: "Vacant (Contested)", characterSpoiler: "full" },
    ],
  },
  {
    id: "mother",
    name: "Mother",
    zhName: "母亲途径",
    sefirahId: "brood-hive",
    color: "#80C88F",
    shortRole: "Botany, cross-breeding & boundless life creation",
    archetype: "Sovereign of Life",
    pillarIndex: 16,
    sequences: [
      { seq: 9, name: "Planter", zhName: "耕种者", tier: "Low", power: "Sense soil health, grow crops rapidly, immense vitality.", notableCharacter: "Frank Lee", characterSpoiler: "mid" },
      { seq: 8, name: "Doctor", zhName: "医生", tier: "Low", power: "Master surgery, trauma healing, and herbal remedies.", notableCharacter: "Frank Lee", characterSpoiler: "mid" },
      { seq: 7, name: "Harvest Priest", zhName: "丰收祭司", tier: "Low", power: "Bless fields, control vines, and command weather showers.", notableCharacter: "Frank Lee", characterSpoiler: "mid" },
      { seq: 6, name: "Biologist", zhName: "生物学家", tier: "Mid", power: "Cross-breed monsters and splice terrifying lifeforms.", notableCharacter: "Frank Lee (infamous)", characterSpoiler: "mid" },
      { seq: 5, name: "Druid", zhName: "德鲁伊", tier: "Mid", power: "Command all plants and beasts; shift into monstrous avatars.", notableCharacter: "Frank Lee", characterSpoiler: "mid" },
      { seq: 4, name: "Classical Alchemist", zhName: "古代炼金师", tier: "Demigod", power: "Transform lifeless matter into living organisms.", notableCharacter: "Church of Earth Mother", characterSpoiler: "full" },
      { seq: 3, name: "Pallbearer", zhName: "黑夜守灵人", tier: "Demigod", power: "Bridge life and decay to regenerate endlessly.", notableCharacter: "Earth Mother Angels", characterSpoiler: "full" },
      { seq: 2, name: "Desolate Matriarch", zhName: "荒芜主母", tier: "Angel", power: "Turn deserts into lush jungles—or drain all life instantly.", notableCharacter: "Lilith (ancient)", characterSpoiler: "full" },
      { seq: 1, name: "Naturewalker", zhName: "自然行者", tier: "Angel", power: "Become nature itself across entire continents.", notableCharacter: "Earth Mother", characterSpoiler: "full" },
      { seq: 0, name: "Mother", zhName: "母亲", tier: "True God", power: "Authority over Fertility, Mutation, and Life.", notableCharacter: "Earth Mother (Lilith)", characterSpoiler: "full" },
    ],
  },
  {
    id: "moon",
    name: "Moon",
    zhName: "月亮途径",
    sefirahId: "brood-hive",
    color: "#D9757D",
    shortRole: "Alchemy potions, crimson moon & vampire longevity",
    archetype: "Crimson Alchemist",
    pillarIndex: 17,
    sequences: [
      { seq: 9, name: "Apothecary", zhName: "药师", tier: "Low", power: "Brew miraculous medicinal elixirs and discern toxins.", notableCharacter: "Emlyn White", characterSpoiler: "safe" },
      { seq: 8, name: "Beast Tamer", zhName: "驯兽师", tier: "Low", power: "Command beasts and communicate with magical creatures.", notableCharacter: "Emlyn White", characterSpoiler: "safe" },
      { seq: 7, name: "Vampire", zhName: "吸血鬼", tier: "Low", power: "Crimson wings, darkness spells, 300-year lifespan (Sanguine).", notableCharacter: "Emlyn White", characterSpoiler: "safe" },
      { seq: 6, name: "Potions Professor", zhName: "魔药教授", tier: "Mid", power: "Craft combat potions that mimic high-rank magic.", notableCharacter: "Emlyn White", characterSpoiler: "mid" },
      { seq: 5, name: "Scarlet Scholar", zhName: "深红学者", tier: "Mid", power: "Moonlight transformation, blood teleportation, crimson blades.", notableCharacter: "Emlyn White", characterSpoiler: "mid" },
      { seq: 4, name: "Shaman King", zhName: "巫王", tier: "Demigod", power: "Moonlight resurrection and terrifying crimson curses.", notableCharacter: "Sanguine Dukes", characterSpoiler: "full" },
      { seq: 3, name: "High Summoner", zhName: "召唤大师", tier: "Demigod", power: "Pull terrifying Spirit World and astral creatures into battle.", notableCharacter: "Sanguine Marquises", characterSpoiler: "full" },
      { seq: 2, name: "Life-Giver", zhName: "创生者", tier: "Angel", power: "Breathe soul and life into illusions and potions.", notableCharacter: "Lilith (past)", characterSpoiler: "full" },
      { seq: 1, name: "Beauty Goddess", zhName: "美神", tier: "Angel", power: "Beguile gods and bend crimson moonlight across worlds.", notableCharacter: "Lilith (past)", characterSpoiler: "full" },
      { seq: 0, name: "Moon", zhName: "月亮", tier: "True God", power: "Authority over the Crimson Moon and Sanguine Blood.", notableCharacter: "Lilith / Primordial Moon", characterSpoiler: "full" },
    ],
  },
  {
    id: "abyss",
    name: "Abyss",
    zhName: "深渊途径",
    sefirahId: "tenebrous-world",
    color: "#B45E5E",
    shortRole: "Demonic transformation, danger premonition & desire corruption",
    archetype: "Abyssal Fiend",
    pillarIndex: 18,
    sequences: [
      { seq: 9, name: "Criminal", zhName: "罪犯", tier: "Low", power: "Heightened killer instincts, cold ruthlessness, firearm proficiency.", notableCharacter: "Devil Dog", characterSpoiler: "safe" },
      { seq: 8, name: "Unwinged Angel", zhName: "冷血者", tier: "Low", power: "Total loss of conscience, immunity to fear, brutal strength.", notableCharacter: "Jason Beria", characterSpoiler: "safe" },
      { seq: 7, name: "Serial Killer", zhName: "连环杀手", tier: "Low", power: "Master cursed rituals and lethal murder setups.", notableCharacter: "Jason Beria", characterSpoiler: "safe" },
      { seq: 6, name: "Devil", zhName: "恶魔", tier: "Mid", power: "Sense anyone thinking of harming you; sulfur flames and demonic form.", notableCharacter: "Beria Family", characterSpoiler: "mid" },
      { seq: 5, name: "Desire Apostle", zhName: "欲望使徒", tier: "Mid", power: "Inflame target's hidden sins until they self-destruct.", notableCharacter: "Blood Sanctify Sect", characterSpoiler: "mid" },
      { seq: 4, name: "Demon", zhName: "魔鬼", tier: "Demigod", power: "Curse targets from thousands of miles away via spoken names.", notableCharacter: "Abyssal Patriarchs", characterSpoiler: "full" },
      { seq: 3, name: "Blatherer", zhName: "呓语者", tier: "Demigod", power: "Speak corrupting abyssal tongues that drive armies insane.", notableCharacter: "Abyssal Elders", characterSpoiler: "full" },
      { seq: 2, name: "Bloody Archduke", zhName: "血腥大公", tier: "Angel", power: "Command blood seas and eternal demonic legions.", notableCharacter: "Farbauti (ancient)", characterSpoiler: "full" },
      { seq: 1, name: "Filthy Monarch", zhName: "污秽君主", tier: "Angel", power: "Corrupt purity and laws across entire star systems.", notableCharacter: "Dark Side of the Universe", characterSpoiler: "full" },
      { seq: 0, name: "Abyss", zhName: "深渊", tier: "True God", power: "Authority over Corruption, Evil, and Pure Malice.", notableCharacter: "Dark Side of the Universe", characterSpoiler: "full" },
    ],
  },
  {
    id: "chained",
    name: "Chained",
    zhName: "被缚者途径",
    sefirahId: "tenebrous-world",
    color: "#9A82AE",
    shortRole: "Werewolves, wraiths, curses & self-restraint",
    archetype: "Cursed Ascetic",
    pillarIndex: 19,
    sequences: [
      { seq: 9, name: "Prisoner", zhName: "囚犯", tier: "Low", power: "Escape mastery, enhanced strength, heightened body control.", notableCharacter: "Maric", characterSpoiler: "safe" },
      { seq: 8, name: "Lunatic", zhName: "疯子", tier: "Low", power: "Sacrifice sanity for explosive speed and berserk fury.", notableCharacter: "Rose School", characterSpoiler: "safe" },
      { seq: 7, name: "Werewolf", zhName: "狼人", tier: "Low", power: "Lycanthrope claws, insane regeneration, darkness affinity.", notableCharacter: "Sharron (ally)", characterSpoiler: "safe" },
      { seq: 6, name: "Zombie", zhName: "活尸", tier: "Mid", power: "Frost-hardened skin, corpse poison, death-like endurance.", notableCharacter: "Maric", characterSpoiler: "safe" },
      { seq: 5, name: "Wraith", zhName: "怨魂", tier: "Mid", power: "Incorporeal mirror-blinking, possession, and haunting wails.", notableCharacter: "Miss Sharron", characterSpoiler: "safe" },
      { seq: 4, name: "Puppet", zhName: "木偶", tier: "Demigod", power: "Curse straw dolls and swap damage onto bound enemies.", notableCharacter: "Sharron (late)", characterSpoiler: "mid" },
      { seq: 3, name: "Disciple of Silence", zhName: "沉默门徒", tier: "Demigod", power: "Silence spaces, seal speech, and intensify curses.", notableCharacter: "Reinette Tinekerr (ally)", characterSpoiler: "full" },
      { seq: 2, name: "Ancient Bane", zhName: "古代邪物", tier: "Angel", power: "Embody ancient calamities and bind souls in spectral chains.", notableCharacter: "Reinette Tinekerr", characterSpoiler: "mid" },
      { seq: 1, name: "Abomination", zhName: "憎恶", tier: "Angel", power: "Wield absolute cursing authority and endless undying forms.", notableCharacter: "Suah", characterSpoiler: "full" },
      { seq: 0, name: "Chained", zhName: "被缚之神", tier: "True God", power: "Authority over Curses, Restraint, and Mutants.", notableCharacter: "Chained God", characterSpoiler: "mid" },
    ],
  },
  {
    id: "black-emperor",
    name: "Black Emperor",
    zhName: "黑皇帝途径",
    sefirahId: "nation-of-disorder",
    color: "#697196",
    shortRole: "Distorting laws, bribing reality & resurrecting via mausoleums",
    archetype: "Sovereign of Distortion",
    pillarIndex: 20,
    sequences: [
      { seq: 9, name: "Lawyer", zhName: "律师", tier: "Low", power: "Spot logical gaps in speech, contracts, and opponent moves.", notableCharacter: "Roselle (late switch)", characterSpoiler: "mid" },
      { seq: 8, name: "Barbarian", zhName: "野蛮人", tier: "Low", power: "Shatter rules of combat with brute force ignoring defenses.", notableCharacter: "Loen Aristocrats", characterSpoiler: "safe" },
      { seq: 7, name: "Briber", zhName: "贿赂者", tier: "Low", power: "Bribe enemies—weaken their will or redirect incoming spells.", notableCharacter: "Nast Solomon", characterSpoiler: "mid" },
      { seq: 6, name: "Baron of Corruption", zhName: "腐化男爵", tier: "Mid", power: "Distort attack trajectories and magnify human greed.", notableCharacter: "Qonas Kilgor", characterSpoiler: "mid" },
      { seq: 5, name: "Mentor of Disorder", zhName: "混乱导师", tier: "Mid", power: "Twist distances, gravity, and order inside a chaotic domain.", notableCharacter: "Qonas Kilgor", characterSpoiler: "mid" },
      { seq: 4, name: "Earl of the Fallen", zhName: "堕落伯爵", tier: "Demigod", power: "Exploit loopholes in divine decrees and explode enemy flaws.", notableCharacter: "Hela / Royals", characterSpoiler: "full" },
      { seq: 3, name: "Frenzied Mage", zhName: "狂乱法师", tier: "Demigod", power: "Distort space and turn orderly magic into chaotic backlash.", notableCharacter: "Solomon Nobles", characterSpoiler: "full" },
      { seq: 2, name: "Duke of Entropy", zhName: "熵之公爵", tier: "Angel", power: "Accelerate collapse of order and magnify systemic flaws.", notableCharacter: "Nast Solomon (late)", characterSpoiler: "full" },
      { seq: 1, name: "Prince of Abolition", zhName: "弑序亲王", tier: "Angel", power: "Nullify laws of nature and revive from linked anchors.", notableCharacter: "Solomon (ancient)", characterSpoiler: "full" },
      { seq: 0, name: "Black Emperor", zhName: "黑皇帝", tier: "True God", power: "Cannot truly die as long as 9 secret Mausoleums remain.", notableCharacter: "Emperor Roselle", characterSpoiler: "full" },
    ],
  },
  {
    id: "justiciar",
    name: "Justiciar",
    zhName: "审判者途径",
    sefirahId: "nation-of-disorder",
    color: "#E3CA8B",
    shortRole: "Prohibiting abilities, enforcing law & absolute verdicts",
    archetype: "Cosmic Arbiter",
    pillarIndex: 21,
    sequences: [
      { seq: 9, name: "Arbiter", zhName: "治安官", tier: "Low", power: "Commanding authority that calms crowds and sharpens combat focus.", notableCharacter: "Xio Derecha", characterSpoiler: "safe" },
      { seq: 8, name: "Sheriff", zhName: "治安官/执法者", tier: "Low", power: "Tracking intuition, melee mastery, and enhanced authority.", notableCharacter: "Xio Derecha", characterSpoiler: "safe" },
      { seq: 7, name: "Interrogator", zhName: "审讯者", tier: "Low", power: "Psychic whip lashes and truth-compelling interrogation.", notableCharacter: "Xio Derecha", characterSpoiler: "safe" },
      { seq: 6, name: "Judge", zhName: "法官", tier: "Mid", power: "Declare prohibitions ('Teleportation is forbidden here!').", notableCharacter: "Xio Derecha", characterSpoiler: "mid" },
      { seq: 5, name: "Disciplinary Paladin", zhName: "惩戒骑士", tier: "Mid", power: "Punish lawbreakers with blinding blades of verdict.", notableCharacter: "Xio Derecha", characterSpoiler: "mid" },
      { seq: 4, name: "Imperative Mage", zhName: "律令法师", tier: "Demigod", power: "Impose lethal territory laws ('Death to trespassers').", notableCharacter: "Augustus Family", characterSpoiler: "full" },
      { seq: 3, name: "Chaos Hunter", zhName: "混乱猎手", tier: "Demigod", power: "Strip distortions and cleanse corrupted domains.", notableCharacter: "Trunsoest Nobles", characterSpoiler: "full" },
      { seq: 2, name: "Balancer", zhName: "平衡者", tier: "Angel", power: "Equalize power discrepancies and enforce cosmic equilibrium.", notableCharacter: "Castiya / Augustus", characterSpoiler: "full" },
      { seq: 1, name: "Hand of Order", zhName: "秩序之手", tier: "Angel", power: "Rewrite regional reality into strict inviolable statutes.", notableCharacter: "Trunsoest (ancient)", characterSpoiler: "full" },
      { seq: 0, name: "Justiciar", zhName: "审判者", tier: "True God", power: "Authority over Law, Prohibition, and Cosmic Order.", notableCharacter: "Night Emperor Trunsoest", characterSpoiler: "full" },
    ],
  },
];

export const SEFIROT: Sefirah[] = [
  {
    id: "sefirah-castle",
    name: "Sefirah Castle",
    zhName: "源堡",
    domain: "Space-Time, Fate & Mysteries",
    greatOldOne: "Lord of the Mysteries",
    pillarStatus: "Pillar of the Universe (1 of 3)",
    pathwayIds: ["fool", "error", "door"],
    color: "#E8C476",
    description:
      "A majestic palace hovering above the infinite Grey Fog—the origin of Klein Moretti's Tarot Club and one of the three supreme Pillars holding the cosmos together.",
    analogy: "Lord of the Mysteries ≈ Dean of the Space-Time College",
    spoilerLevel: "mid",
  },
  {
    id: "chaos-sea",
    name: "Chaos Sea",
    zhName: "混沌海",
    domain: "Omniscience, Omnipotence & Creation",
    greatOldOne: "God Almighty",
    pillarStatus: "Pillar of the Universe (2 of 3)",
    pathwayIds: ["visionary", "sun", "tyrant", "white-tower", "hanged-man"],
    color: "#F9D07E",
    description:
      "A boundless primordial ocean beneath Chernobyl housing all possibilities, shadows, light, storms, and wisdom—once wielded by the Ancient Sun God.",
    analogy: "God Almighty ≈ Dean of the 5-Major Humanities & Creation College",
    spoilerLevel: "full",
  },
  {
    id: "brood-hive",
    name: "Brood Hive",
    zhName: "母巢",
    domain: "Life, Fertility & Crimson Moonlight",
    greatOldOne: "Goddess of Origin",
    pillarStatus: "Half-Pillar (Fragmented)",
    pathwayIds: ["mother", "moon"],
    color: "#E46E78",
    description:
      "A pulsating crimson sphere tangled with tendrils of primordial creation—half torn away from the Mother Goddess of Depravity during the cosmic Cataclysm.",
    analogy: "Goddess of Origin ≈ Dean of the Bio-Alchemy & Life College",
    spoilerLevel: "full",
  },
  {
    id: "eternal-darkness",
    name: "River of Eternal Darkness",
    zhName: "永暗之河",
    domain: "Slumber, Death & Finality",
    greatOldOne: "Eternal Darkness",
    pillarStatus: "Sovereign of Singularities",
    pathwayIds: ["darkness", "death", "twilight-giant"],
    color: "#9B86F2",
    description:
      "A ghostly pale-purple river carrying every soul toward absolute rest, concealment, and the twilight of all things.",
    analogy: "Eternal Darkness ≈ Dean of the Endings & Twilight College",
    spoilerLevel: "full",
  },
  {
    id: "city-of-calamity",
    name: "City of Calamity",
    zhName: "灾祸之城",
    domain: "War, Plague & Catastrophe",
    greatOldOne: "Calamity of Destruction",
    pillarStatus: "Twin-Pathway Sefirah",
    pathwayIds: ["demoness", "red-priest"],
    color: "#E86C65",
    description:
      "An ember-lit metropolis floating in crimson ash, uniting feminine Yin catastrophe (Demoness) and masculine Yang warfare (Red Priest).",
    analogy: "Calamity of Destruction ≈ Dean of the Yin-Yang Warfare College",
    spoilerLevel: "full",
  },
  {
    id: "knowledge-moor",
    name: "Knowledge Moor",
    zhName: "知识荒野",
    domain: "Arcane Lore & Civilization Craft",
    greatOldOne: "Demon of Knowledge",
    pillarStatus: "Twin-Pathway Sefirah",
    pathwayIds: ["hermit", "paragon"],
    color: "#7BAEEB",
    description:
      "An infinite wilderness of living starlight runes and alchemical blueprints bridging hidden mysticism and steampunk science.",
    analogy: "Demon of Knowledge ≈ Dean of the Science & Arcane R&D College",
    spoilerLevel: "full",
  },
  {
    id: "key-of-light",
    name: "Key of Light",
    zhName: "光之钥",
    domain: "Destiny, Luck & Endless Loops",
    greatOldOne: "Key of Light",
    pillarStatus: "Single-Pathway Great Old One",
    pathwayIds: ["wheel-of-fortune"],
    color: "#F3D98B",
    description:
      "A radiant celestial key governing probability itself—rare in having only one pathway, yet matching multi-pathway entities in cosmic weight.",
    analogy: "Key of Light ≈ An Independent Elite Honors College",
    spoilerLevel: "full",
  },
  {
    id: "tenebrous-world",
    name: "Tenebrous World",
    zhName: "暗影世界",
    domain: "Abyssal Corruption & Cursed Restraint",
    greatOldOne: "Father of Devils",
    pillarStatus: "Twin-Pathway Sefirah",
    pathwayIds: ["abyss", "chained"],
    color: "#9A6BB0",
    description:
      "An eclipse-black void feeding on unchecked malice and spiritual shackles—sealed deep beneath the Abyss.",
    analogy: "Father of Devils ≈ Dean of the Curses & Malice College",
    spoilerLevel: "full",
  },
  {
    id: "nation-of-disorder",
    name: "Nation of Disorder",
    zhName: "失序之国",
    domain: "Law, Prohibition & Distortion",
    greatOldOne: "The Anarchy",
    pillarStatus: "Twin-Pathway Sefirah",
    pathwayIds: ["black-emperor", "justiciar"],
    color: "#C2A670",
    description:
      "A fractured realm where rigid cosmic law (Justiciar) and rule-bending loopholes (Black Emperor) balance in eternal tension.",
    analogy: "The Anarchy ≈ Dean of the Law & Loopholes College",
    spoilerLevel: "full",
  },
];

export const EPOCHS: EpochData[] = [
  {
    id: "epoch-1",
    number: "FIRST EPOCH",
    name: "Chaos Epoch",
    zhName: "第一纪 · 混沌纪元",
    eraIconType: "chaos",
    officialScripture: "Creation Myth: The Creator shaped the cosmos from nothing.",
    buriedTruth:
      "This was NOT a fantasy dawn—it was 21st-century Earth! The 'Oldest One' awakened beneath Chernobyl, shattering modern civilization, tearing the world apart, and mutating humanity into ancient races.",
    keyEvent: "The Cataclysm of Modern Earth & Awakening of the Oldest One",
    spoilerLevel: "full",
  },
  {
    id: "epoch-2",
    number: "SECOND EPOCH",
    name: "Dark Epoch",
    zhName: "第二纪 · 黑暗纪元",
    eraIconType: "monsters",
    officialScripture: "Holy Scripture: The golden age of Dragons, Giants, and Elves.",
    buriedTruth:
      "Humanity lived as trembling livestock and slaves beneath eight mad Ancient Gods—until a mysterious researcher named 'Ancient Sun God' walked out of Chernobyl's Chaos Sea and freed mankind.",
    keyEvent: "Rise of the Eight Ancient Gods & Arrival of the Ancient Sun God",
    spoilerLevel: "mid",
  },
  {
    id: "epoch-3",
    number: "THIRD EPOCH",
    name: "Cataclysm Epoch",
    zhName: "第三纪 · 灾变纪元",
    eraIconType: "cataclysm",
    officialScripture: "Holy Scripture: The Seven Orthodox Gods defeated evil and blessed humanity.",
    buriedTruth:
      "Three of the Ancient Sun God's own loyal Angels—Leodero (Storms), Aucuses (Sun), and Herabergen (Wisdom)—betrayed and devoured Him at the Feast of Betrayal to seize Sequence 0 thrones.",
    keyEvent: "The Feast of Betrayal & Birth of the Orthodox Churches",
    spoilerLevel: "full",
  },
  {
    id: "epoch-4",
    number: "FOURTH EPOCH",
    name: "Epoch of the Gods",
    zhName: "第四纪 · 众神纪元",
    eraIconType: "emperors",
    officialScripture: "Holy Scripture: Mortal empires rose under divine guidance.",
    buriedTruth:
      "The War of the Four Emperors tore the Northern Continent apart. Blood Emperor Alista Tudor, Black Emperor Solomon, and Night Emperor Trunsoest clashed until True Gods were forced to leave the physical world.",
    keyEvent: "War of the Four Emperors & Rise of the Astral Barrier",
    spoilerLevel: "mid",
  },
  {
    id: "epoch-5",
    number: "FIFTH EPOCH",
    name: "Iron Age",
    zhName: "第五纪 · 黑铁纪元",
    eraIconType: "iron",
    officialScripture: "Modern Era: Steam engines, gaslamps, and peaceful progress.",
    buriedTruth:
      "The Astral Barrier protecting Earth from Outer Deities is cracking year by year. Klein Moretti transmigrates into Backlund right as the final countdown toward the Apocalypse begins.",
    keyEvent: "1349 Iron Age · Klein Moretti's Awakening & Countdown to 1368",
    spoilerLevel: "safe",
  },
];

export const ORTHODOX_DEITIES: OrthodoxDeity[] = [
  { name: "Evernight Goddess", zhName: "黑夜女神", pathway: "Darkness", betrayedASG: false, note: "Fellow transmigrator & crucial secret ally" },
  { name: "Lord of Storms", zhName: "风暴之主", pathway: "Tyrant", betrayedASG: true, note: "Former King of Angels Leodero — Feast of Betrayal" },
  { name: "Eternal Blazing Sun", zhName: "永恒烈阳", pathway: "Sun", betrayedASG: true, note: "Former King of Angels Aucuses — Feast of Betrayal" },
  { name: "God of Knowledge & Wisdom", zhName: "知识与智慧之神", pathway: "White Tower", betrayedASG: true, note: "Former King of Angels Herabergen — Feast of Betrayal" },
  { name: "Earth Mother", zhName: "大地母神", pathway: "Mother", betrayedASG: false, note: "Ancient Sanguine Ancestor Lilith in disguise" },
  { name: "God of Combat", zhName: "战神", pathway: "Twilight Giant", betrayedASG: false, note: "Son of the Giant King Aurmir" },
  { name: "God of Steam & Machinery", zhName: "蒸汽与机械之神", pathway: "Paragon", betrayedASG: false, note: "Patron of the Industrial Revolution" },
];

export const TAROT_CLUB: TarotSeat[] = [
  {
    id: "fool-seat",
    codename: "The Fool",
    zhCodename: "愚者",
    seatPosition: "head",
    pathway: "Fool Pathway",
    publicPersona: "An ancient, unfathomable Deity slumbering above the Grey Fog.",
    quote: "We are guardians, but also a bunch of miserable wretches constantly fighting against threats and madness.",
    hiddenIdentity: "Klein Moretti (Zhou Mingrui), a broke Chinese history enthusiast lampooning in his head while pretending to be an eldritch god.",
    identitySpoiler: "safe",
    faction: "Founder of the Tarot Club",
    cnNickname: "Fake-It-Till-You-Make-It Sovereign",
  },
  {
    id: "justice",
    codename: "Justice",
    zhCodename: "正义",
    seatPosition: "left-1",
    pathway: "Visionary (Spectator)",
    publicPersona: "Polite, radiant Backlund noblewoman learning the occult.",
    quote: "Good afternoon, Mr. Fool~",
    hiddenIdentity: "Audrey Hall, 'Gem of Backlund', who grows from sheltered heiress into a compassionate demigod guardian.",
    identitySpoiler: "safe",
    faction: "Loen Aristocracy",
    cnNickname: "The Club's Financier & Best Girl",
  },
  {
    id: "hanged-man",
    codename: "The Hanged Man",
    zhCodename: "倒吊人",
    seatPosition: "right-1",
    pathway: "Tyrant (Sailor)",
    publicPersona: "Seasoned pirate-hunter & Church captain always over-analyzing Mr. Fool.",
    quote: "As expected of Mr. Fool—every move spans ten thousand years.",
    hiddenIdentity: "Alger Wilson, Captain of the Blue Avenger, chief hype-man who constantly invents 4D chess lore for Klein's casual remarks.",
    identitySpoiler: "safe",
    faction: "Church of Storms (Secret Rebel)",
    cnNickname: "No.1 Brain-Rot Hype Man",
  },
  {
    id: "sun",
    codename: "The Sun",
    zhCodename: "太阳",
    seatPosition: "left-2",
    pathway: "Sun (Bard)",
    publicPersona: "Honest, towering boy speaking from a sunless, monster-haunted wasteland.",
    quote: "May Mr. Fool bless the City of Silver.",
    hiddenIdentity: "Derrick Berg, who endures horrific trials in the Forsaken Land of the Gods to lead his doomed city back into sunlight.",
    identitySpoiler: "safe",
    faction: "City of Silver",
    cnNickname: "Little Sun (Everyone's Protected Kid)",
  },
  {
    id: "magician",
    codename: "The Magician",
    zhCodename: "魔术师",
    seatPosition: "right-2",
    pathway: "Door (Apprentice)",
    publicPersona: "Sleep-deprived novelist terrified of monthly full-moon ravings.",
    quote: "Can I postpone my assignment until next Monday, Mr. World?",
    hiddenIdentity: "Fors Wall, best-selling romance writer dragged into cosmic horrors just because she wanted to procrastinate peacefully.",
    identitySpoiler: "safe",
    faction: "Abraham Family Ally",
    cnNickname: "The Patron Saint of Procrastinators",
  },
  {
    id: "world",
    codename: "The World",
    zhCodename: "世界",
    seatPosition: "left-3",
    pathway: "Fool (Marionette)",
    publicPersona: "Cold, ruthless assassin Gehrman Sparrow executing Mr. Fool's errands.",
    quote: "I am merely Mr. Fool's blessed.",
    hiddenIdentity: "Klein Moretti's own alternate account (sockpuppet) so he can trade, intimidate, and brag without breaking character.",
    identitySpoiler: "mid",
    faction: "Mr. Fool's Blessed",
    cnNickname: "Klein's Left-Hand Sockpuppet",
  },
  {
    id: "moon",
    codename: "The Moon",
    zhCodename: "月亮",
    seatPosition: "right-3",
    pathway: "Moon (Apothecary)",
    publicPersona: "Prickly gentleman obsessed with life-sized porcelain dolls.",
    quote: "Call us Sanguine, not vampires!",
    hiddenIdentity: "Emlyn White, a proud yet hilariously gullible Sanguine aristocrat repeatedly tricked into becoming a hero.",
    identitySpoiler: "safe",
    faction: "Sanguine Race",
    cnNickname: "The Doll-Collecting Tsundere",
  },
  {
    id: "hermit",
    codename: "The Hermit",
    zhCodename: "隐者",
    seatPosition: "left-4",
    pathway: "Hermit (Mystery Pryer)",
    publicPersona: "Mysterious Pirate Admiral Cattleya of the Future.",
    quote: "Truth hides behind fairy tales and starlight.",
    hiddenIdentity: "Cattleya, adopted daughter of Queen Mystic Bernadette, carrying the weight of Roselle's forgotten legacy.",
    identitySpoiler: "mid",
    faction: "Element Dawn",
    cnNickname: "Queen Mystic's Overworked Daughter",
  },
  {
    id: "star",
    codename: "The Star",
    zhCodename: "星星",
    seatPosition: "right-4",
    pathway: "Darkness (Sleepless)",
    publicPersona: "Poetic Nighthawk with an ancient parasite whispering in his head.",
    quote: "Wait... Klein, is that really you?",
    hiddenIdentity: "Leonard Mitchell, Klein's old Tingen comrade hosting Pallez Zoroast, who spends half the novel realizing his 'protagonist' aura belongs to Klein.",
    identitySpoiler: "mid",
    faction: "Red Gloves / Nighthawks",
    cnNickname: "The Second-Lead Who Thought He Was MC",
  },
  {
    id: "judgement",
    codename: "Judgement",
    zhCodename: "审判",
    seatPosition: "right-5",
    pathway: "Justiciar (Arbiter)",
    publicPersona: "Fierce bounty hunter patrolling Backlund's East Borough.",
    quote: "Prohibited!",
    hiddenIdentity: "Xio Derecha, Fors Wall's fiercely loyal roommate fighting to clear her late father's noble name.",
    identitySpoiler: "safe",
    faction: "MI9 / Backlund Watch",
    cnNickname: "Pocket-Sized Law Enforcer",
  },
];

export const CULTURE_ENTRIES: CultureEntry[] = [
  {
    id: "praise-the-fool",
    tag: "FANDOM PRAYER",
    title: "Praise the Fool! (赞美愚者)",
    zhTerm: "赞美愚者！",
    summary:
      "More than an in-universe prayer—it became the universal Chinese reader salute whenever Klein outsmarts an impossible enemy or protects ordinary people.",
    insight:
      "Chinese readers joke that Tarot Club meetings are essentially a global startup where the CEO (Klein) runs Zoom meetings from the Grey Fog while his employees (Alger) invent company lore.",
    sourceVol: "Vol. 1 – Vol. 8",
    classicLine: "“Praise the Fool!” — Every Tarot Club gathering & comment section",
  },
  {
    id: "monocle-ptsd",
    tag: "COMMUNITY TRAUMA",
    title: "Crystal Monocle PTSD",
    zhTerm: "单片眼镜阴影",
    summary:
      "In the Chinese fandom, placing a monocle over your RIGHT eye is instant horror shorthand for Amon—the Angel of Time and Error.",
    insight:
      "Cuttlefish That Loves Diving turned an ordinary Victorian accessory into the most terrifying jump-scare in modern Chinese web fiction. Readers instinctively flinch whenever a character adjusts a monocle.",
    sourceVol: "Vol. 4 – Vol. 8",
    classicLine: "“Wait… which eye is he wearing that monocle on?!”",
  },
  {
    id: "demoness-taste",
    tag: "INFAMOUS MEME",
    title: "The Taste of a Demoness Ain't Bad",
    zhTerm: "魔女的滋味真不错",
    summary:
      "Because Sequence 7 Witch forcefully transforms male Beyonders into stunning women, Emperor Roselle left behind the single most memed diary entry in the novel.",
    insight:
      "Every time Roselle's diary pages appear, Chinese comment sections erupt in chorus before Klein can even read the next line.",
    sourceVol: "Vol. 2 · Roselle's Diary",
    classicLine: "“The taste of a Demoness ain't bad.” — Emperor Roselle",
  },
  {
    id: "lampooning",
    tag: "CHARACTER SOUL",
    title: "The King of Inner Lampooning",
    zhTerm: "吐槽役神明",
    summary:
      "Outwardly, Klein is a serene, unknowable deity draped in Grey Fog. Inwardly, he is calculating grocery prices and roasting everyone around the bronze table.",
    insight:
      "That razor-sharp contrast between cosmic dread on the outside and grounded human warmth inside is why fans stay fiercely attached to Klein through 1,400+ chapters.",
    sourceVol: "Vol. 1 – Vol. 8",
    classicLine: "“What kind of rich-girl logic is that, Miss Justice?!”",
  },
  {
    id: "acting-psychology",
    tag: "PHILOSOPHY",
    title: "Acting Method as Identity Crisis",
    zhTerm: "扮演法与人性锚点",
    summary:
      "'Remember, you are only acting.' The deeper a Beyonder climbs, the thinner the line between wearing a mask and losing who you were.",
    insight:
      "Unlike typical 'number-go-up' progression fantasies, LOTM makes power gain psychologically dangerous: humanity's anchors (family, memories, empathy) are literally what prevent godhood from erasing your soul.",
    sourceVol: "Vol. 1 · Tingen Nighthawks",
    classicLine: "“We are guardians, but also a bunch of miserable wretches.”",
  },
  {
    id: "vol1-filter",
    tag: "READER GUIDE",
    title: "Why Volume 1 Filters New Readers",
    zhTerm: "第一卷慢热与大反转",
    summary:
      "Chapters 1–213 read like a slow Victorian slice-of-life about bread prices, rent, and small-town detective work—until the ending recontextualizes every single clue.",
    insight:
      "In China, readers call Volume 1 ('Clown') one of the greatest slow-burn payoffs in web fiction. Push through chapter 210 without skipping the world-building.",
    sourceVol: "Vol. 1 · Ch. 1–213",
    classicLine: "“It was a happy smile, an exaggerated smile, a ridiculous smile.”",
  },
];

export const READING_ROADMAP: RoadmapVolume[] = [
  { vol: 1, title: "Vol. 1: Clown", chapters: "Ch. 1 – 213", vibe: "Victorian mystery & Nighthawk slice-of-life", spoilerTip: "Don't look up Tingen spoilers. Every mundane detail matters at Ch. 210.", pacingLevel: 2, pacingLabel: "Slow-Burn Setup" },
  { vol: 2, title: "Vol. 2: Faceless", chapters: "Ch. 214 – 482", vibe: "Backlund smog, class divide & Sherlock Moriarty", spoilerTip: "Watch how industrial inequality drives the plot.", pacingLevel: 3, pacingLabel: "Rising Intrigue" },
  { vol: 3, title: "Vol. 3: Traveler", chapters: "Ch. 483 – 732", vibe: "High-seas piracy & Gehrman Sparrow", spoilerTip: "Peak action pacing; Klein's cold bounty-hunter persona shines.", pacingLevel: 5, pacingLabel: "Peak Action" },
  { vol: 4, title: "Vol. 4: Undying", chapters: "Ch. 733 – 946", vibe: "Demigod ascension & hidden conspiracies", spoilerTip: "Raise your Spoiler Shield to Mid-Story once you reach Ch. 700.", pacingLevel: 4, pacingLabel: "High Stakes" },
  { vol: 5, title: "Vol. 5: Red Priest", chapters: "Ch. 947 – 1150", vibe: "Continental war & Angel-level chess", spoilerTip: "Royal conspiracies converge into brutal warfare.", pacingLevel: 5, pacingLabel: "War Climax" },
  { vol: 6, title: "Vol. 6: Lightseeker", chapters: "Ch. 1151 – 1266", vibe: "Forsaken Land of the Gods & Chernobyl truth", spoilerTip: "Huge Epoch truths drop here—best experienced blind.", pacingLevel: 4, pacingLabel: "Lore Bombshell" },
  { vol: 7, title: "Vol. 7: The Hanged Man", chapters: "Ch. 1267 – 1353", vibe: "Sequence 1 rituals & Outer Cosmos dread", spoilerTip: "Every faction races before the Astral Barrier fails.", pacingLevel: 5, pacingLabel: "Breakneck Race" },
  { vol: 8, title: "Vol. 8: Fool", chapters: "Ch. 1354 – 1432", vibe: "Apotheosis & the Gambit of Gods", spoilerTip: "Unlock Full Lore on MERIDIAN after finishing Ch. 1394.", pacingLevel: 5, pacingLabel: "Divine Finale" },
];

export const RELATIONSHIP_NODES: RelationshipNode[] = [
  {
    id: "klein",
    name: "Klein Moretti",
    zhName: "克莱恩·莫雷蒂",
    role: "Protagonist · Mr. Fool",
    pathway: "Fool Pathway",
    x: 320,
    y: 195,
    isCenter: true,
    relationToKlein: "center",
    relationLabel: "Axis of Fate",
    summary: "Zhou Mingrui, climbing from mortal Nighthawk to Pillar-candidate above the Grey Fog while clinging to his humanity.",
    spoilerLevel: "safe",
  },
  {
    id: "amon",
    name: "Amon",
    zhName: "阿蒙",
    role: "Angel of Time · Blasphemer",
    pathway: "Error Pathway",
    x: 525,
    y: 112,
    relationToKlein: "nemesis",
    relationLabel: "Arch-Nemesis",
    summary: "Born with a Sequence 1 Uniqueness—Klein's deadliest cosmic rival for Sefirah Castle and the Lord of the Mysteries throne.",
    spoilerLevel: "mid",
  },
  {
    id: "adam",
    name: "Adam",
    zhName: "亚当",
    role: "Visionary · Mastermind",
    pathway: "Visionary Pathway",
    x: 535,
    y: 268,
    relationToKlein: "complex",
    relationLabel: "Divine Strategist",
    summary: "Amon's brother and a primordial orchestrator whose coincidences script history—neither pure friend nor blind enemy.",
    spoilerLevel: "mid",
  },
  {
    id: "evernight",
    name: "Evernight Goddess",
    zhName: "黑夜女神",
    role: "Orthodox Goddess · Fellow Transmigrator",
    pathway: "Darkness Pathway",
    x: 135,
    y: 88,
    relationToKlein: "ally",
    relationLabel: "Silent Patron",
    summary: "Amanises—an ancient transmigrator from modern Earth who quietly shields Klein and backs him over Amon.",
    spoilerLevel: "full",
  },
  {
    id: "azik",
    name: "Azik Eggers",
    zhName: "阿兹克·艾格斯",
    role: "Mentor · Death's Consul",
    pathway: "Death Pathway",
    x: 115,
    y: 215,
    relationToKlein: "ally",
    relationLabel: "Warmest Mentor",
    summary: "A gentle history lecturer cursed to forget his past every 60 years—Klein's most trusted father-figure and anchor.",
    spoilerLevel: "safe",
  },
  {
    id: "roselle",
    name: "Roselle Gustav",
    zhName: "罗塞尔大帝",
    role: "Intis Emperor · Predecessor",
    pathway: "Paragon → Black Emperor",
    x: 205,
    y: 315,
    relationToKlein: "ally",
    relationLabel: "Kindred Transmigrator",
    summary: "Left behind Chinese-character diaries that guide Klein across the fog of history with jokes, regrets, and secret warnings.",
    spoilerLevel: "safe",
  },
  {
    id: "audrey",
    name: "Audrey Hall",
    zhName: "奥黛丽·霍尔",
    role: "Miss Justice · Backlund Gem",
    pathway: "Visionary (Spectator)",
    x: 265,
    y: 72,
    relationToKlein: "ally",
    relationLabel: "Therapist & Ally",
    summary: "His very first Tarot Club member—and later the psychiatrist who helps anchor Klein's sanity at demigod tier.",
    spoilerLevel: "safe",
  },
  {
    id: "leonard",
    name: "Leonard Mitchell",
    zhName: "伦纳德·米切尔",
    role: "Mr. Star · Old Comrade",
    pathway: "Darkness (Sleepless)",
    x: 132,
    y: 300,
    relationToKlein: "ally",
    relationLabel: "Tingen Comrade",
    summary: "Former Nighthawk partner who refuses to give up on Klein—later joining the Tarot Club as The Star.",
    spoilerLevel: "mid",
  },
  {
    id: "zaratul",
    name: "Zaratul",
    zhName: "查拉图",
    role: "Secret Order Patriarch",
    pathway: "Fool Pathway (Seq 1)",
    x: 470,
    y: 332,
    relationToKlein: "nemesis",
    relationLabel: "Pathway Predator",
    summary: "An ancient Sequence 1 Angel of the exact same Fool Pathway—meaning only one of them can ascend to Sequence 0.",
    spoilerLevel: "mid",
  },
  {
    id: "derrick",
    name: "Derrick Berg",
    zhName: "戴里克·伯格",
    role: "The Sun · City of Silver",
    pathway: "Sun Pathway",
    x: 395,
    y: 76,
    relationToKlein: "ally",
    relationLabel: "Loyal Torchbearer",
    summary: "Isolated in the sunless Forsaken Land of the Gods, he carries Mr. Fool's faith through impossible darkness.",
    spoilerLevel: "safe",
  },
];

export const RELATIONSHIP_EDGES: RelationshipEdge[] = [
  { from: "klein", to: "amon", type: "nemesis", label: "Sefirah Castle Deathmatch" },
  { from: "klein", to: "zaratul", type: "nemesis", label: "Zero-Sum Seq 1 Duel" },
  { from: "klein", to: "adam", type: "complex", label: "Cooperation & Cosmic Chess" },
  { from: "amon", to: "adam", type: "complex", label: "Twin Pillars of Ancient Sun God" },
  { from: "klein", to: "evernight", type: "ally", label: "Earth Compatriot Alliance" },
  { from: "klein", to: "azik", type: "ally", label: "Mentor & Soul Anchor" },
  { from: "klein", to: "roselle", type: "ally", label: "Chinese Diary Legacy" },
  { from: "klein", to: "audrey", type: "ally", label: "Tarot Founder & Psychiatrist" },
  { from: "klein", to: "leonard", type: "ally", label: "Tingen Nighthawks Bond" },
  { from: "klein", to: "derrick", type: "ally", label: "Light of City of Silver" },
];
