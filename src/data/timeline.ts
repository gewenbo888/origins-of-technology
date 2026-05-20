import type { TimelineEvent } from "@/lib/types";

export const timeline: TimelineEvent[] = [
  {
    yearsBP: 7000000,
    when: { en: "~7 million years ago", zh: "约700万年前" },
    title: { en: "The Hominin Lineage Begins", zh: "人族谱系的起源" },
    blurb: {
      en: "Sahelanthropus tchadensis, discovered in Chad, marks the approximate divergence of the human lineage from other great apes — the ancestral stock from which all technology will eventually flow.",
      zh: "在乍得发现的乍得沙赫人（Sahelanthropus tchadensis）标志着人族谱系与其他类人猿的分化——所有技术的最终源头由此而来。",
    },
    accent: "sage",
  },
  {
    yearsBP: 3300000,
    when: { en: "3.3 million years ago", zh: "330万年前" },
    title: { en: "The First Knapped Stone", zh: "第一块打制石器" },
    blurb: {
      en: "At Lomekwi 3 in Kenya, hominins deliberately struck stone against stone to produce sharp-edged flakes — the oldest known intentional technology, predating the genus Homo.",
      zh: "在肯尼亚洛迈奎3号遗址，古人类有意将石头相互撞击，制造出锋利的石片——这是已知最古老的人为技术，早于人属的出现。",
    },
    accent: "flint",
    threshold: "struck-stone",
  },
  {
    yearsBP: 1800000,
    when: { en: "~1.8 million years ago", zh: "约180万年前" },
    title: { en: "The Acheulean Hand-Axe", zh: "阿舍利手斧" },
    blurb: {
      en: "Homo erectus produced the teardrop-shaped hand-axe across Africa and Eurasia — the first tool shaped to a mental template, revealing that toolmaking had become a cognitive act.",
      zh: "直立人在非洲与欧亚大陆制造出泪滴形手斧——这是第一种按照心理模板成形的工具，表明制造工具已成为一种认知行为。",
    },
    accent: "flint",
  },
  {
    yearsBP: 1000000,
    when: { en: "~1 million years ago", zh: "约100万年前" },
    title: { en: "The Hearth — Fire Controlled", zh: "火的驯化" },
    blurb: {
      en: "Evidence from Wonderwerk Cave in South Africa shows sustained use of fire by hominins, transforming nutrition, extending the active day, and anchoring the first social technology: the shared hearth.",
      zh: "南非惊奇洞穴的证据表明古人类已持续使用火，这不仅改变了营养结构、延长了活动时间，更奠定了最初的社会技术——围炉共处。",
    },
    accent: "ember",
    threshold: "control-of-fire",
  },
  {
    yearsBP: 300000,
    when: { en: "~300,000 years ago", zh: "约30万年前" },
    title: { en: "Homo sapiens Emerges", zh: "智人的出现" },
    blurb: {
      en: "Fossils from Jebel Irhoud in Morocco push back the origin of anatomically modern humans, situating our species within a mosaic of African populations already experimenting with composite tools.",
      zh: "摩洛哥杰贝尔伊尔胡德遗址的化石将解剖学意义上的现代人起源大幅前推，将我们这一物种置于已在试验复合工具的非洲人群的多样版图之中。",
    },
    accent: "oxide",
  },
  {
    yearsBP: 100000,
    when: { en: "~100,000 years ago", zh: "约10万年前" },
    title: { en: "The Symbolic Toolkit", zh: "象征性工具包的诞生" },
    blurb: {
      en: "At Blombos Cave in South Africa, ochre ground in abalone shells, perforated shell beads, and hafted points signal the arrival of behavioral modernity — technology now carried meaning as well as function.",
      zh: "在南非布隆伯斯洞穴，用鲍鱼壳研磨的赭石颜料、穿孔贝珠以及有柄尖器，共同宣告了行为现代性的降临——技术从此同时承载意义与功能。",
    },
    accent: "oxide",
    threshold: "symbolic-toolkit",
  },
  {
    yearsBP: 40000,
    when: { en: "~40,000 years ago", zh: "约4万年前" },
    title: { en: "Upper Paleolithic Explosion", zh: "旧石器时代晚期的技术爆发" },
    blurb: {
      en: "Cave paintings at Chauvet and Sulawesi, bone flutes, the bow, eyed needles, and long-distance trade networks mark a sudden flowering of technical and expressive complexity that reshapes every subsequent era.",
      zh: "肖韦与苏拉威西的洞穴壁画、骨笛、弓箭、有孔缝针以及远距离贸易网络，共同标志着技术与表达复杂性的骤然勃发，深刻重塑了此后每一个时代。",
    },
    accent: "oxide",
  },
  {
    yearsBP: 20000,
    when: { en: "~20,000 years ago", zh: "约2万年前" },
    title: { en: "The First Fired Earth", zh: "最早的烧制陶器" },
    blurb: {
      en: "Ceramic sherds from Xianrendong Cave in Jiangxi, China, demonstrate that hunter-gatherers were firing clay vessels at least two millennia before agriculture — the oldest known use of pyrotechnology to permanently transform matter.",
      zh: "江西仙人洞遗址出土的陶片证明，早在农业出现至少两千年前，狩猎采集者便已烧制陶器——这是已知最早利用火工技术永久改变物质的实践。",
    },
    accent: "clay",
    threshold: "fired-earth",
  },
  {
    yearsBP: 11500,
    when: { en: "~11,500 years ago", zh: "约1.15万年前" },
    title: { en: "The Neolithic Domestication", zh: "新石器时代的驯化革命" },
    blurb: {
      en: "In the Fertile Crescent, wild emmer wheat, einkorn, lentils, sheep, and goats were brought under human management — redirecting evolutionary trajectories of other species and inaugurating the agricultural civilizations that follow.",
      zh: "在新月沃地，野生二粒小麦、单粒小麦、扁豆、绵羊与山羊相继被人类驯化管理——这重塑了其他物种的演化轨迹，也开启了此后农业文明的序幕。",
    },
    accent: "sage",
    threshold: "domestication",
  },
  {
    yearsBP: 7000,
    when: { en: "~7,000 years ago", zh: "约7000年前" },
    title: { en: "Copper Smelting — Metallurgy Begins", zh: "冶铜术——冶金的开端" },
    blurb: {
      en: "Smelting sites in the Balkans and Anatolia show that Chalcolithic smiths had learned to extract copper from malachite ore with charcoal fires, crossing from shaping found materials to chemically creating new ones.",
      zh: "巴尔干与安纳托利亚的冶炼遗址表明，铜石并用时代的工匠已学会用木炭火从孔雀石中提炼铜——从此跨越了塑形天然材料到化学创造新材料的历史门槛。",
    },
    accent: "bronze",
    threshold: "metallurgy",
  },
  {
    yearsBP: 5500,
    when: { en: "~5,500 years ago", zh: "约5500年前" },
    title: { en: "The Wheel and Axle", zh: "车轮与车轴" },
    blurb: {
      en: "Wagon burials in the Pontic steppe and wheel-and-axle imagery in Mesopotamia converge around 3500 BCE, documenting the invention that transformed overland transport and, later, rotary machinery across every subsequent civilization.",
      zh: "本都草原的车葬遗址与美索不达米亚的轮轴图像在公元前3500年前后汇聚，记录了这一改变陆路运输、继而推动此后所有文明旋转机械的伟大发明。",
    },
    accent: "bronze",
    threshold: "the-wheel",
  },
  {
    yearsBP: 5300,
    when: { en: "~5,300 years ago (c. 3300 BCE)", zh: "约5300年前（公元前3300年前后）" },
    title: { en: "Writing at Uruk", zh: "乌鲁克的楔形文字" },
    blurb: {
      en: "Clay tablets from Uruk in southern Mesopotamia bear the earliest confirmed writing — proto-cuneiform signs recording grain and livestock — demonstrating that the first writing system was an accounting technology before it was a literary one.",
      zh: "美索不达米亚南部乌鲁克出土的泥板上刻有最早可确认的文字——记录谷物与牲畜的原始楔形符号，表明最初的书写系统是一种会计技术，而非文学工具。",
    },
    accent: "clay",
    threshold: "writing",
  },
  {
    yearsBP: 5150,
    when: { en: "~5,150 years ago (c. 3200 BCE)", zh: "约5150年前（公元前3200年前后）" },
    title: { en: "The Urban Revolution", zh: "城市革命" },
    blurb: {
      en: "Uruk grew to perhaps 80,000 inhabitants by 3200 BCE, assembling the first dense urban infrastructure — temples, granaries, craft workshops, and bureaucracies — that made organized technological specialization possible at scale.",
      zh: "约公元前3200年，乌鲁克人口或达8万之众，形成了最早的高密度城市基础设施——神庙、粮仓、手工作坊与官僚机构——使有组织的大规模技术专业化成为可能。",
    },
    accent: "clay",
  },
  {
    yearsBP: 5000,
    when: { en: "~5,000 years ago", zh: "约5000年前" },
    title: { en: "Number Abstracted from the Token", zh: "从筹码到抽象数字" },
    blurb: {
      en: "Mesopotamian scribes replaced three-dimensional clay tokens — one cone per jar of oil — with impressed marks on tablets, abstracting quantity from physical object: the birth of number as a manipulable symbol.",
      zh: "美索不达米亚的书吏用泥板上的压印符号取代了三维陶筹——每个锥形代表一罐油——将数量从实物中抽离：数字作为可操作符号由此诞生。",
    },
    accent: "clay",
    threshold: "measure-and-number",
  },
  {
    yearsBP: 3200,
    when: { en: "~3,200 years ago (c. 1200 BCE)", zh: "约3200年前（公元前1200年前后）" },
    title: { en: "The Iron Age Begins", zh: "铁器时代的开端" },
    blurb: {
      en: "The collapse of Bronze Age palace economies around 1200 BCE disrupted tin supplies, forcing smiths across the eastern Mediterranean to master iron smelting — a harder, more abundant metal that democratized weaponry and agriculture.",
      zh: "公元前1200年前后青铜时代宫殿经济体系的崩溃切断了锡的供应，迫使地中海东部的铁匠掌握炼铁技术——这种更坚硬、更丰富的金属使武器与农具的获取走向平民化。",
    },
    accent: "bronze",
  },
  {
    yearsBP: 2300,
    when: { en: "~2,300 years ago (c. 250 BCE)", zh: "约2300年前（公元前250年前后）" },
    title: { en: "Archimedes and Mechanical Advantage", zh: "阿基米德与机械增益原理" },
    blurb: {
      en: "Archimedes of Syracuse formalized the mathematics of the lever, pulley, and screw, establishing that force could be systematically multiplied by geometry — the theoretical foundation underlying all mechanical engineering to follow.",
      zh: "叙拉古的阿基米德将杠杆、滑轮与螺旋的数学关系系统化，确立了力可以通过几何关系成倍放大的原理——这一理论奠定了此后所有机械工程的基础。",
    },
    accent: "aspect-philosophical",
    threshold: "mechanical-advantage",
  },
  {
    yearsBP: 510,
    when: { en: "c. 1440 CE", zh: "约公元1440年" },
    title: { en: "Gutenberg's Movable Type", zh: "古腾堡活字印刷术" },
    blurb: {
      en: "Johannes Gutenberg's oil-based ink and cast-metal type in Mainz made books reproducible at industrial scale, collapsing the cost of transmitting knowledge and inaugurating the information economy five centuries before the internet.",
      zh: "约翰内斯·古腾堡在美因茨以油基墨水与铸金属活字实现了书籍的工业化复制，使知识传播成本骤降——比互联网早五个世纪开启了信息经济时代。",
    },
    accent: "bronze-2",
  },
  {
    yearsBP: 240,
    when: { en: "c. 1769–1776 CE", zh: "约公元1769—1776年" },
    title: { en: "Watt's Steam Engine", zh: "瓦特蒸汽机" },
    blurb: {
      en: "James Watt's separate condenser dramatically improved the efficiency of Newcomen's atmospheric engine, making mechanical power portable and scalable — the prime mover of the Industrial Revolution and the first global energy transition.",
      zh: "詹姆斯·瓦特的分离冷凝器大幅提升了纽科门大气发动机的效率，使机械动力得以移动与扩展——这是工业革命的原动力，也是人类历史上第一次全球性能源转型。",
    },
    accent: "ember",
  },
  {
    yearsBP: 70,
    when: { en: "c. 1945 CE", zh: "约公元1945年" },
    title: { en: "The Electronic Computer", zh: "电子计算机的诞生" },
    blurb: {
      en: "ENIAC, completed at the University of Pennsylvania in 1945, demonstrated that logical operations could be performed at electronic speeds — establishing computation as a general-purpose technology rather than a specialized calculator.",
      zh: "1945年在宾夕法尼亚大学竣工的ENIAC证明了逻辑运算可以以电子速度执行——确立了计算作为通用技术的地位，而非仅仅是一台专用计算器。",
    },
    accent: "flint-2",
  },
  {
    yearsBP: 3,
    when: { en: "1947 CE", zh: "公元1947年" },
    title: { en: "The Transistor at Bell Labs", zh: "贝尔实验室的晶体管" },
    blurb: {
      en: "Shockley, Bardeen, and Brattain's point-contact transistor replaced the vacuum tube with a solid-state switch, enabling the miniaturization cascade that would produce microprocessors, smartphones, and eventually AI.",
      zh: "肖克利、巴丁与布拉顿发明的点接触晶体管以固态开关取代了真空管，开启了微型化的级联效应——最终催生了微处理器、智能手机，乃至人工智能。",
    },
    accent: "aspect-cosmic",
  },
  {
    yearsBP: 0,
    when: { en: "Today", zh: "当下" },
    title: { en: "Technology Accelerates — The Question Becomes Urgent", zh: "技术加速——追问起源变得迫切" },
    blurb: {
      en: "As AI systems begin to design tools beyond human comprehension, the 3.3-million-year arc from Lomekwi flint-knapper to large language model demands examination: what technology is, where it came from, and where it is taking us.",
      zh: "当人工智能系统开始设计超出人类理解的工具，从洛迈奎石器匠人到大语言模型这330万年的历程，迫切需要追问：技术究竟是什么，它从何而来，又将把我们带往何处。",
    },
    accent: "ember",
  },
];
