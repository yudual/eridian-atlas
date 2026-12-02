import type { SequenceTier } from "@/data/lotm";

export const TIER_ZH: Record<SequenceTier, string> = {
  Low: "低序列",
  Mid: "中序列",
  Demigod: "半神",
  Angel: "天使",
  "True God": "真神",
};

export const SEFIRAH_GROUP_ZH: Record<string, string> = {
  "sefirah-castle": "源堡",
  "chaos-sea": "混沌海",
  "eternal-darkness": "永暗之河",
  "city-of-calamity": "灾祸之城",
  "knowledge-moor": "知识荒野",
  "key-of-light": "光之钥",
  "brood-hive": "母巢",
  "tenebrous-world": "暗影世界",
  "nation-of-disorder": "失序之国",
};

export const LOTM_CORE_RULES_ZH: Record<
  string,
  { title: string; summary: string; detail: string }
> = {
  acting: {
    title: "扮演法",
    summary: "喝下魔药只是开始——你必须“扮演”序列名称，才能消化其中的残余意志。",
    detail:
      "每一份非凡魔药都残留着前任持有者的精神烙印。强行吸收极易失控发疯；唯有在现实中践行序列名称的本质（如小丑在绝境中保持微笑、观众在幕后冷静旁观），魔药才会真正与灵魂融为一体。",
  },
  conservation: {
    title: "非凡特性守恒定律",
    summary: "世界上的非凡特性既不增加也不毁灭，只会随着死亡重新析出与流转。",
    detail:
      "宇宙中序列 1 与序列 0 的神位总量严格有限。当一位非凡者陨落，其体内的非凡特性会重新凝结。登神之路本质上是一场残酷的零和博弈。",
  },
  madness: {
    title: "知识与失控风险",
    summary: "在这个世界，“知道得太多”本身就是会要命的污染源。",
    detail:
      "高序列知识与神明尊名自带精神辐射。跳序列服食、跨非相邻途径转职，或无防护直视真神，都会让血肉与理智瞬间畸变。",
  },
};

export const LOTM_PATHWAYS_ZH: Record<
  string,
  {
    name: string;
    shortRole: string;
    archetype: string;
    powers: Record<number, string>;
    actingTips?: Record<number, string>;
  }
> = {
  fool: {
    name: "愚者",
    shortRole: "占卜、秘偶操控、纸人替身与历史投影",
    archetype: "幻术与命运编织者",
    powers: {
      9: "灵视开启，擅长梦境占卜、灵摆测吉凶与危机直觉。",
      8: "体术敏捷暴涨，精通纸牌飞镖与微表情情绪掌控。",
      7: "空气炮、火焰跳跃、伤害转移与纸人替身，戏法化作杀招。",
      6: "血肉层面的千面变形、声线模拟与多重马甲伪装。",
      5: "掌控灵体之线，将活生生的敌人炼成沉默提线秘偶。",
      4: "感官共享并在上百具秘偶之间瞬移互换位置，极为难杀。",
      3: "从历史迷雾中召唤旧日盟友、封印物乃至过去的自己。",
      2: "积累奇迹之力，实现愿望与显化真正的奇迹。",
      1: "“嫁接”权柄——将概念、空间位置与命运强行缝合。",
      0: "“愚弄”权柄——蒙蔽历史、逻辑、命运乃至神灵意志。",
    },
    actingTips: {
      9: "适度揭示隐秘，切忌自诩全知。",
      8: "即便身处无力改变的悲剧，也要对着命运微笑。",
      7: "魔术师从不打无准备之仗，要给观众留下震撼。",
    },
  },
  error: {
    name: "错误",
    shortRole: "窃取思绪、时之虫寄生与利用宇宙漏洞",
    archetype: "宇宙级欺诈师",
    powers: {
      9: "极致的顺手牵羊技巧与敏锐的空间距离感知。",
      8: "自带亲和力场与毫无破绽的话术欺诈。",
      7: "快速破译古老文字、隐藏陷阱与复杂神秘学仪式。",
      6: "短时间窃取目标正在使用的非凡能力为己用。",
      5: "在战斗中直接窃取对手转瞬即逝的念头、意图与梦境。",
      4: "分裂为“时之虫”，寄生他人躯体与记忆，狡兔千窟。",
      3: "通过寻找漏洞扭曲契约、仪式乃至物理规则。",
      2: "直接窃取他人的命运轨迹、身份与成神仪式。",
      1: "窃取寿元、冻结瞬间，并回溯自身时间线。",
      0: "执掌“漏洞”与“错误”权柄，直接利用宇宙法则的 Bug。",
    },
  },
  door: {
    name: "门",
    shortRole: "空间传送、封印术与记录复现他人能力",
    archetype: "空间主宰",
    powers: {
      9: "轻松穿墙过壁，任何实体锁门都形同虚设。",
      8: "闪光、迷雾、电火花与翻滚等万金油戏法法术。",
      7: "星象仪占卜、水晶球窥视与多维定位。",
      6: "将他人的非凡能力“记录”进书页并随时复现释放。",
      5: "短距离空间闪烁，并能穿梭危险的灵界。",
      4: "构筑隐秘的袖珍空间与空间放逐牢笼。",
      3: "跨越星界与星空，踏足遥远星球与外域。",
      2: "直接“复制”概念层面能力，自身化为纯空间坐标。",
      1: "化作活体星光，开启宇宙间一切维度壁垒。",
      0: "执掌“空间”“封印”与万门通道的至高权柄。",
    },
  },
  visionary: {
    name: "空想家",
    shortRole: "心理操纵、巨龙形态与书写现实剧本",
    archetype: "心灵与剧本建筑师",
    powers: {
      9: "捕捉微表情、肢体动作与隐藏的情绪波动。",
      8: "直接感知表层情绪与心灵色彩变化。",
      7: "狂乱、安抚与激发震撼心灵的“龙威”。",
      6: "植入长期潜意识暗示与战斗级瞬间催眠。",
      5: "自由潜入、编织并在集体梦境中完成精神刺杀。",
      4: "改写记忆并编织无形的精神控制网络。",
      3: "将集体潜意识中的幻想直接具现为真实。",
      2: "纵览跨越整个王国的集体潜意识大海。",
      1: "书写“合理巧合”，让现实顺着剧本必然发生。",
      0: "“空想”权柄——心中所想直接降临为客观真实。",
    },
    actingTips: {
      9: "永远在台下旁观这场戏剧，切勿轻易走上舞台。",
    },
  },
  sun: {
    name: "太阳",
    shortRole: "净化圣光、神圣公证与焚尽堕落",
    archetype: "净光与契约守护者",
    powers: {
      9: "振奋人心的赞美诗，鼓舞士气并稳定灵性。",
      8: "召唤圣光闪耀，驱散幽灵与阴影怪物。",
      7: "制造圣水、群体净化与驱邪太阳光环。",
      6: "以神圣分量公证契约，并大幅增幅队友战力。",
      5: "炽烈纯净光束与闪耀金色护甲。",
      4: "“无暗之枪”与强制剥离腐化非凡特性。",
      3: "对背誓者与黑暗生物降下不可逃避的正义审判。",
      2: "显化微型烈阳与绝对级别的净化光域。",
      1: "净化空间本身，将一切污秽概念彻底焚毁。",
      0: "执掌光明、契约与永恒炽阳的真神权柄。",
    },
  },
  tyrant: {
    name: "暴君",
    shortRole: "海洋狂怒、雷霆风暴与毁灭音波",
    archetype: "风暴主宰",
    powers: {
      9: "超越常人的平衡感、夜视能力与无尽水下耐力。",
      8: "将暴怒情绪转化为爆炸性的恐怖体魄力量。",
      7: "掌控风向、预判风暴并劈出高压水刃。",
      6: "御风飞行并挥动致死闪电进行打击。",
      5: "以海妖歌声震碎心智，并召唤大范围雷暴。",
      4: "掀起局部海啸、飓风与狂暴雷霆长矛。",
      3: "统御广阔海域并召唤毁灭性电磁风暴。",
      2: "自身化作席卷陆海的天然灾难本身。",
      1: "以光速降下审判级星界天雷。",
      0: "执掌海洋、风暴与暴虐天威的真神权柄。",
    },
  },
  "white-tower": {
    name: "白塔",
    shortRole: "推理演绎、自创法术与全知之眼",
    archetype: "大博学者",
    powers: {
      9: "过目不忘的记忆力与极速解析复杂文献。",
      8: "福尔摩斯式的现场推理与线索串联能力。",
      7: "战斗直觉强化、枪械专精与神秘学法术解析。",
      6: "一眼看穿并模拟施放其他途径的法术。",
      5: "结合不同奥秘原理，自由研发混合自创法术。",
      4: "通过精密逻辑推演必然发生的未来趋势。",
      3: "直接看穿一切幻术、伪装与致命弱点。",
      2: "构建概念级智慧领域与绝对反制法术。",
      1: "借由知识网络目睹历史与现实中的一切角落。",
      0: "执掌“全知”与宇宙万法逻辑的真神权柄。",
    },
  },
  "hanged-man": {
    name: "倒吊人",
    shortRole: "阴影放牧、血肉魔法与吞噬灵魂",
    archetype: "暗影狂信徒",
    powers: {
      9: "敏锐察觉隐藏恶意，并常听到古老存在的低语。",
      8: "直接偷听真神呓语——代价是极易疯狂失控。",
      7: "将影子化作实体利刃并潜入黑暗隐身。",
      6: "血肉魔法——重塑血液内脏，甚至断头不死。",
      5: "体内“放牧”七个灵魂，随心调用它们的全部能力。",
      4: "展开腐化阴影领域与深渊堕落打击。",
      3: "分裂出灵魂、精神与肉体三大独立化身。",
      2: "颠倒神圣权柄并亵渎扭曲神圣仪式。",
      1: "在行星尺度上降下堕落、阴影与献祭。",
      0: "背负世间一切罪孽，并能放牧世间诸般权柄。",
    },
  },
  darkness: {
    name: "黑暗",
    shortRole: "隐秘屏障、安眠诗篇与抹除存在",
    archetype: "隐秘与黑夜主宰",
    powers: {
      9: "每天只需两小时睡眠，入夜后感知与体魄更强。",
      8: "吟诵安抚或恐怖诗篇，令目标陷入沉睡。",
      7: "强行拉人坠入共同噩梦并读取潜意识秘密。",
      6: "安抚狂暴灵体，稳固队友免受失控疯狂侵蚀。",
      5: "驱使亡灵与自然灵，施展阴影跳跃。",
      4: "张开“隐秘”屏障，彻底屏蔽占卜与神灵窥视。",
      3: "具现绝对恐惧并召唤令人绝望的恐怖造物。",
      2: "将整片区域、秘密与战场从现实存在中隐去。",
      1: "在战场上编织厄运与永恒沉眠。",
      0: "执掌隐秘、安息与永恒黑夜的真神权柄。",
    },
  },
  death: {
    name: "死神",
    shortRole: "亡灵军团、冥界之门与苍白终结",
    archetype: "冥界摆渡人",
    powers: {
      9: "与死者灵体对话，并免疫尸毒侵袭。",
      8: "精准侦测亡灵并能直接伤及灵体。",
      7: "通灵获取情报，并驱役亡灵仆从作战。",
      6: "统御高阶怨灵与鬼魂，召唤微缩冥界之门。",
      5: "胸腔肋骨内封印着一座私人冥界之门。",
      4: "每隔六十年死而复生（但缺乏锚点会忘却过往）。",
      3: "穿梭永暗之河，直接收割生灵魂魄。",
      2: "颁布苍白死亡法令，瞬间杀死概念与召唤物。",
      1: "统帅无尽亡灵帝国并奴役万千灵魂。",
      0: "执掌终结与冥界权柄的真神。",
    },
  },
  "twilight-giant": {
    name: "黄昏巨人",
    shortRole: "巨人狂暴体魄、黄昏衰败与绝对守护",
    archetype: "泰坦先锋",
    powers: {
      9: "人类巅峰体魄、兵器精通与战斗本能。",
      8: "近战格斗宗师与爆发式神经反射。",
      7: "无往不利地驾驭任何冷兵器与神奇物品。",
      6: "凝聚黎明之剑与黎明铠甲。",
      5: "展开“黎明之盾”，抵挡诅咒与高阶法术。",
      4: "洞察恶魔弱点的猎魔之眼与黄昏之刃。",
      3: "水银化瞬移与遮天蔽日的银白剑雨。",
      2: "构筑坚不可摧的黄昏牢笼与荣耀壁垒。",
      1: "显化泰坦巨掌，碾碎空间并令万物腐朽衰败。",
      0: "执掌黄昏、衰败与守护神力的真神。",
    },
  },
  demoness: {
    name: "魔女",
    shortRole: "黑炎、寒霜、瘟疫与致命魅惑",
    archetype: "灾祸魅影",
    powers: {
      9: "身轻如燕的敏捷、潜行刺杀与阴影伏击。",
      8: "在人群耳边低语恶意，煽动暴乱与背叛。",
      7: "黑炎、冰霜与隐身——并强制令男性转变为绝美女性。",
      6: "致命蛛丝、无法抗拒的魅力与镜面替身。",
      5: "散布无形瘟疫并通过镜子诅咒目标。",
      4: "引发席卷整座城市的瘟疫与令人崩溃的绝望。",
      3: "青春永驻、镜面不死身与石化凝视。",
      2: "呼唤暴风雪、火山喷发与末日级灾病。",
      1: "镜中世界崩塌与毁灭文明的终焉灾祸。",
      0: "执掌灾祸、瘟疫与阴面映照的真神。",
    },
    actingTips: {
      7: "拥抱自身的魅惑与操纵人心的艺术。",
    },
  },
  "red-priest": {
    name: "红祭司",
    shortRole: "战争烈焰、军团连携与铁血征服",
    archetype: "铁血统帅",
    powers: {
      9: "五感全面强化、陷阱大师与荒野追踪。",
      8: "用精准嘲讽瓦解敌人理智，诱使对手犯错。",
      7: "操控火球、火焰披风与爆炸高温。",
      6: "编织多重连环阴谋，掷出白热化火焰长枪。",
      5: "一眼看穿任何敌人的致命弱点并冷酷收割。",
      4: "将整支军团的体魄与灵性连为一体，化作战争机器。",
      3: "在烈焰领域与战术共鸣中主宰整片战场。",
      2: "将万里天穹化作暴雪、雷海或火雨。",
      1: "强制征服军队、法则与烈焰。",
      0: "执掌战争、毁灭与集体意志的真神。",
    },
    actingTips: {
      8: "把激怒猎物打磨成一门精密的艺术。",
    },
  },
  hermit: {
    name: "隐者",
    shortRole: "神秘童话重现、星光之体与隐秘知识",
    archetype: "奥秘贤者",
    powers: {
      9: "窥视神秘痕迹——牢记“随心所欲，但勿伤害”。",
      8: "将神秘仪式与近战体术无缝融合。",
      7: "施展元素、诅咒与星界等经典巫术。",
      6: "制作瞬发法术卷轴并留存奥秘知识。",
      5: "化作纯净星光并召唤毁灭性星辰光束。",
      4: "将童话与神话（白雪公主、卖火柴的小女孩）化为致命魔法。",
      3: "基于信息流跨越时间线进行高精度预言。",
      2: "化作活体信息流，执掌高维神秘规则。",
      1: "向敌人强行灌注超载隐秘知识将其精神炸碎。",
      0: "执掌隐秘知识与神秘学规则的真神。",
    },
    actingTips: {
      9: "谨慎窥探奥秘，因为知识也在凝视着你。",
    },
  },
  paragon: {
    name: "完美者",
    shortRole: "蒸汽机械、炼金术与封印物锻造",
    archetype: "神圣工匠",
    powers: {
      9: "通晓机械、化学与工程学的绝对记忆与理解力。",
      8: "解读古老遗迹、机关陷阱与被遗忘的历史。",
      7: "精准鉴定封印物的正面效果与致命负面代价。",
      6: "打造神秘学火器、蒸汽动力甲与非凡护符。",
      5: "将宇宙星辰力量引入精密机械阵法。",
      4: "转化金属与生命，制造人造魔像炼金生命。",
      3: "将世界的物理规律解码为奥秘工程蓝图。",
      2: "以至高科学炼金术任意重塑物质与能量。",
      1: "推动工业与宇宙革命，炼制毫无缺陷的封印物。",
      0: "执掌文明、造物与炼金术的真神。",
    },
  },
  "wheel-of-fortune": {
    name: "命运之轮",
    shortRole: "概率操纵、绝对幸运与时间线重启",
    archetype: "命运之子",
    powers: {
      9: "恐怖的危险直觉，能听到不该听到的声音。",
      8: "精准计算力、绝对冷静的心态与枪械专精。",
      7: "逆天好运——敌人枪卡壳、自己出门捡宝物。",
      6: "精准诱发意外事故——天降横雷、吊灯坠落。",
      5: "提前储存数日运气，在关键时刻强行扭转胜负。",
      4: "透支敌人好运并降下致命的厄运连环。",
      3: "将战场化作只偏向施法者的不可预测混沌。",
      2: "观测命运长河并提前规避致命劫难。",
      1: "重启自身时间线与局部事件，直至获胜为止。",
      0: "执掌幸运、概率与循环宿命的真神。",
    },
  },
  mother: {
    name: "母亲",
    shortRole: "植物培育、怪物杂交与无限生命创造",
    archetype: "生命主宰",
    powers: {
      9: "感知土壤肥力、催熟作物与极强的生命力。",
      8: "精通外科手术、外伤救治与草药配制。",
      7: "祝福丰收、操纵藤蔓并召唤滋润细雨。",
      6: "跨物种杂交与拼接骇人的生物兵器（如蘑菇牛奶）。",
      5: "号令万千植物与野兽，化身恐怖自然巨兽。",
      4: "将死物转化为拥有生机的活体有机造物。",
      3: "贯通生命与衰败，实现惊人的不死再生。",
      2: "一念让沙漠变绿洲，或瞬间抽干万里生机。",
      1: "化作跨越整片大陆的自然生态本身。",
      0: "执掌繁衍、变异与大地生机的真神。",
    },
  },
  moon: {
    name: "月亮",
    shortRole: "魔药炼制、绯红之月与血族长生",
    archetype: "绯红炼金师",
    powers: {
      9: "配制神奇草药灵药并精准辨识剧毒。",
      8: "驯服野兽并与超凡生物建立心灵沟通。",
      7: "蝙蝠翼、黑暗法术与三百年寿元（血族真身）。",
      6: "炼制出能够模拟高阶魔法的战斗级魔药。",
      5: "月光化身、鲜血传送与绯红利刃。",
      4: "借由绯红之月复生，并施放恐怖的血族诅咒。",
      3: "从灵界与星界召唤令人战栗的强大生物。",
      2: "向幻影与药剂中直接注入灵魂与生命。",
      1: "魅惑诸神并在多元世界间折射绯红月光。",
      0: "执掌绯红之月与血族源头的真神。",
    },
  },
  abyss: {
    name: "深渊",
    shortRole: "恶魔化身、危险预感与欲望腐化",
    archetype: "深渊魔鬼",
    powers: {
      9: "凶悍的杀戮本能、冷血无情与武器精通。",
      8: "彻底失去良知与恐惧，换取残暴体魄。",
      7: "精通血腥诅咒仪式与精密连环谋杀。",
      6: "提前感知任何对自己抱有恶意之人，掌握硫磺火焰。",
      5: "点燃目标内心暗藏的罪欲，诱使其自我毁灭。",
      4: "千里之外仅凭念诵真名即可降下致命恶魔诅咒。",
      3: "口吐充满污染的深渊呓语，令整支军队发狂。",
      2: "统领无边血海与永恒恶魔军团。",
      1: "将纯净与法则腐化至星系尺度。",
      0: "执掌腐化、罪恶与纯粹恶意的真神。",
    },
  },
  chained: {
    name: "被缚者",
    shortRole: "狼人变身、怨魂附体与自我节制",
    archetype: "受诅苦修士",
    powers: {
      9: "越狱脱困大师，体魄与肌肉控制力大增。",
      8: "牺牲部分理智换取爆发速度与狂暴战力。",
      7: "狼人利爪、惊人的自愈力与黑暗亲和。",
      6: "如铁般僵硬的冰冷躯体、尸毒与非人耐力。",
      5: "灵体化虚无、镜面闪烁、附身与夺魂尖啸。",
      4: "以草人替身施加诅咒，并将自身伤害转移给敌人。",
      3: "令整片空间陷入死寂，封印言语并增幅诅咒。",
      2: "化身古老灾厄，以无形灵链束缚魂魄。",
      1: "执掌绝对诅咒权柄与无穷不灭化身。",
      0: "执掌诅咒、束缚与异变种族的真神。",
    },
  },
  "black-emperor": {
    name: "黑皇帝",
    shortRole: "扭曲规则、贿赂现实与九座陵寝复活",
    archetype: "秩序扭曲之主",
    powers: {
      9: "一眼看破言语、契约与对手招式中的逻辑破绽。",
      8: "以蛮横肉体无视规则防御，强行击碎对手架势。",
      7: "贿赂敌人——削弱其意志或偏转迎面而来的攻击。",
      6: "扭曲攻击弹道并无限放大人类贪婪欲望。",
      5: "在混乱领域内任意扭曲距离、重力与方位秩序。",
      4: "利用神明谕令的漏洞，直接引爆敌人自身破绽。",
      3: "扭曲空间结构，令有序魔法反噬施法者自身。",
      2: "加速秩序崩塌并放大一切体系缺陷。",
      1: "废除局部自然法则，并能借助关联锚点复活。",
      0: "只要九座秘密陵寝尚存一座，黑皇帝便永不真正陨落。",
    },
  },
  justiciar: {
    name: "审判者",
    shortRole: "颁布禁令、强制执法与绝对裁决",
    archetype: "宇宙仲裁官",
    powers: {
      9: "自带威严气场，能震慑人群并稳固自身心神。",
      8: "敏锐的追踪直觉、近战压制力与权威强化。",
      7: "精神鞭笞与强制让人吐露真言的审讯能力。",
      6: "现场立下禁止法则（如“此地禁止传送！”）。",
      5: "以耀眼的裁决之刃惩罚一切违背律令之人。",
      4: "划定绝对死刑领地（如“擅入者死”）。",
      3: "强行剥离扭曲效应并净化失序领域。",
      2: "拉平双方力量落差，强制执行绝对平衡。",
      1: "将一方天地的现实重写为不可违逆的铁律。",
      0: "执掌律法、禁令与宇宙秩序的真神。",
    },
  },
};

export const LOTM_SEFIROT_ZH: Record<
  string,
  {
    name: string;
    domain: string;
    greatOldOne: string;
    pillarStatus: string;
    description: string;
    analogy: string;
  }
> = {
  "sefirah-castle": {
    name: "源堡",
    domain: "时空、灵界与奇迹",
    greatOldOne: "诡秘之主",
    pillarStatus: "宇宙三大支柱之一（1/3）",
    description:
      "巍峨悬于无尽灰雾之上的雄伟神殿——克莱恩召开塔罗会的场所，也是维系宇宙稳定的三大支柱源质之一。",
    analogy: "诡秘之主 ≈ 时空学院总院长",
  },
  "chaos-sea": {
    name: "混沌海",
    domain: "全知、全能与创造",
    greatOldOne: "全知全能者（上帝）",
    pillarStatus: "宇宙三大支柱之一（2/3）",
    description:
      "沉眠于切尔诺贝利废墟地底的无垠混沌海洋，容纳阴影、光明、风暴、智慧与幻想——曾由远古太阳神执掌。",
    analogy: "全知全能者 ≈ 统管五大系的全能文理学院院长",
  },
  "brood-hive": {
    name: "母巢",
    domain: "生命、繁衍与绯红之月",
    greatOldOne: "原始女神",
    pillarStatus: "半个支柱（大灾变撕裂后残部）",
    description:
      "由血肉与创生触须缠绕的脉动绯红球体——在宇宙大灾变时从堕落母神身上硬生生撕裂下来的那一半。",
    analogy: "原始女神 ≈ 生化与生命科学学院院长",
  },
  "eternal-darkness": {
    name: "永暗之河",
    domain: "沉眠、死亡与终结",
    greatOldOne: "永恒之暗",
    pillarStatus: "奇点与终焉主宰",
    description:
      "泛着苍白幽紫光泽的幽冥长河，承载一切灵魂走向绝对安息、隐秘与万物黄昏。",
    analogy: "永恒之暗 ≈ 终结与安息学院院长",
  },
  "city-of-calamity": {
    name: "灾祸之城",
    domain: "战争、瘟疫与毁灭",
    greatOldOne: "毁灭天灾",
    pillarStatus: "双途径源质",
    description:
      "漂浮在猩红灰烬与余烬中的古城，将阴柔的瘟疫灾祸（魔女）与阳刚的战争征服（红祭司）融为一体。",
    analogy: "毁灭天灾 ≈ 阴阳战争与灾难学院院长",
  },
  "knowledge-moor": {
    name: "知识荒野",
    domain: "神秘学奥秘与工业造物",
    greatOldOne: "知识之妖",
    pillarStatus: "双途径源质",
    description:
      "由活体星光符文与炼金图纸构成的无限荒野，横跨隐秘巫术与蒸汽科学两端。",
    analogy: "知识之妖 ≈ 科研与神秘学研发学院院长",
  },
  "key-of-light": {
    name: "光之钥",
    domain: "命运、幸运与无限循环",
    greatOldOne: "光之钥",
    pillarStatus: "单途径旧日支配者",
    description:
      "执掌概率与宿命循环的璀璨天界钥匙——虽仅对应一条途径，其宇宙位格却丝毫不逊于多途径旧日。",
    analogy: "光之钥 ≈ 独立特设的高精尖荣誉学院",
  },
  "tenebrous-world": {
    name: "暗影世界",
    domain: "深渊腐化与诅咒束缚",
    greatOldOne: "恶魔之父",
    pillarStatus: "双途径源质",
    description:
      "以失控恶意与灵性枷锁为食的蚀黑深渊虚空，被深深封印于深渊底层。",
    analogy: "恶魔之父 ≈ 诅咒与深渊恶意学院院长",
  },
  "nation-of-disorder": {
    name: "失序之国",
    domain: "律法、禁令与规则扭曲",
    greatOldOne: "失序者",
    pillarStatus: "双途径源质",
    description:
      "严酷宇宙铁律（审判者）与钻空子扭曲规则（黑皇帝）在永恒张力中维持微妙平衡的裂界国度。",
    analogy: "失序者 ≈ 法学与规则漏洞学院院长",
  },
};

export const LOTM_EPOCHS_ZH: Record<
  string,
  {
    number: string;
    name: string;
    officialScripture: string;
    buriedTruth: string;
    keyEvent: string;
  }
> = {
  "epoch-1": {
    number: "第一纪元",
    name: "混沌纪元",
    officialScripture: "创世圣典：造物主于虚无之中开辟天地万物。",
    buriedTruth:
      "这根本不是奇幻世界的黎明，而是 21 世纪的现代地球！“最初造物主”在切尔诺贝利地底苏醒，撕裂现代文明并令人类与生物异变为古老种族。",
    keyEvent: "现代地球大灾变与最初造物主苏醒",
  },
  "epoch-2": {
    number: "第二纪元",
    name: "黑暗纪元",
    officialScripture: "圣典记载：巨龙、巨人与精灵统治世界的辉煌时代。",
    buriedTruth:
      "人类当时只是八位疯狂古神圈养的奴隶与血食——直到一位名叫“远古太阳神”的神秘研究员从切尔诺贝利的混沌海走出，带领人类反抗解放。",
    keyEvent: "八大古神割据与远古太阳神降临",
  },
  "epoch-3": {
    number: "第三纪元",
    name: "灾变纪元",
    officialScripture: "圣典记载：七大正神击败邪恶、庇佑世人。",
    buriedTruth:
      "远古太阳神麾下三位亲近天使——列奥德罗（风暴）、奥赛库斯（太阳）与赫拉伯根（智慧）——在“背叛盛宴”上联手背叛并分食了祂，借此登临序列 0。",
    keyEvent: "背叛盛宴与七大正神教会格局确立",
  },
  "epoch-4": {
    number: "第四纪元",
    name: "众神纪元",
    officialScripture: "圣典记载：诸位神明指引凡人建立璀璨帝国。",
    buriedTruth:
      "“四皇之战”将北大陆撕成碎片。血皇帝亚利斯塔·图铎、黑皇帝所罗门与夜皇特伦索斯特展开惨烈神战，最终真神被迫退居星界。",
    keyEvent: "四皇之战与星界屏障成形",
  },
  "epoch-5": {
    number: "第五纪元",
    name: "黑铁纪元",
    officialScripture: "现代纪元：蒸汽机轰鸣、煤气灯照亮和平的进步时代。",
    buriedTruth:
      "隔绝外神侵蚀的星界屏障正逐年裂解。克莱恩·莫雷蒂穿越降临贝克兰德与廷根之际，距离 1368 年末日倒计时已悄然开启。",
    keyEvent: "黑铁纪元 1349 年 · 克莱恩苏醒与末日倒计时",
  },
};

export const LOTM_DEITIES_ZH: Record<
  string,
  { name: string; pathway: string; note: string }
> = {
  "Evernight Goddess": {
    name: "黑夜女神",
    pathway: "黑暗途径",
    note: "同为现代地球穿越者，关键时刻在幕后坚定站在克莱恩一侧的盟友",
  },
  "Lord of Storms": {
    name: "风暴之主",
    pathway: "暴君途径",
    note: "原天使之王“风天使”列奥德罗 —— 背叛盛宴参与者",
  },
  "Eternal Blazing Sun": {
    name: "永恒烈阳",
    pathway: "太阳途径",
    note: "原天使之王“纯白天使”奥赛库斯 —— 背叛盛宴参与者",
  },
  "God of Knowledge & Wisdom": {
    name: "知识与智慧之神",
    pathway: "白塔途径",
    note: "原天使之王“智天使”赫拉伯根 —— 背叛盛宴参与者",
  },
  "Earth Mother": {
    name: "大地母神",
    pathway: "母亲途径",
    note: "真实身份为血族古老始祖莉莉丝",
  },
  "God of Combat": {
    name: "战神",
    pathway: "黄昏巨人途径",
    note: "巨人王奥尔米尔之子巴德海尔",
  },
  "God of Steam & Machinery": {
    name: "蒸汽与机械之神",
    pathway: "完美者途径",
    note: "工业革命与蒸汽时代的守护神",
  },
};

export const LOTM_TAROT_ZH: Record<
  string,
  {
    codename: string;
    pathway: string;
    publicPersona: string;
    quote: string;
    hiddenIdentity: string;
    faction: string;
    cnNickname: string;
  }
> = {
  "fool-seat": {
    codename: "愚者",
    pathway: "愚者途径",
    publicPersona: "沉睡于灰雾之上、深不可测的古老伟大存在。",
    quote: "我们是守护者，也是一群时刻对抗着危险和疯狂的可怜虫。",
    hiddenIdentity:
      "克莱恩·莫雷蒂（周明瑞），一边在心里疯狂吐槽物价和房租、一边用马甲和演技扮演幕后神明的穷学生。",
    faction: "塔罗会创立者",
    cnNickname: "全靠演技撑场面的贫穷神明",
  },
  justice: {
    codename: "正义",
    pathway: "空想家（观众）",
    publicPersona: "彬彬有礼、憧憬神秘学世界的贝克兰德贵族千金。",
    quote: "下午好，愚者先生~",
    hiddenIdentity:
      "奥黛丽·霍尔，“贝克兰德最耀眼的宝石”，从天真少女一路成长为温柔而坚定的半神守护者。",
    faction: "鲁恩大贵族",
    cnNickname: "塔罗会首席金主 & 团队心理医生",
  },
  "hanged-man": {
    codename: "倒吊人",
    pathway: "暴君（水手）",
    publicPersona: "老练深沉的海盗猎人与教会船长，总在过度解读愚者深意。",
    quote: "不愧是愚者先生——每一步布局都跨越了数千年。",
    hiddenIdentity:
      "阿尔杰·威尔逊，“幽蓝复仇者号”船长，塔罗会头号迪化大师，能把克莱恩随口一句话脑补出十层神明棋局。",
    faction: "风暴教会（暗中叛逆者）",
    cnNickname: "第一脑补帝 / 迪化天花板",
  },
  sun: {
    codename: "太阳",
    pathway: "太阳（歌颂者）",
    publicPersona: "身处无光神弃之地、在怪物横行中挣扎求存的耿直少年。",
    quote: "愿愚者先生庇佑白银城。",
    hiddenIdentity:
      "戴里克·伯格，历经神弃之地的绝望试炼，最终带领白银城全族走出黑暗、重见阳光。",
    faction: "白银城",
    cnNickname: "小太阳（全团宠爱的老实孩子）",
  },
  magician: {
    codename: "魔术师",
    pathway: "门（学徒）",
    publicPersona: "怕满月呓语、缺觉严重、只想安静摸鱼写小说的女作家。",
    quote: "世界先生，我这次的任务能顺延到下周一再交吗？",
    hiddenIdentity:
      "佛尔思·沃尔，畅销言情作家，本来只想过咸鱼生活却被命运一路推着走上天使之位。",
    faction: "亚伯拉罕家族盟友",
    cnNickname: "拖延症患者的终极守护神",
  },
  world: {
    codename: "世界",
    pathway: "愚者（秘偶）",
    publicPersona: "冷酷寡言、实力强劲、专替愚者先生跑腿清场的赏金猎人。",
    quote: "我只是愚者先生的眷者。",
    hiddenIdentity:
      "克莱恩本人操控的官方“小号”，用来在塔罗会上自己捧自己、自己跟自己交易而不崩人设。",
    faction: "愚者先生的眷者",
    cnNickname: "克莱恩的左手小号",
  },
  moon: {
    codename: "月亮",
    pathway: "月亮（药师）",
    publicPersona: "嘴硬傲娇、热衷收集等身人偶的“高贵”先生。",
    quote: "请称呼我们为血族，不是吸血鬼！",
    hiddenIdentity:
      "埃姆林·怀特，自尊心极强却总被克莱恩和伦纳德忽悠着干正事的傲娇血族救世主。",
    faction: "血族",
    cnNickname: "买人偶的大怨种傲娇",
  },
  hermit: {
    codename: "隐者",
    pathway: "隐者（窥秘人）",
    publicPersona: "神秘莫测的“未来号”海盗将军嘉德丽雅。",
    quote: "真相往往潜藏在童话与星光背后。",
    hiddenIdentity:
      "嘉德丽雅，神秘女王贝尔纳黛的养女，背负着罗塞尔大帝遗留的谜团与使命。",
    faction: "黎明元素",
    cnNickname: "神秘女王操碎心的乖女儿",
  },
  star: {
    codename: "星星",
    pathway: "黑暗（不眠者）",
    publicPersona: "脑海里住着古代寄生老爷爷、爱写诗的红手套值夜者。",
    quote: "等等……克莱恩，真的是你吗？",
    hiddenIdentity:
      "伦纳德·米切尔，克莱恩在廷根的老搭档，体内寄宿着帕列斯·索罗亚斯德，前期一直以为自己才是主角。",
    faction: "红手套 / 值夜者",
    cnNickname: "以为自己拿了主角剧本的诗人之星",
  },
  judgement: {
    codename: "审判",
    pathway: "审判者（治安官）",
    publicPersona: "在贝克兰德东区与桥区奔波的干练赏金猎人。",
    quote: "此地禁止……！",
    hiddenIdentity:
      "休·迪尔查，佛尔思最可靠的室友与搭档，一直为洗清亡父被陷害的冤屈而战斗。",
    faction: "军情九处 / 贝克兰德",
    cnNickname: "气场两米八的娇小执法官",
  },
};

export const LOTM_CULTURE_ZH: Record<
  string,
  { tag: string; title: string; summary: string; insight: string; sourceVol: string; classicLine: string }
> = {
  "praise-the-fool": {
    tag: "圈内信仰梗",
    title: "赞美愚者！",
    summary:
      "这不仅是书里的祈祷词——每当克莱恩以凡人之躯戏耍强敌或守护普通人时，弹幕与评论区都会刷满“赞美愚者”。",
    insight:
      "读者常调侃塔罗会就像一家跨国皮包公司：CEO（克莱恩）在灰雾上开视频会议，首席高管（阿尔杰）疯狂替老板编造企业战略。",
    sourceVol: "第一卷 – 第八卷",
    classicLine: "“赞美愚者！” —— 每一场塔罗会与书评区名场面",
  },
  "monocle-ptsd": {
    tag: "集体心理阴影",
    title: "右眼水晶单片眼镜 PTSD",
    summary:
      "在《诡秘之主》读者圈里，只要谁把单片眼镜戴在右眼上，就是阿蒙（时之虫/渎神者）降临的最高级惊悚信号。",
    insight:
      "乌贼硬生生把维多利亚时代的绅士配饰变成了网文史上最渗人的恐怖开关，至今读者看到书里有人扶右眼都会脊背一凉。",
    sourceVol: "第四卷 – 第八卷",
    classicLine: "“等一下……他把单片眼镜戴在哪只眼睛上？！”",
  },
  "demoness-taste": {
    tag: "出圈名台词",
    title: "“魔女的滋味真不错”",
    summary:
      "由于魔女途径序列 7“女巫”会强制把男性非凡者变成绝色美女，罗塞尔大帝在日记里留下了全书最广为流传的暴言。",
    insight:
      "每当剧情里出现罗塞尔日记，克莱恩还没翻开下一行，读者评论区就已经提前把这句名台词刷屏了。",
    sourceVol: "第二卷 · 罗塞尔日记",
    classicLine: "“魔女的滋味真不错啊。” —— 罗塞尔·古斯塔夫",
  },
  lampooning: {
    tag: "角色灵魂",
    title: "内心戏与吐槽之王",
    summary:
      "表面上克莱恩是被灰雾笼罩、威严深沉的未知古神；内心里却在心算面包价格和房租，顺带吐槽桌边的每一位会员。",
    insight:
      "正是这种外在克苏鲁式宏大冷峻与内在烟火气吐槽的极致反差，让读者陪着克莱恩走过 1400 多章依然牵挂他的人性。",
    sourceVol: "第一卷 – 第八卷",
    classicLine: "“正义小姐，这是什么大贵族的奇怪脑回路？！”",
  },
  "acting-psychology": {
    tag: "核心哲学",
    title: "扮演法与人性锚点",
    summary:
      "“记住，你只是在扮演。”非凡者爬得越高，戴着的面具与真实的自我之间界线就越危险。",
    insight:
      "不同于无脑数值暴涨流，《诡秘之主》把升级写成了对自我认知的生死考验：家人、记忆与共情这些“人性锚点”，才是阻止成神后彻底失去自我的救命绳。",
    sourceVol: "第一卷 · 廷根值夜者",
    classicLine: "“我们是守护者，也是一群时刻对抗着危险和疯狂的可怜虫。”",
  },
  "vol1-filter": {
    tag: "入坑指南",
    title: "为什么第一卷《小丑》被称为神级慢热反转",
    summary:
      "前两百章看似是算房租、买面包的维多利亚日常侦探剧——直到 210 章结尾一记回马枪，把所有平淡伏笔瞬间引爆。",
    insight:
      "中文读者公认第一卷《小丑》是网文界最顶级的长线铺垫之一。新人千万别跳章，看到 213 章你就会明白为什么全网都在说“值夜者”。",
    sourceVol: "第一卷 · 第 1–213 章",
    classicLine: "“那是一个开心的笑容，一个夸张的笑容，一个滑稽的笑容。”",
  },
};

export const LOTM_ROADMAP_ZH: Record<
  number,
  { title: string; chapters: string; vibe: string; spoilerTip: string; pacingLabel: string }
> = {
  1: { title: "第一卷：小丑", chapters: "第 1 – 213 章", vibe: "廷根市维多利亚悬疑与值夜者日常", spoilerTip: "切勿搜索廷根剧透，第 210 章所有日常细节都会连环引爆。", pacingLabel: "慢热铺垫" },
  2: { title: "第二卷：无面人", chapters: "第 214 – 482 章", vibe: "贝克兰德迷雾、阶级暗流与夏洛克·莫里亚蒂", spoilerTip: "留意工业化时代底层的真实悲歌如何推动主线阴谋。", pacingLabel: "暗流涌动" },
  3: { title: "第三卷：旅行家", chapters: "第 483 – 732 章", vibe: "狂暴大海冒险与冷酷猎人“格尔曼·斯帕罗”", spoilerTip: "爽点与节奏飙升，看克莱恩最经典的疯批猎人马甲大杀四方。", pacingLabel: "高燃海上" },
  4: { title: "第四卷：不死者", chapters: "第 733 – 946 章", vibe: "晋升半神与王室教会深层阴谋", spoilerTip: "读到 700 章左右可逐步放开中后期防剧透限制。", pacingLabel: "高能博弈" },
  5: { title: "第五卷：红祭司", chapters: "第 947 – 1150 章", vibe: "大陆战争爆发与天使级幕后棋局", spoilerTip: "多方势力角力汇成席卷大陆的惨烈战火。", pacingLabel: "战争高潮" },
  6: { title: "第六卷：逐光者", chapters: "第 1151 – 1266 章", vibe: "神弃之地探索与切尔诺贝利世界真相", spoilerTip: "全书最震撼的世界观底层真相在此揭晓，强烈建议盲读。", pacingLabel: "真相震撼" },
  7: { title: "第七卷：倒吊人", chapters: "第 1267 – 1353 章", vibe: "序列 1 晋升仪式与外神压迫感", spoilerTip: "星界屏障即将破碎，所有势力开启最后冲刺。", pacingLabel: "极速冲刺" },
  8: { title: "第八卷：愚者", chapters: "第 1354 – 1432 章", vibe: "登临真神与源堡终极神战", spoilerTip: "读完第 1394 章后即可放心解锁全站剧透！", pacingLabel: "诸神终局" },
};

export const LOTM_REL_NODES_ZH: Record<
  string,
  { name: string; role: string; pathway: string; relationLabel: string; summary: string }
> = {
  klein: {
    name: "克莱恩·莫雷蒂",
    role: "主角 · 愚者先生",
    pathway: "愚者途径",
    relationLabel: "命运核心",
    summary: "本名周明瑞，从凡人值夜者一路登临灰雾之上的旧日支柱候选者，始终死守着内心最后一点人性。",
  },
  amon: {
    name: "阿蒙",
    role: "时之天使 · 渎神者",
    pathway: "错误途径",
    relationLabel: "宿命死敌",
    summary: "天生自带唯一性与序列 1 特性的恐怖存在，克莱恩争夺“源堡”与“诡秘之主”神座最危险的对手。",
  },
  adam: {
    name: "亚当",
    role: "空想家 · 幕后编剧",
    pathway: "空想家途径",
    relationLabel: "神级棋手",
    summary: "阿蒙的兄长，用无尽“巧合”改写历史的远古布局者——既非单纯的朋友，也非盲目的死敌。",
  },
  evernight: {
    name: "黑夜女神",
    role: "正神 · 同乡穿越者",
    pathway: "黑暗途径",
    relationLabel: "幕后庇护者",
    summary: "阿曼妮西斯，同样来自现代地球的远古穿越者，暗中多次出手庇护并力挺克莱恩对抗阿蒙。",
  },
  azik: {
    name: "阿兹克·艾格斯",
    role: "导师 · 死亡执政官",
    pathway: "死神途径",
    relationLabel: "最温暖的导师",
    summary: "受诅咒每六十年遗忘过往的温柔历史老师，克莱恩最信赖的长辈与精神锚点之一。",
  },
  roselle: {
    name: "罗塞尔·古斯塔夫",
    role: "因蒂斯大帝 · 前辈穿越者",
    pathway: "完美者 → 黑皇帝",
    relationLabel: "同乡先驱",
    summary: "用简体中文写下大量日记，跨越时空迷雾给克莱恩留下吐槽、悔恨与救命情报。",
  },
  audrey: {
    name: "奥黛丽·霍尔",
    role: "正义小姐 · 贝克兰德宝石",
    pathway: "空想家（观众）",
    relationLabel: "心理医生与战友",
    summary: "塔罗会最早的成员之一，后期成为替半神级克莱恩疏导精神污染的重要战友。",
  },
  leonard: {
    name: "伦纳德·米切尔",
    role: "星星先生 · 老战友",
    pathway: "黑暗（不眠者）",
    relationLabel: "廷根同袍",
    summary: "昔日值夜者搭档，从未放弃追查克莱恩的真相，后来以“星星”代号加入塔罗会。",
  },
  zaratul: {
    name: "查拉图",
    role: "密修会首领",
    pathway: "愚者途径（序列 1）",
    relationLabel: "同途猎手",
    summary: "同属愚者途径的古老序列 1 天使——由于序列 0 只有一个席位，两人注定你死我活。",
  },
  derrick: {
    name: "戴里克·伯格",
    role: "太阳先生 · 白银城之光",
    pathway: "太阳途径",
    relationLabel: "忠实信徒",
    summary: "在没有太阳的神弃之地坚守愚者先生的信仰，最终引导白银城走出黑暗。",
  },
};

export const LOTM_REL_EDGE_ZH: Record<string, string> = {
  "Sefirah Castle Deathmatch": "源堡死斗",
  "Zero-Sum Seq 1 Duel": "序列 1 零和生死战",
  "Cooperation & Cosmic Chess": "合作与高维博弈",
  "Twin Pillars of Ancient Sun God": "远古太阳神双子",
  "Earth Compatriot Alliance": "地球老乡隐秘同盟",
  "Mentor & Soul Anchor": "导师与人性锚点",
  "Chinese Diary Legacy": "中文日记跨世指引",
  "Tarot Founder & Psychiatrist": "塔罗会搭档与心理医生",
  "Tingen Nighthawks Bond": "廷根值夜者羁绊",
  "Light of City of Silver": "白银城的救赎之光",
};

// ==========================================
// Reverend Insanity (蛊真人) 中文词典
// ==========================================

export const RI_PRINCIPLES_ZH: Record<
  string,
  { title: string; summary: string; detail: string }
> = {
  "gu-dao": {
    title: "人为万物之灵，蛊是天地真精",
    summary: "大千世界万般法则，在蛊界都被凝练成一只只活生生的“蛊虫”。",
    detail:
      "从微末的一转月光蛊，到九转宿命蛊，每一只蛊虫都承载着天地大道的碎片。驾驭它们一辈子绕不开三个字：养（喂食）、炼（蛊方）、用（真元/仙元）。",
  },
  resources: {
    title: "养 · 炼 · 用 与冷酷的资源博弈",
    summary: "这世界最硬的通货不是元石，而是蛊方；一张方子能换一条命。",
    detail:
      "《蛊真人》把修仙写成了一部冷酷的政治经济学：正道家族在仁义道德旗号下垄断元泉与资源，而凡蛊虽多，六转以上仙蛊却天地间独一无二，只容得下一人拥有。",
  },
  "defy-fate": {
    title: "逆天而行，粉碎宿命",
    summary: "宿命蛊为世间万物写好了剧本——唯有“天外之魔”能撕碎织机。",
    detail:
      "唯有魂魄来自蛊界之外的“完整天外之魔”，才能绕开天意与宿命的束缚。方源五百年逆流与拼搏，只为斩断灾劫、寿命与宿命三重天道封锁，追寻永生。",
  },
};

export const RI_RANKS_ZH: Record<
  number,
  {
    title: string;
    realm: string;
    essenceColor: string;
    capacity: string;
    description: string;
  }
> = {
  1: {
    title: "青铜真元",
    realm: "凡人",
    essenceColor: "青铜色",
    capacity: "开窍起步",
    description:
      "十五岁开窍大典上以希望蛊开辟空窍。甲乙丙丁四等资质决定真元上限——除非你敢于逆天改命。",
  },
  2: {
    title: "赤铁真元",
    realm: "凡人",
    essenceColor: "赤铁色",
    capacity: "家族中坚",
    description:
      "宗门与商队里的老练战士。蛊虫开始组合成战术性“杀招”，令凡人拥有匹敌小型军队的战力。",
  },
  3: {
    title: "白银真元",
    realm: "凡人",
    essenceColor: "白银色",
    capacity: "家族长老",
    description:
      "凡俗山寨与家族的统治支柱。突破三转需要用残酷实战不断打磨温养空窍壁膜。",
  },
  4: {
    title: "黄金真元",
    realm: "凡人",
    essenceColor: "黄金色",
    capacity: "一族之长",
    description:
      "南疆十万大山中的传奇强者。一位四转巅峰蛊师足以一人屠灭数千低阶修士。",
  },
  5: {
    title: "紫晶真元",
    realm: "凡人巅峰",
    essenceColor: "紫晶色",
    capacity: "凡境绝顶",
    description:
      "凡人修行的绝对天花板。绝大多数天骄都会倒在突破六转的“地气、天气、人气”三气归一生死升仙劫中。",
  },
  6: {
    title: "青提仙元",
    realm: "蛊仙",
    essenceColor: "青提色",
    capacity: "个人福地",
    description:
      "在天劫下碎窍成仙，于体内开辟一座真实小世界（福地），从此有资格炼制独一无二的仙蛊。",
  },
  7: {
    title: "红枣仙元",
    realm: "蛊仙",
    essenceColor: "红枣色",
    capacity: "超级势力中坚",
    description:
      "五域超级势力与散修中的中流砥柱。体内福地流速极快，不得不时刻面对接踵而至的地灾天劫。",
  },
  8: {
    title: "白荔仙元",
    realm: "蛊仙",
    essenceColor: "白荔色",
    capacity: "体内洞天",
    description:
      "称霸一域的至高巨头。每个时代寥寥可数，手握仙蛊屋，举手投足便能移山倒海。",
  },
  9: {
    title: "黄杏仙元",
    realm: "无敌尊者",
    essenceColor: "黄杏色",
    capacity: "亘古无敌",
    description:
      "九转尊者横压整个时代、大道道痕遍布天地——三百万年漫长历史中也仅诞生过十位尊者。",
  },
};

export const RI_VENERABLES_ZH: Record<
  string,
  { name: string; era: string; path: string; alignment: string; signature: string }
> = {
  "Primordial Origin Immortal Venerable": {
    name: "元始仙尊",
    era: "远古时代",
    path: "气道 · 奴道",
    alignment: "正道",
    signature: "创立天庭，推翻异人统治，彻底奠定人族为天地主角的格局。",
  },
  "Star Constellation Immortal Venerable": {
    name: "星宿仙尊",
    era: "远古时代",
    path: "智道 · 星道",
    alignment: "正道",
    signature: "以身合天意，在幕后算计布局长达三百万年。",
  },
  "Limitless Demon Venerable": {
    name: "无极魔尊",
    era: "太古时代",
    path: "律道",
    alignment: "魔道",
    signature: "于疯魔窟推演天地至理，一生只为求索真正的永生。",
  },
  "Reckless Savage Demon Venerable": {
    name: "狂蛮魔尊",
    era: "太古时代",
    path: "变化道 · 力道",
    alignment: "魔道",
    signature: "“男人就要酷！”将极致暴力美学写进蛊界历史。",
  },
  "Red Lotus Demon Venerable": {
    name: "红莲魔尊",
    era: "中古时代",
    path: "宙道（时间）",
    alignment: "魔道",
    signature: "在无数次春秋蝉重生中执意打碎宿命蛊，为后世埋下关键布局。",
  },
  "Genesis Lotus Immortal Venerable": {
    name: "元莲仙尊",
    era: "中古时代",
    path: "木道 · 画道",
    alignment: "正道",
    signature: "掌控近乎无限的仙元储备，也是因果神树的主人。",
  },
  "Thieving Heaven Demon Venerable": {
    name: "盗天魔尊",
    era: "近古时代",
    path: "偷道 · 宇道",
    alignment: "魔道",
    signature: "来自机甲世界的天外之魔，一生偷天盗地只为寻找回家的路。",
  },
  "Giant Sun Immortal Venerable": {
    name: "巨阳仙尊",
    era: "近古时代",
    path: "运道 · 血道",
    alignment: "正道",
    signature: "创立北原长生天与八十八角真阳楼，开辟运道与血道。",
  },
  "Spectral Soul Demon Venerable": {
    name: "幽冥魔尊",
    era: "近代",
    path: "魂道 · 杀道",
    alignment: "魔道",
    signature: "逆天炼成九转至尊仙胎蛊，堪称史上最嗜杀的魔尊。",
  },
  "Paradise Earth Immortal Venerable": {
    name: "乐土仙尊",
    era: "近代",
    path: "土道 · 天道",
    alignment: "正道",
    signature: "一生理疗五域创伤、调解人族与异人矛盾的温柔仙尊。",
  },
};

export const RI_MOMENTS_ZH: Record<
  string,
  { title: string; guName: string; summary: string; quote: string }
> = {
  cicada: {
    title: "五百年逆流重生",
    guName: "春秋蝉（六转宙道仙蛊）",
    summary:
      "历经五百年血战却被正道围剿至绝境，方源毅然自爆催动春秋蝉逆流光阴长河五百年——带着老辣心性与绝对清醒，回到十五岁那年的丙等废材躯壳。",
    quote: "“因为我活过五百年，这区区凡俗家族，岂能动摇我半分道心。”",
  },
  "fixed-travel": {
    title: "三王山强炼定仙游",
    guName: "定仙游（六转宇道仙蛊）",
    summary:
      "在三王传承地被正魔两道群雄围堵之际，彼时仍是四转凡人的方源硬生生于众目睽睽下炼成六转仙蛊“定仙游”，化作翠绿流光直飞中洲狐仙福地，彻底跳出棋盘。",
    quote: "“今日暂且展翼去，明朝登仙笞凤凰！”",
  },
  perseverance: {
    title: "逆流河上的坚持",
    guName: "坚持蛊（七转传说仙蛊）",
    summary:
      "在一切蛊虫与仙元尽数失效、河水不断将人推向后方的绝境中，面对八转蛊仙的围追堵截，方源仅凭五百年磨砺出的意志一步步逆流而行，当场炼成坚持蛊。",
    quote: "“我曾呐喊过，渐渐失去了声音；我曾哭泣过，渐渐失去了眼泪……如今，唯有坚持罢了。”",
  },
  benefits: {
    title: "唯利与“大爱仙尊”",
    guName: "大爱仙尊 · 绝对理性",
    summary:
      "方源并非嗜杀变态——他没有廉价的愤怒，也没有虚伪的愧疚。慈悲、残忍、结盟甚至成尊后自封“大爱仙尊”，一切都是通往永生的冷酷筹码。",
    quote: "“正也好，魔也罢，我只是方源，奔赴永生而绝不回头。”",
  },
};

export const RI_TIMELINE_ZH: Record<
  string,
  { era: string; title: string; rank: string; summary: string }
> = {
  "tl-1": {
    era: "前世 · 五百年沧桑",
    title: "血翼魔尊与义天山自爆",
    rank: "六转",
    summary: "在五域底层挣扎五百年终于炼成春秋蝉，于围攻中自爆逆流回十五岁。",
  },
  "tl-2": {
    era: "第一卷 · 青茅山",
    title: "丙等开窍与血洗青茅",
    rank: "一转 → 三转",
    summary: "算计亲弟、家族长老与铁若男，收割古月传承后携白凝冰逃离南疆。",
  },
  "tl-3": {
    era: "第二至三卷 · 三王与王庭",
    title: "定仙游入狐仙与八十八角真阳楼",
    rank: "四转 → 六转",
    summary: "在三王山绝境强炼定仙游飞入狐仙福地，继而搅碎北原王庭福地，以力道仙僵身份飞升。",
  },
  "tl-4": {
    era: "第四至五卷 · 义天山与逆流河",
    title: "抢夺至尊仙胎与逆流河封神",
    rank: "六转 → 七转",
    summary: "截胡幽冥魔尊耗尽十万年打造的至尊仙胎蛊，随后征服逆流河炼成坚持蛊。",
  },
  "tl-5": {
    era: "第六卷 · 宿命大战",
    title: "踏平天庭，彻底摧毁宿命蛊",
    rank: "八转",
    summary: "承接红莲魔尊等历代尊者布局，于五域瞩目下亲手粉碎九转宿命蛊，解放众生命运。",
  },
  "tl-6": {
    era: "第六卷终章 · 疯魔窟",
    title: "炼天魔尊 · 成尊封号“大爱”",
    rank: "九转尊者",
    summary: "在疯魔窟算计星宿与巨阳两位尊者，强势登临九转，高吟《早岁已知世事艰》并自封“大爱仙尊”。",
  },
};

export const RI_REGIONS_ZH: Record<
  string,
  { name: string; terrain: string; rulingPower: string; landmarks: string; fangYuanArc: string }
> = {
  "two-heavens": {
    name: "黑白两天",
    terrain: "古之九天塌陷七重后仅余的荒天",
    rulingPower: "太古荒兽与隐世洞天",
    landmarks: "破碎七天世界碎片 · 星宿棋盘投影",
    fangYuanArc: "大肆吞并无数洞天底蕴，并于此展开多尊者混战。",
  },
  northern: {
    name: "北原",
    terrain: "辽阔草原、极北冰原与疯魔窟",
    rulingPower: "黄金血脉部落与长生天",
    landmarks: "八十八角真阳楼 · 落魄谷 · 疯魔窟",
    fangYuanArc: "推倒八十八角真阳楼，走过逆流河，最终在疯魔窟第九层成尊。",
  },
  western: {
    name: "西漠",
    terrain: "漫天黄沙、狂炎风暴与绿洲世家",
    rulingPower: "房家、唐家等沙漠超级势力",
    landmarks: "青鬼沙漠 · 房家绿洲势力圈",
    fangYuanArc: "化身“索奇”与房家结盟，暗中狂刷梦境积累境界。",
  },
  central: {
    name: "中洲",
    terrain: "十大古派统御的丰饶腹地",
    rulingPower: "天庭（三百万年正道魁首）",
    landmarks: "天庭 · 狐仙福地 · 荡魂山",
    fangYuanArc: "凭定仙游直飞狐仙福地，两度杀入天庭并在宿命大战亲手摧毁宿命蛊。",
  },
  eastern: {
    name: "东海",
    terrain: "万千群岛、龙鲸洞天与无尽海域",
    rulingPower: "东海仙族与天地一家大爱盟",
    landmarks: "龙鲸洞天 · 鲨海 · 大爱盟总部",
    fangYuanArc: "以东海为九转大本营，组建天地一家大爱盟，承接全天下炼蛊生意。",
  },
  southern: {
    name: "南疆",
    terrain: "十万大山、致命瘴气与竹楼古寨",
    rulingPower: "武家、铁家与南疆正道盟",
    landmarks: "青茅山 · 三王山 · 义天山",
    fangYuanArc: "故事从青茅山起步，三王山炼成定仙游，义天山截胡至尊仙胎改变天下格局。",
  },
};

export const RI_PARABLES_ZH: Record<
  string,
  { title: string; guFeatured: string; teaser: string; parable: string; meaning: string }
> = {
  hope: {
    title: "希望蛊与困境深渊",
    guFeatured: "希望蛊",
    teaser: "当力量与智慧纷纷抛弃人祖逃离时，只有一只微小发光的蛊虫留在了他的心里。",
    parable:
      "当强壮与智慧把人祖丢进困境深渊时，唯有胸口闪耀着微光的希望蛊托住了他，赐予他爬出深渊的勇气。",
    meaning: "即便陷入彻底绝境，内心一星不灭的念头也足以唤醒空窍。",
  },
  rules: {
    title: "规蛊与矩蛊",
    guFeatured: "规矩蛊",
    teaser: "为什么狂暴的力量与智慧，最终只听从手握“规矩”之人调遣？",
    parable:
      "人祖直到先降服了“规”与“矩”，才真正驯服了智慧与力量——因为没有约束的力量只会反噬主人。",
    meaning: "真正的强者从不盲从规矩，而是吃透世界规则后再将其为我所用。",
  },
  "perseverance-parable": {
    title: "无尽逆流河",
    guFeatured: "坚持蛊",
    teaser: "一条会洗去一切蛊虫神通、只拷问一颗人心的绝境之河。",
    parable:
      "古往今来无数仙人淹死在逆流河中，而人祖终于明白：这条河检验的不是法术强弱，而是你的心是否停止向前。",
    meaning: "全书哲学脊梁所在，亦是方源人生信条的终极注脚。",
  },
};

export const RI_MEMES_ZH: Record<
  string,
  { tag: string; title: string; teaser: string; deepDive: string; classicQuote: string }
> = {
  persevere: {
    tag: "封神名场面",
    title: "“坚持啊，方源！”",
    teaser: "第 1285 章逆流河一战，被公认为中国网文史上最震撼的高光段落之一。",
    deepDive:
      "当所有外挂、蛊虫与仙元在逆流河里统统归零，方源仅凭五百年孤独沉淀下的意志一步步向前走。无数读者看着一位冷血反派，在章评区刷屏为他呐喊助威。",
    classicQuote: "“因为曾经的我，绝不向命运低头。”",
  },
  benefits: {
    tag: "哲学与热梗",
    title: "“都是为了利益”",
    teaser: "方源把亲情、仇恨、恩义与背叛放在同一架冷酷天平上精准称重。",
    deepDive:
      "只要方源突然对人客气有礼、或者下一秒翻脸不认人，读者弹幕就刷满“利益！”。他从不因情绪意气用事——只要放过死敌利益更大，他能立刻笑着握手言和。",
    classicQuote: "“今日之敌，只要价码合适，亦可成为明日之友。”",
  },
  "great-love": {
    tag: "巅峰黑色幽默",
    title: "大爱仙尊",
    teaser: "全宇宙最狠辣的魔尊成尊后，如何把自己包装成热爱和平的慈善家？",
    deepDive:
      "登临九转后，方源一本正经地对外宣称自己心怀“大爱”、成立天地一家大爱盟，面向五域公开接单炼蛊——用正道最爱喊的口号反手把天庭逼到没脾气。",
    classicQuote: "“请称呼我为大爱仙尊，我毕生所愿唯有世界和平。”",
  },
  "hiatus-2019": {
    tag: "停更背景",
    title: "为什么停更在了第 2,334 章",
    teaser: "在多尊者混战最精彩之际，于 2019 年净网期间遗憾下架停更。",
    deepDive:
      "作者蛊真人随后创作了《无限血核》《仙工开物》，并多次表示未来若有契机仍希望补完方源的大结局。即便断更多年，《蛊真人》依旧稳居全球黑暗奇幻网文神坛。",
    classicQuote: "“即便未完待续，这两千三百三十四章早已立成丰碑。”",
  },
};

export const LOTM_CHARACTERS_ZH: Record<string, string> = {
  "Abraham Family": "亚伯拉罕家族",
  "Abyssal Elders": "深渊教派长老",
  "Abyssal Patriarchs": "深渊始祖",
  "Adam": "亚当",
  "Adam / Ankewelt": "亚当 / 安格尔威德",
  "Ademisaul": "阿德米索尔",
  "Alger Wilson": "阿尔杰·威尔逊",
  "Alista Tudor (ancient)": "阿利斯塔·图铎（古时）",
  "Alista Tudor (switched)": "阿利斯塔·图铎（转途）",
  "Amanises (ancient)": "阿曼妮西斯（远古）",
  "Amon": "阿蒙",
  "Amon (briefly)": "阿蒙（短暂执掌）",
  "Amon Avatar": "阿蒙分身",
  "Anderson Hood": "安德森·胡德",
  "Antigonus": "安提哥努斯",
  "Arianna": "阿里安娜",
  "Ariehogg": "阿里霍格",
  "Aucuses (ancient)": "奥古斯都 / 奥克修斯（远古）",
  "Audrey Hall": "奥黛丽·霍尔",
  "Augustus Family": "奥古斯都家族",
  "Aurmir (ancient)": "奥尔米尔（远古）",
  "Aurora Oracles": "极光会神谕者",
  "Aurora Order": "极光会",
  "Azik Eggers": "阿兹克·艾格斯",
  "Azik Eggers (weakened)": "阿兹克·艾格斯（虚弱期）",
  "Badheil (ancient)": "巴德海尔（远古）",
  "Beria Family": "贝利亚家族",
  "Bernadette Gustav": "贝尔纳黛·古斯塔夫",
  "Bethel Abraham": "伯特利·亚伯拉罕",
  "Blood Sanctify Sect": "血神教",
  "Botis": "布提斯",
  "Botis / Lovia": "布提斯 / 洛薇雅",
  "Calamity Cohinem": "灾难之神科希内姆",
  "Castiya / Augustus": "卡斯蒂亚 / 奥古斯都家族",
  "Cattleya": "嘉德丽雅",
  "Cattleya (past)": "嘉德丽雅（早期）",
  "Chained God": "被缚之神",
  "Cheek (past)": "奇克（早年）",
  "Church of Earth Mother": "大地母神教会",
  "Church of Knowledge Elders": "知识与智慧教会高阶长老",
  "Church of Steam": "蒸汽与机械之神教会",
  "Cielf / Stiano's craft": "西尔夫 / 斯蒂亚诺造物",
  "Colin Iliad": "科林·伊利亚特",
  "Colin Iliad (past)": "科林·伊利亚特（早年）",
  "Colin Iliad (peak)": "科林·伊利亚特（巅峰）",
  "Craft Elders": "工匠教会高阶长老",
  "Crestet Cesimir": "克雷斯泰·塞西玛",
  "Daly Simone": "戴莉·西蒙妮",
  "Danitz": "达尼兹",
  "Dark Side of the Universe": "宇宙暗面",
  "Demoness Sect Angels": "魔女教派天使",
  "Demoness of Pleasure": "欢愉魔女",
  "Derrick Berg": "戴里克·伯格",
  "Devil Dog": "恶魔犬",
  "Dunn Smith": "邓恩·史密斯",
  "Earth Mother": "大地母神",
  "Earth Mother (Lilith)": "大地母神（莉莉丝）",
  "Earth Mother Angels": "大地母神教会天使",
  "Edwina Edwards": "艾德雯娜·爱德华兹",
  "Elder Sun Angels": "烈阳教会高阶天使",
  "Emlyn White": "埃姆林·怀特",
  "Emperor Roselle": "罗塞尔大帝",
  "Enzo": "恩佐",
  "Eternal Blazing Sun": "永恒烈阳",
  "Evernight Goddess": "黑夜女神",
  "Farbauti (ancient)": "法尔鲍蒂（远古）",
  "Fors Wall": "佛尔思·沃尔",
  "Fors Wall (end)": "佛尔思·沃尔（后期）",
  "Frank Lee": "弗兰克·李",
  "Frank Lee (infamous)": "弗兰克·李（“蘑菇大王”）",
  "Frye": "弗莱",
  "Gehrman Sparrow": "格尔曼·斯帕罗",
  "God of Combat": "战神",
  "God of Knowledge & Wisdom": "知识与智慧之神",
  "God of Steam & Machinery": "蒸汽与机械之神",
  "Haiter": "海特",
  "Hazel Macht": "海柔尔·马赫特",
  "Hela / Royals": "海拉 / 皇室高阶",
  "Herabergen (ancient)": "赫拉伯根（远古）",
  "Hermes": "赫尔墨斯",
  "Hidden Sage (entity)": "隐匿贤者（实体化）",
  "Hvin Rambis": "赫温·兰比斯",
  "Isengard Stanton": "艾辛格·斯坦顿",
  "Jacob Family Elders": "雅各家族长老",
  "Jahn Kottman": "扬·科特曼",
  "Jason Beria": "杰森·贝利亚",
  "Katarina Pelle": "卡特琳娜·佩莱",
  "Klein Moretti": "克莱恩·莫雷蒂",
  "Lanevus (claimed)": "兰尔乌斯（自称）",
  "Leodero (ancient)": "列奥德罗（远古）",
  "Leonard Mitchell": "伦纳德·米切尔",
  "Life School Elders": "生命学派高阶长老",
  "Life School of Thought": "生命学派",
  "Lilith (ancient)": "莉莉丝（远古）",
  "Lilith (past)": "莉莉丝（早年）",
  "Lilith / Primordial Moon": "莉莉丝 / 原始月亮",
  "Little Sun's mentors": "白银城先驱导师",
  "Loen Aristocrats": "鲁恩贵族",
  "Lord of Storms (Leodero)": "风暴之主（列奥德罗）",
  "Lovia's guard": "洛薇雅的守卫",
  "Maric": "马里奇",
  "Medici-Sauron-Einhorn": "梅迪奇·索伦·艾因霍恩",
  "Merlin Hermes": "梅林·赫尔墨斯",
  "Miss Sharron": "莎伦小姐",
  "Moses Ascetic Order": "摩西苦修士会",
  "Mr. A": "A先生",
  "Mr. A / Lovia": "A先生 / 洛薇雅",
  "Mr. Door (Bethel)": "门先生（伯特利）",
  "Nast Solomon": "纳斯特·所罗门",
  "Nast Solomon (late)": "纳斯特·所罗门（后期）",
  "Night Emperor Trunsoest": "夜皇特伦索斯特",
  "Old Neil": "老尼尔",
  "Old Neil (brief)": "老尼尔（短暂状态）",
  "Ouroboros' rivals": "乌洛琉斯的同途竞争者",
  "Pallez (past)": "帕列斯（全盛时期）",
  "Pallez Zoroast": "帕列斯·索罗亚斯德",
  "Panatiya": "潘娜蒂亚",
  "Primordial Demoness": "原初魔女",
  "Qonas Kilgor": "丘纳斯·科尔格",
  "Qonas Kilgor (dual)": "丘纳斯·科尔格（双途径）",
  "Red Angel Medici": "红天使梅迪奇",
  "Reinette Tinekerr": "蕾妮特·缇尼科尔",
  "Reinette Tinekerr (ally)": "蕾妮特·缇尼科尔（盟友）",
  "Rosago / Klein": "罗萨戈 / 克莱恩",
  "Rose School": "玫瑰学派",
  "Roselle (late switch)": "罗塞尔（后期转途）",
  "Roselle (past)": "罗塞尔（早年）",
  "Roselle Gustav": "罗塞尔·古斯塔夫",
  "Roselle Gustav (initial)": "罗塞尔·古斯塔夫（初始）",
  "Salinger": "萨林格尔",
  "Salinger (ancient)": "萨林格尔（远古）",
  "Sanguine Dukes": "血族公爵",
  "Sanguine Marquises": "血族侯爵",
  "Sasrir": "萨斯利尔",
  "Sauron/Einhorn Angels": "索伦/艾因霍恩家族天使",
  "Sharron (ally)": "莎伦（盟友）",
  "Sharron (late)": "莎伦（后期）",
  "Shermane": "雪曼",
  "Solomon (ancient)": "所罗门（远古）",
  "Solomon Nobles": "所罗门帝国贵族",
  "Stiano (past)": "斯蒂亚诺（早年）",
  "Suah": "苏阿",
  "Sun Church Cardinals": "烈阳教会枢机主教",
  "Trissy": "特莉丝",
  "Trissy Cheek": "特莉丝·奇克",
  "True Creator": "真实造物主",
  "True Creator Angels": "真实造物主天使",
  "Trunsoest (ancient)": "特伦索斯特（远古）",
  "Trunsoest Nobles": "特伦索斯特帝国贵族",
  "Vacant (Contested)": "空缺（激烈争夺中）",
  "Vacant / Hidden Sage": "空缺 / 隐匿贤者",
  "Will Auceptin": "威尔·昂赛汀",
  "Will Auceptin (regressed)": "威尔·昂赛汀（重启胎中）",
  "Will Auceptin / Ouroboros": "威尔·昂赛汀 / 乌洛琉斯",
  "Xio Derecha": "休·迪尔查",
  "Zaratul Jr.": "小查拉图",
};
