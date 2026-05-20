import type { Aspect } from "@/lib/types";

// The eight simultaneous origins of technology, ordered as an argument:
// the thing → the maker → the mind → the story → the meaning → the mechanism → the engine → the cosmos.
export const aspects: Aspect[] = [
  {
    slug: "material",
    index: 1,
    accent: "ember",
    glyph: "I",
    name: { en: "The Material Aspect", zh: "物质的维度" },
    short: { en: "Matter", zh: "物质" },
    era: { en: "3.3 million years ago — present", zh: "330万年前 — 至今" },
    question: {
      en: "What was the first technology, and what did the earth have to give for it?",
      zh: "第一件技术究竟是什么？大地又交出了什么，才使它成为可能？",
    },
    thesis: {
      en: "Before idea or institution, technology is a thing done to matter — a stone struck until it holds an edge, a fire kept until it changes food and night itself. The deepest origin of technology is the moment a hominin discovered that the world could be remade, not merely used.",
      zh: "在观念与制度之前，技术首先是对物质所做的事——一块被反复敲击直到锋利的石头，一团被持续看守、足以改变食物乃至黑夜本身的火。技术最深的起源，是某个古人类发现：世界不仅可被使用，更可被重塑的那一刻。",
    },
    sections: [
      {
        heading: { en: "The struck edge", zh: "被敲出的锋刃" },
        body: {
          en: "At Lomekwi 3 in Kenya, stone tools lie in sediment 3.3 million years old — older than our genus Homo. Someone, not yet quite human, swung one rock against another and read the conchoidal fracture: the way good stone breaks in predictable, glassy curves. That reading is the first act of engineering. The edge it produced cut hide and tendon that no hominin tooth could, and rewrote what a body could eat.",
          zh: "在肯尼亚的洛梅奎3号遗址，石器埋藏于330万年前的沉积层中——比我们所属的「人属」还要古老。某个尚未完全成为人的存在，挥起一块石头砸向另一块，并读懂了贝壳状断裂——优质石料会沿可预测的、玻璃般的弧线碎裂。这种「读懂」，正是工程的第一次行动。它砸出的锋刃能切开任何古人类牙齿都无法对付的兽皮与筋腱，从而改写了一具身体所能进食的范围。",
        },
      },
      {
        heading: { en: "Fire, the technology that ate the dark", zh: "火，吞噬黑暗的技术" },
        body: {
          en: "Roughly a million years ago, in places like Wonderwerk Cave, hearths appear — proof that fire was not merely encountered but kept. Cooking pre-digests food outside the body, so a smaller gut can feed a larger brain; Richard Wrangham argues this trade made us human. Fire also annexed the night, extended the cave, hardened the spear-point. No single invention has reorganized matter, biology, and time so completely.",
          zh: "约一百万年前，在旺德沃克洞穴这样的地点，灶台出现了——这证明火不只是被偶遇，而是被看守。烹饪把消化的一部分搬到体外，于是更小的肠胃就能供养更大的大脑；理查德·兰厄姆认为，正是这笔交易造就了人类。火还吞并了黑夜，延展了洞穴，淬硬了矛尖。没有任何单一发明，曾如此彻底地重组物质、生物与时间。",
        },
      },
    ],
    pull: {
      en: "Technology begins not with an invention but with a reading — of how stone breaks, of how fire keeps.",
      zh: "技术并非始于发明，而是始于一次「读懂」——读懂石头如何碎裂，读懂火如何被留住。",
    },
    takeaways: [
      { en: "The oldest stone tools predate the human genus by half a million years.", zh: "最古老的石器比人属的出现还早约五十万年。" },
      { en: "Knapping stone is applied physics: predicting fracture before it happens.", zh: "打制石器是一门应用物理学：在断裂发生之前就预测它。" },
      { en: "Controlled fire externalized digestion and let the brain grow.", zh: "对火的掌控把消化外置，让大脑得以增长。" },
    ],
    figures: ["lucretius", "lewis-mumford", "w-brian-arthur"],
    thresholds: ["struck-stone", "fired-earth", "metallurgy"],
  },
  {
    slug: "biological",
    index: 2,
    accent: "sage",
    glyph: "II",
    name: { en: "The Biological Aspect", zh: "生物的维度" },
    short: { en: "Life", zh: "生命" },
    era: { en: "deep evolutionary time", zh: "漫长的演化时间" },
    question: {
      en: "Did we make tools, or did tools make us?",
      zh: "是我们制造了工具，还是工具塑造了我们？",
    },
    thesis: {
      en: "Tool use is older and wider than humanity — chimpanzees fish for termites, crows bend wire, otters keep anvil-stones. In our own line, hand, brain, and tool evolved together in a feedback loop, so that the human is less the inventor of technology than its product.",
      zh: "工具的使用比人类更古老、也更广泛——黑猩猩用树枝钓白蚁，乌鸦能把铁丝弯成钩，水獭随身携带砸壳的石砧。在我们这一支系里，手、脑与工具在一个反馈回路中共同演化，以至于人类与其说是技术的发明者，不如说是技术的产物。",
    },
    sections: [
      {
        heading: { en: "The extended body", zh: "被延展的身体" },
        body: {
          en: "Ernst Kapp called tools 'organ projections': the hammer projects the fist, the lens the eye. André Leroi-Gourhan went further — as the hominin hand took over grasping and striking, the jaw was freed, the face flattened, and the cortex that had steered teeth and claws was freed to steer symbols. Walking upright freed the hands; freed hands selected for the brain that used them.",
          zh: "恩斯特·卡普把工具称作「器官投射」：锤子是拳头的投射，透镜是眼睛的投射。安德烈·勒鲁瓦-古朗走得更远——当古人类的手接管了抓握与敲击，颌骨便被解放，面部变得扁平，原先用于操纵牙齿与利爪的皮层，也被腾出来去操纵符号。直立行走解放了双手；被解放的双手，又为使用它们的大脑提供了选择压力。",
        },
      },
      {
        heading: { en: "Technology before humans", zh: "先于人类的技术" },
        body: {
          en: "A New Caledonian crow that crafts a hooked twig, a chimpanzee that selects and trims a termite-probe, a wasp that tamps its burrow with a pebble — each shows that toolmaking is a strategy life reaches for again and again. Technology is not a human invention sitting outside nature; it is one of evolution's recurring moves, which our lineage simply pushed to an extreme.",
          zh: "一只能做出带钩树枝的新喀里多尼亚乌鸦，一只会挑选并修整白蚁探针的黑猩猩，一只用小石子夯实洞穴的胡蜂——每一个都表明，制造工具是生命反复触及的一种策略。技术并非置身于自然之外的人类发明；它是演化一再使用的招数之一，只是我们这一支把它推向了极端。",
        },
      },
    ],
    pull: {
      en: "We did not step out of nature to build tools. Building tools is one of the oldest things nature does.",
      zh: "我们并非走出自然才开始造物。造物，本就是自然最古老的行为之一。",
    },
    takeaways: [
      { en: "Tool use appears across crows, primates, otters, octopuses — it is convergent, not unique.", zh: "工具使用见于乌鸦、灵长类、水獭、章鱼——它是趋同演化，而非人类独有。" },
      { en: "Hand, jaw, and brain co-evolved; the tool was a partner in our anatomy.", zh: "手、颌与脑共同演化；工具是塑造我们解剖结构的伙伴。" },
      { en: "Kapp's 'organ projection': every tool externalizes some part of the body.", zh: "卡普的「器官投射」：每件工具都把身体的某一部分外置。" },
    ],
    figures: ["andre-leroi-gourhan", "ernst-kapp", "kevin-kelly"],
    thresholds: ["struck-stone", "control-of-fire"],
  },
  {
    slug: "cognitive",
    index: 3,
    accent: "flint",
    glyph: "III",
    name: { en: "The Cognitive Aspect", zh: "认知的维度" },
    short: { en: "Mind", zh: "心智" },
    era: { en: "~300,000 years ago — present", zh: "约30万年前 — 至今" },
    question: {
      en: "What had to happen in the mind before a thing could be made on purpose?",
      zh: "在一件器物能被「有意」制造出来之前，心智里必须先发生什么？",
    },
    thesis: {
      en: "A made tool is a frozen intention: it requires holding a future shape in mind while acting on present matter. Technology is the externalization of memory and imagination — and once knowledge could live in objects and symbols outside the skull, it could outlast the body that held it.",
      zh: "一件被制造出来的工具，是被冻结的意图：它要求一个人一边作用于当下的物质，一边在心中保有一个尚未到来的形状。技术是记忆与想象的外化——而一旦知识能够寄居于颅骨之外的器物与符号之中，它便能比承载它的身体活得更久。",
    },
    sections: [
      {
        heading: { en: "Exteriorized memory", zh: "被外置的记忆" },
        body: {
          en: "Bernard Stiegler called this 'epiphylogenesis': evolution that proceeds not through genes but through artifacts. A hand-axe is a memory of how to make a hand-axe, readable by the next generation. With 100,000-year-old ochre crayons at Blombos Cave and notched bones that may count or track, the mind began to store itself outside itself — the precondition for every library, code-base, and model since.",
          zh: "贝尔纳·斯蒂格勒称之为「后种系生成」（epiphylogenesis）：一种不经由基因、而经由人工物推进的演化。一把手斧，本身就是「如何制作手斧」的记忆，可被下一代读取。当布隆伯斯洞穴出现十万年前的赭石「蜡笔」，当刻痕骨片或许在计数、在记录，心智便开始把自己储存在自己之外——这是此后一切图书馆、代码库与模型的前提。",
        },
      },
      {
        heading: { en: "The symbol and the recipe", zh: "符号与配方" },
        body: {
          en: "Composite tools — a stone point bound to a wooden shaft with resin — demand a recipe: a sequence of steps whose payoff comes only at the end. This is the same cognitive machinery as grammar and as planning. McLuhan saw every medium as an 'extension of man'; the first medium was the tool itself, and the first message was: this can be remembered, taught, and improved.",
          zh: "复合工具——用树脂把石尖绑缚到木柄上——需要一套「配方」：一连串步骤，其回报只在最后才显现。这与语法、与谋划，是同一套认知机器。麦克卢汉把每一种媒介都视为「人的延伸」；而最早的媒介就是工具本身，最早的讯息则是：这东西可以被记住、被传授、被改进。",
        },
      },
    ],
    pull: {
      en: "To make a tool is to remember the future — to hold a shape that does not yet exist and impose it on what does.",
      zh: "造物，是去记住未来——把一个尚不存在的形状握在心里，再把它强加于现存之物。",
    },
    takeaways: [
      { en: "A tool stores the knowledge of its own making, teachable across generations.", zh: "工具储存着制造自身的知识，可跨代传授。" },
      { en: "Composite tools require recipe-like planning — the same faculty as grammar.", zh: "复合工具需要类似配方的规划——与语法同源的能力。" },
      { en: "Stiegler: human evolution runs through artifacts, not only genes.", zh: "斯蒂格勒：人类演化经由人工物推进，而不只经由基因。" },
    ],
    figures: ["andre-leroi-gourhan", "bernard-stiegler", "marshall-mcluhan"],
    thresholds: ["symbolic-toolkit", "writing"],
  },
  {
    slug: "mythic",
    index: 4,
    accent: "oxide",
    glyph: "IV",
    name: { en: "The Mythic Aspect", zh: "神话的维度" },
    short: { en: "Myth", zh: "神话" },
    era: { en: "the oldest stories we tell", zh: "我们讲述的最古老的故事" },
    question: {
      en: "Why does almost every culture say technology was stolen, or given, by the gods?",
      zh: "为什么几乎每一种文化都说，技术是从神那里偷来的，或是神所赐予的？",
    },
    thesis: {
      en: "Before there was a theory of technology there was a myth of it, and the myths agree on something strange: technical power is dangerous, transgressive, not quite ours by right. Fire is stolen by Prometheus; the smith-god Hephaestus is lamed; the inventor Daedalus loses his son. Myth is humanity's first attempt to feel the weight of what it had made.",
      zh: "在关于技术的理论出现之前，先有关于技术的神话；而这些神话在一件怪事上出奇地一致：技术的力量是危险的、僭越的，仿佛并非理所当然属于我们。火是普罗米修斯偷来的；铁匠之神赫淮斯托斯是跛足的；发明家代达罗斯失去了他的儿子。神话，是人类第一次试图去掂量自己所造之物的分量。",
    },
    sections: [
      {
        heading: { en: "Stolen fire", zh: "被盗的火" },
        body: {
          en: "Prometheus steals fire from Olympus and is chained to a rock, an eagle eating his liver each day. In Chinese myth, Suiren (燧人氏) drills wood to make fire and is honored as a culture-hero; Youchao (有巢氏) teaches building, Shennong (神农) farming. The same plot recurs worldwide: a gift that lifts humanity also marks a debt, a theft, a fall. The story encodes a real intuition — that to make is also to overreach.",
          zh: "普罗米修斯从奥林匹斯盗走火种，被锁在岩石上，每天任由神鹰啄食他的肝脏。在中国神话里，燧人氏钻木取火，被尊为文化英雄；有巢氏教人筑屋，神农教人耕作。同一种情节在世界各地一再上演：一份提升了人类的馈赠，同时也标记着一笔债、一桩盗窃、一次堕落。这故事编码着一种真实的直觉——制造，同时也是僭越。",
        },
      },
      {
        heading: { en: "Babel and the wax wings", zh: "巴别塔与蜡翼" },
        body: {
          en: "The Tower of Babel imagines technical ambition punished by confusion of tongues; Icarus, flying on Daedalus's wax wings, falls when he forgets the limits of his materials. These are not anti-technology tales so much as early risk assessments in narrative form — the first recorded awareness that capability and wisdom do not arrive together, a theme that has only sharpened in the age of the machine.",
          zh: "巴别塔的故事，想象着技术的雄心被语言的混乱所惩罚；伊卡洛斯凭着代达罗斯的蜡翼飞翔，却在忘记材料极限的那一刻坠落。这些与其说是反技术的传说，不如说是以叙事形式写就的早期风险评估——它们是人类最早一次记录下这样的觉悟：能力与智慧并不会一同到来。这一主题在机器的时代里，只变得愈发尖锐。",
        },
      },
    ],
    pull: {
      en: "Every myth of invention is also a warning. The ancients felt the danger of technique before they could name it.",
      zh: "每一则关于发明的神话，同时也是一则警告。古人在还无法命名技术的危险之前，就已经感到了它。",
    },
    takeaways: [
      { en: "Fire-theft myths recur across Greece, China, the Americas, Polynesia.", zh: "「盗火」神话反复出现于希腊、中国、美洲与波利尼西亚。" },
      { en: "Smith-gods are often maimed or outcast — power paired with cost.", zh: "铁匠之神常是残缺或被放逐的——力量总与代价相随。" },
      { en: "Myth was the first risk assessment of technology, written as story.", zh: "神话是技术最早的风险评估，以故事的形式写成。" },
    ],
    figures: ["lewis-mumford", "jose-ortega-y-gasset"],
    thresholds: ["control-of-fire", "metallurgy"],
  },
  {
    slug: "philosophical",
    index: 5,
    accent: "aspect-philosophical",
    glyph: "V",
    name: { en: "The Philosophical Aspect", zh: "哲学的维度" },
    short: { en: "Meaning", zh: "意义" },
    era: { en: "Aristotle — the present", zh: "亚里士多德 — 至今" },
    question: {
      en: "What kind of thing is technology — a tool we wield, or a way the world shows up to us?",
      zh: "技术究竟是何种存在——是我们手中挥动的工具，还是世界向我们显现的一种方式？",
    },
    thesis: {
      en: "The Greeks called it technē: a knowing-how, a bringing-forth, sibling to art. Twenty-three centuries later Heidegger warned that modern technology is no longer a neutral means but a way of seeing — one that reveals the world as 'standing-reserve,' raw stock awaiting use. To ask where technology comes from is also to ask what it does to the asker.",
      zh: "希腊人称之为「technē」：一种「知道如何做」，一种「带出」，是艺术的姊妹。二十三个世纪之后，海德格尔警告说，现代技术不再是一种中性的手段，而是一种观看方式——它把世界揭示为「持存物」（standing-reserve），一批等待被使用的原料库存。追问技术从何而来，也就是在追问：它对追问者本身做了什么。",
    },
    sections: [
      {
        heading: { en: "Technē: the fourth cause", zh: "技艺：第四因" },
        body: {
          en: "In Aristotle's analysis, a finished thing has four causes — material, formal, efficient, final. Technē is the knowledge that unites them: the craftsman holds the form in mind and brings the silver chalice out of silver. For the Greeks, making was a species of knowing, and the maker a kind of midwife to forms latent in nature. Technology, in this oldest reading, is not opposed to truth; it is one of truth's doorways.",
          zh: "在亚里士多德的分析里，一件完成之物有四种因——质料因、形式因、动力因、目的因。技艺（technē）正是把它们统合起来的知识：工匠在心中持有形式，把银杯从白银中带出。对希腊人而言，制造是「知」的一种，制造者则如同助产士，把潜伏于自然中的形式接生出来。在这最古老的解读里，技术并不与真理对立；它是真理的门径之一。",
        },
      },
      {
        heading: { en: "Enframing, and the megamachine", zh: "座架，与巨机器" },
        body: {
          en: "Heidegger's word for the modern technological mood is Gestell, 'enframing' — the silent demand that everything become available, calculable, on-call. Lewis Mumford located the danger earlier and more concretely: the first 'megamachine' was not made of metal but of people — the regimented labor that raised the pyramids. Both warn that technology's deepest origin may be a particular will: the will to order, extract, and command.",
          zh: "海德格尔用以描述现代技术情绪的词是「座架」（Gestell）——一种无声的索求，要求一切都变得可调用、可计算、随叫随到。刘易斯·芒福德则把危险定位得更早、更具体：第一台「巨机器」并非由金属构成，而是由人构成——是修建金字塔的那种被编制起来的劳动。两人都警告：技术最深的起源，也许是一种特定的意志——支配、榨取与命令的意志。",
        },
      },
    ],
    pull: {
      en: "Technē was a way of bringing truth forth. Enframing is a way of putting the world on call. The origin question is which one we are living in.",
      zh: "技艺曾是带出真理的方式。座架则是把世界随时待命的方式。起源之问，正是我们究竟活在哪一种之中。",
    },
    takeaways: [
      { en: "For the Greeks, making (technē) was a kind of knowing, kin to art.", zh: "对希腊人而言，制造（technē）是「知」的一种，与艺术同源。" },
      { en: "Heidegger: modern technology reveals nature as 'standing-reserve.'", zh: "海德格尔：现代技术把自然揭示为「持存物」。" },
      { en: "Mumford: the first machine was an organization of human beings.", zh: "芒福德：第一台机器是一种对人的组织。" },
    ],
    figures: ["aristotle", "francis-bacon", "martin-heidegger", "jose-ortega-y-gasset", "lewis-mumford"],
    thresholds: ["mechanical-advantage"],
  },
  {
    slug: "combinatorial",
    index: 6,
    accent: "aspect-combinatorial",
    glyph: "VI",
    name: { en: "The Combinatorial Aspect", zh: "组合的维度" },
    short: { en: "Recombination", zh: "组合" },
    era: { en: "how technology grows from itself", zh: "技术如何从自身生长" },
    question: {
      en: "Where do new technologies come from, if not from older ones?",
      zh: "如果不是来自更古老的技术，新技术又能从何而来？",
    },
    thesis: {
      en: "W. Brian Arthur's answer is radical in its simplicity: every technology is built from technologies that already exist, and new ones appear by combination. Technology evolves like an ecosystem, each device a captured natural phenomenon wired to others — so its origin is less a spark of genius than a vast, branching genealogy.",
      zh: "W·布莱恩·阿瑟的回答因其简单而显得激进：每一项技术都由已经存在的技术构成，新技术则通过组合而涌现。技术像一个生态系统一样演化，每件装置都是被「捕获」的某种自然现象，再与其他装置接驳——因此它的起源，与其说是天才的灵光一闪，不如说是一部庞大而不断分叉的谱系。",
    },
    sections: [
      {
        heading: { en: "Captured phenomena", zh: "被捕获的现象" },
        body: {
          en: "A jet engine harnesses combustion and Newton's third law; a transistor harnesses the quantum behavior of doped silicon. Arthur argues that to invent is to find a phenomenon and put it to work, then to combine that working with others. Lucretius glimpsed this two thousand years earlier: he imagined humans learning metallurgy from forest fires that melted ore, copying nature's accidents on purpose.",
          zh: "喷气发动机驾驭了燃烧与牛顿第三定律；晶体管驾驭了掺杂硅的量子行为。阿瑟主张，发明就是找到一种现象，让它去工作，再把这份「工作」与其他现象组合起来。卢克莱修在两千年前就瞥见了这一点：他想象人类是从熔化了矿石的森林大火中学会了冶金——有意地去模仿自然的意外。",
        },
      },
      {
        heading: { en: "The adjacent possible", zh: "相邻可能" },
        body: {
          en: "Stuart Kauffman's 'adjacent possible' names why technology accelerates: each new combination opens a fresh set of next combinations, so the space of the buildable expands as we build. The wheel needs the axle needs the road; writing needs the surface needs the count. Kevin Kelly gathers this into the 'technium' — the whole evolving system of tools, which he argues now has tendencies and wants of its own.",
          zh: "斯图尔特·考夫曼的「相邻可能」（adjacent possible）道出了技术为何加速：每一种新组合都打开一组全新的「下一步组合」，于是可建造之物的空间，随着我们的建造而不断膨胀。轮子需要轴，轴需要路；文字需要书写面，书写面需要计数。凯文·凯利把这一切收拢为「技术体」（technium）——整个不断演化的工具系统，他认为它如今已有了自己的倾向与「欲求」。",
        },
      },
    ],
    pull: {
      en: "No technology is born from nothing. Each is a marriage of older technologies and a newly captured slice of nature.",
      zh: "没有任何技术无中生有。每一项，都是更古老技术之间的联姻，加上一片新近被捕获的自然。",
    },
    takeaways: [
      { en: "Arthur: all technologies are combinations of prior technologies.", zh: "阿瑟：所有技术都是既有技术的组合。" },
      { en: "To invent is to harness a phenomenon, then recombine it.", zh: "发明，是先驾驭一种现象，再将其重新组合。" },
      { en: "The 'adjacent possible' explains why innovation compounds and accelerates.", zh: "「相邻可能」解释了创新为何会复利式地加速。" },
    ],
    figures: ["w-brian-arthur", "kevin-kelly", "stuart-kauffman", "lucretius"],
    thresholds: ["the-wheel", "mechanical-advantage"],
  },
  {
    slug: "economic",
    index: 7,
    accent: "clay",
    glyph: "VII",
    name: { en: "The Economic Aspect", zh: "经济的维度" },
    short: { en: "Surplus", zh: "剩余" },
    era: { en: "the Neolithic — the present", zh: "新石器时代 — 至今" },
    question: {
      en: "What conditions let a clever trick become a permanent technology?",
      zh: "是什么样的条件，让一个巧妙的窍门得以沉淀为一项长存的技术？",
    },
    thesis: {
      en: "A tool invented and forgotten is not yet technology; it becomes technology when a society can afford to keep, teach, and improve it. Surplus, specialization, and exchange are the soil in which inventions take root — which is why the Neolithic settling-down, not any single device, is the true origin of cumulative technology.",
      zh: "一个被发明又被遗忘的窍门，还算不上技术；只有当一个社会有余力去保有、传授并改进它时，它才成为技术。剩余、分工与交换，是发明得以扎根的土壤——正因如此，真正意义上「累积性技术」的起源，并非某一件单独的器物，而是新石器时代的「定居下来」。",
    },
    sections: [
      {
        heading: { en: "Man makes himself", zh: "人类创造自身" },
        body: {
          en: "The archaeologist V. Gordon Childe named the 'Neolithic Revolution' and the 'Urban Revolution': farming produced storable surplus, surplus freed some hands from food, freed hands became potters, smiths, scribes, priests. Specialization is a technology for making technologies — and the city is the machine that concentrates enough minds and materials for invention to compound.",
          zh: "考古学家V·戈登·柴尔德提出了「新石器革命」与「城市革命」：农耕带来了可储存的剩余，剩余把一部分人的双手从觅食中解放出来，被解放的双手成了陶工、铁匠、书吏与祭司。分工，本身就是一项「用来制造技术的技术」——而城市，则是那台机器：它把足够多的头脑与材料聚集到一处，使发明得以复利。",
        },
      },
      {
        heading: { en: "Why writing was born in a warehouse", zh: "为何文字诞生于仓库" },
        body: {
          en: "The earliest writing, Mesopotamian cuneiform, did not begin as poetry but as accounting — tallies of grain, sheep, and beer owed to the temple. Number and the written sign were born from the bookkeeping of surplus. Marx put the general case sharply: a society's tools and its social relations shape each other, so technology's origins are never purely technical. They are also about who stores the grain, and who counts it.",
          zh: "已知最早的文字——美索不达米亚的楔形文字——并非始于诗歌，而是始于记账：欠神庙的谷物、绵羊与啤酒的清点。数字与书写符号，都诞生于对剩余的簿记之中。马克思把这一普遍道理说得很尖锐：一个社会的工具与它的社会关系互相塑造，因此技术的起源从来不是纯粹技术性的。它同样关乎：是谁储存了谷物，又是谁在清点它。",
        },
      },
    ],
    pull: {
      en: "Invention is cheap; keeping is dear. Technology accumulates only where a society can pay to remember.",
      zh: "发明是廉价的，保有才是昂贵的。唯有当一个社会付得起「记住」的代价，技术才会累积。",
    },
    takeaways: [
      { en: "Storable surplus from farming freed specialists who could refine tools.", zh: "农耕带来的可储存剩余，解放出能够精进工具的专门人才。" },
      { en: "Childe: the city is the engine that compounds invention.", zh: "柴尔德：城市是让发明复利增长的引擎。" },
      { en: "Writing began as accounting for grain, not as literature.", zh: "文字最初是为谷物记账，而非用于文学。" },
    ],
    figures: ["karl-marx", "v-gordon-childe", "francis-bacon"],
    thresholds: ["domestication", "measure-and-number", "writing"],
  },
  {
    slug: "cosmic",
    index: 8,
    accent: "aspect-cosmic",
    glyph: "VIII",
    name: { en: "The Cosmic Aspect", zh: "宇宙的维度" },
    short: { en: "Energy", zh: "能量" },
    era: { en: "13.8 billion years", zh: "138亿年" },
    question: {
      en: "Is technology a human accident, or the universe's latest way of building complexity?",
      zh: "技术是人类的偶然，还是宇宙建造复杂性的最新方式？",
    },
    thesis: {
      en: "Step far enough back and technology looks less like an interruption of nature than its continuation. The cosmos has spent fourteen billion years assembling ever denser, faster flows of energy — stars, life, brains, and now machines. Technology may be the next rung on a single ladder of complexity, and its origin the same as the universe's: the relentless dissipation of energy gradients.",
      zh: "退到足够远处看，技术与其说是对自然的打断，不如说是它的延续。宇宙已经花了一百四十亿年，组装起越来越稠密、越来越快速的能量之流——恒星、生命、大脑，以及如今的机器。技术或许只是同一架复杂性阶梯上的下一级，而它的起源，与宇宙的起源相同：对能量梯度无休止的耗散。",
    },
    sections: [
      {
        heading: { en: "Energy rate density", zh: "能量流率密度" },
        body: {
          en: "Eric Chaisson measures complexity by 'energy rate density' — the flow of energy through a gram of a system each second. By this yardstick a star is simple, a plant denser, a human brain denser still, and a microchip or a jet engine denser than anything biology ever made. Seen this way, technology is not against nature; it is nature's complexity-building tendency, running at a new and ferocious rate.",
          zh: "埃里克·蔡森用「能量流率密度」来度量复杂性——即每秒钟流经系统中每一克物质的能量。以这把尺子衡量，恒星是简单的，植物更稠密，人脑更甚，而一块微芯片或一台喷气发动机，则比生物界造出的任何东西都更稠密。如此看来，技术并不与自然为敌；它正是自然那建造复杂性的倾向，以一种全新而凶猛的速率在运行。",
        },
      },
      {
        heading: { en: "Evolution by other means", zh: "以另一种方式延续的演化" },
        body: {
          en: "Kevin Kelly argues the technium extends the very trajectory that biological evolution began — toward more diversity, more complexity, more sentience. Stuart Kauffman sees both life and technology as the universe ceaselessly exploring its adjacent possible. Whether or not technology 'wants' anything, the deep view dissolves the line we drew between the natural and the made: the spear and the supernova are events in one long story.",
          zh: "凯文·凯利主张，技术体延续的，正是生物演化所开启的那条轨迹——走向更多的多样性、更高的复杂性、更深的感知。斯图尔特·考夫曼则把生命与技术都看作宇宙对其「相邻可能」永不停歇的探索。无论技术是否真的「想要」什么，这一深远的视角，都消融了我们在「自然之物」与「人造之物」之间划下的那道界线：长矛与超新星，是同一个漫长故事里的两个事件。",
        },
      },
    ],
    pull: {
      en: "From the first star to the first chip, one process runs through: the universe building structure against the dark.",
      zh: "从第一颗恒星到第一块芯片，有一个过程贯穿始终：宇宙逆着黑暗，建造结构。",
    },
    takeaways: [
      { en: "By energy rate density, an engine is more 'complex' than a star or a cell.", zh: "以能量流率密度衡量，一台引擎比一颗恒星或一个细胞更「复杂」。" },
      { en: "Technology may continue the same complexity-building arc as evolution.", zh: "技术或许延续着与演化相同的「建造复杂性」的弧线。" },
      { en: "The deep view erases the line between the natural and the made.", zh: "这一深远视角抹去了「自然」与「人造」之间的界线。" },
    ],
    figures: ["kevin-kelly", "stuart-kauffman"],
    thresholds: ["control-of-fire"],
  },
];

export const aspectBySlug = (slug: string) => aspects.find((a) => a.slug === slug);
