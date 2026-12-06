export type GuideCategory = "lotm" | "ri" | "comparison";
export type GuideTopic = "reading-guide" | "power-system" | "comparison";

export interface GuideTable {
  enCaption: string;
  zhCaption: string;
  enHeaders: string[];
  zhHeaders: string[];
  enRows: string[][];
  zhRows: string[][];
}

export interface GuideQuote {
  enText: string;
  zhText: string;
  enSource: string;
  zhSource: string;
  enAnalysis: string;
  zhAnalysis: string;
}

export interface GuideSpoilerDeepDive {
  enTrigger: string;
  zhTrigger: string;
  enWarning: string;
  zhWarning: string;
  enParagraphs: string[];
  zhParagraphs: string[];
}

export interface GuideDeepLink {
  href: string;
  enLabel: string;
  zhLabel: string;
}

export interface GuideFaq {
  enQ: string;
  zhQ: string;
  enA: string;
  zhA: string;
}

export interface GuideSection {
  id: string;
  enHeading: string;
  zhHeading: string;
  enParagraphs: string[];
  zhParagraphs: string[];
  enBullets?: string[];
  zhBullets?: string[];
  table?: GuideTable;
  quote?: GuideQuote;
  callout?: {
    enTitle: string;
    zhTitle: string;
    enBody: string;
    zhBody: string;
  };
  spoilerDeepDive?: GuideSpoilerDeepDive;
  deepLinks?: GuideDeepLink[];
}

export interface LoreGuide {
  slug: string;
  novelId: "lotm" | "ri" | "cross-work";
  category: GuideCategory;
  topic: GuideTopic;
  enCategoryLabel: string;
  zhCategoryLabel: string;
  enTopicLabel: string;
  zhTopicLabel: string;
  enSpoilerBadge: string;
  zhSpoilerBadge: string;
  seoTitle: string;
  enTitle: string;
  zhTitle: string;
  enSubtitle: string;
  zhSubtitle: string;
  enDescription: string;
  zhDescription: string;
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  keywords: string[];
  ctaHref: string;
  enCtaLabel: string;
  zhCtaLabel: string;
  enTakeaways: string[];
  zhTakeaways: string[];
  sections: GuideSection[];
  faqs: GuideFaq[];
}

export const LORE_GUIDES: LoreGuide[] = [
  {
    slug: "lotm-beginners-reading-guide",
    novelId: "lotm",
    category: "lotm",
    topic: "reading-guide",
    enCategoryLabel: "Lord of the Mysteries",
    zhCategoryLabel: "诡秘之主",
    enTopicLabel: "Reading Companion",
    zhTopicLabel: "阅读伴侣 · 考据",
    enSpoilerBadge: "Spoiler-Safe + Optional Deep Dive",
    zhSpoilerBadge: "正文防剧透 + 可选深挖折叠",
    seoTitle: "Lord of the Mysteries Beginner Guide & Pacing",
    enTitle:
      "How to Read Lord of the Mysteries Without Getting Lost: Volume 1 Pacing, Currency Ledger & Sequence Rules",
    zhTitle:
      "《诡秘之主》深度入坑导读：维多利亚账本现实主义、序列门槛与第一卷结构暗线",
    enSubtitle:
      "A structural companion for Tingen City: decoding Loen Kingdom currency, Sequence 9-to-0 qualitative leaps, five early plot threads, and why slow Victorian detail powers the Volume 1 payoff.",
    zhSubtitle:
      "给廷根市新读者与二刷书友的精细导览：拆解鲁恩王国物价账本、序列倒序质变阶梯、第一卷五条明暗交织伏笔与零剧透查表策略。",
    enDescription:
      "Detailed companion guide to Lord of the Mysteries Volume 1: Loen currency conversion table, Sequence 9–0 tier breakdown, Dunn Smith close-reading, and spoiler-safe atlas strategy.",
    zhDescription:
      "《诡秘之主》深度阅读指南：完整梳理鲁恩货币与物价换算表、序列 9 至 0 质变门槛、邓恩台词精读及零剧透使用 MERIDIAN 图鉴的方法。",
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-06",
    readingMinutes: 9,
    keywords: [
      "Lord of the Mysteries beginner guide",
      "LOTM Volume 1 pacing",
      "Loen Kingdom currency pounds soli pence",
      "Lord of the Mysteries spoiler free guide",
      "Tingen City Nighthawks",
    ],
    ctaHref: "/novels/lord-of-the-mysteries#pathways",
    enCtaLabel: "Explore the 22 Pathways Interactive Matrix",
    zhCtaLabel: "进入 22 条非凡途径交互矩阵",
    enTakeaways: [
      "Cuttlefish uses Victorian ledger realism (1 Pound = 20 Soli = 240 Pence) so supernatural escalation always collides with rent, bread, and class tension.",
      "Sequences invert traditional power scaling: Sequence 9 is an entry specialist, Sequence 7 marks the first true qualitative leap, and Sequence 4 crosses into non-human Mythical Creature territory.",
      "Track five early threads—the Antigonus notebook, anomalous coincidences, Orthodox vs. Secret organizations, Roselle's diaries, and the Tarot Club—without ever touching external wikis.",
      "Every mundane street name, colleague habit, and case file in Tingen City is engineered to lock into Volume 1's final chapters.",
    ],
    zhTakeaways: [
      "作者刻意用「1 金镑 = 20 苏勒 = 240 便士」的维多利亚账本写实感，把超凡力量钉在房租、黑面包与工薪阶层的现实重量上。",
      "序列倒序并非换皮数值：序列 7 是低中序列的第一道质变分水岭，而序列 4 半神则是从「人」跨入「非人神话生物」的本质跃迁。",
      "前两百章只需盯紧五条核心线索（安提哥努斯笔记、反常巧合、正神与隐秘教会博弈、罗塞尔日记、塔罗会信息差），切勿去外部百科搜人名。",
      "第一卷前期看似松散的值夜者日常与琐碎案件，实际上是一座精密咬合的机械钟，所有齿轮会在卷末同时咬合。",
    ],
    sections: [
      {
        id: "victorian-ledger-realism",
        enHeading: "1. Victorian Ledger Realism: Why Bread Prices Matter in a Cosmic Horror",
        zhHeading: "一、维多利亚账本现实主义：为什么诡秘克系要从算便士写起？",
        enParagraphs: [
          "First-time readers often bounce off Chapters 1–40 of Lord of the Mysteries because the prose spends as much ink on rye bread, coal smoke, and police clerk stipends as it does on mysticism. Yet this socio-economic scaffolding is precisely what separates Cuttlefish That Loves Diving from standard power-fantasy web fiction. Zhou Mingrui wakes up in Klein Moretti's debt-conscious household, where his sister Melissa saves copper pence for pastry treats and his brother Benson postpones marriage to pay Klein's university tuition.",
          "When Klein joins the Nighthawks as a civilian clerk—and later an official Beyonder earning roughly £3 per week (rising toward £6–£10/week for senior personnel)—magic becomes a salaried, bureaucratic profession rather than a weightless video-game skill tree. Understanding Loen currency turns dozens of early scenes from dry exposition into sharp character characterization: you immediately feel why a £300 potion formula or a £1,000 Sealed Artifact is life-altering.",
        ],
        zhParagraphs: [
          "不少初次打开《诡秘之主》的读者会在前四十章感到困惑：明明是克苏鲁诡秘题材，为什么主角周明瑞穿成克莱恩·莫雷蒂后，一直在算铜便士、称黑面包、琢磨煤气表和妹妹梅丽莎的裙子？但这恰恰是爱潜水的乌贼超越普通升级流爽文的关键技法——用「账本现实主义」给超凡世界锚定重力。",
          "在鲁恩王国，一个普通中下层家庭的尊严与窘迫全写在数字里：哥哥班森为了供克莱恩上大学而推迟婚期，梅丽莎会为了几便士的肉派算计半天。当克莱恩以文职人员进入黑荆棘安保公司、成为每周拿 3 金镑（资深非凡者约 6–10 镑/周）的「值夜者」编制人员时，超凡能力不再是轻飘飘的技能点，而是带着薪资单、工伤抚恤与日常烟火气的危险职业。看懂鲁恩币制，你就能瞬间读出早期黑市交易、悬赏情报与魔药材料报价背后的阶级压迫感。",
        ],
        table: {
          enCaption: "Table 1 · Loen Kingdom Currency & Early Purchasing Power Ledger",
          zhCaption: "表 1 · 鲁恩王国货币换算与前期购买力参照表",
          enHeaders: ["Denomination", "Conversion", "Canonical Benchmark in Volume 1"],
          zhHeaders: ["货币单位", "换算关系", "第一卷原著生活 / 超凡参照"],
          enRows: [
            ["1 Copper Pence", "Base unit (1/240 £)", "A newspaper costs ~1 pence; basic rye bread runs 3–5 pence per loaf."],
            ["1 Silver Sol", "12 Copper Pence", "Short steam-carriage ride, decent pub meal, or weekly household pocket change."],
            ["1 Gold Pound (£1)", "20 Soli = 240 Pence", "Skilled artisan's weekly wage (~£1–£2); Moretti family monthly rent."],
            ["Nighthawk Salary", "£3 – £10 / week", "Klein's starting stipend (~£3/week) vs. veteran team captain compensation."],
            ["Seq 9–8 Formula & Mats", "£200 – £800+", "Black-market Sequence 9 formula or rare main ingredient equals years of working-class savings."],
          ],
          zhRows: [
            ["1 铜便士", "最小单位（1/240 镑）", "一份报纸约 1 便士；普通黑面包约 3–5 便士，决定底层家庭每顿饭的精打细算。"],
            ["1 银苏勒", "12 铜便士", "一趟蒸汽马车短途车资、体面小馆餐食或普通学生数日零花。"],
            ["1 金镑（£1）", "20 苏勒 = 240 便士", "熟练技工约一周收入（£1–£2），大致相当于莫雷蒂家在廷根的体面租房月租。"],
            ["值夜者周薪", "£3 – £10 / 周", "克莱恩初期每周约 3 镑，在当时属体面中产收入；资深小队长级待遇更高。"],
            ["序列 9–8 配方与主材", "£200 – £800+", "黑市一份序列 9 配方或稀缺主材料，往往相当于普通工人五到十年的全部积蓄。"],
          ],
        },
      },
      {
        id: "sequence-qualitative-thresholds",
        enHeading: "2. Sequence 9 → 0: Five Qualitative Thresholds, Not Linear Numbers",
        zhHeading: "二、序列 9 到序列 0：五道本质跃迁，而不是线性加数值",
        enParagraphs: [
          "The most common misconception among newcomers is treating Sequence 8 as merely '20% stronger than Sequence 9.' In reality, Lord of the Mysteries groups its ten steps into five biological and metaphysical tiers. Crossing between tiers rewrites what a Beyonders' body and perception fundamentally are.",
          "Sequence 7 is the first sharp divide: for example, a Seer shifts from fragile fortune-telling (Seq 9) and agile physical stunts (Seq 8 Clown) into genuine spellcraft as a Magician (Seq 7). Then comes Sequence 4—the Demigod threshold—where human biology gives way to an incomplete Mythical Creature Form whose mere unveiled presence shatters lesser minds.",
        ],
        zhParagraphs: [
          "新手最容易犯的误区，是把序列 8 理解成「比序列 9 多了 20% 攻击力」。实际上，这十个数字背后隐藏着五道截然不同的生命形态门槛——每跨越一道，超凡者的存在方式与战斗逻辑都会彻底改写。",
          "例如占卜家途径在序列 9（占卜家）几乎没有正面战力，序列 8（小丑）只补齐了近战体术、危险预感与肢体控制；直到迈入序列 7（魔术师），才第一次拥有成体系的火遁、替身、伤害转移等奇诡法术。而跨入序列 4 半神后，人类血肉更会向「不完整神话生物形态」蜕变，战斗重点彻底转向规则压制、位格威慑与精神防线博弈。",
        ],
        table: {
          enCaption: "Table 2 · The Five Tiers of the 220-Sequence Architecture",
          zhCaption: "表 2 · 序列倒序体系的五重生命与位格阶梯",
          enHeaders: ["Tier", "Sequences", "Identity & Combat Shift", "Primary Risk"],
          zhHeaders: ["位格层级", "对应序列", "核心能力与存在跃迁", "核心隐患"],
          enRows: [
            ["Low Sequence", "Seq 9 – 8", "Human bodies enhanced with single-domain intuition, physical craft, or ritual basics.", "Potion indigestion; ambushes by armed mortals."],
            ["Mid Sequence", "Seq 7 – 5", "True supernatural toolkit (illusions, spirit channeling, storm/sun miracles); Seq 5 requires an Advancement Ritual.", "Incomplete ritual prep; black-market ingredient scarcity."],
            ["Demigod / Saint", "Seq 4 – 3", "Qualitative transcendence; incomplete Mythical Creature Form; conceptual authority begins.", "Loss of human anchors; corruption from high-level truths."],
            ["Angel", "Seq 2 – 1", "Complete Mythical Creature Form; massive lifespan; Seq 1 seats are strictly limited (typically 3).", "Law of Convergence pulling rival Angels & Sealed Artifacts."],
            ["True Deity", "Seq 0", "Conceptual embodiment of an entire Pathway holding the Uniqueness + three Seq 1 characteristics.", "Constant tug-of-war against the Primordial imprint and outer cosmos."],
          ],
          zhRows: [
            ["低序列非凡者", "序列 9 – 8", "仍属血肉凡胎，偏重单点直觉、格斗体术、灵视或基础仪式魔法。", "魔药未消化强行晋升；热兵器与精密伏击仍能致命。"],
            ["中序列非凡者", "序列 7 – 5", "序列 7 形成完整超凡手段；序列 5 起需要严谨的晋升仪式。", "仪式缺失导致晋升失败；高阶材料被教会与隐秘组织垄断。"],
            ["半神 / 圣者", "序列 4 – 3", "诞生不完整神话生物形态，具备概念级抗性与大范围影响权柄。", "人性锚点松动导致神性吞噬自我；知晓高危隐秘引发污染。"],
            ["天使", "序列 2 – 1", "完整神话生物形态，寿元漫长；序列 1 通常全宇宙仅存三份位格。", "非凡特性聚合定律引发宿命般的高位者碰撞与猎杀。"],
            ["真神", "序列 0", "执掌途径「唯一性」与三份序列 1 特性，自身即成为一条大道的化身。", "需长期对抗最初残留意志、外神侵蚀与自身锚点动摇。"],
          ],
        },
        deepLinks: [
          {
            href: "/novels/lord-of-the-mysteries?focusSection=pathway&focusId=fool",
            enLabel: "Inspect Fool Pathway (Seq 9→0)",
            zhLabel: "在展厅查看愚者途径全序列",
          },
          {
            href: "/novels/lord-of-the-mysteries?focusSection=pathway&focusId=visionary",
            enLabel: "Inspect Spectator / Visionary Pathway",
            zhLabel: "查看观众 / 空想家途径",
          },
        ],
      },
      {
        id: "volume-1-five-threads",
        enHeading: "3. Five Structural Threads to Watch in Tingen City",
        zhHeading: "三、廷根市必须留意的五条结构暗线（零剧透）",
        enParagraphs: [
          "To appreciate Volume 1 on a first read without spoiling its shattering finale, keep mental bookmarks on five recurring motifs rather than memorizing dozens of side characters:",
          "First, why did the original Klein Moretti—alongside Welch and Naya—die immediately after inspecting the Antigonus family notebook? Second, notice whenever an investigation resolves through suspiciously convenient timing: in a world governed by mysticism, too many neat 'coincidences' are rarely accidental. Third, track the quiet rivalry between the Seven Orthodox Churches (who guard stability) and Secret Organizations (who hoard lost formulas). Fourth, read Emperor Roselle's diary fragments carefully—he serves as Klein's only cross-era mentor. Fifth, savor the early Tarot Club meetings, where Justice (Audrey) and Hanged Man (Alger) project cosmic grandeur onto a Sequence 9 newcomer who barely knows how to sit properly above the Grey Fog.",
        ],
        zhParagraphs: [
          "第一卷人物与名词不少，但只要抓住下面五条主干，既不会被海量细节淹没，也不会错过草蛇灰线的伏笔：",
          "第一，原主克莱恩、韦尔奇与娜娅为何在研究「安提哥努斯家族笔记」后同时出事？第二，留意每一次案件推进时「恰好」出现的线索——在神秘学世界里，过度工整的巧合本身就是异常信号。第三，分清七大官方教会（维护现世秩序）与隐秘组织（觊觎遗失魔药与禁忌知识）各自的行为逻辑。第四，细读罗塞尔大帝日记：这位先驱穿越者的只言片语，是克莱恩在异界唯一跨越时空的指南针。第五，尽情享受初期塔罗会的荒诞反差——「正义」奥黛丽与「倒吊人」阿尔杰每一次对着「愚者」脑补古神深意，都是紧绷恐怖氛围里最珍贵的戏剧调剂。",
        ],
        quote: {
          enText:
            "“We are guardians, but also a bunch of miserable wretches that are constantly fighting against threats and madness.”",
          zhText: "“我们是守护者，也是一群时刻对抗着危险和疯狂的可怜虫。”",
          enSource: "Captain Dunn Smith, Blackthorn Security Company (Volume 1: Clown)",
          zhSource: "《诡秘之主》第一卷《小丑》· 黑荆棘安保公司队长 邓恩·史密斯",
          enAnalysis:
            "This single confession defines the moral spine of Volume 1. Unlike triumphant cultivation sects, Tingen's Nighthawks carry permanent psychological scars, memory erosion, and shortened lifespans to keep ordinary gaslit streets untouched by horrors their neighbors will never know existed.",
          zhAnalysis:
            "这句话奠定了整部《诡秘之主》最初、也最动人的人性基调。黑荆棘安保公司不是意气风发的宗门，值夜者们每天都在透支记忆、承受污染与直面失控，只为让普通市民在不知情中安稳喝上一杯麦酒。正是有了这份「可怜虫的守护」，第一卷末尾的所有抉择才显得如此沉重。",
        },
        spoilerDeepDive: {
          enTrigger: "Veteran Close-Reading: Emperor Roselle's Diary as a Structural Mirror",
          zhTrigger: "老书友深挖：罗塞尔日记为何既是外挂，也是悬在头顶的警钟？（含轻度剧透）",
          enWarning:
            "Spoiler Notice: Discusses late-Volume 1 & mid-book thematic parallels in Roselle's diary entries.",
          zhWarning:
            "剧透提示：涉及罗塞尔大帝途径后悔与中期核心真相的叙事对照。",
          enParagraphs: [
            "Because Roselle's diaries are written in Simplified Chinese, they act as an exclusive cipher only Klein can read. On a first pass, they hand Klein the Acting Method and historical shortcuts; on a second read, they function as a tragic warning. Roselle picked Savant/Paragon because it felt safest and most familiar to a modern engineer—only to discover too late that the trio of Fool, Error, and Door carried irreplaceable strategic leverage.",
            "Every confident, humorous boast in Roselle's earlier pages gradually curdles into paranoia in his later entries—giving Klein (and the attentive reader) a live preview of what happens when a brilliant transmigrator climbs to the top without grasping the cosmic cost of his anchors and outer-world knowledge.",
          ],
          zhParagraphs: [
            "用简体中文写就的罗塞尔日记，表面看是独属于克莱恩的密码本与「新手大礼包」——提前送出了扮演法、魔药体系雏形与历史内幕；但如果二刷回看，会发现罗塞尔其实是整本书里最沉痛的「镜像警示牌」。",
            "前期的罗塞尔风流自信、发明蒸汽机、甚至说出「如果当时选学徒、占卜家或者偷盗者就好了」；越往后翻，他日记里的字迹越显焦躁、多疑与孤立无援。他替克莱恩走了一遍「聪明却缺了底层警觉」的成神之路，也不断提醒克莱恩：无论身居多高位格，绝不能丢掉真正属于自己的锚。",
          ],
        },
      },
      {
        id: "atlas-companion-strategy",
        enHeading: "4. Volume-by-Volume Atlas Strategy: Reading Without Spoilers",
        zhHeading: "四、如何按阅读进度搭配 MERIDIAN 展厅查表而不被剧透？",
        enParagraphs: [
          "Treat our Lord of the Mysteries exhibition like a layered museum rather than a flat checklist. During Volume 1 (Chapters 1–213), stick to Tab 01 (Overview & Laws) and Tab 02 (22 Pathways) while keeping your eyes on Sequence 9 through Sequence 6. You can safely check which pathway belongs to which Orthodox Church without spoiling major twists.",
          "Once you reach Volume 2 (Faceless) and Volume 3 (Traveler), Tab 04's Tarot Club dossiers become an indispensable cast refresher whenever dozens of Backlund nobles and sea pirates intersect. Save Tab 03 (9 Sefirot & 5 Epochs) for Volume 4 onward—especially the deeper buried truths beneath each Epoch—so the cosmic revelations hit with full narrative force when Klein uncovers them himself.",
        ],
        zhParagraphs: [
          "建议把本站的《诡秘之主》交互展厅当作「随进度解锁的分层博物馆」来使用：在读第一卷《小丑》（前两百余章）时，重点翻阅「01 概览与铁律」以及「02 22途径」里的序列 9 到序列 6 即可，能帮你迅速搞懂占卜家、观众、水手、不眠者分别对应哪家教会。",
          "读到第二卷《无面人》与第三卷《旅行家》后，人物与海上势力陡增，这时打开「04 塔罗会与文化」对照每位成员的代号与擅长领域会非常省力；至于「03 源质与五纪元」里标注了深层真相的历史地层，强烈建议留到第四卷之后再对照翻阅，把最震撼的宇宙揭秘留给原著正文。",
        ],
        deepLinks: [
          {
            href: "/novels/lord-of-the-mysteries?focusSection=tarot&focusId=tarot-club",
            enLabel: "Open Tarot Club Seating & Dossiers",
            zhLabel: "前往塔罗会圆桌档案",
          },
          {
            href: "/guides/lotm-acting-method-and-neighboring-pathways",
            enLabel: "Next Guide: Acting Method & Pathway Switching",
            zhLabel: "下一篇：扮演法与相邻途径互换机制",
          },
        ],
      },
    ],
    faqs: [
      {
        enQ: "Around which chapter does Lord of the Mysteries Volume 1 really pick up pace?",
        zhQ: "《诡秘之主》第一卷大概从第几章开始节奏明显提速？",
        enA: "Around Chapters 40–60 you begin seeing Nighthawk field operations and Tarot Club trades, Chapters 100–140 weave multiple Tingen cases into a tightening web, and Chapters 190–213 deliver one of the most celebrated Volume 1 climaxes in web fiction.",
        zhA: "通常在第 40–60 章进入值夜者外勤与塔罗会交易正轨后就会顺畅很多；第 100–140 章多条案件开始收束；而卷末第 190–213 章则是公认的网文巅峰级收尾。",
      },
      {
        enQ: "Do I need to memorize all 22 Pathways before starting Volume 2?",
        zhQ: "开始读第二卷之前，需要把 22 条途径全背下来吗？",
        enA: "Not at all. Remembering Klein's Fool pathway, the Tarot Club members' pathways (Spectator, Sailor, Sun, Apprentice, Assassin/Demoness, etc.), and the seven main church pathways covers over 90% of early-to-mid story encounters.",
        zhA: "完全不需要。前期只要记住愚者（占卜家）、塔罗会成员各自途径（观众、水手、太阳、学徒等）以及七大教会常见途径，就能覆盖九成以上的剧情理解。",
      },
      {
        enQ: "Should I read the official English translation or watch donghua previews first?",
        zhQ: "新入坑时适合先看动画/PV，还是直接看原著？",
        enA: "Reading the novel first is ideal because much of Klein's charm lives inside his dry internal monologue and careful detective deduction—plus visual trailers occasionally hint at late-Volume 1 spoilers.",
        zhA: "建议优先直接看原著小说。克莱恩最迷人的地方在于大量细腻的内心吐槽、心理博弈与侦探推理细节，而部分宣传画面容易提前泄露第一卷结尾画面。",
      },
    ],
  },
  {
    slug: "lotm-acting-method-and-neighboring-pathways",
    novelId: "lotm",
    category: "lotm",
    topic: "power-system",
    enCategoryLabel: "Lord of the Mysteries",
    zhCategoryLabel: "诡秘之主",
    enTopicLabel: "Magic System Deep Dive",
    zhTopicLabel: "超凡体系深挖",
    enSpoilerBadge: "Mid-Lore + Collapsible High-Seq Analysis",
    zhSpoilerBadge: "体系解析 + 可折叠高序列深挖",
    seoTitle: "LOTM Acting Method & Neighboring Pathways Chart",
    enTitle:
      "The Acting Method & Neighboring Pathways Explained: Digestion, Conservation & Switching Rules",
    zhTitle:
      "非凡者晋升铁律深挖：扮演契约、三大特性定律与九大源质相邻途径互换全表",
    enSubtitle:
      "From the linguistic contract of Seer → Magician → Faceless to the complete 9-Sefirot neighboring switching matrix, Conservation geopolitics, and Anchor stability.",
    zhSubtitle:
      "从「占卜家→魔术师→无面人」的心理扮演契约，到九大源质对应的 22 途径完整互换矩阵、特性守恒地缘博弈与高序列锚点原理。",
    enDescription:
      "Comprehensive breakdown of Lord of the Mysteries' magic architecture: Fool pathway acting principles table, Three Laws of Beyonder Characteristics, complete 9 Sefirot switching matrix, and Uniqueness deep dive.",
    zhDescription:
      "硬核拆解《诡秘之主》底层超凡规则：愚者途径前期扮演准则表、非凡特性三大定律如何塑造黑市与教会政治、九大源质 22 途径互换总表与真神锚点机制。",
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-06",
    readingMinutes: 10,
    keywords: [
      "LOTM Acting Method",
      "Lord of the Mysteries potion digestion",
      "LOTM neighboring pathways switching chart",
      "Law of Beyonder Characteristics Conservation",
      "9 Sefirot pathway groups",
    ],
    ctaHref: "/novels/lord-of-the-mysteries#sefirot",
    enCtaLabel: "Inspect the 9 Sefirot & Pathway Groups",
    zhCtaLabel: "进入九大源质与途径分组展区",
    enTakeaways: [
      "The Acting Method works because every potion carries the Oldest Creator's fragmented psyche—role-playing harmonizes that lingering will without erasing the host.",
      "The Three Laws (Conservation, Indestructibility, Convergence) turn high-sequence advancement into zero-sum geopolitical warfare.",
      "Safe pathway switching only occurs at High Sequences (typically Seq 4 or Seq 3/2) within one of the nine shared Sefirah groups.",
      "Anchors (believers, memories, bonds) counterbalance the cold divine nature that intensifies with every Sequence step above Demigod.",
    ],
    zhTakeaways: [
      "扮演法之所以有效，是因为魔药本质上是「最初造物主」与历代宿主的破碎精神烙印——顺应词条象征才能在不丢掉自我的前提下同化它。",
      "守恒、不灭、聚合三大定律不是背景设定，而是教会囤积封印物、黑市追杀与高序列零和博弈的物理法则。",
      "跨途径跳槽只在「同一源质组」内有效，且通常必须跨入序列 4 半神（部分特殊组别需到序列 3 或序列 2）才能避免当场半疯或失控。",
      "越接近神座，神性中的冷漠就会越强，必须依靠信徒、人际羁绊与过往记忆构成的「锚」来维持人性平衡。",
    ],
    sections: [
      {
        id: "acting-contract",
        enHeading: "1. The Acting Method as a Psychological Contract",
        zhHeading: "一、扮演法不是演技课：一场精准的心理象征契约",
        enParagraphs: [
          "Standard Church doctrine treats potion madness as an unavoidable tax: Beyonders drink a potion, wait three to five years while meditating, and pray their spirituality stabilizes before advancing. The Acting Method shatters that bottleneck by diagnosing the true cause of corruption—the residual mental imprint left inside every Beyonder Characteristic.",
          "Crucially, 'acting' never means blind imitation of stereotypes. As Klein discovers across his early sequences, the real trick lies in extracting the core philosophical rule encoded in the Sequence title while maintaining strict internal detachment: 'You are only acting.' Cross the line into genuinely believing you are the mask, and the characteristic's remnant will assimilates your ego instead.",
        ],
        zhParagraphs: [
          "正神教会对外传授的常规修行法，是靠冥想压制失控冲动、硬熬三到五年等待精神自然稳固——但即便如此，高阶成员依然频频失控。扮演法直接指出了病根：每份非凡特性里都沉淀着前任宿主乃至最初造物主的混乱精神印记，硬扛只会留下暗伤。",
          "真正高明的「扮演」并不是机械模仿职业刻板印象，而是读懂序列名词背后的核心哲学，同时在内心划出一道生死线——**「我只是在扮演」**。一旦演到忘记真实自我、把面具当成真身，被消化的就不是魔药，而是你自己。",
        ],
        table: {
          enCaption: "Table 1 · Fool Pathway Early Acting Principles (Seq 9 → Seq 6)",
          zhCaption: "表 1 · 愚者途径前期扮演法核心准则与反噬陷阱",
          enHeaders: ["Sequence", "True Acting Principle", "Fatal Trap"],
          zhHeaders: ["序列名称", "真正有效的扮演核心", "常见误区与反噬"],
          enRows: [
            ["Seq 9 · Seer", "Respect fate's boundaries; reveal mystique through restraint rather than showing off omniscience.", "Claiming certainty you do not possess or trying to spy on True Deities directly."],
            ["Seq 8 · Clown", "Smile calmly before chaos and tragedy; realize ordinary mortals are powerless before fate's absurdity.", "Acting like a shallow street jester without internal emotional control."],
            ["Seq 7 · Magician", "Prepare carefully, keep tricks secret, and never perform the same illusion twice unprepared.", "Improvising recklessly without backup plans or revealing your mechanics."],
            ["Seq 6 · Faceless", "Become anyone convincingly while remembering your own original face underneath every disguise.", "Losing your baseline identity after living too long inside borrowed personas."],
          ],
          zhRows: [
            ["序列 9 · 占卜家", "对命运保持敬畏与克制，维持神秘感而非炫耀全知。", "乱下绝对断语，或用灵视直视真神与高危存在。"],
            ["序列 8 · 小丑", "明知命运荒诞与无力，依然在危机前保持微笑与精准肢体控制。", "只学滑稽外表，却在高压下情绪失控。"],
            ["序列 7 · 魔术师", "永远提前备好后手，不打无准备之仗，绝不轻易揭穿魔术底牌。", "临场盲目硬拼，或反复使用被对手看穿的单一手段。"],
            ["序列 6 · 无面人", "彻底融入别人的姿态与习惯，却始终牢记面具之下最初的自己。", "长时间沉溺他人身份而导致人格边界溶解。"],
          ],
        },
        deepLinks: [
          {
            href: "/novels/lord-of-the-mysteries?focusSection=pathway&focusId=fool",
            enLabel: "Try the Acting Simulator in LotM Exhibit",
            zhLabel: "在展厅体验魔药扮演模拟",
          },
        ],
      },
      {
        id: "three-laws-geopolitics",
        enHeading: "2. How the Three Laws Govern Black Markets, Sealed Artifacts & War",
        zhHeading: "二、三大定律如何塑造黑市、封印物与真神零和博弈？",
        enParagraphs: [
          "Every piece of geopolitics in Lord of the Mysteries flows from three thermodynamic-like laws of Beyonder Characteristics. Under the Law of Conservation, total Beyonder energy is capped; no new characteristics appear out of thin air. When an Angel falls, their traits condense back into physical form—turning every ancient ruin and high-sequence assassination into a resource redistribution event.",
          "Meanwhile, the Law of Indestructibility prevents dangerous traits from ever being permanently deleted. Even if a church destroys a heretic, the leftover characteristic still radiates madness—forcing institutions to seal it inside specialized containment vaults as a Grade 0 or Grade 1 Sealed Artifact. Finally, the Law of Convergence acts like gravity: Beyonders of the same or neighboring groups subconsciously drift into each other's orbit, explaining why 'random' street encounters escalate into fateful collisions.",
        ],
        zhParagraphs: [
          "很多作品把「世界规则」写成背景板，但《诡秘之主》把非凡特性三大定律直接做成了推动全书博弈的政治经济学底座。因为「守恒定律」规定特性总量恒定，一位天使陨落或一位半神被狩猎，都会在市场上多出几份可供争夺的顶层晋升材料——高序列晋升本质上是一场残酷的存量零和博弈。",
          "「不灭定律」则解释了为什么七大教会地下深处总关着无数危险的 0 级、1 级封印物：正神也无法彻底销毁一份沾染疯狂的特性，只能用副作用可控的物件去封装与制衡。而「聚合定律」更像无形引力，让同途径或相邻途径的非凡者、封印物与源质气息在命运中不断相互吸引——序列越高，这种引力越难抗拒。",
        ],
        quote: {
          enText:
            "“Higher-sequence characteristics never vanish; they only wait—pulling kindred paths together across centuries until someone pays the price to hold them.”",
          zhText: "“同途径或相邻途径的非凡特性之间，天然存在隐秘的聚合倾向，序列越高，宿命般的牵引越强。”",
          enSource: "MERIDIAN Synthesis · Three Laws of Beyonder Characteristics",
          zhSource: "《诡秘之主》底层法则梳理 · 非凡特性三大定律",
          enAnalysis:
            "Understanding Convergence solves one of the story's greatest narrative mysteries: why protagonists and antagonists repeatedly cross paths in massive cities like Backlund. What looks like authorial convenience is actually an in-universe physical force—which clever characters deliberately exploit to lay traps.",
          zhAnalysis:
            "看透聚合定律，你就会明白为什么贝克兰德那么大、同源势力却总能撞到一块：这不是主角光环，而是世界底层的引力规律。甚至到了中后期，顶级谋略家会反过来故意携带特定特性或封印物，把聚合定律当成「钓鱼饵料」反向伏击对手。",
        },
      },
      {
        id: "nine-sefirot-switching-matrix",
        enHeading: "3. Complete 9 Sefirot & 22 Neighboring Pathway Switching Matrix",
        zhHeading: "三、九大源质与 22 条相邻途径完整互换矩阵",
        enParagraphs: [
          "Why can a Seer switch to Marauder or Apprentice at high sequence, yet explode instantly if they drink a Sailor potion? Because all 22 Pathways are branches descending from nine primal Sefirot (each corresponding to a Great Old One cosmic title). Pathways sharing the same Sefirah possess compatible symbolism, allowing a High-Sequence Beyonder to cross lanes without catastrophic rejection.",
          "Even within the same group, switching too early (below Sequence 4, or below Sequence 3/2 in volatile groups like Mother/Moon or Abyss/Chained) produces warped, half-mad hybrids whose powers clash violently. At Sequence 4 Demigod and above, however, switching between adjacent lanes unlocks terrifying cross-domain synergies—most famously between Fool, Error, and Door, or the dramatic gender-bending swap between Red Priest and Demoness.",
        ],
        zhParagraphs: [
          "22 条途径并不是随机排列的职业，它们向上收束为九座原初「源质」，分别对应九位「旧日支配者」位格。只有归属于同一源质的相邻途径，彼此的规则象征才具备兼容性。",
          "如果在中低序列盲目跨途径服药，轻则变成能力互殴的半疯畸变体，重则当场失控；唯有迈入序列 4 半神之后（部分敏感组别如「大地母神/月亮」或「深渊/被缚者」往往要到序列 3 甚至序列 2 才够稳妥），借助足够稳固的位格与严密仪式切入相邻途径，才能既保留原有权柄，又补足新途径的短板——比如愚者、错误与门之间的诡变联动，或是红祭司与魔女之间充满戏剧张力的互换。",
        ],
        table: {
          enCaption: "Table 2 · Complete 9 Sefirot & Neighboring Pathway Switching Groups",
          zhCaption: "表 2 · 九大源质、22 途径分组与高序列安全互换阈值总表",
          enHeaders: ["Sefirah", "Neighboring Pathways", "Safe Switch Threshold & Notes"],
          zhHeaders: ["源质名称", "组内可互换途径", "安全切入阈值与机制特点"],
          enRows: [
            ["Sefirah Castle", "Fool · Error · Door", "Seq 4+ (best at Seq 3/2); synergy of miracles, theft/parasitism, and spatial sealing."],
            ["Chaos Sea", "Visionary · Sun · Tyrant · White Tower · Hanged Man", "Seq 4+; largest 5-pathway cluster (Almighty symbolism); mind, purification, sea, intellect, grazing."],
            ["Eternal Darkness", "Darkness · Death · Twilight Giant", "Seq 4+; concealment, souls/undead, and warrior decay/chronology authority."],
            ["City of Calamity", "Red Priest · Demoness", "Seq 4+; war/fire/conquest paired with curses/mirrors; triggers famous physiological/gender shift."],
            ["Knowledge Moor", "Hermit · Paragon", "Seq 4+; mystical information, bloodline curses, and industrial/artifact craftsmanship."],
            ["Key of Light", "Wheel of Fortune (Solo)", "No neighboring pathways; pure probability/fate recursion requiring high-sequence loops."],
            ["Brood Hive", "Mother · Moon", "Seq 3/2+ recommended; life breeding, earth fertility, sanguine immortality, and moon spirituality."],
            ["Tenebrous World", "Abyss · Chained", "Seq 3/2+ recommended; extreme desire, corruption, and restraint curses demand ironclad anchors."],
            ["Nation of Disorder", "Black Emperor · Justiciar", "Seq 4+; exploiting loopholes and distortion versus enforcing absolute law and prohibition."],
          ],
          zhRows: [
            ["源堡", "愚者 · 错误 · 门", "序列 4 起可换（序列 3/2 更稳）；掌控诡秘、奇迹、窃取寄生与空间封印。"],
            ["混沌海", "空想家 · 太阳 · 暴君 · 白塔 · 倒吊人", "序列 4 起可换；最大五途集群，象征全知全能，涵盖心灵、净化、海洋、推理与牧羊。"],
            ["永暗之河", "黑暗 · 死神 · 黄昏巨人", "序列 4 起可换；兼具隐秘安眠、冥界亡灵与战士衰败权柄。"],
            ["灾祸之城", "红祭司 · 魔女", "序列 4 起可换；战争铁血与灾厄诅咒互换，会伴随著名的性别转化特性。"],
            ["知识荒野", "隐者 · 完美者", "序列 4 起可换；神秘学知识具现化与机械炼金工匠的极致结合。"],
            ["光之钥", "命运之轮（独途）", "无相邻途径，独占概率、幸运与时间重启权柄，高序列需走特殊命运循环。"],
            ["母巢", "母亲 · 月亮", "建议序列 3/2 以上再考量；掌管生命繁衍、丰饶大地与绯红灵性。"],
            ["暗影世界", "深渊 · 被缚者", "极高危组别，建议高序列稳固锚点后操作；欲望堕落与自我克制的极端两面。"],
            ["失序之国", "黑皇帝 · 审判者", "序列 4 起可换；扭曲规则漏洞与强制颁布律法禁止的双重秩序博弈。"],
          ],
        },
        deepLinks: [
          {
            href: "/novels/lord-of-the-mysteries?focusSection=sefirah&focusId=sefirah-castle",
            enLabel: "Inspect Sefirah Castle & All 9 Sefirot",
            zhLabel: "前往源质展厅查看九大源质",
          },
          {
            href: "/novels/lord-of-the-mysteries?focusSection=pathway&focusId=error",
            enLabel: "Inspect Error Pathway",
            zhLabel: "查看错误（偷盗者）途径",
          },
        ],
      },
      {
        id: "rituals-anchors-uniqueness",
        enHeading: "4. Advancement Rituals, Anchors & the Price of Divinity",
        zhHeading: "四、晋升仪式、锚点与「神性压倒人性」的终极博弈",
        enParagraphs: [
          "From Sequence 5 upward, digesting the prior potion merely earns the ticket to attempt an Advancement Ritual. A ritual is never an empty tribute to a god—it is an environmental counterweight designed to absorb the psychic shockwave of absorbing a High-Sequence characteristic. Some rituals demand surviving months of isolation or inspiring awe across tens of thousands of witnesses.",
          "Once a Saint reaches Demigod or Angel status, Anchors become even more vital than rituals. Every step toward Sequence 0 amplifies cold, detached godhood while eroding mortal empathy. Believers' prayers, loyal friends, and personal memories act as psychological tethers holding the Beyonder's human identity intact against the primordial psyche.",
        ],
        zhParagraphs: [
          "跨入序列 5 乃至半神后，光靠把前一瓶魔药 100% 消化已经远远不够，必须完成对应序列的「晋升仪式」。仪式不是求神拜佛的过场，而是利用特定时空条件、群体情绪共振或历史节点，去对冲服药瞬间涌入体内的巨大精神冲击。",
          "而在成圣成天使之后，「锚」的重要性甚至超过战斗力本身。位格越接近真神，特性里自带的漠然神性就越会排斥凡人的喜怒哀乐；如果没有虔诚信徒的稳定祈祷形象、或现实中亲密同伴的回忆牵引，哪怕强如天使之王，也会逐渐沦为只剩本能规则的冷酷怪物。",
        ],
        spoilerDeepDive: {
          enTrigger: "High-Sequence Architecture: Sequence 1 Seats, Uniqueness & Above the Sequences",
          zhTrigger: "高序列终点深挖：序列 1 席位、唯一性与「旧日之上」是如何成型的？（含后期设定剧透）",
          enWarning:
            "Spoiler Notice: Covers Sequence 0 ascension requirements and Great Old One / Pillar mechanics revealed in the second half of Book 1.",
          zhWarning:
            "剧透提示：涉及真神登神条件、唯一性激活以及旧日支配者晋升机制。",
          enParagraphs: [
            "Ascending to Sequence 0 requires holding all three Sequence 1 Beyonder Characteristics of a single pathway plus accommodating that pathway's Uniqueness—a singular cosmic singularity embodying the pathway's abstract concept (such as a monocle, a brass-colored die, or a mask-like crown). Because only three Sequence 1 seats exist per pathway, there can never be a Sequence 0 True God while another Sequence 1 Angel remains active in that same lane.",
            "Above Sequence 0 lies the realm of Great Old Ones: accommodating a Sefirah along with the Uniquenesses and one Sequence 1 characteristic of every neighboring pathway inside that Sefirah's group. Only three cosmic positions—Lord of the Mysteries, God Almighty, and Mother Goddess of Depravity (origin of the Brood Hive)—ever held the peak designation of Pillar.",
          ],
          zhParagraphs: [
            "真正踏上「序列 0 真神」王座的条件极其严苛：必须同时集齐本途径全部三份序列 1 非凡特性，并完成本途径「唯一性」的容纳与激活。正因为每条途径最多只有三份序列 1 特性，一旦有人成就真神，同一条途径上就不可能再并存独立活动的序列 1 天使。",
            "而在序列 0 之上，则是「旧日支配者」的领域：需要掌控整座源质，并容纳同一源质组下各相邻途径的唯一性与至少一份序列 1 特性。在这之上，唯有「诡秘之主」「全知全能者」与执掌母巢本源的「堕落母神」站在宇宙规则的顶点，被称为不可轻易复刻的「支柱」。",
          ],
        },
      },
    ],
    faqs: [
      {
        enQ: "Can a Low-Sequence Beyonder drink two different Sequence 9 potions to get double powers?",
        zhQ: "低序列非凡者可以同时喝两份不同的序列 9 魔药来叠加能力吗？",
        enA: "Attempting to consume a second Sequence 9 potion—especially from a non-neighboring pathway—almost guarantees severe spiritual madness or instant loss of control. Even neighboring traits clash violently below High Sequences.",
        zhA: "几乎必死或直接半疯失控。即便强如同一源质组的相邻途径，在低序列混喝特性也会导致能力互斥、精神崩溃。",
      },
      {
        enQ: "What happens if an item or Beyonder dies—does the characteristic disappear forever?",
        zhQ: "如果非凡者粉身碎骨或被彻底抹杀，他体内的非凡特性会永远消失吗？",
        enA: "Never. By the Law of Conservation and Indestructibility, the characteristics condense back into physical form or migrate into nearby objects, forming raw potion ingredients or dangerous Sealed Artifacts.",
        zhA: "不会。根据守恒与不灭定律，特性绝不会凭空消灭，而是会在片刻后重新析出凝结，变成可重新调配魔药的主材料或自带负面效果的封印物。",
      },
      {
        enQ: "Why is Sefirah Castle's Fool–Error–Door trio considered so dangerous to fight?",
        zhQ: "为什么「愚者、错误、门」这组诡秘三途在同阶里极难缠？",
        enA: "Because all three specialize in deception, substitution, spatial evasion, and rule tampering rather than blunt brute force—making direct attrition battles against them notoriously slippery.",
        zhA: "因为这三条途径几乎把「替身欺诈、规则漏洞窃取、空间传送封印」点满，很少跟敌人硬碰硬拼血条，往往在对手还没摸到本体前就已经改写了战场规则。",
      },
    ],
  },
  {
    slug: "reverend-insanity-power-system-explained",
    novelId: "ri",
    category: "ri",
    topic: "power-system",
    enCategoryLabel: "Reverend Insanity",
    zhCategoryLabel: "蛊真人",
    enTopicLabel: "Cultivation Architecture",
    zhTopicLabel: "修仙经济与道痕全解",
    enSpoilerBadge: "Spoiler-Safe + Optional Rank 9 Deep Dive",
    zhSpoilerBadge: "体系详表 + 可选九转深挖",
    seoTitle: "Reverend Insanity Ranks 1–9 & Dao Marks Guide",
    enTitle:
      "Reverend Insanity Power System Explained: Apertures, Ranks 1–9 Essence, Dao Marks & Tribulations",
    zhTitle:
      "《蛊真人》修炼体系全解：空窍资质、九转仙元跃迁、道痕互斥律与十位九转尊者棋局",
    enSubtitle:
      "Why Gu cultivation behaves like ruthless macroeconomic warfare: Aperture grades, Fang Yuan's C-grade workarounds, full Ranks 1–9 essence & tribulation ledger, Killer Move architecture, and Dao Marks.",
    zhSubtitle:
      "为什么蛊界修行本质上是一部冷酷的宏观资源经济学？逐层拆解空窍资质与方源的破局路径、一至九转真元仙元及灾劫周期表、杀招电路逻辑与道痕叠加法则。",
    enDescription:
      "Deep reference guide to Reverend Insanity: Aperture grades table, complete Ranks 1–9 Essence & Tribulation table, Attainment stages, Killer Moves, and Sovereign Immortal Fetus Gu deep dive.",
    zhDescription:
      "《蛊真人》修仙体系权威对照：甲乙丙丁与十绝体空窍详表、一至九转真元仙元与天劫地灾全表、境界宗师级跃迁、仙道杀招逻辑与至尊仙胎蛊深挖。",
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-06",
    readingMinutes: 10,
    keywords: [
      "Reverend Insanity power system",
      "Reverend Insanity cultivation ranks",
      "Dao Marks Reverend Insanity",
      "Immortal Aperture Tribulations",
      "Fang Yuan Grade C aperture",
    ],
    ctaHref: "/novels/reverend-insanity#nine-ranks",
    enCtaLabel: "Open Ranks 1–9 & Ten Venerables Atlas",
    zhCtaLabel: "进入一至九转与十大尊者展区",
    enTakeaways: [
      "Gu worms are physical fragments of the Great Dao rather than free magic spells—every worm imposes ongoing feeding, refining, and essence upkeep costs.",
      "Fang Yuan's starting 44% Grade C aperture forced systematic workarounds (Liquor Worm, Relic Gu, and Blood Skull / Man-Beast Life Burial Gu) rather than brute meditation.",
      "Crossing Rank 5 into Rank 6 Immortal Ascension shatters the mortal aperture into a self-contained Blessed Land or Grotto-Heaven with accelerated time flow and periodic Tribulations.",
      "Dao Marks govern all Immortal combat: conflicting marks cancel power out, while stacked single-path marks multiply Killer Move lethality exponentially.",
    ],
    zhTakeaways: [
      "蛊虫不是免费外挂，而是有血有肉的大道碎片——「养、炼、用」三大成本直接决定了蛊师几乎每时每刻都在算经济账。",
      "方源开局仅 44% 丙等资质，他靠酒虫精炼真元、舍利蛊强冲小境界，以及突破底线的体质改造手段硬生生改写上限。",
      "五转升六转是生死分水岭：踏碎凡俗空窍化出福地或洞天，从此进入「仙窍自产仙元、时间流速加快、定时降下灾劫」的全新维度。",
      "蛊仙胜负由「道痕」与「流派境界」共同决定：异种道痕互斥削弱战力，而同流派道痕叠加与杀招搭配能打出指数级压制。",
    ],
    sections: [
      {
        id: "nurture-refine-use-economics",
        enHeading: "1. Nurture, Refine, Use: Why Power Is Always a Supply-Chain Problem",
        zhHeading: "一、养、炼、用三大铁律：为什么方源永远在算收益账？",
        enParagraphs: [
          "Most Xianxia novels treat spiritual energy as an infinite atmospheric ocean waiting to be inhaled. Reverend Insanity flips that premise upside down: humans cannot generate magical laws on their own. Instead, Gu worms serve as living, consumable fragments of the Great Dao, and every single worm comes with three relentless logistical bottlenecks—Nurture, Refine, and Use.",
          "A Gu worm must eat specialized food on a strict schedule or it withers and dies; refining a new Gu demands rare materials and carries brutal failure rates; and activating a Gu drains finite Primeval Essence from the cultivator's Aperture. Even a Rank 6 Immortal Gu is useless—or worse, a financial liability—if its owner goes bankrupt trying to feed it. Fang Yuan's famous obsession with Primeval Stones and Immortal Essence Stones is not greed for its own sake; it is rational survival math inside a predatory ecosystem.",
        ],
        zhParagraphs: [
          "传统修仙小说往往把灵气写成取之不尽的空气，主角打坐百年就能自然破境；而《蛊真人》开篇就把修炼写成了一场极度残酷的供应链战争。人本身不产生术法，真正承载天地规则的是「蛊」——而每一只蛊虫都背着**「养、炼、用」**三座大山。",
          "养蛊要按时按量喂食特定稀缺材料，断顿即饿死；炼蛊不仅烧光身家，还极易失败反噬；用蛊则要看空窍真元是否跟得上消耗。哪怕白送你一只六转仙蛊，如果你养不起它的食谱、催不动它的仙元消耗，它就只是一块随时反噬主人的烫手山芋。理解了这套成本逻辑，你就会明白为什么方源对每一块元石、每一笔交易都算计到毫厘。",
        ],
      },
      {
        id: "aperture-aptitude-workarounds",
        enHeading: "2. Mortal Aptitude Grades & How Fang Yuan Broke His C-Grade Ceiling",
        zhHeading: "二、空窍资质残酷分级：方源如何硬改 44% 丙等命格？",
        enParagraphs: [
          "At fifteen, every clan youth undergoes the Awakening Ceremony to discover their Aperture's primeval essence capacity. Because essence recovery speed scales proportionally with total capacity, Grade A prodigies (80–99%) cultivate exponentially faster than Grade C youths (40–59%) and almost effortlessly reach Rank 4–5 with clan backing.",
          "Reborn with only a 44% Grade C aperture—mocked by his elders while his twin brother Fang Zheng drew a coveted Grade A talent—Fang Yuan bypassed meditation bottlenecks through sheer tactical arbitrage: using Liquor Worm to refine primeval essence one small realm higher, buying Relic Gu to force instantaneous small-stage breakthroughs, and ultimately sacrificing his own clan's bloodline through ruthless forbidden methods to shatter his mortal cap.",
        ],
        zhParagraphs: [
          "十五岁开窍大典几乎宣判了一名凡人蛊师的命运：甲等（80%–99%）不仅是初始储量翻倍，更意味着真元自动恢复速度成倍碾压乙丙丁等，宗族资源也会天然向其倾斜。方源重生归来时，面对的是四成四的丙等残躯，以及身怀甲等资质、被全族众星捧月的弟弟方正。",
          "换作常人，丙等资质大多终老二转；但方源靠五百年经验把「绕过规则」做到了极致：早期用酒虫强行精炼提升真元品质以战养战，攒元石扫货舍利蛊跳过漫长水磨功夫，最终更不惜血洗青茅山完成人兽葬生与血颅换骨，用铁血代价撕碎了先天资质的枷锁。",
        ],
        table: {
          enCaption: "Table 1 · Mortal Aperture Grades & Progression Ceilings",
          zhCaption: "表 1 · 蛊师开窍资质等级、真元上限与破局路径",
          enHeaders: ["Aptitude Grade", "Essence Capacity", "Typical Ceiling", "Canonical Example & Reality"],
          zhHeaders: ["资质等级", "空窍真元占比", "常规修为上限", "代表人物与现实处境"],
          enRows: [
            ["Ten Extreme Physiques", "100% Pure Essence", "Rank 6+ (or fatal explosion)", "Bai Ningbing (Northern Dark Ice Soul); phenomenal power shadowed by lethal aperture bursting."],
            ["Grade A", "80% – 99%", "Rank 5 Peak", "Gu Yue Fang Zheng; prized clan heirs receiving priority primeval stone stipends."],
            ["Grade B", "60% – 79%", "Rank 3 – Rank 4", "Clan elders and sect backbones; requires rare fortune to glimpse Rank 5."],
            ["Grade C", "40% – 59%", "Rank 2 – Rank 3", "Fang Yuan's starting 44% body—forced to rely on Liquor Worm, Relic Gu, and ruthless plunder."],
            ["Grade D", "20% – 39%", "Rank 1 – Rank 2", "Barely able to sustain one or two utility Gu; typically relegated to clan logistics."],
          ],
          zhRows: [
            ["十绝奇体", "100% 十成满窍", "必成蛊仙 / 爆体", "白凝冰（北冥冰魄体）；修行速度堪称怪物，但随时面临空窍撑爆绝境。"],
            ["甲等资质", "80% – 99%", "五转巅峰", "古月方正等家族重点天骄，享最高元石配额，有望冲击五转乃至升仙。"],
            ["乙等资质", "60% – 79%", "三转至四转", "各大山寨与宗门的中坚长老，无大奇遇极难触及五转门槛。"],
            ["丙等资质", "40% – 59%", "二转至三转", "方源开局四成四残躯；靠酒虫、舍利蛊与极限掠夺强行改写命运。"],
            ["丁等资质", "20% – 39%", "一转至二转", "真元捉襟见肘，多止步于低阶辅助与家族后勤杂役。"],
          ],
        },
        deepLinks: [
          {
            href: "/novels/reverend-insanity?focusSection=ri-gu&focusId=cicada",
            enLabel: "Inspect Spring Autumn Cicada & Iconic Gu",
            zhLabel: "前往查看春秋蝉与传世名蛊",
          },
        ],
      },
      {
        id: "ranks-1-to-9-tribulations",
        enHeading: "3. Complete Ranks 1–9 Essence, Aperture Physics & Tribulation Cadence",
        zhHeading: "三、一至九转全周期对照：从真元到福地洞天与灾劫时钟",
        enParagraphs: [
          "Crossing from Rank 5 Peak to Rank 6 Gu Immortal is the most transformative moment in Reverend Insanity. The cultivator must draw down Heaven Qi and Earth Qi, harmonize them with their own Human Qi, shatter their mortal aperture, and plant their Vital Gu inside to birth a miniature living world—an Immortal Aperture.",
          "Inside a Rank 6–7 Blessed Land or Rank 8 Grotto-Heaven, time runs dramatically faster than in the Five Regions outside (allowing rapid resource farming), yet that very blessing carries a ticking clock: every fixed cycle in aperture time triggers an Earthly Calamity, Heavenly Tribulation, Grand Tribulation, or Myriad Tribulation. Passing tribulations carves fresh Dao Marks onto the Immortal's body; failing erases them.",
        ],
        zhParagraphs: [
          "从五转巅峰跨入六转「升仙」，是整套修炼体系最壮阔的跃迁。蛊师必须引天地二气入体，与自身积累的人气三气合一，在生死一瞬间踏碎凡俗空窍、融入本命蛊，于体内开辟一方真实可孕育草木兽群的「仙窍」（六七转为福地，八转为洞天）。",
          "仙窍内时间流速远快于五域外界，便于迅速积攒资源；但代价是每隔固定仙窍时间周期，天意就会在内部降下地灾、天劫乃至浩劫与万劫。灾劫既要命，也是蛊仙获取大量道痕、拓宽福地疆域的唯一常规快车道——越逆天的体质与仙窍，天意降下的劫难就越恐怖。",
        ],
        table: {
          enCaption: "Table 2 · Complete Ranks 1–9 Cultivation, Essence & Tribulation Ledger",
          zhCaption: "表 2 · 一至九转真元仙元、仙窍空间与灾劫全览表",
          enHeaders: ["Rank", "Essence Tier", "Aperture State", "Tribulation / Advancement Threshold"],
          zhHeaders: ["转数", "真元 / 仙元层级", "空窍 / 仙窍形态", "晋升与灾劫节点"],
          enRows: [
            ["Rank 1 – 3", "Green Copper → Red Iron → White Silver", "Mortal Aperture (Initial → Peak)", "Refining aperture walls with Primeval Essence; relies heavily on Primeval Stones."],
            ["Rank 4", "Yellow Gold Primeval Essence", "Reinforced Mortal Aperture", "Major clan-elder tier; mortal combat scales into wide-area Gu Killer Moves."],
            ["Rank 5", "Purple Crystal Primeval Essence", "Peak Mortal Aperture", "Mortal ceiling; requires balancing Heaven, Earth & Human Qi for Immortal Ascension."],
            ["Rank 6", "Green Grape Immortal Essence", "Blessed Land (Lower–High Grade)", "1st–3rd Earthly Calamities & Heavenly Tribulations; 1 Immortal Essence Bead = vast mortal fortune."],
            ["Rank 7", "Red Date Immortal Essence", "Expanded Blessed Land", "Passed first 3 Heavenly Tribulations; faces heavier calamities every decade of aperture time."],
            ["Rank 8", "White Litchi Immortal Essence", "Grotto-Heaven (World-Grade)", "Faces Grand Tribulations (10-year intervals) & Myriad Tribulations (100-year intervals); peak Five Regions powers."],
            ["Rank 9", "Yellow Apricot Sovereign Essence", "Supreme Venerable Grotto-Heaven", "Requires passing three Myriad Tribulations + Dao Lord blockade; only 10 arose in 3 million years."],
          ],
          zhRows: [
            ["一至三转", "青铜 → 红铁 → 白银真元", "凡俗空窍", "以真元持续冲刷温养窍壁，依赖元石补充，奠定单流派战斗基础。"],
            ["四转", "黄金真元", "强化凡窍", "地方大族长老或顶级散修水准，凡道杀招成型，开始具备以一敌百之势。"],
            ["五转", "紫晶真元", "凡俗顶点空窍", "凡人蛊师天花板；冲击六转需引天地二气共振，九死一生。"],
            ["六转", "青提仙元", "福地（下中上三等）", "正式成仙！体内生出福地与青提仙元，迎来周期性地灾与天劫考验。"],
            ["七转", "红枣仙元", "扩张福地", "渡过三场天劫晋升七转，战力与底蕴质变，五域一流强者中坚。"],
            ["八转", "白荔枝仙元", "洞天（小世界）", "需扛过十载一「浩劫」、百载一「万劫」，已是横压一方的超级巨擘。"],
            ["九转", "黄杏仙元", "无上尊者洞天", "需渡尽三重万劫并突破大道封锁；三百万年仅十位尊者登顶。"],
          ],
        },
        deepLinks: [
          {
            href: "/novels/reverend-insanity?focusSection=ri-rank&focusId=rank-6",
            enLabel: "Inspect Rank 6 Ascension & Tribulations",
            zhLabel: "查看六转升仙与灾劫细节",
          },
          {
            href: "/novels/reverend-insanity?focusSection=ri-venerable&focusId=primordial-origin",
            enLabel: "Browse the Ten Rank 9 Venerables",
            zhLabel: "查看十位九转尊者档案",
          },
        ],
      },
      {
        id: "attainment-killer-moves-dao-marks",
        enHeading: "4. Attainment Realms, Killer Moves & Dao Mark Compatibility",
        zhHeading: "四、流派境界、杀招电路逻辑与道痕互斥铁律",
        enParagraphs: [
          "Why can a Grandmaster refine Gu using unconventional substitutes while an Ordinary Gu Immortal blindly copies fixed recipes? Attainment represents intuitive mastery over a Path's underlying laws—climbing from Ordinary, Master, Grandmaster, Great Grandmaster, Quasi-Supreme, Supreme Grandmaster, all the way to Rank 9 Dao Lord (who can refine and command all natural Dao Marks of their path across the world).",
          "In combat, Gu Immortals assemble Immortal Gu and dozens of mortal Gu into compound Killer Moves, much like wiring an operating circuit where an Immortal Gu serves as the CPU and mortal Gu act as amplifiers, triggers, and buffers. Yet every non-compatible Dao Mark etched onto an Immortal's body actively repels foreign paths—creating a strict specialization rule that defines the entire Five Regions.",
        ],
        zhParagraphs: [
          "同样手里握着六转仙蛊，为什么「普通」境界只能照搬死板食谱和固定杀招，而「宗师、大宗师乃至无上大宗师」却能以意念推演替代材料、随手创出新杀招？原因在于**流派境界**代表了你对天地大道规律的直观理解深度——到了九转「道主」级，甚至能直接炼化天地间本流派的自然道痕为己用。",
          "而决定日常斗法上限的「仙道杀招」，本质上就像一套精密编排的硬件程序：一两只仙蛊是核心处理器，几十上百只凡蛊是分流器、缓冲阀与触发电路；一旦顺序报错或受敌方干扰，杀招反噬足以重伤自身。同时，正常蛊仙体内刻下的不同流派道痕会互相排斥抵消，因此绝大部分强者只能专修一流，绝不敢贪多嚼不烂。",
        ],
        quote: {
          enText:
            "“Perseverance! Because of perseverance, a small stream wears down boulders; because of perseverance, a mortal walks past Heaven and Earth’s chains.”",
          zhText: "“天地虽大，比不过人的野心；命运虽强，比不过人的坚持！”（《人祖传》· 坚持蛊）",
          enSource: "The Legends of Ren Zu · Reverse Flow River Arc",
          zhSource: "《人祖传》寓言 · 逆流河与坚持蛊",
          enAnalysis:
            "The Legends of Ren Zu is never mere bedtime folklore inside Reverend Insanity—it is Gu Zhen Ren's Human Path scripture. Every parable about Cognition, Rules & Regulation, Self Gu, and Perseverance foreshadows real Immortal-level mechanics while articulating the philosophical backbone of Fang Yuan's defiance.",
          zhAnalysis:
            "《人祖传》在全书绝非闲笔点缀，它既是古人留下的「人道传承秘典」，也是作者用来点破全书主旨的哲学寓言。无论是规矩蛊、自己蛊还是逆流河上的坚持蛊，几乎都在后期化作了影响天地格局的真实杀招与修行理念。",
        },
        spoilerDeepDive: {
          enTrigger: "Dao Mark Architecture: Why the Sovereign Immortal Fetus Gu Breaks the World's Physics",
          zhTrigger: "后期体系核心深挖：为什么「至尊仙胎蛊」能彻底颠覆蛊界道痕规律？（含中期重大剧透）",
          enWarning:
            "Spoiler Notice: Discusses the Rank 9 Sovereign Immortal Fetus Gu from Yi Tian Mountain & late-book cultivation.",
          zhWarning:
            "剧透提示：涉及义天山之后的九转至尊仙胎蛊与后期全流派兼修机制。",
          enParagraphs: [
            "Every normal Gu Immortal is trapped by Dao Mark Mutual Exclusion: if you stack Fire Path marks alongside Water Path marks, they actively cancel each other out during Killer Move activation. That hard ceiling forces the world into specialized monocultures.",
            "Spectral Soul Demon Venerable engineered the Rank 9 Sovereign Immortal Fetus Gu specifically to violate that law. Its resulting Sovereign Immortal Body grants non-conflicting Dao Marks across every single path simultaneously—meaning Fang Yuan can fuse Time, Sword, Transformation, Refinement, and Qi moves inside one unified Killer Move without internal backlash, at the terrifying economic price of feeding an apex aperture whose hunger dwarfs entire super-clans.",
          ],
          zhParagraphs: [
            "普通蛊仙最大的死穴，就是「道痕互斥」——体内的火道道痕与水道道痕一碰面就会打架抵消，强行双修往往事倍功半，所以天庭与五域巨头几乎都只能一条道走到黑。",
            "而幽魂魔尊倾尽十万年谋划炼出的九转「至尊仙胎蛊」，恰恰打破了这条天地铁律：它赋予宿主「全流派道痕互不排斥」的逆天仙躯。这意味着方源可以把宙道、剑道、变化道、炼道乃至气道杀招毫无损耗地叠在一起释放，战力呈几何级暴增；当然，代价也同样可怕——这具至尊仙窍的吞并饥饿感与天劫强度，远非一般超级势力所能供养。",
          ],
        },
        deepLinks: [
          {
            href: "/novels/reverend-insanity?focusSection=ri-gu&focusId=sovereign-fetus",
            enLabel: "Inspect Sovereign Immortal Fetus Gu",
            zhLabel: "查看至尊仙胎蛊档案",
          },
        ],
      },
    ],
    faqs: [
      {
        enQ: "Why did only ten people reach Rank 9 Venerable across three million years?",
        zhQ: "为什么三百万年漫长历史上，只诞生了十位九转尊者？",
        enA: "Advancing to Rank 9 requires surviving three Myriad Tribulations, reaching Supreme Grandmaster attainment in a path, and breaking through Fate Gu's cosmic blockade—plus resources accumulated over millennia.",
        zhA: "因为升九转不仅要扛过三次恐怖的「万劫」，还要求本流派达到「无上大宗师」境界，并在宿命蛊存在时跨过极苛刻的天命封锁与资源门槛。",
      },
      {
        enQ: "Does Immortal Essence completely replace Primeval Stones after Rank 6?",
        zhQ: "六转成仙之后，凡人用的元石是不是彻底没用了？",
        enA: "Not completely—mortal clans still trade in Primeval Stones, while Gu Immortals use Immortal Essence Stones as universal currency in Treasure Yellow Heaven and inside Blessed Lands where mortal Gu still perform supporting tasks.",
        zhA: "在蛊仙自己的福地经营与凡蛊辅助环节仍有用途，但仙道层面的通用硬通货已经全面升级为「仙元石」（可在宝黄天内跨五域交易仙蛊与仙材）。",
      },
      {
        enQ: "Are Rank 9 Killer Moves always stronger than a single Immortal Gu?",
        zhQ: "为什么蛊仙一定要费心组「仙道杀招」，不能只靠单只仙蛊战斗？",
        enA: "An individual Immortal Gu usually has a single rigid effect and massive essence consumption. Killer Moves combine multiple Gu to multiply effects, patch weaknesses, and reduce per-cast vulnerability.",
        zhA: "单只仙蛊功能单一且极其耗费仙元，容易被对手针对克制；把核心仙蛊与数十上百只凡蛊编成「杀招」，才能发挥成倍威力并掩盖单一破绽。",
      },
    ],
  },
  {
    slug: "lotm-vs-reverend-insanity-worldbuilding",
    novelId: "cross-work",
    category: "comparison",
    topic: "comparison",
    enCategoryLabel: "Comparative Essay",
    zhCategoryLabel: "跨作对比",
    enTopicLabel: "Structural Analysis",
    zhTopicLabel: "双作八维对比",
    enSpoilerBadge: "Spoiler-Safe + Climax Comparison Toggle",
    zhSpoilerBadge: "防剧透对比 + 可选高潮结构深挖",
    seoTitle: "Lord of the Mysteries vs Reverend Insanity Guide",
    enTitle:
      "Lord of the Mysteries vs. Reverend Insanity: Eight-Dimension Worldbuilding & Philosophy Comparison",
    zhTitle:
      "《诡秘之主》与《蛊真人》深度对比：两座东方网文巅峰的八维规则、代价机制与哲学对位",
    enSubtitle:
      "Why both masterpieces defeat power inflation without resembling each other—dissecting psychological corruption vs. thermodynamic scarcity, Klein vs. Fang Yuan, and ensemble irony vs. solitary game theory.",
    zhSubtitle:
      "两部画风南辕北辙的作品为何并称网文体系双璧？从力量代价、经济引擎、主角道德罗盘、群像 vs. 独行结构到读者选书诊断，做一次真正硬核的八维拆解。",
    enDescription:
      "Comprehensive comparative analysis of Lord of the Mysteries and Reverend Insanity: 8-dimension comparison table, protagonist psychology quotes, climax pacing deep dive, and reader diagnostic matrix.",
    zhDescription:
      "深度对比《诡秘之主》与《蛊真人》：含八维设定对比总表、克莱恩与方源精神内核精读、第一卷与三王传承高潮结构剖析，以及新读者入坑诊断表。",
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-06",
    readingMinutes: 8,
    keywords: [
      "Lord of the Mysteries vs Reverend Insanity",
      "Klein Moretti vs Fang Yuan",
      "best Chinese web novels comparison",
      "Chinese web fiction worldbuilding analysis",
    ],
    ctaHref: "/exhibitions",
    enCtaLabel: "Browse Both Exhibitions & Full Catalog",
    zhCtaLabel: "进入全站展厅目录对比",
    enTakeaways: [
      "Neither novel allows arbitrary willpower breakthroughs: both enforce strict conservation laws that keep early, mid, and endgame stakes coherent.",
      "Lord of the Mysteries builds tension through metaphysical corruption and hidden knowledge; Reverend Insanity builds tension through finite resource scarcity and predatory politics.",
      "Klein Moretti wears godlike masks to protect ordinary human empathy; Fang Yuan strips away sentiment so no external bond can become leverage against his pursuit of Eternal Life.",
      "Use the 8-dimension matrix and diagnostic chart below to pick the right entry point for your current reading mood.",
    ],
    zhTakeaways: [
      "两部作品都彻底拒绝「靠吼一声爆种升级」：力量背后全部挂着严密的守恒律、成本账与不可逆代价。",
      "《诡秘之主》的压迫感来自「越知晓真相越容易精神污染失控」；《蛊真人》的压迫感来自「资源总量有限、万劫随时降临与天意博弈」。",
      "克莱恩高坐灰雾披上神明面具，只为守护内心那一点普通人性的温度；方源主动剥离一切情义牵绊，是为了不让任何软肋阻碍自己对「永生」的求索。",
      "两书并非非此即彼，文末附有适合不同阅读口味的选书诊断对照表。",
    ],
    sections: [
      {
        id: "eight-dimension-matrix",
        enHeading: "1. Eight-Dimension Structural Comparison Matrix",
        zhHeading: "一、双作八维硬核对比总表：它们究竟好在哪里？",
        enParagraphs: [
          "Readers constantly pair Lord of the Mysteries and Reverend Insanity atop English and Chinese recommendation charts, even though one wears Victorian gaslight horror and the other wears classical Daoist xianxia robes. The secret behind their shared acclaim is architectural discipline: both authors treat worldbuilding not as cosmetic lore, but as a binding contract enforced on heroes and villains alike.",
          "Before zooming into individual themes, compare how the two universes construct power, economics, narration, and entry pacing side by side:",
        ],
        zhParagraphs: [
          "无论在中文网文圈还是海外 WebNovel 榜单，《诡秘之主》和《蛊真人》都常年被并排推在最前面。奇怪的是，它们的表面元素几乎毫无交集——一个写蒸汽列车、塔罗牌与旧日低语，一个写山寨宗族、奇蛊炼制与五域尊者。",
          "之所以能产生同等量级的共鸣，核心在于两位作者都把「世界观规则」当成不可违背的物理契约：主角没有免死金牌，反派也不降智送经验。先看下面这张八维对比表，一眼看清两座体系的底层差异：",
        ],
        table: {
          enCaption: "Table 1 · Lord of the Mysteries vs. Reverend Insanity — 8 Dimensions",
          zhCaption: "表 1 · 《诡秘之主》与《蛊真人》八维体系结构对照表",
          enHeaders: ["Dimension", "Lord of the Mysteries", "Reverend Insanity"],
          zhHeaders: ["对比维度", "《诡秘之主》", "《蛊真人》"],
          enRows: [
            ["Power Source", "External Beyonder Characteristics brewed into 22 Sequence potions.", "External Gu worms (Great Dao fragments) fueled by Aperture essence."],
            ["Hard Constraint", "Madness, Loss of Control, and residual wills inside every potion.", "Nurture/Refine supply costs, Dao Mark exclusion, and Aperture Tribulations."],
            ["Economic Engine", "Loen Pounds, Church stipends, black-market formulas, Tarot barter.", "Primeval Stones, Immortal Essence Stones, Blessed Land yields, Treasure Yellow Heaven."],
            ["World Scale", "Victorian cities, Five Seas, Astral/Spirit Worlds, 5 Epochs.", "Five Regions & Two Heavens spanning 3 million years of Venerable chess."],
            ["Protagonist Ethos", "Empathetic pragmatist fighting to stay human while playing a deity.", "Unapologetic egoist stripping away morality to pursue Eternal Life."],
            ["Narrative Engine", "Investigative mystery + dramatic irony inside ensemble Tarot meetings.", "Tactical resource arbitrage + multi-faction scheming + Ren Zu parables."],
            ["Antagonist Logic", "Ancient Angels, Hidden Organizations, and scheming Outer Deities.", "Self-interested Elders, Super Clans, Heavenly Court, and Heaven's Will."],
            ["Entry Curve", "Slow Victorian worldbuilding (Ch. 1–60) leading to dense mystery payoffs.", "Sharp immediate conflict (Ch. 1–50) with ruthless moral tone from page one."],
          ],
          zhRows: [
            ["力量载体", "体外非凡特性调配而成的 22 条魔药序列。", "体外承载天地大道碎片的蛊虫，需空窍真元/仙元驱动。"],
            ["核心硬约束", "精神污染、不可逆失控与魔药内残留的古老意志。", "养炼用高昂供养成本、道痕互斥以及周期性天劫地灾。"],
            ["经济引擎", "鲁恩金镑、教会周薪、黑市配方、塔罗会跨地域易物。", "元石、仙元石、福地洞天产出以及跨五域互联的「宝黄天」。"],
            ["世界尺度", "维多利亚工业都市、五海航线、灵界星界与五纪元历史地层。", "五域两天宏观大陆与跨越三百万年的十位尊者历史棋局。"],
            ["主角底色", "心怀悲悯的谨慎扮演者：披神明外壳，守凡人底线。", "极度清醒的孤高求道者：舍弃世俗牵绊，唯求永恒永生。"],
            ["叙事驱动力", "悬疑侦探推理 + 塔罗会高维信息差的戏剧反讽。", "冷酷利益算计 + 多方势力合纵连横 + 《人祖传》寓言互文。"],
            ["反派智商", "活过千年的老阴谋家、隐秘教会与不可直视的外神。", "精明老辣的族老、超级宗门首脑、天庭巨头与天地本意。"],
            ["入坑节奏", "前 40–60 章生活流慢热打底，卷末集中引爆所有伏笔。", "开篇即高冲突、高密度博弈，第一天便定下冷硬反套路基调。"],
          ],
        },
      },
      {
        id: "corruption-vs-scarcity",
        enHeading: "2. Metaphysical Corruption vs. Thermodynamic Scarcity",
        zhHeading: "二、精神污染 vs. 资源稀缺：两种完全不同的压迫感来源",
        enParagraphs: [
          "Both authors solved the classic 'level 99 boredom' problem in opposite ways. In Lord of the Mysteries, advancing upward actually makes your mind more fragile—knowledge itself behaves like ionizing radiation. Knowing the true name of an Outer Deity or staring blindly at a Mythical Creature Form can melt your sanity regardless of how many Sequence 5 spells you know.",
          "In Reverend Insanity, Gu Zhen Ren keeps high-rank cultivators perpetually cornered through macroeconomic scarcity and Heaven's Will. Becoming a Rank 6 Immortal does not make you comfortable; it traps you inside an accelerating internal clock where passing a Heavenly Tribulation barely buys enough time to prepare for the next, deadlier storm—while rival Immortals hunt your Blessed Land for its Dao Marks.",
        ],
        zhParagraphs: [
          "长篇玄幻最怕写到后期主角无敌后索然无味，而这两部书各自找到了截然不同的解决方案。《诡秘之主》采用的是「知识即辐射」——在这里，知道得越多反而越危险。哪怕你手段再多，只要在未达标时直视上位存在或窥探禁忌历史，精神防线就会当场崩溃。",
          "而《蛊真人》用的是「阶层跃迁但债务翻倍」：你以为五转成仙就能逍遥天地？实际上刚成六转，福地时间流速加快、十载一小劫百年一大劫立刻倒计时，手里的仙蛊天天张嘴要昂贵食粮，外界还有八转老怪随时准备把你的福地吞了涨道痕。两位作者分别把「向内对抗疯狂」与「向外争夺一线生机」推到了极致。",
        ],
      },
      {
        id: "klein-vs-fang-yuan",
        enHeading: "3. Klein Moretti and Fang Yuan: Opposing Answers to Cosmic Indifference",
        zhHeading: "三、克莱恩与方源：面对冰冷世界观的两种回答",
        enParagraphs: [
          "Placed inside universes where human life is cheap and ancient monsters pull hidden strings, Klein and Fang Yuan make opposite existential choices. Klein clings fiercely to his everyday humanity: he remembers good food, honors fallen Nighthawks, protects his siblings from cosmic truth, and treats divinity as a reluctant burden needed to shield the ordinary world.",
          "Fang Yuan, tempered by five hundred harsh years before using the Spring Autumn Cicada, rejects every external tether precisely because any bond can be weaponized by stronger chess players. Whether readers love or recoil from Fang Yuan, his philosophy is chillingly consistent: reputation, righteousness, and cruelty are all interchangeable tools toward one impossible goal—Eternal Life.",
        ],
        zhParagraphs: [
          "把两位主角放在同样冷酷、人命如草芥的宏大宇宙里，克莱恩与方源交出了完全相反的答卷。克莱恩始终不肯放弃「作为一个普通人活过」的证明——他惦记着弟妹、记住战友的牺牲、甚至在成为高位存在后依然怀念家乡的烟火味，神格对他而言是一副必须咬牙扛起的重担。",
          "而历经五百年沧桑的方源，则选择把一切会被拿捏的软肋彻底切除。在他眼中，正道大义与魔道恶名不过是强者写给弱者看的规则工具，连自己的生死荣辱都能随时折算成筹码——唯独对「永生」那近乎纯白又冷酷的执念，五百年来未曾动摇一分。",
        ],
        quote: {
          enText:
            "Klein protects his human anchors so he does not become a monster on the throne; Fang Yuan burns away every anchor so nothing on earth can ever hold him hostage.",
          zhText: "克莱恩死死抓住「人性的锚」，防止自己在神座上变成怪物；方源亲手斩断「一切软肋」，不让世间任何事物成为自己的掣肘。",
          enSource: "MERIDIAN Comparative Note · Protagonist Moral Architecture",
          zhSource: "MERIDIAN 跨作人物弧线对比笔记",
          enAnalysis:
            "Comparing them reveals why neither character feels flat: Klein's empathy is constantly tested by strategic necessity, while Fang Yuan's ruthlessness is constantly tested by overwhelming odds where quitting would be far easier.",
          zhAnalysis:
            "把这两人放在一起看，你更能体会角色塑造的张力：克莱恩的温柔不是无脑圣母，他也在残酷权衡后痛下杀手；方源的冷血也不是无脑滥杀，他在绝境里的坚持与自制力同样惊心动魄。",
        },
      },
      {
        id: "which-to-read-first",
        enHeading: "4. Diagnostic Guide: Which Exhibition & Novel Fits Your Taste?",
        zhHeading: "四、选书诊断：先入哪部坑，或先逛哪座展厅？",
        enParagraphs: [
          "Both stories reward patience, yet they appeal to very different reading moods. Use the diagnostic breakdown below to decide which novel (and which interactive MERIDIAN exhibition) to open first:",
        ],
        zhParagraphs: [
          "两部作品都非常值得投入时间，但它们最适合的阅读心境截然不同。下面这份选书对照表可以帮助你快速决定先翻哪一部：",
        ],
        table: {
          enCaption: "Table 2 · Reader Preference Diagnostic",
          zhCaption: "表 2 · 读者偏好与入坑选择对照表",
          enHeaders: ["If You Love...", "Start With", "Best MERIDIAN Entry Section"],
          zhHeaders: ["如果你更偏爱……", "优先推荐作品", "最推荐先看的展厅板块"],
          enRows: [
            ["Victorian detective mystery, rich ensemble casts & dramatic irony", "Lord of the Mysteries", "Tab 02 (22 Pathways) & Tab 04 (Tarot Club Dossiers)"],
            ["Cutthroat anti-hero outwitting, economic schemes & Daoist parables", "Reverend Insanity", "Tab 02 (Ranks 1–9 Ladder) & Tab 04 (Fang Yuan & Ren Zu)"],
            ["Sympathetic protagonist trying to stay good in a dark universe", "Lord of the Mysteries", "Tab 01 (Overview & Dunn/Klein ethos)"],
            ["Uncompromising strategic realism where morals never hand out free wins", "Reverend Insanity", "Tab 03 (Gu & 6-Axis Combat Lab)"],
          ],
          zhRows: [
            ["维多利亚侦探悬疑、群像成长与塔罗会高维装逼反差感", "《诡秘之主》", "02 · 22途径图谱 与 04 · 塔罗会档案"],
            ["极致清醒反套路智斗、冷酷资源博弈与《人祖传》宿命寓言", "《蛊真人》", "02 · 九转与尊者阶梯 与 04 · 方源诗志与五域"],
            ["在黑暗克系世界里依然守望人性底线的细腻情感羁绊", "《诡秘之主》", "01 · 概览与核心铁律"],
            ["毫无妥协、只看实力与布局的硬核博弈与逆天改命", "《蛊真人》", "03 · 名蛊与战力实验台"],
          ],
        },
        spoilerDeepDive: {
          enTrigger: "Structural Payoff Comparison: Tingen Finale vs. Three Kings Inheritance",
          zhTrigger: "结构学深挖：廷根市卷末收束 vs. 三王传承布局（含经典篇章结构剧透）",
          enWarning:
            "Spoiler Notice: Contrasts the narrative mechanics of Volume 1's climax in LotM and Book 2's Three Kings climax in Reverend Insanity.",
          zhWarning:
            "剧透提示：对比《诡秘》第一卷收尾与《蛊真人》三王传承的剧情结构手法。",
          enParagraphs: [
            "Lord of the Mysteries closes Volume 1 like a precision clockwork tragedy: clues you dismissed fifty chapters earlier suddenly reveal an invisible quill writing the characters' fates, culminating in heartbreaking sacrifice and Klein waking alone beneath a grave.",
            "Reverend Insanity closes Book 2's Three Kings Inheritance like a high-wire heist under impossible odds: surrounded by righteous immortals and demonic monsters with zero allies, Fang Yuan weaponizes everyone's assumptions and pulls off an audacious refinement of Fixed Immortal Travel Gu mid-crisis—turning sheer desperation into iconic triumph.",
          ],
          zhParagraphs: [
            "《诡秘之主》第一卷的结尾像一场走完最后一步的精密机械悲剧：前几十章被你当成日常杂音的小细节突然全部串成无形羽毛笔的书写轨迹，最终落脚在队友的牺牲与克莱恩独自破土而出的苍凉背影上。",
            "而《蛊真人》第二卷「三王传承」的收尾则是一场悬崖钢丝上的极限反杀：四面皆敌、退路全断之际，方源反过来利用所有正魔强者的猜忌心理，在绝境中心如止水当众强炼「定仙游」仙蛊破空而去——一个让人悲怆落泪，一个让人头皮发麻，各自把自己的叙事美学推到了巅峰。",
          ],
        },
        deepLinks: [
          {
            href: "/novels/lord-of-the-mysteries",
            enLabel: "Enter Lord of the Mysteries Exhibit",
            zhLabel: "进入《诡秘之主》展厅",
          },
          {
            href: "/novels/reverend-insanity",
            enLabel: "Enter Reverend Insanity Exhibit",
            zhLabel: "进入《蛊真人》展厅",
          },
        ],
      },
    ],
    faqs: [
      {
        enQ: "Which novel is longer and which one is actually finished?",
        zhQ: "这两部小说哪一部更长？目前完结情况如何？",
        enA: "Lord of the Mysteries (Book 1) is complete at 1,432 chapters with a completed sequel (Circle of Inevitability). Reverend Insanity spans 2,334 chapters and remains indefinitely paused on hiatus—yet its existing arcs already contain unforgettable, self-contained peaks.",
        zhA: "《诡秘之主》第一部 1432 章已完整完结（第二部《宿命之环》也已完结）；《蛊真人》共 2334 章目前处于无限期停更状态，但已写出的五大卷（尤其是青茅山、三王传承、义天山、逆流河、宿命之战）本身已极其完整震撼。",
      },
      {
        enQ: "Is Reverend Insanity much darker than Lord of the Mysteries?",
        zhQ: "《蛊真人》的暗黑程度比《诡秘之主》高很多吗？",
        enA: "Morally, yes: Reverend Insanity features an unapologetic villain protagonist who commits ruthless acts purely for strategic gain. Lord of the Mysteries contains cosmic horror and body horror, yet its protagonist maintains strong empathy and moral boundaries.",
        zhA: "在主角道德观上确实差异很大：《诡秘之主》偏克系惊悚与压抑，但主角克莱恩始终善良有底线；《蛊真人》则是彻底的反英雄/反派视角，主角为达目的可以不择手段，阅读前建议对这一点有心理准备。",
      },
      {
        enQ: "Can I understand these guides before finishing either novel?",
        zhQ: "还没读完这两本书，看这篇对比文章会被剧透吗？",
        enA: "Yes—our main comparison sections are written strictly spoiler-free, while deeper climax analysis is locked inside explicit collapsible spoiler toggles you can choose to skip.",
        zhA: "正文部分全程严格防剧透，只有标明「剧透提示」的可折叠深挖区块才涉及名场面拆解，未读到对应卷数的读者不点开即可放心浏览。",
      },
    ],
  },
  {
    slug: "lotm-tarot-club-members-guide",
    novelId: "lotm",
    category: "lotm",
    topic: "reading-guide",
    enCategoryLabel: "Lord of the Mysteries",
    zhCategoryLabel: "诡秘之主",
    enTopicLabel: "Cast & Faction Dossier",
    zhTopicLabel: "塔罗会全席指南",
    enSpoilerBadge: "Spoiler-Safe Overview + Identity Toggle",
    zhSpoilerBadge: "席位防剧透 + 可选身份深挖",
    seoTitle: "LOTM Tarot Club Members, Pathways & Seats",
    enTitle:
      "Lord of the Mysteries Tarot Club Guide: All 10 Seats, Pathways, Factions & Dramatic Irony",
    zhTitle:
      "《诡秘之主》塔罗会全 10 席成员指南：途径分布、阵营情报网与灰雾戏剧反差",
    enSubtitle:
      "A complete reference to every Major Arcana seat above the Grey Fog—from Audrey and Alger to Derrick, Fors, Emlyn, Cattleya, Leonard, and Xio—and why the club drives the entire novel.",
    zhSubtitle:
      "一文理清灰雾之上十位塔罗牌成员的序列途径、势力背景与入局顺序，拆解克莱恩「假扮古神」背后的信息差博弈与群像魅力。",
    enDescription:
      "Complete guide to the Tarot Club in Lord of the Mysteries: all 10 member seats, Beyonder pathways, public personas, factions, and narrative roles.",
    zhDescription:
      "《诡秘之主》塔罗会全成员指南：梳理愚者、正义、倒吊人、太阳、魔术师、世界、月亮、隐者、星星、审判十席途径与势力网络。",
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-06",
    readingMinutes: 9,
    keywords: [
      "Lord of the Mysteries Tarot Club members",
      "LOTM Tarot Club pathways",
      "Klein Moretti The Fool Tarot Club",
      "Audrey Hall Justice LOTM",
      "Alger Wilson Hanged Man",
    ],
    ctaHref: "/novels/lord-of-the-mysteries#tarot-club",
    enCtaLabel: "Explore Interactive Tarot Table",
    zhCtaLabel: "进入交互式塔罗会圆桌",
    enTakeaways: [
      "The Tarot Club begins with just three seats—The Fool, Justice (Audrey Hall), and The Hanged Man (Alger Wilson)—and expands to ten distinct Major Arcana archetypes across Books 1–6.",
      "Every new seat opens an entirely new geographic and geopolitical intelligence pipeline: Backlund nobility, the Five Seas, the Forsaken Land of the Gods, Abraham scholars, Sanguine elders, and MI9.",
      "Dramatic irony is the emotional heart of the Monday gatherings: while members project cosmic omniscience onto Mr. Fool, Klein is secretly lampooning inside his own head to keep his dignity intact.",
      "The World (Gehrman Sparrow) serves as Klein's crucial operational sockpuppet so Mr. Fool can trade, punish enemies, and execute missions without stepping down from the bronze throne.",
    ],
    zhTakeaways: [
      "塔罗会最初只有愚者、正义（奥黛丽）与倒吊人（阿尔杰）三人，随剧情推进逐步扩展为十席，每一席都为灰雾引入了全新的地理与情报版图。",
      "塔罗会本质上是一张跨大陆、跨教会的加密情报与材料交易网——涵盖鲁恩贵族、五海海盗、神弃之地、亚伯拉罕家族、血族与军情九处。",
      "周一聚会最大的看点是「双层戏剧反讽」：台下成员疯狂脑补愚者先生万年前的宏大布局，而高居首座的克莱恩其实正在内心疯狂吐槽怎么圆场。",
      "「世界（格尔曼·斯帕罗）」是克莱恩亲手捏出的关键小号，让神明人设不必亲自下场就能完成交易、立威与外勤狩猎。",
    ],
    sections: [
      {
        id: "ten-tarot-seats-table",
        enHeading: "1. Complete Roster: All 10 Tarot Club Seats & Pathways",
        zhHeading: "一、灰雾之上十席全览：代号、真实姓名、途径与代表阵营",
        enParagraphs: [
          "Every Monday at three o'clock in the afternoon, crimson light pulls a growing circle of Beyonders into the grand palace above the Grey Fog. Because the Tarot Club's members span opposing churches, isolated continents, and wildly different social classes, keeping track of who sits on which side of the long bronze table—and which Sequence Pathway each codename represents—is one of the easiest ways to stay oriented across the middle volumes.",
          "The ledger below lists all ten canonical Tarot Club seats in order of prominence and seating around the bronze table, keeping major mid-story revelations cleanly framed:",
        ],
        zhParagraphs: [
          "每周一下午三点，深红光芒都会将来自世界各地、彼此互不知晓真实身份的非凡者拉入灰雾之上的宏伟宫殿。随着规模从最初三人扩张到十席，各成员背后牵连的正神教会、贵族圈层、海盗势力与远古遗民越来越庞杂。",
          "下表按核心席位梳理了塔罗会十位成员的代号、真名、非凡途径与核心势力来源，方便阅读中随时对照：",
        ],
        table: {
          enCaption: "Table 1 · The 10 Major Arcana Seats of the Tarot Club",
          zhCaption: "表 1 · 塔罗会十席成员、途径与背景总表",
          enHeaders: ["Tarot Seat", "True Identity", "Pathway", "Strategic Reach & Faction"],
          zhHeaders: ["塔罗代号", "真实身份", "非凡途径", "情报版图与所属势力"],
          enRows: [
            ["0 · The Fool", "Klein Moretti (Zhou Mingrui)", "Fool Pathway", "Presiding founder above the Grey Fog; Nighthawk, Backlund detective & adventurer ties."],
            ["VIII · Justice", "Audrey Hall", "Visionary (Spectator)", "Backlund high nobility, royal court whispers, and Psychology Alchemists access."],
            ["XII · The Hanged Man", "Alger Wilson", "Tyrant (Sailor)", "Church of Storms naval insider, sea-route intelligence, and veteran mysticism lore."],
            ["XIX · The Sun", "Derrick Berg", "Sun (Bard)", "City of Silver inside the Forsaken Land of the Gods—ancient Second/Third Epoch history."],
            ["I · The Magician", "Fors Wall", "Door (Apprentice)", "Best-selling Backlund novelist connected to the cursed Abraham family's spatial secrets."],
            ["XXI · The World", "Gehrman Sparrow (Klein's Alt)", "Fool (Marionette)", "Mr. Fool's cold, ruthless Blessed executing trades, bounties, and sea hunts."],
            ["XVIII · The Moon", "Emlyn White", "Moon (Apothecary)", "Proud Sanguine aristocrat bridging Harvest Church potions and ancient bloodline lore."],
            ["IX · The Hermit", "Cattleya", "Hermit (Mystery Pryer)", "Pirate Admiral of the Future & Element Dawn, linked to Queen Mystic Bernadette."],
            ["XVII · The Star", "Leonard Mitchell", "Darkness (Sleepless)", "Red Gloves elite Nighthawk hosting the ancient Angel-level parasite Pallez Zoroast."],
            ["XX · Judgement", "Xio Derecha", "Justiciar (Arbiter)", "East Borough bounty hunter embedded inside MI9 royal intelligence networks."],
          ],
          zhRows: [
            ["0 · 愚者", "克莱恩·莫雷蒂（周明瑞）", "愚者（占卜家）途径", "灰雾之上发起者；串联廷根值夜者、贝克兰德侦探与五海冒险家。"],
            ["VIII · 正义", "奥黛丽·霍尔", "空想家（观众）途径", "贝克兰德顶级贵族圈层、皇室动向以及心理炼金会情报入口。"],
            ["XII · 倒吊人", "阿尔杰·威尔逊", "暴君（水手）途径", "风暴教会舰队核心情报员，精通五海航线、黑市规则与稳健博弈。"],
            ["XIX · 太阳", "戴里克·伯格", "太阳（歌颂者）途径", "深陷神弃之地的白银城战士，带来第二、三纪元最珍贵的古代秘史。"],
            ["I · 魔术师", "佛尔思·沃尔", "门（学徒）途径", "贝克兰德畅销小说家，背后牵连遭受满月诅咒的亚伯拉罕家族。"],
            ["XXI · 世界", "格尔曼·斯帕罗（克莱恩小号）", "愚者途径（秘偶）", "愚者先生的冷酷眷者，负责台前交易、接单刺杀与替本体立威。"],
            ["XVIII · 月亮", "埃姆林·怀特", "月亮（药师）途径", "自傲却好忽悠的血族少爷，打通大地母神教会与血族古老传承。"],
            ["IX · 隐者", "嘉德丽雅", "隐者（窥秘人）途径", "五海「未来号」海盗将军与黎明学派，背后直连神秘女王贝尔纳黛。"],
            ["XVII · 星星", "伦纳德·米切尔", "黑暗（不眠者）途径", "红手套精英，体内寄宿着古代老爷爷帕列斯·索罗亚斯德。"],
            ["XX · 审判", "休·迪尔查", "审判者（仲裁人）途径", "东区资深赏金猎人，切入鲁恩军情九处（MI9）的底层与高层信息网。"],
          ],
        },
        deepLinks: [
          {
            href: "/novels/lord-of-the-mysteries?focusSection=tarot&focusId=tarot-club",
            enLabel: "Inspect Interactive Tarot Club Seating",
            zhLabel: "前往展厅翻看塔罗会成员卡牌",
          },
        ],
      },
      {
        id: "information-exchange-engine",
        enHeading: "2. Why the Tarot Club Is a Geopolitical Intelligence Engine",
        zhHeading: "二、从三人小群到超级情报网：为什么每次周一聚会都像开盲盒？",
        enParagraphs: [
          "On the surface, the Tarot Club looks like a cozy fantasy guild. Structurally, it is one of the smartest narrative devices in modern serialized fiction. Normally, a protagonist stuck in a Victorian metropolis cannot possibly investigate pirate wars across the Sonia Sea, royal intelligence conspiracies in East Borough, and buried First Epoch ruins in the Forsaken Land of the Gods at the same time.",
          "By gathering representatives from radically isolated corners of the globe—while masking everyone in grey fog—Cuttlefish lets every single chapter cross-pollinate. A question Derrick asks about ancient Sun rituals in the City of Silver gets answered by Alger's Church of Storms lore, funded by Audrey's noble allowance, and resolved through a bounty hunted by Klein's Gehrman Sparrow persona.",
        ],
        zhParagraphs: [
          "表面上看，塔罗会像是一个轻松温馨的书友群；但在小说结构学上，它是爱潜水的乌贼设计得最聪明的叙事引擎。按常规写法，一个被困在贝克兰德的序列 7 小人物，绝不可能同时摸到苏尼亚海的海盗战局、军情九处机密以及神弃之地白银城的远古祭坛。",
          "而借由灰雾隔绝身份的圆桌聚会，作者把互不连通的地域线强行打通成了一张高维交易网：白银城「小太阳」一句随口提问，可能由海上经验老到的「倒吊人」解惑、由贵族「正义」小姐买单、再由「世界」格尔曼在五海顺手完成收割——每条看似独立的故事线都在周一的钟声里彼此咬合。",
        ],
        table: {
          enCaption: "Table 2 · How Each Member Feeds the Club's Knowledge Network",
          zhCaption: "表 2 · 塔罗会内部信息互补与资源流转分工",
          enHeaders: ["Member Group", "What They Supply", "What They Seek"],
          zhHeaders: ["席位群组", "他们为塔罗会提供什么", "他们在聚会中换取什么"],
          enRows: [
            ["Audrey & Xio (Backlund)", "High-society politics, MI9 rumors, gold funding.", "Pathway formulas, psychological grounding, family protection."],
            ["Alger & Cattleya (Five Seas)", "Maritime routes, Pirate Admirals, Roselle clues.", "High-sequence formulas, Sealed Artifacts, Emperor Roselle diary pages."],
            ["Derrick (City of Silver)", "Unfiltered Second/Third Epoch truths & Sun lore.", "Survival supplies, pathway security, hope to escape the darkness."],
            ["Fors, Emlyn & Leonard", "Abraham spatial seals, Sanguine heritage, Angel-level warnings.", "Curse relief, pride-saving guidance, revenge and truth."],
          ],
          zhRows: [
            ["正义 & 审判（贝克兰德）", "贵族政局动向、军情九处内幕与充足金镑买单能力。", "序列魔药配方、高阶材料、家族政治庇护与旧案真相。"],
            ["倒吊人 & 隐者（五海）", "五海海域情报、四大海盗王者势力与隐秘学术典籍。", "罗塞尔日记译文、半神材料以及关键晋升仪式指导。"],
            ["太阳（神弃之地）", "未遭教会篡改的第二、三纪元原始古史与神明秘辛。", "白银城求生资源、安全魔药途径以及重见天日的希望。"],
            ["魔术师 & 月亮 & 星星", "亚伯拉罕空间封印秘闻、血族秘宝与老爷爷高位预警。", "摆脱满月呓语诅咒、血族试炼指导与共同复仇线索。"],
          ],
        },
      },
      {
        id: "dramatic-irony-and-humor",
        enHeading: "3. Dramatic Irony Above the Fog: The Secret Glue of the Fandom",
        zhHeading: "三、高坐云端疯狂吐槽：戏剧反讽如何撑起整本书的幽默感？",
        enParagraphs: [
          "Lord of the Mysteries carries heavy cosmic dread—insanity, body horror, and tragic sacrifice—yet readers remember it with warmth largely because of the Tarot Club's comic tension. Whenever Klein improvises a vague nod or casually leans back against his chair, Alger Wilson instantly writes a 10,000-year divine conspiracy inside his own head to explain Mr. Fool's profound silence.",
          "Meanwhile, Audrey's radiant curiosity ('Good afternoon, Mr. Fool~'), Derrick's earnest devotion, Emlyn's fierce insistence on being called Sanguine rather than a vampire, and Fors's desperate attempts to postpone Monday homework give the cast unforgettable human warmth.",
        ],
        zhParagraphs: [
          "《诡秘之主》全书充斥着克苏鲁式压抑、畸变与悲剧牺牲，但老书友回忆起来却总觉得充满人情味，很大一部分功劳要归功于塔罗会独有的喜剧张力。每当克莱恩端着架子轻轻点头或靠向椅背，底下的「头号迪化大师」阿尔杰都能瞬间脑补出一段横跨数个纪元的惊天棋局。",
          "再加上「正义」奥黛丽元气满满的“下午好，愚者先生~”、小太阳戴里克的赤诚、血族埃姆林死守「是血族不是吸血鬼」的傲娇尊严，以及「魔术师」佛尔思恨不得把交作业拖延到下周一的社畜气息——这群鲜活的成员共同构成了克莱恩在成神路上最温暖的注脚。",
        ],
        quote: {
          enText: "“Good afternoon, Mr. Fool~”",
          zhText: "“下午好，愚者先生~”",
          enSource: "Audrey Hall (Miss Justice) · Recurring Opening of the Monday Gathering",
          zhSource: "《诡秘之主》·「正义」奥黛丽·霍尔 周一聚会经典开场白",
          enAnalysis:
            "Audrey's cheerful greeting became an iconic anchor for both Klein and readers alike. No matter how bloody Backlund's streets or how terrifying the cosmos grows outside, her bright curtsy reminds Klein that ordinary kindness still exists inside the fog.",
          zhAnalysis:
            "这句看似简单的问候，是整部《诡秘之主》最温柔的记忆坐标。无论灰雾之外的贝克兰德与五海刚经历过何等惨烈的血战或疯狂低语，只要周一三点这声轻快行礼响起，读者和克莱恩都能短暂回到安全的港湾。",
        },
        spoilerDeepDive: {
          enTrigger: "Member Dynamics Deep Dive: Gehrman Sparrow (The World) & Leonard's Realization",
          zhTrigger: "成员身份深挖：格尔曼小号如何运营，以及伦纳德何时认出克莱恩？（含中后期剧透）",
          enWarning:
            "Spoiler Notice: Discusses Klein's dual persona as The World and Leonard Mitchell's mid-book realization.",
          zhWarning:
            "剧透提示：涉及「世界」小号身份揭晓与「星星」伦纳德认出昔日战友的中期情节。",
          enParagraphs: [
            "Creating The World (and linking him to the cold bounty hunter Gehrman Sparrow) solved a fatal bottleneck for Klein: a mysterious ancient god cannot plausibly haggle over £500 potion ingredients or personally assassinate pirates without shattering his aura. By puppeteering The World across the table, Klein effectively role-played both the majestic patron and his own terrifying errand-runner.",
            "Meanwhile, Leonard Mitchell (The Star) joins the club believing he is uncovering ancient secrets alongside his old Tingen comrade's ghost—only to suffer one of the funniest slow-burn realizations in the series when he finally connects The Fool, Gehrman Sparrow, and his supposedly dead friend Klein Moretti.",
          ],
          zhParagraphs: [
            "捏出「世界」这个席位（并套上冷酷疯子冒险家格尔曼·斯帕罗的外壳），彻底解放了克莱恩的行动空间：高居神座的「愚者」不能亲自下场讨价还价或追杀海盗，但「愚者的眷者」却可以冷着脸替本体收账、做委托、顺便在塔罗会上自己给自己捧哏。",
            "而昔日值夜者搭档伦纳德以「星星」身份入局后，更是贡献了中期最经典的戏剧名场面之一：一直以为自己才是天命主角、背后有老爷爷撑腰的伦纳德，最终一步步拼出格尔曼、愚者与故友克莱恩之间的惊人真相。",
          ],
        },
        deepLinks: [
          {
            href: "/quiz/lotm-pathway",
            enLabel: "Quiz: Which Tarot Club Pathway Matches You?",
            zhLabel: "去测测你契合哪位成员的途径",
          },
        ],
      },
    ],
    faqs: [
      {
        enQ: "Who were the original founding members of the Tarot Club?",
        zhQ: "塔罗会最开始成立时一共有哪几个人？",
        enA: "Only three seats existed at the very first gathering in Volume 1: Klein Moretti (The Fool), Audrey Hall (Justice), and Alger Wilson (The Hanged Man).",
        zhA: "第一卷首次聚会只有三席：发起者克莱恩（愚者）、奥黛丽·霍尔（正义）与阿尔杰·威尔逊（倒吊人）。",
      },
      {
        enQ: "Why did Klein create The World instead of speaking directly for himself?",
        zhQ: "克莱恩为什么要在塔罗会里给自己多开一个「世界」小号？",
        enA: "Playing both The Fool and The World let Klein trade materials, accept risky bounties, and intimidate enemies in the real world as Gehrman Sparrow while preserving Mr. Fool's aloof, godlike mystique.",
        zhA: "因为「愚者」的人设是高居神座的古老存在，不便亲自下场买材料、接悬赏或刷赏金；多开「世界」作为眷者小号，既能方便交易，还能左右互搏替本体立威。",
      },
      {
        enQ: "Where can I inspect all Tarot Club cards without late-game spoilers?",
        zhQ: "想对照每一位成员的外号和途径，在哪里看最不容易被剧透？",
        enA: "Open Tab 04 (Tarot & Culture) inside our Lord of the Mysteries exhibition—each card clearly separates public persona from hidden identity behind a manual flip card.",
        zhA: "进入本站《诡秘之主》展厅的「04 · 塔罗会与文化」标签，每张成员卡牌都把「公开人设」与「真实身份」做了翻牌隔离，点开前不会直接剧透。",
      },
    ],
  },
  {
    slug: "reverend-insanity-ten-venerables-guide",
    novelId: "ri",
    category: "ri",
    topic: "power-system",
    enCategoryLabel: "Reverend Insanity",
    zhCategoryLabel: "蛊真人",
    enTopicLabel: "Venerable Chronology",
    zhTopicLabel: "十大尊者编年史",
    enSpoilerBadge: "Chronology Overview + Book 5/6 Deep Dive",
    zhSpoilerBadge: "三百万年编年 + 可选尊者棋局深挖",
    seoTitle: "Reverend Insanity Ten Venerables Chronology",
    enTitle:
      "Reverend Insanity Ten Venerables Guide: 3 Million Years of Rank 9 Immortals, Demons & Fate Gu",
    zhTitle:
      "《蛊真人》十大尊者编年全览：三百万年正魔十尊流派、宿命之战与九转棋局",
    enSubtitle:
      "From Primordial Origin founding Heavenly Court to Red Lotus shattering Fate Gu and Paradise Earth's mercy—how ten Rank 9 legends shaped the Five Regions across five historical eras.",
    zhSubtitle:
      "从Remote Antiquity 元始仙尊创立天庭，到红莲击伤宿命蛊、乐土止息杀戮——完整梳理五时代十位九转尊者的流派、功绩与跨时代布局。",
    enDescription:
      "Complete guide to all ten Rank 9 Venerables in Reverend Insanity: chronological table from Primordial Origin to Paradise Earth, paths, alignments, and Fate Gu.",
    zhDescription:
      "《蛊真人》十大九转尊者全览：元始、星宿、无极、狂蛮、红莲、元莲、盗天、巨阳、幽魂、乐土时代顺序、主修流派与宿命之战解析。",
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-06",
    readingMinutes: 9,
    keywords: [
      "Reverend Insanity Ten Venerables",
      "Primordial Origin Star Constellation",
      "Red Lotus Demon Venerable Fate Gu",
      "Great Love Immortal Venerable",
      "Rank 9 Venerables order",
    ],
    ctaHref: "/novels/reverend-insanity#nine-ranks",
    enCtaLabel: "Inspect the Ten Venerables Interactive Archive",
    zhCtaLabel: "进入十大尊者交互档案区",
    enTakeaways: [
      "Across three million years of Gu World history, only ten individuals achieved Rank 9 Venerable status before the current era: three Righteous Immortal Venerables aligned with Heavenly Court and seven Demon or neutral-turned-Venerables.",
      "Every Rank 9 Venerable is a Supreme Grandmaster (Dao Lord) able to refine all natural Dao Marks of their primary path across the Five Regions.",
      "The grand overarching conflict of Reverend Insanity is not good versus evil—it is Fate Gu (enforced by Heavenly Court since Primordial Origin and Star Constellation) versus free will (championed by Red Lotus, Limitless, Thieving Heaven, and eventually Fang Yuan).",
      "Even dead Venerables remain active chess players across millions of years through true inheritances, secret arrangements, and Crazed Demon Cave.",
    ],
    zhTakeaways: [
      "在蛊界三百万年信史中，当代以前只诞生过十位九转尊者——包含三位正道天庭仙尊，以及七位出身魔道或各自立场的尊者。",
      "九转尊者不仅是武力天花板，更是本流派的「道主」（无上大宗师），能够直接炼化并调动五域天地间的本流派自然道痕。",
      "《蛊真人》最宏大的主线并非正邪二元对立，而是「天庭维护宿命蛊秩序」与「红莲、盗天、无极等历代尊者追寻超脱自由」跨时代弈棋的冲突。",
      "尊者即便坐化陨落，依然凭借真传、后手、寿蛊布局与疯魔窟博弈，在数百万年后继续左右五域格局。",
    ],
    sections: [
      {
        id: "chronological-ten-venerables",
        enHeading: "1. Complete Chronology: All 10 Rank 9 Venerables Across Five Eras",
        zhHeading: "一、跨越三百万年的十位九转尊者时间线全表",
        enParagraphs: [
          "To understand why the Five Regions look the way they do when Fang Yuan rewinds 500 years, you have to step back across three million years of deep time. Unlike ordinary cultivation legends where ancient ancestors fade into forgotten dust, every single Rank 9 Venerable in Reverend Insanity left behind living institutions, continental formations, or lethal contingency traps still operating in the present day.",
          "Below is the complete canonical sequence of all ten historical Rank 9 Venerables from Remote Antiquity through the Recent Era:",
        ],
        zhParagraphs: [
          "要想真正看懂《蛊真人》中后期的五域大势，必须把视野拉长到三百万年尺度。在这部小说里，上古尊者从不是一笔带过的背景板——他们当年留下的洞天、仙蛊屋、大道阵法与跨时代后手，直到现代依然在直接左右着每一场顶尖对决。",
          "下表按时间先后顺序，完整列出从太古到近古的十位九转尊者：",
        ],
        table: {
          enCaption: "Table 1 · Chronological Ledger of the Ten Historical Rank 9 Venerables",
          zhCaption: "表 1 · 蛊界三百万年十大九转尊者编年总表",
          enHeaders: ["Order & Venerable", "Historical Era", "Primary Path(s)", "Defining Legacy"],
          zhHeaders: ["序列与尊号", "所处时代", "主修流派", "核心功绩与遗产"],
          enRows: [
            ["1 · Primordial Origin", "Remote Antiquity", "Qi & Enslavement", "Overthrew variant humans, lifted humanity, and founded Heavenly Court."],
            ["2 · Star Constellation", "Remote Antiquity", "Wisdom & Star", "Fused with Heaven's Will to guard human supremacy for three million years."],
            ["3 · Limitless", "Olden Antiquity", "Rule Path", "Broke Dao Mark norms and constructed Crazed Demon Cave to probe Eternal Life."],
            ["4 · Reckless Savage", "Olden Antiquity", "Transformation & Strength", "Championed raw power ('Men must be cool!') and left Beastman / Totem inheritances."],
            ["5 · Red Lotus", "Medieval Antiquity", "Time Path", "Created Spring Autumn Cicada and shattered Fate Gu's perfection across countless loops."],
            ["6 · Genesis Lotus", "Medieval Antiquity", "Wood & Painting", "Built Divine Emperor City and Heavenly Court's massive Immortal Essence reserves."],
            ["7 · Thieving Heaven", "Late Antiquity", "Theft & Space", "Otherworldly Demon seeking a mecha-world return; forged Concealed Ghostly & Thief inheritances."],
            ["8 · Giant Sun", "Late Antiquity", "Luck & Blood", "Founded Longevity Heaven in Northern Plains and erected Eighty-Eight True Yang Building."],
            ["9 · Spectral Soul", "Recent Era", "Soul & Killing", "Engineered Sovereign Immortal Fetus Gu inside Shadow Sect to defy Heaven."],
            ["10 · Paradise Earth", "Recent Era", "Earth Path", "Former half-variant giant who calmed slaughter, reformed Southern Border, and sought peace."],
          ],
          zhRows: [
            ["1 · 元始仙尊", "太古时代", "气道 · 奴道", "率人族推翻异人统治，开创中洲天庭，奠定人族霸主基业。"],
            ["2 · 星宿仙尊", "太古时代", "智道 · 星道", "以身合道干扰天意，以一人算计替天庭保驾护航三百万年。"],
            ["3 · 无极魔尊", "上古时代", "律道", "道痕底蕴深不可测，开辟疯魔窟推演超越九转的「永生」奥秘。"],
            ["4 · 狂蛮魔尊", "上古时代", "变化道 · 力道", "名言「男人就是要帅！」，将力量与图腾美学推至顶峰。"],
            ["5 · 红莲魔尊", "中古时代", "宙道", "开创春秋蝉，经历无数次逆流尝试后亲手重创九转宿命蛊。"],
            ["6 · 元莲仙尊", "中古时代", "木道 · 画道", "天庭第三代仙尊，留下无穷仙元底蕴与神帝城等镇世之宝。"],
            ["7 · 盗天魔尊", "近古时代", "偷道 · 宇道", "出身科技机甲世界的天外之魔，一生只为偷一条回家的路。"],
            ["8 · 巨阳仙尊", "近古时代", "运道 · 血道", "创立北原长生天，建造八十八角真阳楼，将运道推向五域巅峰。"],
            ["9 · 幽魂魔尊", "近现代", "魂道 · 杀道", "创立影宗逆天十万年，在死后依然硬生生炼出九转至尊仙胎蛊。"],
            ["10 · 乐土仙尊", "近现代", "土道", "身负异人血脉却慈悲止杀，晚年致力于修补五域创伤与平息战火。"],
          ],
        },
        deepLinks: [
          {
            href: "/novels/reverend-insanity?focusSection=ri-venerable&focusId=primordial-origin",
            enLabel: "Inspect All 10 Venerable Seals",
            zhLabel: "在展厅查看十大尊者印章档案",
          },
        ],
      },
      {
        id: "fate-gu-ideological-war",
        enHeading: "2. Fate Gu: The Three-Million-Year Tug-of-War",
        zhHeading: "二、宿命蛊之争：天庭秩序 vs. 天外之魔与自由意志",
        enParagraphs: [
          "Why did Heavenly Court's three Immortal Venerables work in seamless succession while Demon Venerables repeatedly assaulted Central Continent? At the center of it all stood Rank 9 Fate Gu. Guided by Heaven's Will—and subtly steered by Star Constellation's assimilation—Fate Gu guaranteed humanity's dominance over variant humans, yet simultaneously stripped every individual of true free will.",
          "Whenever someone sought to resurrect a lost love, rewrite a predetermined death, or steal back home across worlds, Fate Gu stood squarely in their path. That single contradiction united otherwise incompatible legends like Red Lotus, Limitless, Thieving Heaven, and Spectral Soul into a multi-millennia conspiracy to smash Heaven's monopoly.",
        ],
        zhParagraphs: [
          "为什么天庭三位仙尊能跨越百万年无缝接力，而历代魔尊哪怕互不相识却频频把矛头指向中洲天庭？答案全系于一只九转仙蛊——**宿命蛊**。当年元始仙尊借宿命蛊令人类翻身为主，星宿仙尊更以身合道借宿命锁定人族气运；但宿命蛊存在一天，世间众生的一切悲欢离合便皆由天定，无人能真正逆命。",
          "有人只想救回挚爱，有人只想偷一条路回故乡，有人只想追寻超越天地的永生——无论动机是善是恶，他们最终都发现挡在面前的正是同一座宿命铁壁。于是从红莲、无极到盗天、幽魂，数百万年间的无数布局悄然汇流，共同指向了打破宿命的终局。",
        ],
        table: {
          enCaption: "Table 2 · Righteous Order vs. Anti-Fate Factions Across Eras",
          zhCaption: "表 2 · 尊者阵营分化与对「宿命」的根本立场对比",
          enHeaders: ["Faction Camp", "Key Venerables", "Stance on Fate Gu & World Order"],
          zhHeaders: ["尊者阵营立场", "代表尊者", "对待宿命蛊与天下大势的核心态度"],
          enRows: [
            ["Heavenly Court Orthodox", "Primordial Origin, Star Constellation, Genesis Lotus", "Protect Fate Gu & human hegemony; sacrifice individual desire for collective order."],
            ["Northern / Human Reformists", "Giant Sun, Paradise Earth", "Operate outside Central Continent's control; Giant Sun favors bloodline luck, Paradise Earth favors harmony."],
            ["Anti-Fate Challengers", "Red Lotus, Limitless, Thieving Heaven, Spectral Soul", "Break Fate Gu's chains at any cost—whether for love, homecoming, Dao freedom, or Eternal Life."],
          ],
          zhRows: [
            ["天庭正统守护派", "元始 · 星宿 · 元莲", "坚定维护宿命蛊与人族共主秩序，愿为大局牺牲个人私情与寿元。"],
            ["独立秩序 / 调和派", "巨阳 · 乐土", "游离于天庭体系之外：巨阳偏重北原血脉与运道，乐土则主张异人共生止杀。"],
            ["毁灭宿命挑战派", "红莲 · 无极 · 盗天 · 幽魂", "无论源于挚爱陨落、归乡执念还是大道求索，目标直指彻底击碎宿命枷锁。"],
          ],
        },
        quote: {
          enText:
            "“Wait until Fate Gu is shattered—then every mortal and immortal alike may choose their own road, free from Heaven’s script!”",
          zhText: "“待宿命彻底摧毁之日，世间人人皆可由自己决定命运！”",
          enSource: "Red Lotus Demon Venerable · River of Time Legacy",
          zhSource: "红莲魔尊 · 光阴长河真传意象",
          enAnalysis:
            "Red Lotus was originally groomed to become Heavenly Court's next righteous Immortal Venerable. His rebellion—driven by grief and love rather than petty malice—is the emotional hinge connecting three million years of ancient lore directly to Fang Yuan's Spring Autumn Cicada.",
          zhAnalysis:
            "红莲魔尊原本是被天庭当作下任正道仙尊培养的天之骄子，他的叛出并非因为残暴嗜杀，而是为了对抗那冰冷不可违逆的「天定悲剧」。正是红莲在光阴长河留下的七座岛屿与春秋蝉传承，把三百万年前的古老恩怨直接交到了方源手中。",
        },
      },
      {
        id: "why-venerables-never-fade",
        enHeading: "3. How Dead Venerables Still Wage War Millions of Years Later",
        zhHeading: "三、人已坐化，棋局未停：尊者真传与复活伏笔逻辑",
        enParagraphs: [
          "Even without Lifespan Gu remaining, Rank 9 Venerables never leave the chessboard empty-handed. They hide true inheritances inside locked Blessed Lands, scatter Immortal Gu Houses across the Five Regions, weave investigative formations inside the River of Time, and convert entire super-clans into chess pieces for future eras.",
          "Whenever Fang Yuan inherits a Stone Lotus Island or uncovers an abandoned Thieving Heaven inheritance, he is not simply looting random treasure—he is stepping directly onto an ancient Rank 9 chess square designed for a decisive final turn.",
        ],
        zhParagraphs: [
          "在《蛊真人》的设定里，哪怕寿命尽头到了无法再找寿蛊的境地，九转尊者也绝不会两手空空地离场。他们有的在光阴长河筑起红莲石岛，有的把宗门遗产化作八十八角真阳楼，有的把自身道痕刻入疯魔窟，更有甚者早在几十万年前就算准了未来某个「完整天外之魔」的诞生窗口。",
          "所以阅读后期时，你会发现方源拿到手的每份尊者真传，从来都不是天上掉馅饼的免费福利——每一份机缘背后，都连着原主人跨越时代尚未下完的半盘棋。",
        ],
        spoilerDeepDive: {
          enTrigger: "Endgame Deep Dive: Fate War & the Eleventh Venerable (Great Love Immortal Venerable)",
          zhTrigger: "终局大事件深挖：宿命之战与第十一位尊者「大爱仙尊」的诞生（含后期重大剧透）",
          enWarning:
            "Spoiler Notice: Discusses the Fate War climax (Book 5) and Fang Yuan's Rank 9 ascension (Book 6).",
          zhWarning:
            "剧透提示：涉及第五卷宿命之战结局与第六卷方源突破九转成为大爱仙尊的剧情。",
          enParagraphs: [
            "During the monumental Fate War at Central Continent, Red Lotus's multi-millennia plan—amplified by contributions from Thieving Heaven, Reckless Savage, Giant Sun, and Paradise Earth—converges with Fang Yuan's complete Otherworldly Demon status. When Fate Gu is finally obliterated into fragments distributed among all living beings, Heaven's deterministic lock breaks forever, opening the door for past Venerables to revive simultaneously.",
            "Soon afterward, inside Limitless's Crazed Demon Cave—surviving a brutal multi-Venerable free-for-all against revived Star Constellation and Giant Sun—Fang Yuan reaches Refinement Path Supreme Grandmaster and ascends as Rank 9, shamelessly declaring himself 'Great Love Immortal Venerable' while dominating the Five Regions through Sovereign Immortal Aperture economics.",
          ],
          zhParagraphs: [
            "在中洲天庭爆发的「宿命之战」中，红莲携手盗天、狂蛮、巨阳与乐土跨越数百万年的布局与方源「完整天外之魔」的身份彻底合流，终于当众彻底摧毁九转宿命蛊，并将其碎片散入众生体内——自此再无不可逆之天命，各大已故尊者也相继迎来复活归来。",
            "紧接着在疯魔窟多尊混战中，方源凭炼道无上大宗师境界悍然突破九转，并在重塑五域格局后厚颜自封「大爱仙尊」，与复活归来的星宿仙尊、巨阳仙尊展开三尊并立、算尽天地资源的巅峰博弈。",
          ],
        },
        deepLinks: [
          {
            href: "/novels/reverend-insanity?focusSection=ri-venerable&focusId=red-lotus",
            enLabel: "Inspect Red Lotus & Venerable Timeline",
            zhLabel: "查看红莲魔尊与尊者时间线",
          },
          {
            href: "/guides/reverend-insanity-power-system-explained",
            enLabel: "Previous Guide: Ranks 1–9 & Dao Marks",
            zhLabel: "上一篇：一至九转与道痕机制全解",
          },
        ],
      },
    ],
    faqs: [
      {
        enQ: "Who was the very first Rank 9 Venerable in Reverend Insanity?",
        zhQ: "蛊界历史上第一位九转尊者是谁？",
        enA: "Primordial Origin Immortal Venerable (Remote Antiquity), who cultivated Qi Path and Enslavement Path, led humanity to overthrow variant humans, and founded Heavenly Court.",
        zhA: "太古时代的「元始仙尊」（主修气道与奴道），他带领人族推翻异人统治并亲手创立了中洲天庭。",
      },
      {
        enQ: "What is the difference between an Immortal Venerable and a Demon Venerable?",
        zhQ: "「仙尊」和「魔尊」在实力等级上有区别吗？",
        enA: "In raw cultivation rank, zero difference—both are Rank 9 Dao Lords. The title reflects political alignment and reputation: 'Immortal Venerable' denotes righteous/order figures (like Heavenly Court founders), while 'Demon Venerable' denotes rebels and solo pursuers outside orthodox order.",
        zhA: "实力位格上没有任何差别，全都是九转巅峰道主；区别只在于阵营立场与世俗名声——走正道秩序体系的尊称「仙尊」，叛逆现有秩序或行事无所顾忌的则称「魔尊」。",
      },
      {
        enQ: "Which Venerable created the Spring Autumn Cicada that Fang Yuan uses?",
        zhQ: "方源开局用来重生五百年的「春秋蝉」是谁创造的？",
        enA: "Red Lotus Demon Venerable (Medieval Antiquity), the supreme Time Path creator who used countless temporal loops to damage Fate Gu.",
        zhA: "中古时代的宙道「红莲魔尊」。他是春秋蝉的创始人，也曾靠它反复回溯光阴，最终重创了宿命蛊。",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): LoreGuide | undefined {
  return LORE_GUIDES.find((g) => g.slug === slug);
}

