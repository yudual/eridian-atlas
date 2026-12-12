export interface SefirahFaq {
  enQ: string;
  zhQ: string;
  enA: string;
  zhA: string;
}

export interface SefirahEssay {
  id: string;
  seoTitle: string;
  enSubtitle: string;
  zhSubtitle: string;
  enDescription: string;
  zhDescription: string;
  enSummary: string[];
  zhSummary: string[];
  enSwitchingAnalysis: string;
  zhSwitchingAnalysis: string;
  enReadingNote: string;
  zhReadingNote: string;
  enImgAlt: string;
  zhImgAlt: string;
  enImgCaption: string;
  zhImgCaption: string;
  faqs: SefirahFaq[];
}

export const SEFIROT_ESSAYS: Record<string, SefirahEssay> = {
  "sefirah-castle": {
    id: "sefirah-castle",
    seoTitle: "Sefirah Castle: Fool, Error & Door Pathways Guide",
    enSubtitle:
      "Sequence 9–0 tables, neighboring-pathway switching rules, and Great Old One lore for the Lord of Mysteries pillar.",
    zhSubtitle:
      "「诡秘之主」支柱源质全解：愚者、错误与门三条相邻途径序列 9–0 对照、转职规则与灰雾之上设定位格。",
    enDescription:
      "Complete Sequence 9–0 guide to Sefirah Castle (Fool, Error, and Door Pathways) in Lord of the Mysteries—powers, Acting rules, and Great Old One pillar lore.",
    zhDescription:
      "《诡秘之主》源堡专题：完整解析愚者、错误与门途径序列 9 至 0 能力表、高序列互换规律与诡秘之主支柱权柄。",
    enSummary: [
      "Suspended above an endless expanse of Grey Fog, Sefirah Castle is the cosmic cornerstone behind Klein Moretti's transmigrator sanctuary and the weekly Tarot Club gatherings. Unlike ordinary Sealed Artifacts or divine kingdoms, a Sefirah represents a primordial remnant of the Original Creator—specifically governing Space, Time, Fate-adjacent miracles, and the Spirit World.",
      "Three pathways orbit Sefirah Castle: Fool (Seer → Clown → Magician → Faceless → Marionettist → Bizarro Sorcerer → Scholar of Yore → Miracle Invoker → Attendant of Mysteries → Fool), Error (Marauder → Swindler → Cryptologist → Prometheus → Dream Stealer → Parasite → Mentor of Deceit → Trojan Horse of Destiny → Worm of Time → Error), and Door (Apprentice → Trickmaster → Astrologer → Scribe → Traveler → Secrets Sorcerer → Wanderer → Planeswalker → Key of Stars → Door).",
      "Together with the Uniquenesses and Sequence 1 characteristics of all three pathways, Sefirah Castle forms one of the universe's three Pillars—the Lord of Mysteries—capable of standing at the absolute apex alongside God Almighty and the Mother Goddess of Depravity.",
    ],
    zhSummary: [
      "高悬于无尽灰雾之上的「源堡」，既是克莱恩·莫雷蒂召开每周一下午三点塔罗会的神秘宫殿，也是维系宇宙平衡的三大支柱级源质之一。不同于普通封印物或真神神国，源质源自最初造物主苏醒后遗留的本源碎片，其中源堡执掌时空、灵界与奇迹权柄。",
      "源堡下辖三条紧密交织的相邻途径：愚者途径（占卜家→愚者）、错误途径（偷盗者→错误）与门途径（学徒→门）。它们分别从「历史、替身与愚弄」「漏洞、窃取与寄生」「空间、记录与星界漫游」三个维度共同拼出诡秘之主的权柄拼图。",
      "当一位真神同时容纳愚者、错误、门三条途径的唯一性与至少各一份序列 1 非凡特性，并彻底掌控源堡本身时，便能登临序列之上、成就旧日支配者「诡秘之主」，位列宇宙三大支柱之首。",
    ],
    enSwitchingAnalysis:
      "Because Fool, Error, and Door share Sefirah Castle as their root Sefirah, a Beyonder can safely switch between them at high sequences (conventionally Sequence 4 Demigod, Sequence 3 Saint, or Sequence 2 Angel) without triggering instant madness. For instance, a Sequence 4 Bizarro Sorcerer of the Fool pathway could pivot into Sequence 3 Mentor of Deceit (Error) or Secrets Sorcerer (Door), though carrying over prior traits produces hybrid abilities rather than pure single-pathway progression.",
    zhSwitchingAnalysis:
      "愚者、错误、门三条途径同属源堡，因此它们构成了彼此最标准的「相邻途径」。根据设定，非凡者在中低序列不可贸然转职，但跨入序列 4 半神、序列 3 圣者乃至序列 2 天使等高位阶后，即可在三者之间安全切换途径——既能保留原有序列特性与新途径产生奇妙化合，也是主角克莱恩后期与阿蒙展开博弈的关键底层规则。",
    enReadingNote:
      "Volume 1 readers encounter Sefirah Castle in Chapter 1 without knowing its true name: it is simply the 'space above the Grey Fog' where Zhou Mingrui performs the luck-enhancement ritual. Avoid looking up its Great Old One title elsewhere until Volume 6+.",
    zhReadingNote:
      "第一卷读者从第一章就能见到源堡（灰雾之上空间），但直到中后期才会逐步揭开它与天尊、三大支柱的真实渊源。入坑前只需把它记作「克莱恩的最高权限议事厅与灵界枢纽」即可。",
    enImgAlt: "Tarot-inspired gold and obsidian key art representing Sefirah Castle and Lord of the Mysteries pathways",
    zhImgAlt: "《诡秘之主》源堡与灰雾之上主题黑金塔罗风格插画",
    enImgCaption: "Original MERIDIAN emblem plate for the Sefirah Castle Pillar (Fool · Error · Door).",
    zhImgCaption: "MERIDIAN 原创《诡秘之主》源堡支柱（愚者 · 错误 · 门）视觉档案题图。",
    faqs: [
      {
        enQ: "Why are Fool, Error, and Door called the 'Cowardly Trio'?",
        zhQ: "为什么愚者、错误、门常被书友戏称为「诡秘三家 / 苟三家」？",
        enA: "All three pathways specialize in reconnaissance, paper substitutes, parasitism, spatial blinking, and escape rather than frontal brawling. A high-sequence Beyonder from Sefirah Castle rarely fights without layers of decoys and backup bodies.",
        zhA: "这三条途径低中序列正面硬刚能力偏弱，却把占卜预警、纸人替身、时空寄生、穿墙闪现与逃生点满，生存率极高，因此被书友爱称为「苟三家」。",
      },
      {
        enQ: "Can a Sequence 7 Magician switch directly to the Door pathway?",
        zhQ: "序列 7 魔术师能直接转职去门途径的序列 6 吗？",
        enA: "No. Safe neighboring-pathway switching only unlocks at Demigod level or higher (typically Sequence 4 or Sequence 3). Switching at Sequence 6 still risks severe spiritual fragmentation and loss of control.",
        zhA: "不行。即使同属源堡相邻途径，低中序列强行转职依然极易失控发疯；安全互换通常必须在序列 4 半神及以上门槛才能进行。",
      },
      {
        enQ: "Who is the main antagonist tied to the Error pathway?",
        zhQ: "错误途径最具代表性的对手是谁？",
        enA: "Amon, the Angel of Time and 'Blasphemer' who wears a crystal monocle over his right eye and commands countless Worms of Time.",
        zhA: "“渎神者”阿蒙——那位右眼戴着水晶单片眼镜、本体由无数「时之虫」构成的时之天使，也是贯穿全书压迫感最强的反派之一。",
      },
    ],
  },
  "chaos-sea": {
    id: "chaos-sea",
    seoTitle: "Chaos Sea: Visionary, Sun, Tyrant & Hanged Man",
    enSubtitle:
      "The five-pathway Pillar of God Almighty: complete Sequence 9–0 breakdown and the Feast of Betrayal.",
    zhSubtitle:
      "「全知全能者」支柱源质全解：空想家、太阳、暴君、白塔、倒吊人五大途径序列对照与背叛盛宴溯源。",
    enDescription:
      "Sequence 9–0 lore guide to Chaos Sea in Lord of the Mysteries: Visionary, Sun, Tyrant, White Tower, and Hanged Man pathways plus Ancient Sun God history.",
    zhDescription:
      "《诡秘之主》混沌海专题：解析空想家、太阳、暴君、白塔、倒吊人五条途径序列 9–0 能力、相邻互换规则与远古太阳神往事。",
    enSummary: [
      "Sleeping beneath the Forsaken Land of the Gods and the ruined remnants of Chernobyl, the Chaos Sea is the primordial foundation of the second cosmic Pillar: God Almighty. Where Sefirah Castle governs mystery and spacetime, the Chaos Sea embodies omniscience, omnipotence, divine decree, and creation.",
      "It is the largest pathway family in the entire novel, uniting five distinct yet complementary pathways: Visionary (mind, psychology, and envisioning reality), Sun (purification, contracts, and blinding light), Tyrant (storms, lightning, and oceanic force), White Tower (deduction, omniscience, and spell imitation), and Hanged Man (shadows, flesh corruption, and grazing souls).",
      "During the Second and Third Epochs, the Ancient Sun God walked out of the Chaos Sea and briefly united much of its power before three of his own King of Angels—Leodero, Aucuses, and Herabergen—betrayed and devoured him in the Feast of Betrayal, fracturing those authorities into three of today's Seven Orthodox Churches.",
    ],
    zhSummary: [
      "沉眠于神弃之地与切尔诺贝利废墟地底的「混沌海」，是宇宙第二大支柱「全知全能者（上帝）」的源质根基。如果说源堡偏重神秘与时空，混沌海则代表着全知、全能、光明律令与物质创造。",
      "混沌海是《诡秘之主》中容纳途径最多的一座源质，一口气统御了五条极具戏剧张力的途径：空想家（心灵、暗示与造梦成真）、太阳（净化、歌颂与契约公证）、暴君（狂风、雷霆与海洋霸权）、白塔（推理、全知与法术模仿），以及倒吊人（暗影、血肉堕落与牧羊放牧）。",
      "在第二、第三纪元，远古太阳神正是从混沌海走出并几乎统合了这五大权柄；然而那场著名的「背叛盛宴」中，风（列奥德罗）、日（奥赛库斯）、智（赫拉伯根）三位天使联合背叛并分食了祂，由此奠定了第五纪元风暴、永恒烈阳与知识与智慧之神三家正统教会的格局。",
    ],
    enSwitchingAnalysis:
      "All five Chaos Sea pathways are mutually interchangeable at high sequences (Sequence 4 and above), though the psychic clash between pure divine light (Sun/White Tower) and primordial degeneracy (Hanged Man) demands exceptional mental anchoring. Notably, Adam (Visionary) and the True Creator (Hanged Man) represent two severed halves of the Ancient Sun God's legacy struggling to re-merge.",
    zhSwitchingAnalysis:
      "空想家、太阳、暴君、白塔、倒吊人五条途径在半神以上阶位可以互换。不过其中既有最纯粹的神圣光明（太阳、白塔），又有极度诡谲的堕落献祭（倒吊人），转职或兼修时对精神锚点的考验极大。亚当（空想家）与真实造物主（倒吊人）的对照，正是混沌海内部神性与人性撕裂的缩影。",
    enReadingNote:
      "Notice early on that Audrey Hall's Spectator pathway sits in the exact same Sefirah group as the Storms, Sun, and Knowledge churches—making her one of the most politically perceptive witnesses inside Backlund high society.",
    zhReadingNote:
      "细心的读者会发现，“正义”奥黛丽所走的观众（空想家）途径，竟然与风暴、烈阳、智慧三大正神教会同源——这也是她能游刃有余周旋于贝克兰德上流社会与隐秘世界的重要背景。",
    enImgAlt: "Golden astrolabe and divine sea visual motif for Chaos Sea and God Almighty pathways",
    zhImgAlt: "《诡秘之主》混沌海与全知全能五大途径档案题图",
    enImgCaption: "Archival motif for the Chaos Sea Pillar uniting Visionary, Sun, Tyrant, White Tower, and Hanged Man.",
    zhImgCaption: "MERIDIAN 原创档案题图：混沌海五大途径（空想家 · 太阳 · 暴君 · 白塔 · 倒吊人）。",
    faqs: [
      {
        enQ: "Which Orthodox Churches come from the Chaos Sea?",
        zhQ: "七大正神教会中有哪几家出自混沌海？",
        enA: "Three of the Seven Orthodox Churches belong to the Chaos Sea: the Church of the Eternal Blazing Sun (Sun), the Church of the Lord of Storms (Tyrant), and the Church of the God of Knowledge and Wisdom (White Tower).",
        zhA: "足足占了三家：永恒烈阳教会（太阳）、风暴之主教会（暴君）以及知识与智慧之神教会（白塔）。",
      },
      {
        enQ: "Why is the Spectator pathway so popular among readers?",
        zhQ: "为什么「观众 / 空想家」途径在读者间人气极高？",
        enA: "From Sequence 9 onward, Spectator turns psychological observation, micro-expression reading, and subtle suggestion into decisive leverage—culminating in Visionary, which can write events into reality.",
        zhA: "它把“读心、微表情洞察、心理暗示与幕后编剧”变成了核心战斗力，完美契合喜欢智斗与心理博弈的读者。",
      },
      {
        enQ: "What does 'Grazing' mean in the Hanged Man pathway?",
        zhQ: "倒吊人途径序列 5「牧羊人」的“放牧”是什么机制？",
        enA: "A Shepherd devours and stores the souls and Beyonder characteristics of defeated foes, switching between up to seven captured power sets at will—making them notoriously versatile.",
        zhA: "牧羊人能够吞噬并放牧不同途径的灵魂与非凡特性，战斗中随时切换使用多种被放牧的能力，被称为中序列最全能的「工具箱」杀手。",
      },
    ],
  },
  "brood-hive": {
    id: "brood-hive",
    seoTitle: "Brood Hive: Mother & Moon Pathways Lore Guide",
    enSubtitle:
      "Life, crimson moonlight, alchemy, and the torn cosmic half of the Mother Goddess of Depravity.",
    zhSubtitle:
      "「原始女神」源质全解：母亲与月亮两条途径序列 9–0 能力表、药师炼金与红月半支柱背景。",
    enDescription:
      "Sequence 9–0 breakdown of the Brood Hive Sefirah (Mother and Moon pathways) in Lord of the Mysteries, including Earth Mother and Sanguine lore.",
    zhDescription:
      "《诡秘之主》母巢专题：解析母亲途径与月亮途径序列 9–0 能力、大地母神与血族体系以及原始女神半支柱设定。",
    enSummary: [
      "The Brood Hive is a pulsing crimson sphere woven from living flesh, botanical filigree, and primordial fertility—the severed terrestrial half torn away from the Mother Goddess of Depravity during the ancient cosmic cataclysm. Because it represents half of a shattered Pillar, its spiritual pull remains deeply intertwined with the Crimson Moon hanging in the night sky.",
      "Two pathways grow out of the Brood Hive: Mother (Planter → Doctor → Harvest Priest → Biologist → Druid → Classical Alchemist → Pallbearer → Desolate Matriarch → Naturewalker → Mother) and Moon (Apothecary → Beast Tamer → Vampire → Potions Professor → Scarlet Scholar → Shaman King → High Summoner → Life-Giver → Beauty Goddess → Moon).",
      "In the Fifth Epoch, the Church of Earth Mother holds sway over Southern Kingdom agriculture and healing via the Mother pathway (with hidden ties to Lilith), while Emlyn White of the Tarot Club begins his journey on the Moon pathway as a proudly eccentric Sanguine Apothecary.",
    ],
    zhSummary: [
      "「母巢」是一颗由血肉触须与生机藤蔓交织而成的脉动绯红球体。在宇宙大灾变时期，它是从旧日支柱「堕落母神」本体硬生生撕裂下来的那一半，因此与悬在夜空中的绯红之月有着极其危险的共振联系。",
      "母巢下辖两条与生命、药剂、繁衍紧密相关的途径：母亲途径（耕种者→母亲）与月亮途径（药师→月亮）。前者侧重自然生长、生命育种、古典炼金与大地丰饶；后者则围绕魔药调制、驯兽、血族（吸血鬼）转化与满月召唤展开。",
      "在第五纪元，大地母神教会掌握着母亲途径的权威；而塔罗会成员「月亮」埃姆林·怀特，正是从月亮途径序列 8 血族起步，一边拼命买人偶一边卷入血族与教会交锋的人气角色。",
    ],
    enSwitchingAnalysis:
      "Because Mother and Moon share the Brood Hive, high-sequence Beyonders can cross between the Church of Earth Mother's alchemical/life authorities and the Moon pathway's crimson-moon summoning and life-giving powers. However, any Beyonder ascending high in this group must guard vigilantly against resonance from the Mother Goddess of Depravity outside the Astral Barrier.",
    zhSwitchingAnalysis:
      "母亲途径与月亮途径同属母巢，高序列后彼此兼容，这也解释了为什么大地母神莉莉丝与血族始祖、月亮权柄之间存在着千丝万缕的渊源。但随着星界屏障在第五纪元逐渐衰弱，走这两条途径的高位者在晋升时必须格外防范外神「堕落母神」的污染感应。",
    enReadingNote:
      "Early readers meet the Moon pathway mainly through Emlyn White's humorous obsession with dolls and apothecary potions, making it feel cozy—yet beneath the surface, crimson moonlight is one of the book's creepiest cosmic motifs.",
    zhReadingNote:
      "前期通过埃姆林买人偶、配草药的日常，月亮途径显得颇具喜剧色彩；但越往后读越能体会到「绯红之月」在全书克系氛围中无处不在的压迫感。",
    enImgAlt: "Crimson and gold celestial motif representing the Brood Hive Sefirah",
    zhImgAlt: "《诡秘之主》母巢源质与母亲月亮途径专题题图",
    enImgCaption: "Archival visual plate for the Brood Hive Sefirah (Mother & Moon Pathways).",
    zhImgCaption: "MERIDIAN 原创档案题图：母巢源质（母亲 · 月亮途径）。",
    faqs: [
      {
        enQ: "Are Vampires in Lord of the Mysteries a separate race or a Pathway?",
        zhQ: "《诡秘之主》里的吸血鬼（血族）是天生种族还是魔药序列？",
        enA: "Both intertwine: Sanguine inherit bloodlines, yet 'Vampire' is officially Sequence 7 of the Moon pathway—and even natural Sanguine follow the same Sequence ladder.",
        zhA: "两者重合：血族虽有先天血脉，但其本质依然对应月亮途径的序列 7「吸血鬼」，同样要沿着序列阶梯晋升。",
      },
      {
        enQ: "Why is Sequence 2 of the Mother pathway called Desolate Matriarch?",
        zhQ: "母亲途径与生命相关，为什么高序列也伴随强烈危险性？",
        enA: "Unchecked life proliferation in cosmic horror equals mutation, parasitic overgrowth, and loss of individuality—bridging nurture and terrifying biological distortion.",
        zhA: "在诡秘宇宙观里，极致的生命繁衍失控后便会变成血肉增殖、畸变与剥夺个体边界的恐怖现象。",
      },
      {
        enQ: "Which Tarot Club member walks the Moon pathway?",
        zhQ: "塔罗会中哪位成员走的是月亮途径？",
        enA: "Mr. Moon (Emlyn White), a Sanguine Apothecary from Backlund famous for collecting porcelain dolls.",
        zhA: "「月亮」先生埃姆林·怀特——一位居住在贝克兰德、沉迷收藏人偶的血族药师。",
      },
    ],
  },
  "eternal-darkness": {
    id: "eternal-darkness",
    seoTitle: "Eternal Darkness: Darkness, Death & Twilight Giant",
    enSubtitle:
      "Sleepless Nighthawks, Pale Death, and Warrior giants—Sequence 9–0 lore for the River of Eternal Darkness.",
    zhSubtitle:
      "「永恒之暗」源质全解：黑暗、死神与黄昏巨人三条途径序列 9–0、值夜者起点与第四纪南大陆史诗。",
    enDescription:
      "Complete Sequence 9–0 guide to the River of Eternal Darkness (Darkness, Death, and Twilight Giant pathways) in Lord of the Mysteries.",
    zhDescription:
      "《诡秘之主》永暗之河专题：解析黑暗（不眠者）、死神（收尸人）与黄昏巨人（战士）三条途径序列能力及南大陆历史。",
    enSummary: [
      "Flowing with pale violet mist across the underworld horizon, the River of Eternal Darkness governs rest, concealment, decay, and the inevitable dusk of all things. Its Great Old One form—Eternal Darkness—is an anomaly of cosmic singularity and stillness, serving as the anchor for three of the most atmospheric pathways in the novel.",
      "Every reader begins their journey near this Sefirah: Tingen City's Nighthawks operate under the Church of the Evernight Goddess (Darkness pathway: Sleepless → Midnight Poet → Nightmare → Soul Assurer → Spirit Warlock → Nightwatcher → Horror Bishop → Servant of Concealment → Knight of Misfortune → Darkness). Alongside it stand Death (Corpse Collector → Gravedigger → Spirit Medium → Spirit Guide → Gatekeeper → Undying → Ferryman → Death Consul → Pale Emperor → Death) and Twilight Giant (Warrior → Pugilist → Weapon Master → Dawn Paladin → Guardian → Demon Hunter → Silver Knight → Glory → Hand of God → Twilight Giant).",
      "Across the Fourth and Fifth Epochs, these three pathways shaped the fate of both continents: the Balam Empire rose and fell under Death, the Church of the God of Combat guarded Twilight Giant, and the Evernight Goddess gradually wove concealment around them all.",
    ],
    zhSummary: [
      "泛着苍白幽紫光泽的「永暗之河」，承载着宇宙万物走向沉眠、隐秘、死亡与黄昏终结的归宿。对应旧日位格「永恒之暗」象征着万事万物的奇点与安息，也是《诡秘之主》全书前期出场率最高的一系源质。",
      "几乎所有读者对非凡世界的最初印象都来自这一组：克莱恩最初加入的廷根市值夜者小队，便隶属于黑夜女神教会（黑暗途径：不眠者→黑暗）；与之相邻的死神途径（收尸人→死神）与黄昏巨人途径（战士→黄昏巨人），分别代表着灵魂摆渡与巨神兵式的钢铁武备与黄昏衰减。",
      "从第二纪元巨人王庭、第四纪元南大陆拜朗帝国的苍白皇朝，再到黑夜女神在第五纪元的隐秘布局，永暗之河的三条途径几乎串联起了半部诡秘暗史。",
    ],
    enSwitchingAnalysis:
      "Darkness, Death, and Twilight Giant form a tight three-way neighboring group. At Demigod level or above, a Knight of Twilight or Guardian can cross into Undying or Nightwatcher authorities, uniting physical invulnerability with spirit-world mastery and concealment—a combination that repeatedly reshapes Fifth Epoch divine politics.",
    zhSwitchingAnalysis:
      "黑暗、死神、黄昏巨人三条途径可以在序列 4 及以上安全互换。这组互换将近战守护（战士系）、灵界通灵（死神系）与隐秘厄运（黑暗系）融为一体，因此在神战历史中诞生过多次极具震撼力的位格夺取与途径融合。",
    enReadingNote:
      "Because Klein starts as a Nighthawks clerk alongside Captain Dunn Smith (Nightmare) and Leonard Mitchell (Midnight Poet), Volume 1 gives you an intimate front-row seat to Low-Sequence Darkness abilities long before Death or Twilight Giant enter center stage.",
    zhReadingNote:
      "第一卷中邓恩队长（梦魇）与伦纳德（午夜诗人）的能力展示，让读者很早就熟悉了黑暗途径的魅力；而死神途径的“收尸人”戴莉女士也是前期最令人难忘的角色之一。",
    enImgAlt: "Nocturnal celestial aesthetic symbolizing the River of Eternal Darkness",
    zhImgAlt: "《诡秘之主》永暗之河与黑夜死神黄昏巨人途径专题题图",
    enImgCaption: "Archival visual plate for the River of Eternal Darkness (Darkness · Death · Twilight Giant).",
    zhImgCaption: "MERIDIAN 原创档案题图：永暗之河（黑暗 · 死神 · 黄昏巨人途径）。",
    faqs: [
      {
        enQ: "What is the Evernight Goddess's Sequence 0 pathway?",
        zhQ: "黑夜女神执掌的是哪一条序列 0 途径？",
        enA: "She holds Sequence 0 of the Darkness pathway (starting from Sleepless) and sits at the heart of the River of Eternal Darkness group.",
        zhA: "黑夜女神执掌的是「黑暗途径」（序列 9 为不眠者）的序列 0 真神位格。",
      },
      {
        enQ: "Does a Sleepless Beyonder literally never sleep?",
        zhQ: "成为序列 9「不眠者」后真的完全不用睡觉了吗？",
        enA: "They only need 1–2 hours of rest per day and become noticeably stronger, sharper, and more spiritually perceptive at night.",
        zhA: "并非完全不睡，但每天只需要极短时间的浅眠（约 1–2 小时）即可保持精力充沛，且越到深夜状态与灵性越强。",
      },
      {
        enQ: "Which Tarot Club member represents the Darkness pathway?",
        zhQ: "塔罗会中谁代表黑暗途径？",
        enA: "Mr. Star (Leonard Mitchell), Klein's former Tingen Nighthawks teammate and later a Red Gloves captain.",
        zhA: "「星星」先生伦纳德·米切尔——克莱恩在廷根市黑荆棘安保公司时期的同僚，也是全书最核心的挚友之一。",
      },
    ],
  },
  "city-of-calamity": {
    id: "city-of-calamity",
    seoTitle: "City of Calamity: Demoness & Red Priest Pathways",
    enSubtitle:
      "Yin and Yang of war and plague—why Assassin turns into Demoness and Hunter ascends to Red Priest.",
    zhSubtitle:
      "「毁灭天灾」源质全解：魔女（刺客）与红祭司（猎人）双途径序列 9–0、性别转换铁律与阴阳战争美学。",
    enDescription:
      "Detailed Sequence 9–0 lore guide to City of Calamity (Demoness and Red Priest pathways) in Lord of the Mysteries, explaining the Assassin/Hunter duality.",
    zhDescription:
      "《诡秘之主》灾祸之城专题：深度解析魔女（刺客）与红祭司（猎人）双途径能力、阴柔灾难与阳刚战争的互补机制。",
    enSummary: [
      "Floating amidst burning ash and crimson embers, the City of Calamity embodies the dual faces of catastrophe: silent, seductive plague and mirror-cursed ruin on one side (Demoness), and roaring, steel-forged warfare and revolutionary flame on the other (Red Priest). Their combined Great Old One form is the Calamity of Destruction.",
      "This Sefirah governs two famously notorious pathways: Demoness (Assassin → Instigator → Witch → Pleasure → Affliction → Despair → Unaging → Catastrophe → Apocalypse → Demoness) and Red Priest (Hunter → Provoker → Pyromaniac → Conspirer → Reaper → Iron-blooded Knight → War Bishop → Weather Warlock → Conqueror → Red Priest).",
      "Few worldbuilding details in Lord of the Mysteries generate more community discussion than the gendered polarity of these two pathways: advancing to Sequence 7 Witch transforms any Assassin into a female Demoness, while advancing to Sequence 4 Iron-blooded Knight transforms a Red Priest Beyonder into a male form—a mirror image of the Yin-Yang duality at the heart of the City of Calamity.",
    ],
    zhSummary: [
      "漂浮在猩红灰烬与战火余烬之中的「灾祸之城」，将毁灭的两副面孔熔铸在一起：一面是潜行暗杀、魅力蛊惑、瘟疫与镜面替身的阴柔天灾（魔女途径）；另一面是追踪陷阱、烈焰爆破、挑衅破防与军团铁血征服的阳刚战争（红祭司途径）。二者合一即为旧日支配者「毁灭天灾」。",
      "魔女途径自序列 9「刺客」起步，经教唆者、女巫、欢愉、痛苦、绝望直至终极魔女；红祭司途径则自序列 9「猎人」出发，经挑衅者、纵火家、阴谋家、收割者、铁血骑士直至征服者与红祭司。",
      "这两条途径之所以在海内外读者圈中名梗频出，源于原著极具想象力的「阴阳极性」设定：刺客晋升序列 7「女巫」时无论原本性别皆会转化为女性，而猎人途径迈入序列 4「铁血骑士」则对应男性位格——看似恶趣味的设定，实则严丝合缝地服务于灾祸之城的阴阳一体宇宙观。",
    ],
    enSwitchingAnalysis:
      "Because Demoness and Red Priest are the sole pair under the City of Calamity, switching between them at Sequence 4 or higher is completely canon-valid—and famously creates some of the most unpredictable combatants in the Fourth and Fifth Epochs, blending mirror substitution and black flames with battlefield command and weather-scale conflagration.",
    zhSwitchingAnalysis:
      "魔女与红祭司是灾祸之城仅有的两条互换途径，高序列时彼此可以无缝切换，将镜面替身、黑焰诅咒与铁血军团统帅、战争号令结合，实战上限极高；但也因此伴随显著的性别与心性张力。",
    enReadingNote:
      "Both pathways appear vividly in Volume 1 and Volume 2—from Trissy's chilling Tingen plotline to Red Priest hints in Backlund's noble underworld—making City of Calamity one of the easiest Sefirot to recognize early without spoilers.",
    zhReadingNote:
      "其实从第一卷的雪伦夫人与特莉丝案件起，「刺客/魔女」的阴冷质感就已经让读者印象深刻；而猎人途径的「挑衅者」与「纵火家」则是全书节奏最爽快的实战派。",
    enImgAlt: "Crimson ember and ash aesthetic representing the City of Calamity Sefirah",
    zhImgAlt: "《诡秘之主》灾祸之城与魔女红祭司途径专题题图",
    enImgCaption: "Archival visual plate for the City of Calamity (Demoness & Red Priest Pathways).",
    zhImgCaption: "MERIDIAN 原创档案题图：灾祸之城（魔女 · 红祭司途径）。",
    faqs: [
      {
        enQ: "At which Sequence does the Demoness pathway change a Beyonder's gender?",
        zhQ: "魔女途径是在哪一个序列发生性别转换的？",
        enA: "At Sequence 7 (Witch). All lower Sequences (9 Assassin and 8 Instigator) retain the Beyonder's original body, while Sequence 7 turns male Beyonders female.",
        zhA: "序列 7「女巫」。序列 9 刺客与序列 8 教唆者不会改变性别，晋升序列 7 女巫时会彻底转化为女性姿态。",
      },
      {
        enQ: "Why is the Demoness charm so dangerous even to experienced Beyonders?",
        zhQ: "为什么魔女途径的魅力与黑焰在同阶战斗中格外难缠？",
        enA: "Combined with Sequence 8 Instigator's emotional manipulation, Sequence 6 Pleasure, and mirror-world body substitution, a Demoness attacks through curses, illness, and psychological entrapment rather than fair duels.",
        zhA: "因为她们集教唆蛊惑、疾疫诅咒、蛛丝控制与镜面替身保命于一体，极难被常规手段彻底杀死。",
      },
      {
        enQ: "How does the Red Priest 'Conspirer' differ from a regular fighter?",
        zhQ: "红祭司途径序列 6「阴谋家」在战场上起什么作用？",
        enA: "After Sequence 8 Provoker and Sequence 7 Pyromaniac, Sequence 6 Conspirer elevates raw aggression into tactical deception—turning traps, supply lines, and morale into weapons.",
        zhA: "它把猎人前期的陷阱、挑衅与火焰爆发升级为大局战术谋划，让一名战士蜕变为懂得操控战场局势的指挥官。",
      },
    ],
  },
  "knowledge-moor": {
    id: "knowledge-moor",
    seoTitle: "Knowledge Moor: Hermit & Paragon Pathways Guide",
    enSubtitle:
      "Mystical alchemy meets steam-age invention—Sequence 9–0 lore for Knowledge Moor and Demon of Knowledge.",
    zhSubtitle:
      "「知识之妖」源质全解：隐者与完美者（通识者）双途径序列 9–0、神秘学符号与蒸汽机械工业体系。",
    enDescription:
      "Sequence 9–0 lore guide to Knowledge Moor (Hermit and Paragon pathways) in Lord of the Mysteries, featuring Cattleya, Roselle, and the Church of Steam.",
    zhDescription:
      "《诡秘之主》知识荒野专题：解析隐者（窥秘人）与完美者（通识者）双途径序列 9–0 能力、嘉德丽雅与蒸汽与机械之神教会背景。",
    enSummary: [
      "Composed of living starlight runes, swirling alchemical schematics, and shifting arcane equations, Knowledge Moor sits at the crossroads where occult spellcraft meets industrial engineering. Its Great Old One form—Demon of Knowledge—embodies humanity's relentless drive to decode the universe, whether through forbidden mysticism or scientific machinery.",
      "Knowledge Moor anchors two contrasting but kindred pathways: Hermit (Mystery Pryer → Melee Scholar → Warlock → Scrolls Professor → Constellations Master → Mysticologist → Clairvoyant → Sage → Knowledge Emperor → Hermit) and Paragon (Savant → Archaeologist → Appraiser → Artisan → Astronomer → Alchemist → Arcana Scholar → Knowledge Magister → Illuminator → Paragon).",
      "In the Fifth Epoch, Cattleya (Admiral of Stars / Madam Hermit of the Tarot Club) walks the Hermit pathway, while the Church of the God of Steam and Machinery relies on the Paragon pathway to power Loen's locomotives, ironclad warships, and Sealed Artifact craftsmanship—famously accelerated by Emperor Roselle's early choice of Savant.",
    ],
    zhSummary: [
      "由流动的星光符文与精密炼金图纸交织而成的「知识荒野」，横跨「神秘学禁区」与「蒸汽工业革命」两大看似截然不同的世界。对应的旧日支配者「知识之妖」，象征着人类试图拆解宇宙法则的一切求知欲。",
      "知识荒野下辖两条极为有趣的相邻途径：隐者途径（窥秘人→隐者）与完美者途径（通识者→完美者）。前者通过窥探隐秘、制作卷轴、把神话传说化为“神秘再现”法术来战斗；后者则以工匠制造、炼金器物、天文观测与工业造物为核心。",
      "在第五纪元，塔罗会成员「隐者」嘉德丽雅（星之上将）正是隐者途径的代表人物；而蒸汽与机械之神教会（以及罗塞尔大帝穿越初期选择的「通识者」），则把完美者途径变成了推动工业时代齿轮转动的关键引擎。",
    ],
    enSwitchingAnalysis:
      "Hermit and Paragon share Knowledge Moor, allowing high-sequence masters to unify theoretical spell-weaving (Mysticologist / Knowledge Emperor) with physical artifact forging and reality-bending craftsmanship (Alchemist / Illuminator). Together, they prove that in Cuttlefish's world, arcane ritualism and technological mastery are two dialects of the same universal grammar.",
    zhSwitchingAnalysis:
      "隐者与完美者在序列 4 以上可以自由互换。这一设计巧妙回应了“魔法与科学的关系”：当神秘学家对知识与传说规则的驾驭，与完美者对物质构造和奇迹工匠的掌控汇合时，理论推演与器物造物便彻底融为一体。",
    enReadingNote:
      "Emperor Roselle famously regretted picking Savant only because he did not yet know about the Sequence system's full cosmic hierarchy—yet Savant/Paragon is still the reason modern steamships, telegraphs, and firearms transformed the Fifth Epoch.",
    zhReadingNote:
      "罗塞尔大帝当年日记里最著名的遗憾之一，就是感慨自己早期选了「通识者」而没选能切入诡秘三家的「学徒/偷盗者/占卜家」；但恰恰是他在通识者途径上的推进，亲手点燃了第五纪元的蒸汽工业革命。",
    enImgAlt: "Astrolabe and arcane blueprint motif representing Knowledge Moor",
    zhImgAlt: "《诡秘之主》知识荒野与隐者完美者途径专题题图",
    enImgCaption: "Archival visual plate for Knowledge Moor (Hermit & Paragon Pathways).",
    zhImgCaption: "MERIDIAN 原创档案题图：知识荒野（隐者 · 完美者途径）。",
    faqs: [
      {
        enQ: "Why is 'Do as you wish, but do no harm' the rule of Mystery Pryer?",
        zhQ: "为什么窥秘人途径的核心扮演守则是「随心所欲，但切勿伤害」？",
        enA: "Because Mystery Pryers constantly poke into dangerous occult truths; reckless curiosity invites lethal spiritual contamination unless tempered by restraint and disciplined ethics.",
        zhA: "窥秘人天生倾向于窥探禁忌与隐秘知识，若不加以克制，极易因招惹高位存在或伤及无辜而被反噬失控。",
      },
      {
        enQ: "What can Sequence 4 Mysticologist do in the Hermit pathway?",
        zhQ: "隐者途径序列 4「神秘学家」标志性的“神秘再现”是什么？",
        enA: "By understanding historical legends and folklore structures, a Mysticologist turns famous fairy tales or ancient myths (such as Emperor's New Clothes or Snow White) into literal combat spells.",
        zhA: "神秘学家能将流传广泛的童话或神话传说（如安徒生童话、神话典故）提炼为真实生效的法术，是全书最富文学浪漫色彩的序列之一。",
      },
      {
        enQ: "Why did Old Neil warn Klein about Mystery Pryers?",
        zhQ: "为什么老尼尔曾提醒克莱恩不要轻易效仿窥秘人？",
        enA: "Old Neil himself was a Mystery Pryer who heard whispers from the Hidden Sage—demonstrating how knowledge itself acts as an active predator in this universe.",
        zhA: "因为「隐匿贤者」会主动向所有窥秘人灌输过载的知识，连经验丰富的老尼尔最终也未能逃脱失控命运。",
      },
    ],
  },
  "key-of-light": {
    id: "key-of-light",
    seoTitle: "Key of Light: Wheel of Fortune Pathway Guide",
    enSubtitle:
      "The sole single-pathway Sefirah—Monster to Wheel of Fortune Sequence 9–0 abilities and Fate loops.",
    zhSubtitle:
      "「光之钥」单途径源质全解：怪物→命运之轮序列 9–0 能力表、水银之蛇威尔与宿命重启机制。",
    enDescription:
      "Complete Sequence 9–0 guide to Key of Light and the Wheel of Fortune (Monster) pathway in Lord of the Mysteries, featuring Will Auceptin and Ouroboros.",
    zhDescription:
      "《诡秘之主》光之钥专题：唯一单途径源质「命运之轮（怪物途径）」序列 9–0 全解析，涵盖厄运、幸运与重启宿命权柄。",
    enSummary: [
      "Among all nine Sefirot, Key of Light is completely unique: it governs only a single pathway—Wheel of Fortune (starting at Sequence 9 Monster)—yet its Above-the-Sequence stature equals multi-pathway Great Old Ones. Shaped as a luminous celestial key of endless probability loops, it rules Fate, Luck, Calamity, and Rebooting Cycles.",
      "The Wheel of Fortune ladder follows Monster → Robot → Lucky One → Calamity Priest → Winner → Misfortune Mage → Chaoswalker → Soothsayer → Snake of Mercury → Wheel of Fortune. Rather than overpowering enemies through brute strength, high-sequence Walkers manipulate probability until deadly coincidences strike foes while improbable miracles save the user.",
      "Will Auceptin—the ice-cream-loving unborn baby who becomes one of Klein Moretti's closest hidden allies—and Ouroboros, the Angel of Fate serving the True Creator, stand as the pathway's twin incarnations of Sequence 1 Snake of Mercury.",
    ],
    zhSummary: [
      "在九大源质之中，「光之钥」是一个绝无仅有的特例：它名下仅仅统御一条非凡途径——命运之轮（序列 9「怪物」），但自身对应的旧日支配者「光之钥」却依然具备完整匹敌多途径旧日的宇宙位格。",
      "怪物途径从序列 9 起便极其特殊：它让非凡者提前看见“不该看见”的事物与命运丝线，随后经由机械师（机器人）、幸运者、灾祸教士、赢家、厄运法师、混乱行者、先知，直至序列 1「水银之蛇」与序列 0「命运之轮」。到了高序列，这一途径甚至能够局部重启时间与宿命循环。",
      "整部作品中最讨喜的高位盟友之一——爱吃冰激凌的未出生婴儿威尔·昂赛汀，以及效忠真实造物主的天使乌洛琉斯，正是在这一条孤绝途径顶端互相拉锯的宿敌。",
    ],
    enSwitchingAnalysis:
      "Because Key of Light governs only one pathway, Wheel of Fortune Beyonders have NO neighboring pathways to switch into. Every Monster who drinks the Sequence 9 potion is committed to a single solitary climb to the peak—making Sequence 1 Snake of Mercury seats fiercely contested between rivals like Will Auceptin and Ouroboros.",
    zhSwitchingAnalysis:
      "由于光之钥仅对应命运之轮这一条途径，因此该途径**不存在任何可安全互换的相邻途径**。一旦从「怪物」起步，便只能一条路走到黑，并在序列 1「水银之蛇」仅有的三份位格中展开最直接的宿命竞争。",
    enReadingNote:
      "New readers should pay special attention to the silver bracelet and ice-cream scenes in Backlund—what looks like whimsical urban folklore turns out to be a Sequence 1 Angel hiding in plain sight.",
    zhReadingNote:
      "初读贝克兰德卷时，别把那个总是和克莱恩讨要冰激凌的胎儿当成普通支线——那是整本书最温暖也最硬核的命运底牌之一。",
    enImgAlt: "Celestial wheel and fortune motif representing the Key of Light Sefirah",
    zhImgAlt: "《诡秘之主》光之钥与命运之轮单途径专题题图",
    enImgCaption: "Archival visual plate for Key of Light (Wheel of Fortune Pathway).",
    zhImgCaption: "MERIDIAN 原创档案题图：光之钥（命运之轮途径）。",
    faqs: [
      {
        enQ: "Can a Wheel of Fortune Beyonder switch to the Fool pathway?",
        zhQ: "命运之轮途径能否转职到同样涉及幸运/命运的愚者途径？",
        enA: "No. Even though The Fool's honorific name mentions 'good luck,' Fool belongs to Sefirah Castle while Wheel of Fortune belongs solely to Key of Light. Switching between them causes madness.",
        zhA: "不能。尽管愚者尊名里有“执掌好运”，但愚者属于源堡，命运之轮独属于光之钥，二者并非相邻途径。",
      },
      {
        enQ: "Why is Sequence 9 called 'Monster'?",
        zhQ: "为什么命运之轮的序列 9 名字叫作「怪物」？",
        enA: "Sequence 9 Monsters suffer from heightened, unfiltered spiritual perception that lets them see terrifying truths ordinary people cannot—often appearing unstable or 'monstrous' before they learn Robot-level emotional control at Sequence 8.",
        zhA: "刚服食序列 9 的人会被动看见各种常人无法察觉的可怕灵异景象，精神极度紧绷敏感，直到序列 8「机器人」才学会压抑情绪与掌控运算。",
      },
      {
        enQ: "What is Rebooting in the Wheel of Fortune pathway?",
        zhQ: "水银之蛇最核心的「重启」能力是怎么运作的？",
        enA: "A Snake of Mercury can reset a local state or personal timeline back to an earlier point in a cycle—famously used by Will Auceptin to survive fatal ambushes by resetting his own cycle of birth.",
        zhA: "它能让自身或局部时空回到命运循环的上一节点，威尔·昂赛汀正是凭借不断“重启自身降生”来躲避乌洛琉斯的追杀。",
      },
    ],
  },
  "tenebrous-world": {
    id: "tenebrous-world",
    seoTitle: "Tenebrous World: Abyss & Chained Pathways Guide",
    enSubtitle:
      "Desire, devilry, curses, and restraint—Sequence 9–0 lore for Father of Devils and Temperance vs. Indulgence.",
    zhSubtitle:
      "「恶魔之父」源质全解：深渊（罪犯）与被缚者（囚犯）双途径序列 9–0、节制派与纵欲派哲学冲突。",
    enDescription:
      "Complete Sequence 9–0 guide to Tenebrous World (Abyss and Chained pathways) in Lord of the Mysteries, covering Sharon, Desire, and Devils.",
    zhDescription:
      "《诡秘之主》暗影世界专题：解析深渊（罪犯）与被缚者（囚犯）双途径序列能力、玫瑰学派节制派与纵欲派之争。",
    enSummary: [
      "Sealed deep beneath the Abyss itself, the Tenebrous World is a void nourished by unchecked malice, primal desire, bloodthirst, and spiritual shackles. Its Great Old One form—Father of Devils—embodies the cosmic tug-of-war between indulging destructive appetites and binding them in iron restraint.",
      "Two stark pathways belong to this Sefirah: Abyss (Criminal → Unwinged Angel → Serial Killer → Devil → Desire Apostle → Demon → Blatherer → Bloody Archduke → Filthy Monarch → Abyss) and Chained (Prisoner → Lunatic → Werewolf → Zombie → Wraith → Puppet → Ancient Bane → Abomination → Curse → Chained).",
      "While Abyss Beyonders lean into cold-blooded evil and demonic transformation, the Chained pathway famously splits the Rose School of Thought into two warring philosophies: the Indulgence faction (surrendering to the Curse) and the Temperance faction (represented by Miss Sharron and Maric, who fight madness through austere self-control).",
    ],
    zhSummary: [
      "被深深封印在深渊底层的「暗影世界」，是一座以原始欲望、恶意杀意与灵性诅咒为食粮的漆黑虚空，对应旧日位格「恶魔之父」。",
      "其下两条相邻途径分别走出了截然相反的生存姿态：深渊途径（罪犯→冷血者→连环杀手→恶魔→欲望使徒……直至深渊）往往伴随恶念放大与良知剥蚀；而被缚者途径（囚犯→疯子→狼人→活尸→怨魂……直至被缚者）则象征着在周期性兽性与诅咒折磨中挣扎的灵魂。",
      "围绕被缚者途径，玫瑰学派分裂出了完全对立的两大派系：彻底放任欲望的「纵欲派」，以及以莎伦小姐、马里奇为代表、通过极致清修与克制对抗诅咒的「节制派」。",
    ],
    enSwitchingAnalysis:
      "Abyss and Chained can switch safely at Sequence 4 or higher, combining demonic danger-sense and desire manipulation with spectral Wraith possession, curse binding, and near-immortal undead physiology—creating terrifying apex predators when unrestrained, or disciplined guardians when anchored by Temperance.",
    zhSwitchingAnalysis:
      "深渊与被缚者在序列 4 以上互为相邻途径。一旦高序列互通，深渊侧的危险预知、欲望操控与被缚者侧的怨魂附体、不死特性及诅咒嫁接叠加，爆发力极强，但对心智与人性锚点的吞噬风险也居全书前列。",
    enReadingNote:
      "Miss Sharron (a Wraith of the Temperance faction) is one of Klein's most dependable allies in Backlund, proving that even the darkest Sefirah pathways can produce principled allies.",
    zhReadingNote:
      "克莱恩在贝克兰德结识的莎伦小姐（怨魂）与马里奇，用最克制的日常证明了「被缚者」未必等于邪恶——途径本身只是工具，真正的分水岭在于是否守住人性。",
    enImgAlt: "Shadowed chains and abyssal motif representing the Tenebrous World Sefirah",
    zhImgAlt: "《诡秘之主》暗影世界与深渊被缚者途径专题题图",
    enImgCaption: "Archival visual plate for the Tenebrous World (Abyss & Chained Pathways).",
    zhImgCaption: "MERIDIAN 原创档案题图：暗影世界（深渊 · 被缚者途径）。",
    faqs: [
      {
        enQ: "How does the Temperance faction act out the Prisoner pathway?",
        zhQ: "「节制派」是如何反向理解并扮演“囚犯/疯子/狼人”序列的？",
        enA: "Instead of giving in to bloodlust during the Full Moon curse, Temperance Beyonders treat their own body and desires as a prison cell—mastering extreme ascetic discipline so the curse never breaks their self-control.",
        zhA: "他们把“自身与欲望”视作囚牢，在满月狂躁与血肉诅咒来袭时以近乎苦修的克制力关住内心的野兽，从而完成另类的「囚犯」扮演。",
      },
      {
        enQ: "Why are Sequence 4+ Devils so hard to ambush?",
        zhQ: "为什么面对高序列「恶魔 / 欲望使徒」时很难靠偷袭取胜？",
        enA: "Every Devil inherits razor-sharp premonition of lethal malice: the moment an attacker forms murderous intent, the Devil senses the threat before the strike lands.",
        zhA: "深渊途径具备极其敏锐的「恶意感知」，只要敌人动了杀念与恶意，尚未出手就会触发恶魔的危机警报。",
      },
      {
        enQ: "Which Tarot-affiliated ally belongs to the Chained pathway?",
        zhQ: "克莱恩身边哪位重要盟友走的是被缚者途径？",
        enA: "Miss Sharron (Sequence 5 Wraith, later advancing in Temperance) and her partner Maric (Sequence 6 Zombie).",
        zhA: "“节制派”的莎伦小姐（序列 5 怨魂起步）及其同伴马里奇（活尸）。",
      },
    ],
  },
  "nation-of-disorder": {
    id: "nation-of-disorder",
    seoTitle: "Nation of Disorder: Black Emperor & Justiciar",
    enSubtitle:
      "Law vs. Loophole—Sequence 9–0 breakdown of Lawyer, Arbiter, Solomon, and Trunsoest.",
    zhSubtitle:
      "「失序者」源质全解：黑皇帝（律师）与审判者（仲裁人）双途径序列 9–0、秩序律法与规则扭曲博弈。",
    enDescription:
      "Sequence 9–0 lore guide to Nation of Disorder (Black Emperor and Justiciar pathways) in Lord of the Mysteries, covering Lawyer, Arbiter, and Fourth Epoch empires.",
    zhDescription:
      "《诡秘之主》失序之国专题：解析黑皇帝（律师）与审判者（仲裁人）双途径序列能力、此地禁止权柄与四皇之战历史。",
    enSummary: [
      "The Nation of Disorder is a fractured realm suspended in eternal tension between absolute cosmic law and ingenious rule-exploitation. Its Great Old One form—The Anarchy (Son of Chaos remnant)—balances rigid prohibition against subversive distortion.",
      "Two sharply symmetrical pathways arise from it: Black Emperor (Lawyer → Barbarian → Briber → Baron of Corruption → Mentor of Disorder → Earl of the Fallen → Duke of Entropy → Prince of Abolition → Black Emperor) and Justiciar (Arbiter → Sheriff → Interrogator → Judge → Disciplinary Paladin → Imperative Mage → Balancer → Hand of Order → Justiciar).",
      "From Sequence 9 onward, these two pathways mirror each other like prosecution and defense: a Justiciar declares 'Prohibited Here' to strip away abilities or enforce fair duels, while a Black Emperor distorts distance, magnifies flaws, and establishes secret mausoleums enabling resurrection unless all nine tombs are destroyed.",
    ],
    zhSummary: [
      "「失序之国」是一座永远处于极度张力中的裂界国度：一面是冷酷严苛、不容违逆的宇宙铁律（审判者途径），另一面则是专挑规则漏洞、扭曲解释与颠覆秩序的霸道权柄（黑皇帝途径）。二者共同指向旧日支配者「失序者」。",
      "黑皇帝途径从「律师」起步，经历野蛮人、贿赂者、腐化男爵、混乱导师、堕落伯爵、熵之公爵、弑序亲王直抵黑皇帝；审判者途径则从「仲裁人」出发，沿治安官、审讯者、法官、惩戒骑士、律令法师、平衡者、秩序之手登临审判者。",
      "从第四纪元所罗门与特伦索斯特两位帝皇的争霸，到第五纪元奥古斯都家族、休·迪尔查（「审判」小姐）以及罗塞尔大帝晚年的布局，失序之国始终是《诡秘之主》政治与规则战的核心舞台。",
    ],
    enSwitchingAnalysis:
      "Black Emperor and Justiciar form a natural two-pathway pair under Nation of Disorder. At Demigod level or higher, an Imperative Mage or Balancer can cross into Duke of Entropy or Mentor of Disorder—yielding rulers capable of both writing ironclad laws and exploiting every hidden loophole in those very statutes.",
    zhSwitchingAnalysis:
      "黑皇帝与审判者同属失序之国，半神及以上可安全互换。一个是「立规矩的人」，一个是「找漏洞与扭曲规矩的人」，两者在高阶合流后能同时把持规则的制定权与解释权。",
    enReadingNote:
      "Miss Judgement (Xio Derecha) represents the Justiciar pathway in the Tarot Club, while Roselle's late-life Black Emperor mausoleums form one of the novel's most poignant cross-era mysteries.",
    zhReadingNote:
      "塔罗会中的「审判」休·迪尔查走的正是仲裁人途径；而第四纪元“黑皇帝”所罗门与罗塞尔大帝陵寝的秘密，则是贯穿全书的政治与历史暗线。",
    enImgAlt: "Imperial scales and dark crown motif representing Nation of Disorder",
    zhImgAlt: "《诡秘之主》失序之国与黑皇帝审判者途径专题题图",
    enImgCaption: "Archival visual plate for Nation of Disorder (Black Emperor & Justiciar Pathways).",
    zhImgCaption: "MERIDIAN 原创档案题图：失序之国（黑皇帝 · 审判者途径）。",
    faqs: [
      {
        enQ: "Why is Black Emperor famous for resurrection?",
        zhQ: "为什么说「黑皇帝」是最难被彻底杀死的真神途径之一？",
        enA: "A Sequence 0 Black Emperor constructs nine secret mausoleums tied to order and chaos. Even if their main body is slain, as long as a single mausoleum survives intact, they can resurrect over time.",
        zhA: "成为序列 0 黑皇帝需要建造九座隐秘陵寝；只要还有任意一座陵寝未被彻底摧毁，即便真神陨落，也能在漫长岁月中借助秩序残留重新复活。",
      },
      {
        enQ: "What does 'Prohibited Here' mean for the Justiciar pathway?",
        zhQ: "审判者途径高序列标志性的「此地禁止」有多强？",
        enA: "Starting from Sequence 5 Disciplinary Paladin and peaking at Sequence 4 Imperative Mage and above, they can issue absolute area prohibitions—banning flight, teleportation, or lying—and punish violators instantly.",
        zhA: "从惩戒骑士与律令法师起，审判者可以在区域内颁布强制律令（如禁止飞行、禁止闪现、禁止说谎），触犯者会立刻遭受规则惩戒。",
      },
      {
        enQ: "How does a Sequence 9 Lawyer fight?",
        zhQ: "序列 9「律师」听起来像文职，在前期靠什么战斗与立足？",
        enA: "Lawyers gain sharp eloquence, logical persuasion, and an intuitive knack for spotting exploitable flaws in rules and people—then immediately gain brutal physical strength at Sequence 8 Barbarian.",
        zhA: "律师擅长用逻辑与话术引导对方落入陷阱并洞察规则破绽；紧接着序列 8「野蛮人」便会补上极强的肉体力量与抗打能力，文武兼修。",
      },
    ],
  },
};

export function getSefirahEssay(id: string): SefirahEssay | undefined {
  return SEFIROT_ESSAYS[id];
}
