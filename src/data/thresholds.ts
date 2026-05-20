import type { Threshold } from "@/lib/types";

export const thresholds: Threshold[] = [
  {
    slug: "struck-stone",
    index: 1,
    accent: "flint",
    glyph: "◆",
    name: { en: "The Struck Edge", zh: "被敲出的锋刃" },
    when: { en: "~3,300,000 years ago", zh: "约三百三十万年前" },
    yearsBP: 3300000,
    place: { en: "Lomekwi 3 / Olduvai Gorge, East Africa", zh: "肯尼亚洛迈奎3号遗址／东非奥杜威峡谷" },
    what: { en: "The deliberate fracture of stone to produce a cutting edge — the oldest known technology.", zh: "有意打击石料，使其产生锋利断面——迄今已知最古老的技术行为。" },
    body: [
      {
        en: "At Lomekwi 3 in Kenya, stone cores and flakes dated to 3.3 million years ago record the earliest confirmed act of knapping — the controlled percussion that reads the conchoidal fracture of silicate rock and exploits it. The toolmaker, likely a late australopith, understood that a sharp angle could be forced into existence and that the product would outlast the maker's hand. These artifacts predate the genus Homo by several hundred thousand years, pushing intentional technology deep into a world of creatures we do not yet fully name.",
        zh: "肯尼亚洛迈奎3号遗址出土的石核与石片，距今已有三百三十万年，留存着目前可确认的最早打制痕迹——一种利用硅质岩石贝壳状断口的受控打击行为。制作者很可能是某种晚期南方古猿，他们已能理解：通过敲击可以强迫一个锐角在自然界中出现，而这件工具将在制作者死后长久留存。这批遗物将有意为之的技术行为推进到智人属出现之前数十万年的远古时代。"
      },
      {
        en: "The Oldowan tradition, beginning around 2.6 million years ago in Ethiopia, systematized what Lomekwi began. Its practitioners selected specific raw materials — fine-grained basalt, chert, quartzite — carried them kilometers from source outcrops, and shaped them by a two-step reduction sequence: a core trimmed to a working edge, and detached flakes used directly. This is combinatorial planning: material properties read in advance, transportation routed, striking angle calculated. Every subsequent technology inherits this cognitive template.",
        zh: "约二百六十万年前起源于埃塞俄比亚的奥杜威工业，将洛迈奎的初步尝试系统化。其制作者会专门挑选细粒玄武岩、燧石、石英岩等原料，从产地将其搬运数公里，再经过两步减材程序加工：修整石核以形成工作刃缘，再将剥落的石片直接取用。这一过程涉及组合性规划：预先判断材料属性、设计搬运路线、计算打击角度。此后一切技术，都继承了这一认知模板。"
      }
    ],
    consequence: { en: "Stone tools unlocked access to marrow, tubers, and meat at a scale that restructured hominin diet and, with it, the trajectory of brain evolution.", zh: "石器使原始人类得以大规模获取骨髓、块根与兽肉，从根本上改变了其饮食结构，进而重塑了大脑演化的轨迹。" },
    evidence: { en: "Lomekwi 3 flakes (Kenya, 3.3 Ma, Harmand et al. 2015) and Ledi-Geraru cut-marked bones (Ethiopia, 2.6 Ma) establish the core-flake sequence before Homo habilis.", zh: "肯尼亚洛迈奎3号遗址出土的石片（距今330万年，Harmand等，2015年）与埃塞俄比亚莱迪-格拉鲁遗址带切割痕的兽骨（距今260万年），共同确立了早于能人的石核—石片技术序列。" },
    aspects: ["material", "biological"]
  },
  {
    slug: "control-of-fire",
    index: 2,
    accent: "ember",
    glyph: "☉",
    name: { en: "The Control of Fire", zh: "对火的掌控" },
    when: { en: "~1,000,000 years ago", zh: "约一百万年前" },
    yearsBP: 1000000,
    place: { en: "Wonderwerk Cave, Northern Cape, South Africa", zh: "南非北开普省旺德沃克洞穴" },
    what: { en: "The sustained, intentional management of fire — for warmth, protection, light, and the chemical transformation of food.", zh: "对火的持续、有意的控制与维护——用于取暖、防御、照明，以及对食物进行化学改造。" },
    body: [
      {
        en: "Burned bone and plant ash at Wonderwerk Cave, dated to roughly one million years ago, represent the earliest unambiguous evidence that hominins were keeping fire rather than merely scavenging it from lightning strikes. The hearth is not just warmth: it is a focal point around which group life reorganizes. Night is extended, predators are repelled, and — critically — the social chemistry of shared cooking creates new forms of obligation, reciprocity, and memory that archaeologists can only infer from the arrangement of charred remains.",
        zh: "旺德沃克洞穴出土的烧骨与植物灰烬，年代约一百万年前，是迄今最无争议的证据，证明原始人类已在主动维持火种，而非仅仅利用雷击自燃之火。壁炉不只是热源：它是群体生活重新组织的核心。夜晚得以延长，捕食者被驱退，而最关键的是，共同烹饪的社会化学反应，催生了义务、互惠与记忆的新形式——考古学家只能从那些炭化遗存的空间排列中加以推断。"
      },
      {
        en: "Richard Wrangham's cooking hypothesis proposes that fire-cooked food — softer, more digestible, higher in available calories — was the metabolic engine behind the reduction of the hominin gut and the expansion of the brain that distinguish Homo erectus from its predecessors. Whether or not the causal chain is that direct, the correlation is striking: the emergence of consistently large-brained hominins tracks closely with the period when fire management became routine. Cooking is the first form of chemistry, and the hearth is the first laboratory.",
        zh: "理查德·兰厄姆提出的“烹饪假说”认为，经火烹制的食物——更柔软、更易消化、可利用热量更高——是推动原始人类消化道缩小、大脑扩张的代谢引擎，正是这两点将直立人与其前辈区别开来。无论因果链条是否如此直接，相关性都令人印象深刻：大脑持续扩容的原始人类，其出现时间与用火成为常规习惯的时期高度吻合。烹饪是最早的化学，而壁炉是最早的实验室。"
      }
    ],
    consequence: { en: "Fire reorganized the hominin body, the social group, the night, and the relationship between raw nature and human intervention — making cooking, ceramics, metallurgy, and eventually industry all downstream consequences.", zh: "火重塑了原始人类的身体、社会群体与夜晚，也重塑了原始自然与人类干预之间的关系——烹饪、陶器、冶金，乃至最终的工业，皆是其下游产物。" },
    evidence: { en: "Micro-morphological analysis of Wonderwerk Cave sediments (Berna et al. 2012) identified in-situ burned bone and plant ash at the one-million-year level, the oldest controlled-fire site so far confirmed.", zh: "旺德沃克洞穴沉积物的显微形态学分析（Berna等，2012年）在一百万年地层中识别出原位烧骨与植物灰烬，是迄今确认的最早受控用火遗址。" },
    aspects: ["material", "biological", "cosmic"]
  },
  {
    slug: "symbolic-toolkit",
    index: 3,
    accent: "oxide",
    glyph: "✶",
    name: { en: "The Symbolic Toolkit", zh: "符号的工具箱" },
    when: { en: "~100,000 years ago", zh: "约十万年前" },
    yearsBP: 100000,
    place: { en: "Blombos Cave, Western Cape, South Africa", zh: "南非西开普省布隆伯斯洞穴" },
    what: { en: "The emergence of a durable symbolic culture: engraved ochre, shell-bead ornaments, compound adhesives, and hafted tools — the 'behavioral modernity' package.", zh: "持久符号文化的涌现：刻纹赭石、贝壳珠饰、复合粘合剂与装柄工具——即所谓“行为现代性”的整套组合。" },
    body: [
      {
        en: "Blombos Cave, on the Cape coast of South Africa, has yielded a cluster of finds that reframe what cognition meant 100,000 years ago. Pieces of ochre bear crosshatched engravings that have no obvious utilitarian function — they encode something for an audience beyond the maker's immediate hand. Perforated Nassarius shell beads, worn as personal ornaments, declare identity and group membership. A workshop for producing ochre-based compound paint, complete with abalone-shell mixing palettes, confirms multi-step planning and material knowledge that extends beyond the immediately edible or protective.",
        zh: "布隆伯斯洞穴位于南非开普海岸，出土的一批遗物从根本上重新定义了十万年前认知活动的内涵。数块赭石上刻有交叉网格纹，其存在没有明显的实用功能——它们为制作者直接使用范围之外的受众编码了某种信息。穿孔的玉黍螺贝壳串珠，作为个人装饰品佩戴，宣示着身份与群体归属。一处以鲍鱼壳为调色托盘、生产赭石基复合颜料的作坊，更证实了超越即时求生需要的多步骤规划与材料知识。"
      },
      {
        en: "The concept of behavioral modernity — the suite of traits including art, notation, long-distance trade, and complex technology that appear in the record — has been contentiously debated. The African evidence now suggests that these capacities were not a sudden Upper Paleolithic revolution but a mosaic that assembled gradually across the Middle Stone Age, pulsing with demographic pressures and climate shifts. What Blombos crystallizes is not a single invention but a cognitive infrastructure: the ability to detach a sign from its referent, to hold it in memory, and to communicate it across space and time.",
        zh: "“行为现代性”这一概念——涵盖艺术、记数、远程贸易与复杂技术等一系列特征在记录中的出现——长期以来争议不断。非洲的考古证据如今表明，这些能力并非旧石器时代晚期的突然革命，而是在中石器时代漫长岁月中逐步拼合的镶嵌体，随人口压力与气候变迁而起伏涌动。布隆伯斯所凝结的，不是某项单一发明，而是一套认知基础设施：将符号从其所指中剥离、在记忆中保存，并跨越空间与时间加以传递的能力。"
      }
    ],
    consequence: { en: "Symbolic culture enabled cumulative cultural evolution — the ability to transmit, accumulate, and recombine knowledge across generations beyond what any individual could learn in a lifetime.", zh: "符号文化开启了累积性文化演化——一种跨越世代传递、积累与重组知识的能力，其容量远超任何个体在有生之年所能习得的总和。" },
    evidence: { en: "Blombos Cave ochre plaques (Henshilwood et al. 2002; ~75,000 BP) and Nassarius bead assemblages (d'Errico et al. 2005; ~100,000 BP) are the most-cited anchor points for early symbolic behavior.", zh: "布隆伯斯洞穴赭石板（Henshilwood等，2002年；距今约七万五千年）与玉黍螺珠饰（d'Errico等，2005年；距今约十万年），是早期符号行为最常被引用的基准证据。" },
    aspects: ["cognitive", "mythic"]
  },
  {
    slug: "fired-earth",
    index: 4,
    accent: "clay",
    glyph: "◷",
    name: { en: "Fired Earth", zh: "被火炼的泥土" },
    when: { en: "~20,000 years ago", zh: "约两万年前" },
    yearsBP: 20000,
    place: { en: "Xianrendong Cave, Jiangxi, China (oldest confirmed pottery)", zh: "中国江西仙人洞遗址（已确认的最早陶器产地）" },
    what: { en: "The deliberate firing of clay to produce ceramic — the first intentional transformation of one material into a chemically different one through sustained heat.", zh: "有意烧制黏土以生产陶器——首次通过持续加热将一种材料化学转化为另一种截然不同物质的人类行为。" },
    body: [
      {
        en: "Pottery sherds from Xianrendong Cave in Jiangxi Province, dated by AMS radiocarbon to around 20,000 years ago, are the oldest confirmed ceramic vessels known. They predate the Neolithic by nearly ten thousand years and appear in a context of mobile hunter-gatherers, not settled farmers — upending the assumption that pottery was a consequence of agriculture. These early vessels were likely used for processing wild foods, possibly boiling acorns or shellfish. The key insight is thermochemical: the potter understood, empirically, that heat could permanently alter matter.",
        zh: "江西仙人洞遗址出土的陶片，经AMS放射性碳测年距今约两万年，是目前已确认的最早陶器遗存。它们比新石器时代早出将近一万年，出现于流动猎采者的生活背景中，而非定居农民——这颠覆了陶器源于农业的传统假设。这些早期器皿很可能用于加工野生食物，如煮食橡子或贝类。其核心认识在于热化学层面：制陶者从经验中理解到，热量能够永久改变物质的性质。"
      },
      {
        en: "The kiln — a controlled enclosure that concentrates heat above the open-fire threshold — is the amplification of this insight into a general technology. With higher temperatures came new phase transformations: harder ceramics, vitrified surfaces, and eventually, in the Bronze Age, the smelting furnace and the blast furnace beyond it. The technological arc from a Xianrendong sherd to a Damascus steel blade to a modern semiconductor fab is unbroken: all are industries of controlled, concentrated heat applied to matter to force a phase change. Ceramics is where that lineage begins.",
        zh: "窑炉——一种将热量集中到明火阈值之上的封闭空间——是这一认识的放大与普遍化。随着温度升高，新的相变得以实现：更坚硬的陶胎、玻化的表面，乃至后来青铜时代的冶炼炉与更后期的高炉。从仙人洞的一片陶片，到大马士革钢刃，再到现代半导体晶圆厂，技术脉络一脉相承：全都是以受控、集中的热量作用于物质，强迫其发生相变的工业。陶器，正是这条谱系的起点。"
      }
    ],
    consequence: { en: "Fired clay established the principle that sustained heat could permanently transform matter — the conceptual and technical root of metallurgy, glass, cement, and the entire tradition of high-temperature materials science.", zh: "烧制黏土确立了“持续加热可永久改变物质”的原理——这是冶金、玻璃、水泥乃至整个高温材料科学传统的概念与技术根源。" },
    evidence: { en: "Xianrendong Cave pottery sherds (Wu et al. 2012, Science) yielded AMS dates of 19,000–20,000 BP, making them the world's oldest confirmed ceramic vessels by several millennia.", zh: "仙人洞遗址陶片（Wu等，2012年，《科学》）的AMS测年结果为距今一万九千至两万年，比此前已知的最早陶器早出数千年，确立了其世界最早陶器的地位。" },
    aspects: ["material", "economic"]
  },
  {
    slug: "domestication",
    index: 5,
    accent: "sage",
    glyph: "✦",
    name: { en: "The Tamed World", zh: "被驯化的世界" },
    when: { en: "~11,500 years ago", zh: "约一万一千五百年前" },
    yearsBP: 11500,
    place: { en: "The Fertile Crescent — the Levant, southeastern Anatolia, and the upper Tigris-Euphrates basin", zh: "新月沃地——黎凡特、安纳托利亚东南部及底格里斯河—幼发拉底河上游流域" },
    what: { en: "The selective breeding of wild species — emmer wheat, einkorn, lentils, goats, sheep, cattle — to create food-producing populations under human management.", zh: "对野生物种——二粒小麦、单粒小麦、扁豆、山羊、绵羊、牛——进行定向繁育，建立受人类管理的粮食生产种群。" },
    body: [
      {
        en: "Around 11,500 years ago, communities in the Fertile Crescent began doing something with no precedent in hominin history: they managed the reproduction of other species for their own benefit. The earliest archaeological signatures appear in the shrinkage of animal bones — domesticated goats and sheep were culled at younger ages — and in the morphology of cereal grains, whose husks became non-shattering under the unconscious selection pressure of human harvesting. The sites of Ain Ghazal, Çayönü, and Nevali Çori document villages whose entire logic of location and layout was organized around the storage and management of surplus.",
        zh: "约一万一千五百年前，新月沃地的人类群体开始做一件在原始人类历史上前所未有的事：为了自身利益，管理其他物种的繁殖。最早的考古信号出现在动物骨骼的小型化上——驯化的山羊与绵羊在更年轻的时候被宰杀——以及谷物籽粒形态的变化上，其颖壳在人类收割的无意识选择压力下变为不易脱落。艾因加扎勒、恰约尼、内瓦利科里等遗址所记录的聚落，其选址与布局的全部逻辑，都围绕着剩余粮食的储存与管理而展开。"
      },
      {
        en: "Domestication is not merely a subsistence strategy; it is an epistemological rupture. For the first time, human groups were managing biological time — breeding cycles, field rotation, herd demographics — at a scale that demanded record-keeping, labor coordination, and the projection of present investment into future harvest. The caloric surplus it eventually produced created the material precondition for every subsequent civilizational threshold: the city, the specialist, the scribe, the soldier, the philosopher. The Neolithic is not a chapter in agricultural history; it is the enabling condition of all subsequent history.",
        zh: "驯化不仅仅是一种生计策略，它是一次认识论的断裂。人类群体第一次在如此规模上管理生物学意义上的时间——繁殖周期、土地轮作、畜群结构——这迫切需要记录、劳动协调，以及将当下投入转化为未来收获的预见能力。驯化最终产生的热量盈余，为此后每一个文明门槛创造了物质前提：城市、专业人员、书吏、士兵、哲学家。新石器时代不是农业史上的一个章节，而是此后一切历史的使能条件。"
      }
    ],
    consequence: { en: "Domestication produced storable caloric surplus — the material foundation for population density, craft specialization, sedentary settlement, and the emergence of complex hierarchical societies.", zh: "驯化创造了可储存的热量盈余——这是人口密度增加、手工业专门化、定居聚落的形成，以及复杂等级社会涌现的物质基础。" },
    evidence: { en: "Non-shattering emmer wheat rachis from Tell Aswad, Syria (~10,800 BP), and morphologically domestic goat bones from Ganj Dareh, Iran (~10,000 BP), are the most cited early domestication assemblages.", zh: "叙利亚阿斯瓦德遗址出土的不脱粒二粒小麦颖轴（距今约一万零八百年）与伊朗甘吉达雷遗址出土的形态上已驯化的山羊骨骼（距今约一万年），是被引用最多的早期驯化证据。" },
    aspects: ["economic", "biological"]
  },
  {
    slug: "metallurgy",
    index: 6,
    accent: "bronze",
    glyph: "▲",
    name: { en: "The Smelted Metal", zh: "被冶炼的金属" },
    when: { en: "~7,000 years ago", zh: "约七千年前" },
    yearsBP: 7000,
    place: { en: "The Balkans and Anatolia (copper smelting); later alloyed into bronze across the Near East and Central Asia", zh: "巴尔干半岛与安纳托利亚（铜的冶炼）；后经近东与中亚各地合金化为青铜" },
    what: { en: "The extraction of metal from ore by heat and reduction — smelting — and the discovery that alloying copper with tin produced a harder, more castable material: bronze.", zh: "通过加热与还原从矿石中提取金属——冶炼——并发现将铜与锡合金化可得到更坚硬、更易铸造的材料：青铜。" },
    body: [
      {
        en: "The Vinča culture of the Balkans, around 7,000 years ago, operated the earliest known copper smelting furnaces — pit-hearths packed with malachite ore and charcoal, reaching temperatures above 1,080 °C. The insight was not immediately obvious: green rock, placed in a charcoal fire, yielded a ductile, lustrous metal. This is a phase transition invisible to the unaided eye during the process; the metalsmith read the chemistry through the color of the flame and the behavior of the slag. It is the first technology that required theoretical understanding of a transformation that could not be directly observed.",
        zh: "约七千年前，巴尔干半岛的文查文化建造了目前已知最早的铜冶炼炉——填充孔雀石矿石与木炭的坑式炉床，温度超过一千零八十摄氏度。这一洞见并非不言自明：将绿色石块置于木炭火中，竟能析出一种延展性好、光泽夺目的金属。这是一种在操作过程中肉眼无法直接观察的相变；金属匠人通过火焰颜色与炉渣行为来解读其背后的化学过程。这是第一种需要对无法直接观察的转变具备理论性理解的技术。"
      },
      {
        en: "Bronze — the alloy of copper and tin — emerged in the Near East around 3300 BCE and transformed the technological ceiling. Tin-bronze is significantly harder than pure copper, holds an edge, and can be cast into complex shapes using lost-wax molds. The consequence was systemic: bronze weapons and tools outcompeted their lithic counterparts so decisively that they restructured the economics of warfare, agriculture, and craft. The Bronze Age is thus not merely a label for a material; it names the moment when deliberate material engineering — alloy design, composition control, heat treatment — became the driver of geopolitical power.",
        zh: "青铜——铜与锡的合金——约于公元前三千三百年出现于近东，从根本上提高了技术的上限。锡青铜远比纯铜坚硬，可以保持锋刃，并能通过失蜡法浇铸为复杂形状。其后果是系统性的：青铜武器与工具对石质对手的压倒性优势，重构了战争、农业与手工业的经济逻辑。因此，“青铜时代”不仅仅是一个材料标签，它命名的是这样一个时刻：有意的材料工程——合金设计、成分控制、热处理——成为地缘政治权力的驱动力。"
      }
    ],
    consequence: { en: "Metallurgy broke the ceiling on tool hardness and structural capability that lithic technology imposed, enabling weapons, plows, and building techniques that reshaped warfare, agriculture, and architecture simultaneously.", zh: "冶金学打破了石器技术对工具硬度与结构能力的限制，催生了同时重塑战争、农业与建筑的武器、犁铧与建造技术。" },
    evidence: { en: "Copper smelting slag from Belovode, Serbia (~7,000 BP, Radivojević et al. 2010) is the earliest confirmed pyrotechnical metal extraction; the Nahal Mishmar hoard (Israel, ~6,500 BP) preserves 429 copper artifacts of extraordinary complexity.", zh: "塞尔维亚别洛沃德遗址出土的铜冶炼炉渣（距今约七千年，Radivojević等，2010年）是目前最早确认的火法冶金提取金属的证据；纳哈尔米什马尔窖藏（以色列，距今约六千五百年）保存了四百二十九件工艺极为精湛的铜质器物。" },
    aspects: ["material", "economic"]
  },
  {
    slug: "the-wheel",
    index: 7,
    accent: "bronze-2",
    glyph: "◇",
    name: { en: "The Wheel & Axle", zh: "轮与轴" },
    when: { en: "~5,500 years ago", zh: "约五千五百年前" },
    yearsBP: 5500,
    place: { en: "Mesopotamia (potter's wheel) and the Eurasian steppe / Central Europe (wheeled transport, Bronocice)", zh: "美索不达米亚（制陶转轮）与欧亚草原／中欧（有轮运输，布罗诺奇采遗址）" },
    what: { en: "The harnessing of rotational motion — first as the potter's wheel, then as wheeled transport — by coupling a rotating disc to a fixed axle.", zh: "对旋转运动的利用——先是制陶转轮，继而是有轮运输——通过将旋转圆盘与固定轴心相耦合来实现。" },
    body: [
      {
        en: "The wheel did not appear all at once; it assembled from two prior technologies. The potter's wheel — a turntable that allows continuous radial symmetry to be imposed on clay — appears in Mesopotamia around 5,500 years ago, possibly in Uruk. The wheeled vehicle requires a further conceptual step: that the wheel must rotate freely around a fixed axle, not with it. The Bronocice pot from Poland, dated to roughly 5,500 years ago, carries the oldest known image of a wheeled cart. The Ljubljana Marshes wheel, from Slovenia (5,150 BP), is the oldest surviving wooden wheel with a surviving axle.",
        zh: "车轮并非凭空出现，而是由两项先驱技术汇聚而成。制陶转轮——一种允许持续向黏土施加径向对称的旋转台——约在五千五百年前出现于美索不达米亚，可能源于乌鲁克。有轮车辆需要更进一步的概念突破：轮子必须围绕固定轴心自由旋转，而非与轴一同转动。波兰布罗诺奇采遗址出土的陶罐，年代约距今五千五百年，上面刻有目前已知最早的有轮车辆图像。斯洛文尼亚卢布尔雅那沼泽木轮（距今五千一百五十年）是现存最古老的保留完整轴心的木轮实物。"
      },
      {
        en: "The wheel's impact was not speed but the continuous conversion of muscular effort into motion against friction — what engineers call mechanical advantage applied to transport. Before the wheel, moving heavy goods required either water transport or proportional labor. With wheeled carts and draft animals, the caloric cost per ton-kilometer dropped by an order of magnitude. This restructured the economics of long-distance trade, the logistics of siege warfare, and the feasibility of monument construction. The wheel is also the root mechanism of the watermill, the gear train, the lathe, the steam engine turbine, and every rotating machine that followed.",
        zh: "车轮的意义不在于速度，而在于将肌肉力量持续转化为克服摩擦力的运动——工程师称之为应用于运输的机械增益。在车轮出现之前，运输重物要么依赖水运，要么付出等比例的劳动力。有了畜力拖拽的有轮车辆，每吨公里的热量成本降低了一个数量级。这重构了长途贸易的经济逻辑、围城战争的后勤供应，以及营建纪念性建筑的可行性。车轮也是水磨、齿轮系、车床、蒸汽机涡轮以及此后所有旋转机械的根本机构。"
      }
    ],
    consequence: { en: "The wheel-and-axle couple reduced transport costs by an order of magnitude, making bulk commodity trade over land economically viable and restructuring the geography of Bronze Age economies.", zh: "轮轴组合将陆路运输成本降低了一个数量级，使陆上大宗商品贸易具备经济可行性，并重构了青铜时代经济的地理格局。" },
    evidence: { en: "The Bronocice pot (Poland, ~5,500 BP) bears the oldest pictographic wheel image; the Ljubljana Marshes wheel (Slovenia, ~5,150 BP, AMS-dated) is the oldest surviving wooden wheel-and-axle assembly.", zh: "布罗诺奇采陶罐（波兰，距今约五千五百年）是最早的车轮象形图像遗存；卢布尔雅那沼泽木轮（斯洛文尼亚，AMS测年距今约五千一百五十年）是现存最古老的木质轮轴组合实物。" },
    aspects: ["combinatorial", "economic"]
  },
  {
    slug: "writing",
    index: 8,
    accent: "flint",
    glyph: "⌖",
    name: { en: "The Recorded Word", zh: "被记录的言辞" },
    when: { en: "~5,300 years ago", zh: "约五千三百年前" },
    yearsBP: 5300,
    place: { en: "Uruk (Warka), Sumer, southern Mesopotamia", zh: "美索不达米亚南部苏美尔，乌鲁克（今瓦尔卡）" },
    what: { en: "The systematic encoding of language — or initially of quantities and commodities — in durable marks on clay, producing a medium that survives the death of its author.", zh: "将语言——或最初是数量与物品——系统性地编码为黏土上的持久刻记，从而产生一种能在作者死后长久留存的媒介。" },
    body: [
      {
        en: "The earliest cuneiform tablets from Uruk, dated to around 3300–3200 BCE, are not literature or theology. They are grain receipts, ration allocations, and livestock tallies — the bookkeeping of a temple economy managing thousands of dependent workers. Writing was not invented to record myth; it was invented to count barley. The administrative pressure of managing surplus at urban scale created an impossible cognitive demand — no human memory could hold the accounts of a city — and the clay tablet was the solution. The sign repertoire of proto-cuneiform runs to roughly 900 distinct signs; within a millennium, phonetic embedding allowed it to render spoken language.",
        zh: "乌鲁克出土的最早楔形文字泥板，年代约公元前三千三百至三千二百年，既非文学，也非神学，而是谷物收据、口粮分配记录与牲畜清点——管理数千名依附劳动者的神庙经济的账簿。书写不是为了记录神话而发明，而是为了数清大麦。在城市规模上管理盈余所产生的无法承受的认知负荷——任何人的记忆都无法保存一座城市的账目——而泥板就是解决方案。原始楔形文字的符号库约有九百个独特符号；在此后不到一千年间，语音嵌入使其得以记录口语。"
      },
      {
        en: "Writing made history possible in a precise sense: it created a record that persists independent of biological memory and social continuity. Before writing, the past was whatever living people remembered; with writing, the past accumulates in archives. This is not merely a storage upgrade; it is a change in what knowledge is. Transmitted knowledge can be corrected by a reader who disagrees; copied knowledge can be compared across copies to detect errors; legal knowledge can be appealed to without requiring a witness. The entire epistemic structure of science, law, contract, and accumulated scholarship rests on the tablet Iry-Hor's scribes pressed in the Nile delta and the temple accountants inscribed in Uruk.",
        zh: "书写使历史在一个精确意义上成为可能：它创造了独立于生物记忆与社会延续而长久存在的记录。书写出现之前，过去是活着的人所记得的一切；有了书写，过去便在档案中不断积累。这不仅仅是储存能力的升级，而是知识本质的改变。传递的知识可以被持异议的读者纠正；抄录的知识可以通过对比多份副本来发现错误；法律知识可以在无需证人的情况下被援引。科学、法律、契约与学术积累的整个认识论结构，都建立在尼罗河三角洲书吏压印的泥板与乌鲁克神庙账房刻写的泥板之上。"
      }
    ],
    consequence: { en: "Writing decoupled the storage of knowledge from biological memory, enabling cumulative intellectual traditions, enforceable contracts, codified law, and eventually science as a self-correcting enterprise.", zh: "书写将知识的存储与生物记忆相解耦，从而使知识的累积性传统、可强制执行的契约、成文法律，以及最终作为自我修正事业的科学成为可能。" },
    evidence: { en: "Proto-cuneiform tablet W 9579,g (Uruk, ~3200 BCE, Uruk III period) lists grain commodities distributed to named workers — the oldest legible administrative record in continuous use of writing.", zh: "乌鲁克出土的原始楔形文字泥板W 9579,g（约公元前三千二百年，乌鲁克三期）记载了分配给具名工人的谷物商品，是迄今已知最早的可解读行政记录，标志着书写连续使用的开端。" },
    aspects: ["cognitive", "economic"]
  },
  {
    slug: "measure-and-number",
    index: 9,
    accent: "bronze",
    glyph: "✕",
    name: { en: "Measure & Number", zh: "度量与数" },
    when: { en: "~5,000 years ago", zh: "约五千年前" },
    yearsBP: 5000,
    place: { en: "Mesopotamia — the cities of Ur, Nippur, and Lagash, and contemporaneously in the Indus Valley", zh: "美索不达米亚——乌尔、尼普尔、拉格什诸城，及同期的印度河流域文明" },
    what: { en: "The abstraction of counted quantity from physical tokens into place-value notation, and the standardization of weights and measures across trading networks.", zh: "将计数数量从实物筹码中抽象为位值记数法，并在贸易网络中建立统一的度量衡标准。" },
    body: [
      {
        en: "Before abstract number, Mesopotamian accounting ran on clay tokens: a cone for a small measure of grain, a sphere for a large one, a disc for a unit of labor. By 3000 BCE the tokens had been impressed into clay envelopes and then, crucially, the marks had been made without the tokens — the sign had separated from its physical referent. The sexagesimal place-value system that emerged over the following centuries was capable of handling fractions, square roots, and astronomical tables. The mathematical tablets from Nippur — Old Babylonian school exercises dating to ~1800 BCE — show students solving second-degree equations, computing compound interest, and modeling irrigation canal volumes.",
        zh: "在抽象数字出现之前，美索不达米亚的记账依靠黏土筹码运作：一个锥体代表小份量粮食，一个球体代表大份量，一个圆盘代表一个劳动单位。到公元前三千年，筹码已被压印进黏土封套，而后更关键的一步出现了：刻记在没有筹码的情况下被直接压印——符号从其物理所指中彻底分离。此后数百年间形成的六十进制位值记数法，能够处理分数、平方根与天文数表。尼普尔出土的数学泥板——约公元前一千八百年的古巴比伦学校练习——显示学生正在求解二次方程、计算复利，以及推算灌溉渠道的容积。"
      },
      {
        en: "Standardized weights and measures are the complementary infrastructure of number. Without them, trade degenerates into bilateral negotiation over units; with them, markets can price goods against a common reference and states can tax in standard units. The Indus Valley civilization, contemporaneous with early Mesopotamia, produced the most precisely standardized weights of the ancient world — a binary-decimal system running from 0.86 grams to 10.8 kilograms with deviations under two percent. This level of standardization implies not only a central authority but a distributed enforcement mechanism: inspectors, seals, and the legal weight of contract.",
        zh: "标准化度量衡是数字的配套基础设施。没有它，贸易便退化为就计量单位进行的双边谈判；有了它，市场可以按共同参照物为商品定价，国家可以按标准单位征税。与早期美索不达米亚同期的印度河流域文明，制造了古代世界最精确的标准化砝码——一套从零点八六克到十点八千克的二进制-十进制体系，误差不超过百分之二。这一标准化程度不仅意味着存在中央权威，还意味着存在一套分布式的执行机制：检察员、印章，以及契约的法律效力。"
      }
    ],
    consequence: { en: "Abstract number and standardized measure made large-scale impersonal markets possible — creating the infrastructure for taxation, long-distance trade, engineering calculation, and eventually mathematical science.", zh: "抽象数字与标准化度量衡使大规模非人格化市场成为可能——为征税、长途贸易、工程计算，以及最终的数学科学创造了基础设施。" },
    evidence: { en: "The Sumerian lexical lists from Nippur (~3000–2500 BCE) codify the metrological system in detail; Indus Valley weights from Mohenjo-daro and Harappa maintain a binary-decimal series with sub-two-percent deviation across hundreds of excavated examples.", zh: "尼普尔出土的苏美尔词汇表（约公元前三千至二千五百年）详细记载了度量衡体系；摩亨佐-达罗与哈拉帕出土的印度河流域砝码，在数百件出土实物中保持着误差不超过百分之二的二进制—十进制序列。" },
    aspects: ["economic", "combinatorial"]
  },
  {
    slug: "mechanical-advantage",
    index: 10,
    accent: "aspect-combinatorial",
    glyph: "⬡",
    name: { en: "Mechanical Advantage", zh: "机械之利" },
    when: { en: "~2,300 years ago", zh: "约两千三百年前" },
    yearsBP: 2300,
    place: { en: "The Greek world — Syracuse (Archimedes) and the Peripatetic school (the Mechanica attributed to Aristotle's circle)", zh: "希腊世界——叙拉古（阿基米德）与逍遥学派（伪亚里士多德《机械问题》）" },
    what: { en: "The formal theoretical account of how the lever, pulley, screw, wedge, and wheel-and-axle trade force for distance — the first mathematical theory of machines.", zh: "关于杠杆、滑轮、螺旋、楔形与轮轴如何以力换距的形式化理论阐述——第一个关于机械的数学理论。" },
    body: [
      {
        en: "Simple machines — the lever, pulley, inclined plane, wedge, screw, and wheel-and-axle — had been in use for millennia before anyone asked why they worked. The Mechanica, a text from the circle of Aristotle composed around 300 BCE, poses the question directly: why does a small force at the long arm of a balance move a great weight at the short arm? The answer it gives — that the longer arm moves through a greater arc — is not fully correct, but it is the first attempt to derive mechanical effect from geometric principle. It established the framework within which Archimedes, a generation later, could state the law of the lever with full mathematical precision.",
        zh: "杠杆、滑轮、斜面、楔形、螺旋与轮轴等简单机械，早在数千年前便已被广泛使用，但直到后来才有人追问其原理。约公元前三百年，亚里士多德学派的著作《机械问题》直接提出了这一问题：为何一个小力量施于平衡木的长臂端，便能撬动短臂端的巨大重物？它给出的答案——长臂划过更大的弧——并不完全准确，却是第一次尝试从几何原理推导出机械效果。这一框架奠定了基础，使阿基米德在一代人之后能够以完整的数学精度表述杠杆定律。"
      },
      {
        en: "Archimedes' contributions — the law of the lever, the principle of the screw, the block-and-tackle pulley system he reportedly used to launch a ship single-handed — represent something qualitatively new: a technology built deductively from mathematical principles rather than inductively from trial and error. His boast, 'Give me a place to stand and I will move the Earth,' is not engineering optimism; it is a statement about the scope of mechanical law. The tradition he established — quantitative mechanics, force diagrams, the formalization of machine capability — runs directly to Galileo, Newton, and the theoretical foundation of the Industrial Revolution's engine design.",
        zh: "阿基米德的贡献——杠杆定律、螺旋原理、据说使他独自一人就能下水一艘战船的滑轮组系统——代表着某种本质上的新事物：一种从数学原理演绎推导而来、而非从反复试验归纳得出的技术。他那句“给我一个支点，我将撬动地球”，并非工程师的乐观豪言，而是关于机械定律适用范围的命题。他所建立的传统——定量力学、受力分析图、机械能力的形式化——直接延伸至伽利略、牛顿，以及工业革命引擎设计的理论基础。"
      }
    ],
    consequence: { en: "The mathematical theory of simple machines established that mechanical capability could be derived from first principles — inaugurating the tradition of engineering design by calculation that underlies every machine ever since.", zh: "简单机械的数学理论确立了机械能力可以从第一原理推导而来——开创了基于计算的工程设计传统，此后一切机械均以此为基础。" },
    evidence: { en: "The Mechanica (pseudo-Aristotle, ~300 BCE) is the oldest surviving systematic text on mechanics; Archimedes' 'On the Equilibrium of Planes' (~250 BCE) gives the first rigorous proof of the lever law using the concept of center of gravity.", zh: "《机械问题》（伪亚里士多德，约公元前三百年）是现存最早的系统性力学文本；阿基米德的《论平面图形的平衡》（约公元前二百五十年）利用重心概念给出了杠杆定律的第一个严格证明。" },
    aspects: ["philosophical", "combinatorial"]
  }
];

export const thresholdBySlug = (slug: string) => thresholds.find((t) => t.slug === slug);
