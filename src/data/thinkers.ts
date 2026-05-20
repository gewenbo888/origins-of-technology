import type { Thinker } from "@/lib/types";

export const thinkers: Thinker[] = [
  {
    slug: "aristotle",
    name: "Aristotle",
    zhName: "亚里士多德",
    life: "384–322 BCE",
    role: { en: "Greek philosopher", zh: "古希腊哲学家" },
    aspect: "philosophical",
    work: { en: "Physics / Nicomachean Ethics (the four causes and technē)", zh: "《物理学》与《尼各马可伦理学》（四因论与技艺论）" },
    idea: { en: "Making (technē) is a kind of knowing that brings forth form latent in matter.", zh: "制作（技艺）是一种知识，它将潜伏于质料之中的形式引发出来。" },
    quote: { en: "Art (technē) completes what nature cannot bring to a finish, and partly imitates her.", zh: "技艺补全自然所不能完成之物，并在某种程度上模仿自然。" },
    body: [
      {
        en: "Aristotle's account of making rests on his doctrine of four causes — material, formal, efficient, and final — applied to the act of production. When a craftsman shapes bronze into a statue, the bronze is the material cause, the imagined figure the formal cause, the craftsman's action the efficient cause, and the intended purpose the final cause. None of these alone is sufficient; technology, for Aristotle, is the simultaneous presence of all four. This puts technē in a distinctive position: it is not blind nature, which lacks intention, nor pure contemplation, which lacks a product, but a purposive activity that mirrors natural generation while being irreducible to it.",
        zh: "亚里士多德对制作的理解，建立在他的四因论之上——质料因、形式因、动力因与目的因——并将这四因贯通于一切生产行为。工匠将青铜铸成雕像：青铜是质料因，心中预想的形象是形式因，工匠的施力是动力因，雕像所服务的目的是目的因。四者缺一不可。在亚里士多德看来，技艺既非盲目的自然——自然无意图——也非纯粹的沉思——沉思不生产物品——而是一种有目的的活动，既映照自然的生成过程，又不能还原为自然。"
      },
      {
        en: "Crucially, Aristotle distinguishes technē from both episteme (scientific knowledge) and empeiria (experience). Experience knows that a remedy works; technē knows why it works and can therefore teach and generalize. This epistemic dimension is what makes technology more than skilled habit: the carpenter who understands the principles of wood, joint, and load can innovate; the one who merely repeats gestures cannot. For Aristotle, the origin of any technology therefore lies in the moment an artisan grasps the universal principle behind a particular action — the moment making becomes knowledge.",
        zh: "亚里士多德严格区分技艺（technē）、科学知识（episteme）与经验（empeiria）。经验知道某种疗法有效，技艺知道它为何有效，并因此能够传授和推广。这一认识论维度使技术超越于熟练的习惯：理解木材纹理、榫卯结构与承重原理的木匠能够创新，而仅仅重复动作的匠人则不能。因此，在亚里士多德的视野中，任何技术的起源都在于那个时刻——工匠领悟了特定操作背后的普遍原理，制作由此成为一种知识。"
      }
    ]
  },
  {
    slug: "lucretius",
    name: "Lucretius",
    zhName: "卢克莱修",
    life: "c. 99–55 BCE",
    role: { en: "Roman Epicurean poet and philosopher", zh: "罗马伊壁鸠鲁派诗人与哲学家" },
    aspect: "material",
    work: { en: "De Rerum Natura (On the Nature of Things)", zh: "《物性论》（论万物的本性）" },
    idea: { en: "Technology arose by humans imitating nature's accidents — learning metallurgy, for instance, from watching forest fires melt ore out of hillsides.", zh: "技术源于人类对自然偶然事件的模仿——例如，人们看到林火将矿石从山腰熔出，由此习得了冶金术。" },
    quote: { en: "The hand, tongue, and mind together, by long practice and the experience of an active mind, gradually taught humanity to make progress.", zh: "双手、口舌与心智，凭借长期实践与活跃心灵的经验，逐渐引导人类走向进步。" },
    body: [
      {
        en: "Lucretius, writing in the first century BCE, offers the earliest sustained naturalistic account of technology's origin. In Book Five of De Rerum Natura, he describes a humanity with no divine teacher, no Prometheus bearing fire, no craftsman-god handing down the arts. Instead, early humans observed the world and imitated it. Fire was discovered not through reason but through lightning strikes and volcanic eruptions; the smelting of metals was noticed when forest fires swept across outcrops of ore-rich rock and left pools of copper or iron cooling in the ashes. Weaving was learned from watching spiders. Agriculture followed the observation that plants grow wherever seeds fall.",
        zh: "卢克莱修写于公元前一世纪，提供了迄今最早的、系统性的技术起源自然主义叙述。在《物性论》第五卷中，他描绘了一个没有神明导师、没有普罗米修斯带来火种、也没有工匠神授予技艺的人类世界。早期人类只是观察世界并加以模仿：火不是通过理性发现的，而是闪电与火山爆发带来的；金属冶炼的发现，是人们看到林火席卷富矿岩层后，在灰烬中发现了冷却的铜或铁；纺织术来自对蜘蛛结网的观察；农业则源于人们注意到种子落地之处总会生长植物。"
      },
      {
        en: "What makes Lucretius remarkable is not merely his materialism but his insistence on time and accident as the generative forces behind invention. He explicitly rejects teleology: nature does not aim at utility; utility is discovered after the fact. A long chain of contingent observations, each generating new possibilities, accounts for the whole technical repertoire of civilization. This view anticipates by two millennia the modern evolutionary and combinatorial accounts of technological change — the idea that innovations are selected from a space of possibilities encountered by accident, not designed from first principles. For Lucretius, the origin of technology is the same as the origin of the world: matter in motion, time, and the improbable convergence of observation and need.",
        zh: "卢克莱修的独特之处不仅在于他的唯物主义，更在于他坚持将时间与偶然性视为发明的生成动力。他明确拒绝目的论：自然并不追求功用，功用是事后发现的。一长串偶然观察，每一次都开启新的可能性，共同构成了文明全部技术遗产的来源。这一观点比现代关于技术变革的演化论与组合论早了整整两千年——即创新是从偶然遭遇的可能性空间中选择出来的，而非从第一原理出发设计而成的。对卢克莱修而言，技术的起源与世界的起源别无二致：物质的运动、时间，以及观察与需求之间那不可思议的偶然相遇。"
      }
    ]
  },
  {
    slug: "francis-bacon",
    name: "Francis Bacon",
    zhName: "弗朗西斯·培根",
    life: "1561–1626",
    role: { en: "English philosopher and statesman", zh: "英国哲学家与政治家" },
    aspect: "philosophical",
    work: { en: "Novum Organum / New Atlantis", zh: "《新工具》/《新大西洋岛》" },
    idea: { en: "Knowledge is power; the deliberate project of dominion over nature through organized invention is both possible and obligatory.", zh: "知识就是力量；通过有组织的发明对自然实施统治，这既是可能的，也是应当的。" },
    quote: { en: "Nature to be commanded must be obeyed.", zh: "欲支配自然，须先服从自然。" },
    body: [
      {
        en: "Francis Bacon stands at the pivot between Renaissance natural magic and the scientific revolution. His central argument, developed in the Novum Organum (1620), is that the scholastic tradition had accumulated an enormous weight of words and syllogisms while achieving almost nothing in the way of practical improvement to human life. He proposed a new method: systematic empirical induction, organized around repeated experiment, that would extract from nature 'axioms' capable of generating a cascade of further inventions. The printing press, gunpowder, and the magnetic compass — inventions he considered world-historical — had arrived by accident; Bacon's ambition was to make such discoveries regular and deliberate.",
        zh: "弗朗西斯·培根站在文艺复兴自然魔法与科学革命的转折点上。他在《新工具》（1620年）中的核心论点是：经院传统积累了大量文字与三段论，却几乎未能给人类生活带来任何实质改善。他提出了一种新方法：以反复实验为基础的系统经验归纳，从自然中提炼出能够引发一连串进一步发明的“公理”。印刷术、火药与磁罗盘——他视之为改变世界的发明——都是偶然降临的；培根的抱负，是使这类发现成为有规律、有意图的事业。"
      },
      {
        en: "In New Atlantis (1627), Bacon dramatized this ambition as Salomon's House, a research institution staffed by specialists — collectors of experiments, compilers of data, 'benefactors' who translate findings into practical devices. It is the earliest detailed vision of organized research and development: not a lone inventor but a collaborative institution systematically exploiting the relationship between science and technology. For Bacon, the origin of technology in his own era was to be not chance but method — the sovereign application of human reason to the interrogation of nature. His framework established the ideological foundation for the Industrial Revolution and for every national research program that followed.",
        zh: "在《新大西洋岛》（1627年）中，培根将这一抱负戏剧化为所罗门宫：一所由专家组成的研究机构，配备实验收集者、数据整理者以及将研究成果转化为实用设备的“造福者”。这是有史以来最早的有组织研究与开发的详细构想——不是孤独的发明家，而是一个系统性利用科学与技术之关系的协作机构。对培根而言，他那个时代技术的起源，应当是方法而非偶然——是人类理性对自然的主权审问。他的思想框架为工业革命以及此后所有国家研究计划奠定了意识形态基础。"
      }
    ]
  },
  {
    slug: "ernst-kapp",
    name: "Ernst Kapp",
    zhName: "恩斯特·卡普",
    life: "1808–1896",
    role: { en: "German philosopher of technology", zh: "德国技术哲学家" },
    aspect: "biological",
    work: { en: "Grundlinien einer Philosophie der Technik (Elements of a Philosophy of Technology, 1877)", zh: "《技术哲学纲要》（1877年）" },
    idea: { en: "Tools are 'organ projections' — externalizations of the human body; the hammer extends the fist, the lens extends the eye.", zh: "工具是“器官投影”——人体的外化；锤是拳头的延伸，透镜是眼睛的延伸。" },
    quote: { en: "In the tool, the human being becomes aware, step by step, of what he is capable of.", zh: "在工具中，人类逐步意识到自己的能力所在。" },
    body: [
      {
        en: "Ernst Kapp's 1877 book coined the term 'philosophy of technology' and advanced the first systematic biological theory of invention. His organ-projection thesis holds that every tool or machine is, at its origin, an unconscious extrapolation of a bodily organ. The bent finger suggests the hook; the cupped palm suggests the bowl; the arm and its joints suggest the crane. The railway, Kapp argued, mirrors the system of veins and arteries; the telegraph mirrors the nervous system. This is not mere metaphor: Kapp means that the inventor, working intuitively rather than deductively, reaches into the body's architecture and casts it outward in durable material form.",
        zh: "恩斯特·卡普1877年的著作创造了“技术哲学”这一术语，并提出了第一个系统性的发明生物学理论。他的“器官投影”论认为：每一件工具或机器，在其起源处，都是某个身体器官的无意识外推。弯曲的手指提示了钩子，拱起的手掌提示了碗，手臂及其关节提示了起重机。卡普主张，铁路是静脉与动脉系统的镜像；电报是神经系统的镜像。这不只是比喻：卡普的意思是，发明者凭借直觉而非演绎，深入身体的结构，将其铸成耐久的物质形态，投射到外部世界。"
      },
      {
        en: "Kapp's importance extends beyond his specific thesis. He posed the question that would preoccupy later philosophers — Leroi-Gourhan, Stiegler, McLuhan — in its starkest form: what is the relationship between the human organism and the technical objects it produces? His answer, that tools are the body made external and durable, implies that the history of technology is simultaneously a history of self-knowledge. Civilization, on this view, is the accumulated set of unconscious self-portraits that humanity has made of itself in iron, glass, and wire. The origin of any particular technology, for Kapp, is always a bodily prototype — an organ that the hand or mind recognized before the workshop could articulate it.",
        zh: "卡普的重要性超越了他具体的论题。他以最直白的方式提出了一个问题，这个问题此后萦绕着勒鲁瓦-古朗、斯蒂格勒与麦克卢汉：人类有机体与其所制造的技术物之间，究竟是何种关系？他的回答是：工具是身体的外化与持久化，这意味着技术史同时也是一部自我认识史。在这一视野下，文明是人类以铁、玻璃与导线无意识地绘制的一系列自画像的总和。对卡普而言，任何特定技术的起源，永远是一个身体原型——一个手与心灵早于工坊便已辨认出的器官。"
      }
    ]
  },
  {
    slug: "karl-marx",
    name: "Karl Marx",
    zhName: "卡尔·马克思",
    life: "1818–1883",
    role: { en: "German philosopher and political economist", zh: "德国哲学家与政治经济学家" },
    aspect: "economic",
    work: { en: "Capital (Das Kapital)", zh: "《资本论》" },
    idea: { en: "Tools and social relations shape each other; the origin of any technology is never purely technical but always embedded in the relations of production that enable and constrain it.", zh: "工具与社会关系相互塑造；任何技术的起源从来都不是纯粹技术性的，而是始终嵌入于使其成为可能、同时也加以制约的生产关系之中。" },
    quote: { en: "The hand-mill gives you society with the feudal lord; the steam-mill, society with the industrial capitalist.", zh: "手推磨产生的是封建主的社会，蒸汽磨产生的是工业资本家的社会。" },
    body: [
      {
        en: "Marx's treatment of technology in Capital, particularly in the long chapter on machinery and large-scale industry, resists any reading of technical change as a neutral, self-propelling process. For Marx, the machine is not simply a tool; it is a crystallized form of social labor — dead labor that confronts the living worker as a power external to and over them. The origin of a technology, in this framework, cannot be separated from the question of who owns it, who benefits from its deployment, and what social configuration its adoption presupposes. The spinning jenny did not arise from an abstract problem in fiber mechanics; it arose from the structural pressure of capital to displace expensive skilled labor.",
        zh: "马克思在《资本论》中对技术的论述，尤其是关于机器与大工业的那一长章，拒绝将技术变革解读为一个中性的、自我推进的过程。对马克思而言，机器不仅仅是工具，它是凝固的社会劳动——以异己力量面对活生生的工人的死劳动。在这一框架中，一项技术的起源，不可能与以下问题分离：谁拥有它、谁从其应用中获益、它的推广预设了何种社会配置。珍妮纺纱机的出现，并非源于纤维力学中的抽象问题，而是源于资本取代高价熟练劳动力的结构性压力。"
      },
      {
        en: "This does not mean Marx denies the power of technology; on the contrary, he treats the development of the productive forces as the motor of history. But the means of production are always also relations of production. A loom is not merely a mechanism for weaving; it is a node in a system of ownership, contract, and coercion. Marx's lasting contribution to the question of technology's origins is the insistence that technical and social change are mutually constitutive: each new force of production reorganizes the social relations around it, and each new social configuration calls forth and shapes new forces of production. Technology does not come from engineering alone; it comes from the entire structure of political economy in which engineering is embedded.",
        zh: "这并不意味着马克思否认技术的力量；恰恰相反，他将生产力的发展视为历史的动力。但生产力始终也是生产关系。织布机不仅仅是一台织布机器，它是所有权、契约与强制关系体系中的一个节点。马克思对技术起源问题的持久贡献，在于坚持技术变革与社会变革是相互构成的：每一种新的生产力重新组织其周围的社会关系，而每一种新的社会配置又召唤并塑造新的生产力。技术不只源于工程学，它源于工程学所嵌入的整个政治经济结构。"
      }
    ]
  },
  {
    slug: "v-gordon-childe",
    name: "V. Gordon Childe",
    zhName: "戈登·柴尔德",
    life: "1892–1957",
    role: { en: "Australian-British archaeologist and prehistorian", zh: "澳大利亚裔英国考古学家与史前史学家" },
    aspect: "economic",
    work: { en: "Man Makes Himself (1936)", zh: "《人类创造了自身》（1936年）" },
    idea: { en: "The Neolithic and Urban Revolutions show that surplus production and city life compound invention; technology does not arise in isolation but in the dense social and economic networks that cities make possible.", zh: "新石器革命与城市革命表明，剩余生产与城市生活能够加速发明的积累；技术不是孤立产生的，而是在城市所造就的密集社会与经济网络中涌现的。" },
    quote: { en: "The social and economic structure of a community shapes — in a very real sense creates — its technology.", zh: "一个共同体的社会与经济结构，从非常真实的意义上塑造——乃至创造了——它的技术。" },
    body: [
      {
        en: "V. Gordon Childe gave the modern world two of its most durable conceptual tools: 'Neolithic Revolution' and 'Urban Revolution'. The first, centered on the domestication of plants and animals beginning around 10,000 BCE in the Near East, marked the transition from foraging to farming — and with it, the creation of a storable, distributable surplus. Childe argued that surplus was not merely an economic category; it was the precondition for all specialized labor. Without it, no potter, no smith, no scribe could be released from the daily task of feeding themselves. Every craft, every technology beyond the immediate, was made possible by the social act of feeding those who did not farm.",
        zh: "戈登·柴尔德赠予现代世界两个最经久耐用的概念工具：“新石器革命”与“城市革命”。前者以公元前约一万年近东地区植物与动物的驯化为核心，标志着从采集狩猎到农耕的转变——以及由此产生的可储存、可分配的剩余产品。柴尔德认为，剩余产品不仅仅是一个经济范畴，它是所有专业劳动的前提条件。没有剩余，就没有陶工、铁匠或书吏能够从日常的自我觅食中解脱出来。每一门手艺，每一种超越眼前需求的技术，都是由供养那些不事农耕之人的社会行为所成就的。"
      },
      {
        en: "The Urban Revolution, which Childe dated to approximately 3500–3000 BCE in Mesopotamia and Egypt, compounded this effect. The city concentrated specialists, standardized units of measurement, created writing for accounting, and organized long-distance trade that brought together raw materials otherwise separated by geography. Bronze metallurgy required tin from Anatolia and copper from Cyprus; only an urban trade network could routinely assemble both. Childe's model implies that the pace and direction of technical change are not functions of individual genius but of social density and economic integration — a fundamentally collectivist account of invention that contrasts sharply with the heroic-inventor mythology that industrial capitalism later preferred.",
        zh: "柴尔德将城市革命的时间定在约公元前3500至3000年的美索不达米亚与埃及，这一革命进一步加速了上述效应。城市汇聚了专业人才，统一了度量衡，为会计记录创造了文字，并组织了长途贸易，将原本被地理分隔的原材料聚拢一处。青铜冶金需要来自安纳托利亚的锡和来自塞浦路斯的铜；只有城市贸易网络才能例行地将两者集于一处。柴尔德的模型意味着：技术变革的速度与方向，不是个人天才的函数，而是社会密度与经济整合程度的函数——这是一种关于发明的根本性集体主义叙事，与工业资本主义后来所偏爱的孤独发明家神话形成了鲜明对比。"
      }
    ]
  },
  {
    slug: "lewis-mumford",
    name: "Lewis Mumford",
    zhName: "刘易斯·芒福德",
    life: "1895–1990",
    role: { en: "American historian and philosopher of technology", zh: "美国技术史学家与哲学家" },
    aspect: "philosophical",
    work: { en: "Technics and Civilization (1934) / The Myth of the Machine (1967–70)", zh: "《技术与文明》（1934年）/《机器神话》（1967–70年）" },
    idea: { en: "The first 'megamachine' was an organization of human beings, not metal; and a life-centered polytechnics has always existed alongside — and been suppressed by — power-centered monotechnics.", zh: "第一台“巨机器”是人的组织，而非金属；以生命为中心的“多元技术”始终与以权力为中心的“单一技术”并存，并不断被后者压制。" },
    quote: { en: "The clock, not the steam engine, is the key machine of the modern industrial age.", zh: "时钟，而非蒸汽机，才是现代工业时代的关键机器。" },
    body: [
      {
        en: "Lewis Mumford spent six decades arguing that the standard history of technology — the story of tools and engines, of coal and steam and electricity — was radically incomplete. In Technics and Civilization, he proposed that the clock, invented by Benedictine monks to regulate prayer, was the true origin of the modern technical regime because it imposed an abstract, uniform, measurable time on human life, making the synchronization of labor possible. The machine presupposes a temporal discipline; that discipline precedes and enables the machine. Mumford's chronological typology — eotechnic (wood and water), paleotechnic (coal and iron), neotechnic (electricity and alloying) — situated each era of invention within a full cultural matrix of energy sources, materials, and social forms.",
        zh: "刘易斯·芒福德用六十年时间论证：标准的技术史——工具与机器、煤炭与蒸汽与电力的故事——是根本不完整的。在《技术与文明》中，他提出，本笃会修道士为规范祈祷时刻而发明的时钟，才是现代技术秩序的真正起源，因为它将一种抽象的、均一的、可测量的时间强加于人类生活，使劳动的协调成为可能。机器以时间纪律为前提；而这种纪律先于机器、并使机器成为可能。芒福德的技术史分期——始技术时代（木材与水力）、古技术时代（煤炭与铁）、新技术时代（电力与合金）——将每一个发明时代置于能源来源、材料与社会形式的完整文化矩阵之中。"
      },
      {
        en: "In The Myth of the Machine, Mumford radicalized this argument. He identified the first true 'megamachine' not in the Industrial Revolution but in the pyramid-building state of dynastic Egypt: thousands of human bodies coordinated by command, script, and hierarchy to perform tasks no individual or small group could accomplish. The idea of the organized technical system — centralized, power-amplifying, self-legitimating — is ancient; the steam engine merely gave it a new material substrate. Against this tradition he counterposed what he called 'polytechnics': the full range of craft, art, agriculture, and social technology that serves the needs of living communities rather than the accumulation of power. For Mumford, the question of technology's origins is inseparable from the question of whose ends it serves.",
        zh: "在《机器神话》中，芒福德将这一论点推向了极致。他将第一台真正的“巨机器”认定为埃及王朝时代建造金字塔的国家体制：数千具人体在命令、文字与等级制度的协调下，完成任何个人或小群体都无法独立承担的任务。有组织的技术系统这一观念——中央集权的、扩大权力的、自我合法化的——是古老的；蒸汽机不过是给它赋予了一种新的物质载体。与这一传统相对，他提出了所谓“多元技术”：服务于生活共同体需求而非权力积累的，包括手工艺、艺术、农业与社会技术在内的全部技术谱系。对芒福德而言，技术起源之问，与“技术服务于谁的目的”之问，是不可分离的。"
      }
    ]
  },
  {
    slug: "jose-ortega-y-gasset",
    name: "José Ortega y Gasset",
    zhName: "奥尔特加·伊·加塞特",
    life: "1883–1955",
    role: { en: "Spanish philosopher", zh: "西班牙哲学家" },
    aspect: "philosophical",
    work: { en: "Meditación de la técnica (Meditation on Technique, 1939)", zh: "《技术的沉思》（1939年）" },
    idea: { en: "Technology is how the human being — a creature with no fixed nature — invents itself and the life it imagines living.", zh: "技术是人类——一种没有固定本性的存在——发明自身与自己所想象之生活的方式。" },
    quote: { en: "Man does not have a nature; what he has is a history. Or, to put it another way: what nature is to things, history is to man.", zh: "人没有本性；人所拥有的是历史。换言之：自然对于物是什么，历史对于人便是什么。" },
    body: [
      {
        en: "Ortega y Gasset's Meditation on Technique, delivered as lectures in Buenos Aires in 1939, opens with an observation that cuts against both classical and Enlightenment accounts: the human being is the only animal for whom existence is a problem. A bear does not deliberate over what a bear should be; it simply is one. The human, by contrast, has needs — not just biological necessities but a program, a conception of a good life — that exceed what nature has given. Technology, for Ortega, is not a response to scarcity but the act of constructing a 'supernature': a second environment built over the natural one in accordance with an imagined form of human existence. The origin of technology is therefore the origin of the human project itself.",
        zh: "奥尔特加在1939年布宜诺斯艾利斯的讲座中开篇便提出一个颠覆古典与启蒙叙事的观察：人类是唯一把自身存在视为问题的动物。熊不会思索熊应当成为什么；它就是熊。人类却不同，人有需求——不仅是生物性的需要，还有一套方案，一种对美好生活的构想——这些需求超越了自然所赋予的。对奥尔特加而言，技术不是对匮乏的回应，而是建造一种“超自然”的行为：一个依照人类对自身存在之想象，叠加于自然之上的第二环境。因此，技术的起源即是人类计划本身的起源。"
      },
      {
        en: "Ortega distinguishes three phases of technical development: the chance techniques of pre-human and primitive humanity (fire, the cutting edge); the craft techniques of traditional societies in which the artisan and the technique are inseparable, the craftsman being defined by the skill he possesses; and the modern techniques of the engineer, in which method is abstracted from any particular object and can generate any device on demand. In the third phase, technology appears unlimited — and this, for Ortega, produces a characteristic modern crisis: humans are so occupied with the means of living that they lose the sense of what living is for. The origin of technology lies in the human impulse to exceed the given; its contemporary danger is that this excess becomes self-referential, serving only more technical production.",
        zh: "奥尔特加区分了技术发展的三个阶段：前人类与原始人类的偶然技术（火、刃刃）；传统社会中工匠与技术不可分离的手工技术——工匠由其所拥有的技艺所定义；以及现代的工程师技术，在这一阶段，方法从任何特定对象中抽象出来，能够按需生产任何装置。在第三阶段，技术似乎无所不能——对奥尔特加而言，这产生了一种典型的现代危机：人类如此专注于生活的手段，以至于失去了对生活目的的感知。技术的起源在于人类超越既有之物的冲动；而它在当代的危险，则是这种超越变得自我指涉，只服务于更多的技术生产。"
      }
    ]
  },
  {
    slug: "martin-heidegger",
    name: "Martin Heidegger",
    zhName: "马丁·海德格尔",
    life: "1889–1976",
    role: { en: "German phenomenological philosopher", zh: "德国现象学哲学家" },
    aspect: "philosophical",
    work: { en: "The Question Concerning Technology (Die Frage nach der Technik, 1954)", zh: "《技术的追问》（1954年）" },
    idea: { en: "Modern technology is a distinctive mode of revealing the world — 'Gestell' (enframing) — that reduces everything, including nature and the human, to 'standing-reserve' available for exploitation.", zh: "现代技术是一种独特的世界揭示方式——“座架”（Gestell）——它将一切，包括自然与人类，都化简为可供调用的“持存物”。" },
    quote: { en: "The essence of technology is by no means anything technological.", zh: "技术的本质绝非任何技术性的东西。" },
    body: [
      {
        en: "Heidegger's 1954 lecture insists from the outset that to understand technology one must not look at machines or techniques but at the mode of revealing — the way of disclosing beings — that modern technology enacts. Ancient technē was also a mode of revealing: the Greek craftsman brought forth what was latent in marble or wood, letting the form emerge as if in collaboration with the material. Modern technology, by contrast, does not let things reveal themselves; it challenges nature, orders it to deliver energy on command, stores it, redistributes it. The Rhine, canalized to power a hydroelectric plant, is no longer a river in the old sense; it becomes a water-power supplier. Everything is ordered to stand by as resource.",
        zh: "海德格尔1954年的讲演从一开始便坚持：要理解技术，不能看机器或技术手段，而必须看现代技术所施行的“揭示”方式——存在者被揭示的方式。古代的技艺同样是一种揭示：希腊工匠将大理石或木材中潜伏的东西引发出来，仿佛与材料协作，让形式自行涌现。现代技术则不然——它不让事物自行显现，而是挑战自然，命令自然按需交付能量，将其储存、重新分配。莱茵河被运河化以驱动水力发电厂，就不再是旧意义上的河流；它成了一个供水动力装置。一切都被命令待命，作为资源存在。"
      },
      {
        en: "Heidegger calls this total ordering 'Gestell' — enframing — and argues that it is the destiny of Being in the modern age, not a human decision that could simply be reversed. The danger is not that machines will harm us but that enframing will become so complete that no other mode of revealing remains possible, that the saving power latent in all revealing will be foreclosed. He finds a counter-possibility in art and in the older sense of technē — poiēsis, the bringing-forth — which retains the capacity to let beings appear. For Heidegger, the origin of technology in the deepest sense is a particular event in the history of Being itself: the moment the West began to understand nature as a calculable stock of forces, and the human as the subject empowered to exploit them.",
        zh: "海德格尔将这种全面的订制命名为“座架”（Gestell），并主张它是现代时代存在的命运，而非可以简单逆转的人类决定。危险不在于机器会伤害我们，而在于座架将变得如此彻底，以至于其他任何揭示方式都不再可能，潜藏于一切揭示之中的拯救力量将被关闭。他在艺术与古老的技艺意义——制作（poiēsis），引发出来——中发现了一种反向的可能性，那里保留了让存在者显现的能力。对海德格尔而言，技术在最深刻意义上的起源，是存在本身历史中的一个特殊事件：西方开始将自然理解为可计算的力量储备，将人类理解为有权利用它们的主体，的那个时刻。"
      }
    ]
  },
  {
    slug: "marshall-mcluhan",
    name: "Marshall McLuhan",
    zhName: "马歇尔·麦克卢汉",
    life: "1911–1980",
    role: { en: "Canadian media theorist", zh: "加拿大媒介理论家" },
    aspect: "cognitive",
    work: { en: "Understanding Media: The Extensions of Man (1964)", zh: "《理解媒介：人的延伸》（1964年）" },
    idea: { en: "Every technology and medium is an extension of a human faculty that, once adopted, reshapes the sensorium, the psyche, and the social order — independent of the content it carries.", zh: "每一种技术与媒介，都是人类某种官能的延伸，一旦被采纳，便重塑感官结构、心理与社会秩序——无论它所承载的内容是什么。" },
    quote: { en: "The medium is the message.", zh: "媒介即信息。" },
    body: [
      {
        en: "McLuhan's central claim — 'the medium is the message' — is a theory of technology's origin as much as a theory of communication. By 'medium' he means any extension of a human faculty: the wheel extends the foot, clothing extends the skin, the electric circuit extends the central nervous system. The 'message' of each technology is not what it carries but what it does to the ratio of the senses and to social organization. The alphabet, by reducing speech to phonetic symbols, created a visual, linear, sequential mode of thought that made individualism, nationalism, and scientific abstraction possible. The electric medium, which operates at the speed of light and is non-sequential, reverses that tendency — hence his famous paradox of the 'global village', simultaneous and tribal.",
        zh: "麦克卢汉的核心主张——“媒介即信息”——与其说是一种传播理论，不如说是一种关于技术起源的理论。他所说的“媒介”，是指人类某种官能的任何延伸：轮子延伸了脚，衣物延伸了皮肤，电路延伸了中枢神经系统。每种技术的“信息”不是它所承载的内容，而是它对感官比例与社会组织所做的事。字母表通过将语言还原为语音符号，创造了一种视觉的、线性的、序列性的思维方式，使个人主义、民族主义与科学抽象成为可能。电力媒介以光速运行，非序列性，逆转了这一倾向——由此产生了他著名的悖论：“地球村”——同时性的与部落性的。"
      },
      {
        en: "For McLuhan, technologies have a trajectory independent of the intentions of their inventors, because they operate at the level of the nervous system before any conscious processing occurs. The origin of a technology's effects, in his framework, is the human body — specifically the particular faculty being extended — and the reorganization it imposes on all other faculties when it is amplified. He identified four laws that govern any technology or medium, which he called the 'tetrad': what does it enhance? what does it render obsolete? what does it retrieve from the past? and what does it reverse into when pushed to its limit? These four questions constitute a kind of morphology of technical artifacts that locates the origin of each technology in the sensory and cognitive economy it disturbs.",
        zh: "对麦克卢汉而言，技术有着独立于发明者意图之外的自身轨迹，因为它在任何有意识的处理发生之前，便已在神经系统层面发挥作用。在他的框架中，一种技术之效应的起源，是人类身体——具体说是被延伸的那种官能——以及当这种官能被放大时，它强加于所有其他官能之上的重组。他归纳出支配任何技术或媒介的四条法则，称之为“四联体”：它强化了什么？它使什么过时？它从过去检索了什么？被推至极限时它会逆转为什么？这四个问题构成了一种技术人工物的形态学，将每种技术的起源定位于它所扰动的感官与认知经济之中。"
      }
    ]
  },
  {
    slug: "andre-leroi-gourhan",
    name: "André Leroi-Gourhan",
    zhName: "安德烈·勒鲁瓦-古朗",
    life: "1911–1986",
    role: { en: "French paleoanthropologist and archaeologist", zh: "法国古人类学家与考古学家" },
    aspect: "biological",
    work: { en: "Gesture and Speech (Le Geste et la Parole, 1964–65)", zh: "《手势与言语》（1964–65年）" },
    idea: { en: "Upright posture freed the hand and the face simultaneously; tool, brain, and language co-evolved in a single process Leroi-Gourhan called 'exteriorization' of memory and gesture.", zh: "直立姿势同时解放了手与面部；工具、大脑与语言在一个勒鲁瓦-古朗称之为记忆与手势“外化”的单一过程中协同进化。" },
    quote: { en: "The hand and the face are liberated together, and it is together that they shape humanity.", zh: "手与面孔是同时获得解放的，也是共同塑造了人类。" },
    body: [
      {
        en: "André Leroi-Gourhan brought the rigor of paleoanthropology and the breadth of comparative ethnology to the question of technology's origins, producing in Gesture and Speech the most empirically grounded account of the link between human anatomy, tool-use, and language. His starting point is the decisive biological event of bipedalism: when the genus Homo moved to upright walking, the anterior limbs were freed from locomotion and the skull balanced atop the spine in a new configuration that permitted brain expansion and the elaboration of the facial organs — tongue, lips, and the fine musculature of the mouth. The hand and the face were freed simultaneously, and Leroi-Gourhan insists that this simultaneity is not coincidence: tool and symbol co-originated.",
        zh: "安德烈·勒鲁瓦-古朗以古人类学的严谨与比较民族学的广博，探究技术起源问题，在《手势与言语》中提供了迄今最具经验基础的关于人类解剖学、工具使用与语言之间联系的论述。他的出发点是双足直立行走这一决定性的生物学事件：当人属生物转向直立行走，前肢从运动功能中解放出来，颅骨以全新的方式平衡于脊柱之上，使大脑扩展与面部器官——舌、唇以及口腔精细肌肉组织——的精细化成为可能。手与面孔同时获得解放，勒鲁瓦-古朗坚持认为这种同时性绝非偶然：工具与符号共同起源。"
      },
      {
        en: "Leroi-Gourhan developed the concept of 'exteriorization' to describe the long process by which the human being progressively transfers cognitive and physical capacities outward into technical objects. The hand externalizes gesture into the tool; language externalizes memory into speech; writing externalizes speech into graphic marks; and the computer, he foresaw, would externalize the very process of cortical association. Each stage of this exteriorization is simultaneously biological, technical, and social: the tool changes the body's relationship to the world and opens new neurological possibilities that feed back into further technical development. For Leroi-Gourhan, the origin of technology is therefore inseparable from the origin of the human species itself — they are, strictly, the same event viewed from two angles.",
        zh: "勒鲁瓦-古朗发展了“外化”这一概念，描述人类将认知与身体能力逐步转移至技术对象之中的漫长过程。手将手势外化为工具，语言将记忆外化为言语，书写将言语外化为图形符号，而他预见到，计算机将外化皮质联想的过程本身。这种外化的每个阶段，同时是生物性的、技术性的，也是社会性的：工具改变了身体与世界的关系，并开启了新的神经可能性，这些可能性反过来推动了进一步的技术发展。对勒鲁瓦-古朗而言，技术的起源与人类物种本身的起源是不可分离的——严格说来，它们是同一事件从两个角度所呈现的面貌。"
      }
    ]
  },
  {
    slug: "bernard-stiegler",
    name: "Bernard Stiegler",
    zhName: "贝尔纳·斯蒂格勒",
    life: "1952–2020",
    role: { en: "French philosopher of technology", zh: "法国技术哲学家" },
    aspect: "cognitive",
    work: { en: "Technics and Time, Vol. 1: The Fault of Epimetheus (1994)", zh: "《技术与时间》第一卷：《厄庇墨透斯的过失》（1994年）" },
    idea: { en: "Through 'epiphylogenesis', humans evolve by inheriting knowledge stored in technical objects outside the body; the human and the technical co-originate and are constitutively inseparable.", zh: "通过“表后生成”，人类通过继承存储于体外技术对象中的知识而进化；人类与技术共同起源，在构成意义上不可分离。" },
    quote: { en: "The human invents itself in inventing the tool — or rather, the human is invented by the tool.", zh: "人类在发明工具的过程中发明了自身——或者更确切地说，人类是被工具发明的。" },
    body: [
      {
        en: "Bernard Stiegler begins Technics and Time with a rereading of the Greek myth of Prometheus and Epimetheus. Epimetheus, tasked with distributing qualities to the animals, gave all the gifts away before reaching the human, leaving humanity without natural endowment — without claws, fur, or instinct adequate to survival. Prometheus stole fire and technics to compensate for this 'default of origin'. Stiegler treats this myth not as allegory but as philosophical truth: the human being is the animal that constitutively lacks a fixed nature and must supplement itself with technical objects. Technology does not arise from a prior human essence; human essence arises through the technical supplement. The relationship is one of originary co-constitution, not tool-use by a pre-existing subject.",
        zh: "贝尔纳·斯蒂格勒在《技术与时间》的开篇，重新解读了普罗米修斯与厄庇墨透斯的希腊神话。厄庇墨透斯受命向动物分配禀赋，将一切礼物分发殆尽，轮到人类时已空空如也——人类既无爪牙，也无皮毛，本能上不足以维持生存。普罗米修斯盗取了火与技艺以弥补这一“起源的缺失”。斯蒂格勒将这个神话不视为寓言，而视为哲学真理：人类是那种在构成上缺乏固定本性、必须以技术对象来补充自身的动物。技术不是从一个先在的人类本质中产生的；人类本质是通过技术补充而涌现的。这是一种原初的共同构成关系，而非一个先存主体对工具的使用。"
      },
      {
        en: "Stiegler's key technical concept is 'epiphylogenesis': the inheritance of acquired characteristics through technical objects, a kind of memory that is neither genetic nor individual but stored in the artifact — the flint, the book, the database. Each generation inherits not only biological traits but the accumulated technical memory of previous generations in crystallized, transmissible form. This transforms the evolutionary framework entirely: the human lineage evolves not through genetic mutation alone but through the growing archive of exteriorized memory. Stiegler, following Leroi-Gourhan's lead, argues that this means the technical object is not a tool in the service of a human who precedes it; the human emerges together with the technical object, and both are transformed by every new artifact that enters the archive. The origin of technology is thus the origin of memory, of time-consciousness, and of what Stiegler calls the 'who' — the human self.",
        zh: "斯蒂格勒的核心技术概念是“表后生成”：通过技术对象继承获得性特征——一种既非基因性也非个体性的记忆，而是存储于人工物中的记忆：燧石、书籍、数据库。每一代人不仅继承生物性特征，还以结晶化、可传递的形式继承前代积累的技术记忆。这从根本上改变了进化论框架：人类谱系的进化，不仅仅通过基因突变，而是通过不断增长的外化记忆档案库。斯蒂格勒追随勒鲁瓦-古朗，主张技术对象不是服务于先它而存在之人类的工具；人类与技术对象共同涌现，二者都被进入档案库的每一件新人工物所改变。技术的起源，因此也是记忆的起源，是时间意识的起源，也是斯蒂格勒所称的“谁”——人类自我——的起源。"
      }
    ]
  },
  {
    slug: "w-brian-arthur",
    name: "W. Brian Arthur",
    zhName: "W·布莱恩·阿瑟",
    life: "1945–",
    role: { en: "American economist and complexity theorist", zh: "美国经济学家与复杂性理论家" },
    aspect: "combinatorial",
    work: { en: "The Nature of Technology: What It Is and How It Evolves (2009)", zh: "《技术的本质：技术是什么，它是如何进化的》（2009年）" },
    idea: { en: "All technologies are combinations of earlier technologies plus newly captured natural phenomena; the space of possible technologies expands as existing technologies combine, just as an ecosystem expands as new species become possible.", zh: "所有技术都是早期技术与新捕获的自然现象的组合；可能技术的空间随着现有技术的组合而扩展，正如生态系统随着新物种的涌现而扩展一样。" },
    quote: { en: "Technology creates itself out of itself.", zh: "技术以自身为原料创造自身。" },
    body: [
      {
        en: "W. Brian Arthur's The Nature of Technology is a systematic attempt to answer the question that most economists and engineers take for granted: where do new technologies actually come from? His answer is combinatorial. Every technology, from the simplest stone blade to the jet engine, is a combination of simpler component technologies, each of which is itself a combination of still simpler ones, until at the base one reaches phenomena — physical and chemical effects that can be harnessed: the combustion of hydrocarbons, the piezoelectric properties of quartz, the quantum tunneling of electrons through thin barriers. A technology is, at its core, a captured phenomenon plus the assemblage of other technologies needed to make that capture reliable and useful.",
        zh: "W·布莱恩·阿瑟的《技术的本质》是一次系统性的尝试，回答大多数经济学家与工程师视为理所当然的问题：新技术究竟从何而来？他的回答是：组合。每一种技术，从最简单的石刃到喷气发动机，都是更简单组成技术的组合，而每种组成技术本身又是更简单技术的组合，直至抵达基础——可以被驾驭的物理与化学现象：碳氢化合物的燃烧、石英的压电性质、电子穿越薄势垒的量子隧穿效应。一种技术的核心，是一种被捕获的现象，加上使该捕获变得可靠和有用所需的其他技术的组合。"
      },
      {
        en: "The combinatorial model implies that the evolution of technology is autocatalytic: each new technology becomes a component available for further combinations, expanding what Arthur, borrowing from Stuart Kauffman, calls the 'adjacent possible' — the set of technologies that can be assembled from currently existing building blocks. This means technological evolution is not linear but exponential in its potential, and it accelerates as the combinatorial library grows. It also means that the origin of any given technology is not a single inventor's insight but the prior existence of a set of enabling technologies and a newly discovered or newly accessible phenomenon. Arthur's framework dissolves the romantic mythology of invention and replaces it with an ecology: technologies arise the way species do — not from nothing but from the recombination and extension of what already exists.",
        zh: "组合论模型意味着，技术的进化是自催化的：每一种新技术成为可供进一步组合的可用组件，扩展了阿瑟借用斯图尔特·考夫曼所称的“邻近可能”——可以从现有积木中组装出来的技术集合。这意味着技术进化在潜力上不是线性的而是指数性的，并且随着组合库的增长而加速。这也意味着任何特定技术的起源，不是单一发明者的洞见，而是一组使能技术的先在存在，加上一种新发现或新可及的现象。阿瑟的框架消解了关于发明的浪漫神话，以一种生态学取而代之：技术的涌现方式与物种相同——不是从无到有，而是通过对已有之物的重组与延伸。"
      }
    ]
  },
  {
    slug: "kevin-kelly",
    name: "Kevin Kelly",
    zhName: "凯文·凯利",
    life: "1952–",
    role: { en: "American technology writer and editor", zh: "美国技术作家与编辑" },
    aspect: "cosmic",
    work: { en: "What Technology Wants (2010)", zh: "《技术想要什么》（2010年）" },
    idea: { en: "The 'technium' — the self-reinforcing system of all technology — is a continuation of biological evolution with its own tendencies and trajectory, independent of any individual human intention.", zh: "“技术元素”——所有技术构成的自我强化系统——是生物进化的延续，有其自身的趋向与轨迹，独立于任何个体人类的意图之外。" },
    quote: { en: "Technology is anything useful invented by a mind.", zh: "技术是心灵所发明的一切有用之物。" },
    body: [
      {
        en: "Kevin Kelly's What Technology Wants is built on a single audacious premise: that the vast interlinked system of tools, machines, processes, and organizations that humanity has produced — what Kelly calls the 'technium' — behaves more like a living organism or an ecosystem than a collection of inert artifacts. The technium has tendencies: toward complexity, diversity, specialization, ubiquity, and sentience. These tendencies are not imposed by human designers; they emerge from the system itself and can be observed across the entire history of technical change. Just as evolution tends toward increasing diversity and complexity of life forms regardless of the intentions of individual organisms, the technium trends toward increasing the diversity and complexity of technical forms regardless of the intentions of individual inventors.",
        zh: "凯文·凯利的《技术想要什么》建立在一个大胆的前提之上：人类所产生的工具、机器、流程与组织的庞大互联系统——凯利称之为“技术元素”——其行为更像是一种活的有机体或生态系统，而非一堆惰性人工物的集合。技术元素有其趋向：走向复杂性、多样性、专业化、无处不在，以及感知能力。这些趋向不是由人类设计者强加的，而是从系统本身涌现出来的，并且可以在技术变革的整个历史中被观察到。正如进化无论单个有机体的意图如何，都趋向于增加生命形式的多样性与复杂性，技术元素无论单个发明者的意图如何，都趋向于增加技术形式的多样性与复杂性。"
      },
      {
        en: "Kelly places the technium within a cosmic evolutionary narrative that runs from the Big Bang through chemistry, biology, mind, and culture. Each stage increases the density of information processing and the range of possible states in the universe. Technology, on this account, is not a human invention in any deep sense; it is what the universe does at this stage of its evolution, using humans as its current vehicle. Individual technologies that appear 'inevitable' — the telephone, the airplane — are so because they correspond to persistent combinatorial possibilities in the technium that will be discovered by whoever reaches the relevant level of knowledge, in whatever culture, in whatever century. Kelly's framework is the most expansive attempt to locate the origin of technology not in human history but in cosmic history, treating invention as a phase transition in the self-organization of matter.",
        zh: "凯利将技术元素置于一个宇宙进化叙事之中，这一叙事从大爆炸延伸至化学、生物、心智与文化。每个阶段都增加了宇宙中信息处理的密度与可能状态的范围。在此视野下，技术在任何深刻意义上都不是人类的发明；它是宇宙在其进化当前阶段所做的事，以人类为当前载体。那些看似“不可避免”的个别技术——电话、飞机——之所以如此，是因为它们对应于技术元素中持久的组合可能性，无论在何种文化、何个世纪，只要有人达到相应的知识水平，就必然会被发现。凯利的框架是迄今最宏大的尝试，将技术的起源不定位于人类历史，而定位于宇宙历史之中，将发明视为物质自组织的一种相变。"
      }
    ]
  },
  {
    slug: "stuart-kauffman",
    name: "Stuart Kauffman",
    zhName: "斯图尔特·考夫曼",
    life: "1939–",
    role: { en: "American theoretical biologist and complexity scientist", zh: "美国理论生物学家与复杂性科学家" },
    aspect: "cosmic",
    work: { en: "At Home in the Universe (1995) / Investigations (2000)", zh: "《宇宙为家》（1995年）/《探究》（2000年）" },
    idea: { en: "The 'adjacent possible' — the set of next reachable states from any given configuration — expands as entities combine; each innovation opens a new set of possible innovations, so the space of what can be built grows as we build.", zh: "“邻近可能”——从任何给定配置出发可及的下一步状态的集合——随着实体的组合而扩展；每一项创新开启一组新的可能创新，因此可构建的空间随着我们的构建而增长。" },
    quote: { en: "The universe is not ergodic. We cannot pre-state the adjacent possible.", zh: "宇宙不是各态历经的。我们无法预先陈述邻近可能。" },
    body: [
      {
        en: "Stuart Kauffman is a theoretical biologist who has spent his career studying the self-organization of complex systems, from gene regulatory networks to the origin of life. His concept of the 'adjacent possible', developed in At Home in the Universe and Investigations, originally described the space of molecular configurations accessible from the current chemical state of the biosphere. But Kauffman explicitly extends the concept to technology and culture: at any historical moment, the set of technologies that can be built is constrained by what already exists. You cannot build a transistor before you have semiconductor physics; you cannot have semiconductor physics before you have quantum mechanics; you cannot have quantum mechanics without the prior development of spectroscopy, classical mechanics, and mathematics. The technologically adjacent possible expands outward from the existing frontier of technical knowledge.",
        zh: "斯图尔特·考夫曼是一位理论生物学家，他的职业生涯致力于研究复杂系统的自组织，从基因调控网络到生命起源。他在《宇宙为家》和《探究》中发展的“邻近可能”概念，最初描述的是从生物圈当前化学状态可及的分子构型空间。但考夫曼明确将这一概念延伸至技术与文化：在任何历史时刻，可以构建的技术集合受制于已经存在的事物。在拥有半导体物理学之前无法制造晶体管；在拥有量子力学之前无法有半导体物理学；没有先前光谱学、经典力学与数学的发展，就无法有量子力学。技术上的邻近可能，从现有技术知识的前沿向外扩展。"
      },
      {
        en: "Kauffman's deeper argument is about the non-ergodicity of the universe — the radical unpredictability of what the adjacent possible will contain at any future moment. You cannot, even in principle, pre-state all the ways that existing technologies will combine and what phenomena will become accessible as a result. This is not merely a practical limitation on forecasting; it is a structural feature of complex evolving systems. The space of possible technologies is not fixed and pre-given, waiting to be explored; it is created as it is explored. This insight has a precise parallel in biology: the fitness landscape is not given prior to the organisms evolving on it but is partly constituted by their evolution. For Kauffman, the origin of technology is therefore the same as the origin of biological evolution: the spontaneous expansion of possibility space through the combinatorial exploration of what already exists.",
        zh: "考夫曼更深层的论点关乎宇宙的非各态历经性——邻近可能在任何未来时刻将包含什么内容，这是根本上不可预测的。即便在原则上，你也无法预先陈述现有技术将以何种方式组合，以及结果将使哪些现象变得可及。这不仅仅是预测的实际局限，而是复杂进化系统的结构性特征。可能技术的空间并非固定预先给定、等待被探索；它是在被探索的过程中被创造出来的。这一洞见在生物学中有精确的对应：适应度景观并非先于在其上进化的有机体而给定，而是部分地由有机体的进化所构成。对考夫曼而言，技术的起源与生物进化的起源是同一回事：通过对已有之物的组合探索，可能性空间自发地扩展。"
      }
    ]
  }
];

export const thinkerBySlug = (slug: string) => thinkers.find((t) => t.slug === slug);
