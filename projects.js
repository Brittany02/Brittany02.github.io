// Project content, lifted verbatim from the design file (Brittany Portfolio.dc.html).
// Text is data: edit here, not in index.html.

const CHAPTERS_EN = [
  ["01", "Project Overview", "PROJECT OVERVIEW"],
  ["02", "Problem Statement", "PROBLEM STATEMENT"],
  ["03", "User Research", "USER RESEARCH"],
  ["04", "Design Methods", "DESIGN METHODS"],
  ["05", "Ideation", "IDEATION"],
  ["06", "Iteration", "ITERATION"],
  ["07", "Prototype", "PROTOTYPE"],
  ["08", "Final Outcome", "FINAL OUTCOME"],
  ["09", "Reflection", "REFLECTION"]
];
const CHAPTERS_ZH = [
  ["01", "项目背景", "PROJECT OVERVIEW"],
  ["02", "问题定义", "PROBLEM STATEMENT"],
  ["03", "用户研究", "USER RESEARCH"],
  ["04", "设计方法", "DESIGN METHODS"],
  ["05", "概念设计", "IDEATION"],
  ["06", "方案迭代", "ITERATION"],
  ["07", "原型设计", "PROTOTYPE"],
  ["08", "最终成果", "FINAL OUTCOME"],
  ["09", "项目反思", "REFLECTION"]
];

const PROJECTS = {
  lactation: {
    hero: "story-lact-hero",
    slots: { 2: "Research artifacts — interview themes, affinity map", 4: "Initial concepts / sketches", 7: "The kit — bag, brochure, room map" },
    en: {
      kicker: "SERVICE DESIGN · HUMAN-CENTERED DESIGN · 2025",
      title: "The Welcome Back Kit",
      lede: "How might we improve the lactation room experience on SMU's campus? Research pointed away from the room itself and toward everything that happens before it — and toward the supervisors who can make that part clear, predictable and low stress.",
      meta: ["Human-Centered Design", "10 interviews", "Service design", "Team of 4", "Fall 2025"],
      bodies: [
        "A Human-Centered Design project, Fall 2025, with a team of four. The question we were given: how might we improve the lactation room experience on SMU's campus? We began at the rooms — including the one in Owen Arts Center — and ended up somewhere else, with the supervisors who stand between a returning parent and the resources meant for her.",
        "Support exists on campus, but it is improvised. Reservation is building-specific rather than campus-standardized; parents email people and wait for a response; supervisors want to help but have no standard process for someone returning from leave. Three barriers came up again and again: lack of staff awareness, lack of signage and wayfinding, and minimal or obscure guidance. Above all else, this is an issue of hospitality — about care.",
        "10 interviews (8 virtual, 2 in person), 35 emails to staff, faculty, graduate students and supervisors, and 5 survey responses. A panel with recent mothers and PCSW members set the direction: the booking platform is powerful but parents need a point of entry to reach it; recent mothers reported difficulty locating resources, and even difficulty locating the help that would locate them; access to rooms and awareness of policy vary widely.",
        "We walked in their shoes: room visits, interviews across the chain of command, and secondary research on institutional lactation support. Analysis narrowed the scope from the room to the pre-room experience — everything before the door, where the process most needs to be clear, predictable and low stress. Then we chose an audience. The people we ultimately want to help are the parents, but we honed in on supervisors: as members of the organizational chain of command they shape policy, daily operations, and how accommodations get communicated at team level.",
        "The question behind the concepts was simple: how do we show returning parents they're cared for? Precedent came from baby-bundle pilots, which demonstrate commitment by giving material and practical help at a vital stage. Our concept became the Welcome Back Kit — a bag and brochure designed for lactation across campus and home, with practical items and clear guidance for pumping, milk storage and daily transitions, handed over by a supervisor instead of hunted down by a parent.",
        "Testing told us three things: make it more usable and human, clarify the path, and put it where people will actually find it. We kept the kit focused on the brochure and the support process so it stays warm and practical, then split the guidance by audience — staff start in HR with leave and benefits; students go DASS → Dean of Students → Women's and LGBTQ Center — while distribution runs through the Women's and LGBTQ Center. One sentiment came back from every parent we spoke to: \"I would have loved something like this.\"",
        "The kit as built holds a welcome letter, a grab-and-go portable pumping bag, a scrunchie, hand sanitizer, wipes for cleaning bottles, and a brochure carrying a contact list and a linked lactation room map — distributed by the Women's & LGBTQ Center.",
        "The Welcome Back Kit supports the experience before the room by making the process clear, predictable and low stress; it equips supervisors with practical tools and language for returning parents; and it centralizes access information — map, contacts, steps — so support is consistent across campus. It turns good intentions into consistent practice by giving supervisors a repeatable, shared way to support lactation needs.",
        "This project shifted lactation support from individual navigation to a shared, repeatable process, which meant the most useful thing to design was not a room or a screen but a handover. As one recent mother put it, it's about who's using the space and how it functions, not just checking a box. Care doesn't have to be elaborate — it has to arrive when it's needed."
      ],
      lists: {
        2: ["\"For events and guests, we adapt whatever private space we have\" — Event Manager", "\"Lactation room reservation is building specific rather than campus standardized\" — Executive Assistant", "\"I had to email people and wait for their response\" — Graduate student", "\"I can support someone once I know what is available, but the process is not obvious until a person needs it\" — Assistant Vice President"],
        7: ["Brochure with a contact list and a linked lactation room map", "Separate paths for staff and for students", "Distributed through the Women's & LGBTQ Center", "Next: usage data through the booking app and campus site", "Next: a Pump Support Circle for peer support"]
      }
    },
    zh: {
      kicker: "服务设计 · 以人为本设计 · 2025",
      title: "欢迎回来礼包",
      lede: "我们如何改善 SMU 校园里母乳喂养室的使用体验？研究把答案从房间本身移开，指向了进门之前发生的一切——以及能让这一段变得清晰、可预期、低压力的主管们。",
      meta: ["以人为本设计", "10 场访谈", "服务设计", "四人团队", "2025 秋"],
      bodies: [
        "2025 年秋季的以人为本设计课程项目，四人团队。我们拿到的问题是：如何改善 SMU 校园里母乳喂养室的使用体验？我们从房间开始——包括 Owen 艺术中心那一间——最后却落在了别处：那些站在一位重返校园的母亲与本该属于她的资源之间的主管。",
        "校园里的支持是存在的，但它是临时拼凑的。预约方式由各栋建筑自行决定，而非全校统一；母亲发出邮件、然后等回复；主管想帮忙，却没有一套面对休假归来者的标准流程。三个障碍反复出现：员工不知情、缺少标识与导视、指引极少或含糊不清。归根到底，这是一个关于待客之道的问题——关于照顾。",
        "10 场访谈（8 场线上、2 场线下）、发给职员、教师、研究生与主管的 35 封邮件，以及 5 份问卷回复。一场由近期生育的母亲与 PCSW 成员参与的座谈定下了方向：预约平台本身很有力，但母亲需要一个进入它的入口；近期生育的母亲表示很难找到资源，甚至很难找到能帮她们找到资源的人；房间的可及性与对政策的了解程度差异极大。",
        "我们走进她们的处境：实地走访房间、沿着组织层级进行访谈，并收集关于机构母乳喂养支持的二手研究。分析把范围从房间收窄到“进门之前的体验”——门之前的一切，也正是最需要清晰、可预期、低压力的部分。然后我们选定了受众。我们最终想帮助的是母亲，但我们把目标锁定在主管身上：作为组织层级中的一环，他们直接影响制度、日常运作，以及这些便利在团队层面如何被传达。",
        "概念背后的问题很简单：怎样让重返岗位的父母感到被照顾？先例来自 baby bundle 试点项目——在人生的关键阶段，用物质与实际的帮助表明承诺。我们的概念成为“欢迎回来礼包”：一只袋子和一本手册，为在校园与家之间往返的哺乳期母亲而设计，包含实用物品，以及关于泵奶、母乳储存与日常衔接的清楚指引，由主管交到她手上，而不是由她自己去找。",
        "测试告诉我们三件事：让它更好用、更有人味；把路径讲清楚；把它放在人们真的会找到的地方。我们把礼包收敛到手册与支持流程上，让它保持温暖而实用；随后按人群拆分指引——职员先去人力资源部门（休假与福利），学生走 DASS → 学生事务院长 → Women's and LGBTQ Center——而发放统一由 Women's and LGBTQ Center 负责。每一位我们聊过的母亲都说了同一句话：“要是当时有这样的东西就好了。”",
        "最终做出来的礼包里包含：一封欢迎信、一个可随时拿走的便携式哺乳包、一个大肠发圈、一瓶免洗洗手液、一包奶瓶清洁专用湿巾，以及一本附有联系人清单和母乳喂养室地图链接的手册，由 Women's & LGBTQ Center 发放。",
        "“欢迎回来礼包”支撑的是进门之前的体验，让流程变得清晰、可预期、低压力；它给主管提供可用的工具与说法去支持重返岗位的父母；并把可及性信息——地图、联系人、步骤——集中起来，让全校的支持保持一致。它把善意变成稳定的做法：给主管一套可重复、可共享的方式去回应哺乳需求。",
        "这个项目把哺乳支持从“个人自己摸索”变成一套可重复、共享的流程；这也意味着最值得设计的既不是房间也不是界面，而是那次交接。正如一位近期生育的母亲所说：重要的是谁在使用这个空间、它如何运作，而不只是打个勾。照顾不必精心繁复——它只需要在被需要的时候到场。"
      ],
      lists: {
        2: ["“遇到活动和访客，我们就把手上任何私密空间临时改一改用。”——活动经理", "“母乳喂养室的预约是各栋建筑各自一套，而不是全校统一。”——行政助理", "“我得给人发邮件，然后等他们回复。”——研究生", "“只要我知道有什么资源，我就能帮上忙；但在真的有人需要之前，这个流程并不显而易见。”——助理副校长"],
        7: ["附联系人清单与母乳喂养室地图链接的手册", "职员与学生分开的两条路径", "由 Women's & LGBTQ Center 统一发放", "下一步：通过预约应用与校园网站获得使用数据", "下一步：Pump Support Circle 同伴支持小组"]
      }
    }
  },
  travel: {
    hero: "story-travel-hero",
    slots: { 2: "Survey findings / persona boards", 3: "Screen flow & information architecture", 5: "Iteration — before & after screens", 7: "Final screens — Luvora" },
    en: {
      kicker: "MOBILE PRODUCT · UX/UI · 2025",
      title: "Luvora — one app for the whole trip",
      lede: "A personalized travel app that carries a trip from the first daydream to the photo you post afterwards: an itinerary the app builds and you can swap, an itemized bill, packing and outfit prompts, and a place the trip lives when it's over.",
      meta: ["Mobile UX/UI", "Survey research", "Competitive analysis", "18-screen prototype", "10 weeks"],
      bodies: [
        "Luvora is a personalized travel app designed as an 18-screen flow, from sign-up to the photo you share at the end. The test case is a trip to Bern: the app assembles a day-by-day plan, prices it, tells you what to pack and where the good views are, and keeps the trip afterwards in a library you can look back on.",
        "Travel planning has become project management spread across a dozen tabs. Comparing flights, stitching an itinerary, tracking a budget in a spreadsheet, then working out what to pack and where the photographs are: the effort arrives long before any of the joy does.",
        "A survey plus interviews with frequent and occasional travellers, and a competitive teardown of major booking and planning apps. The split was clear: planners want control and cost visibility; spontaneous travellers are paralysed by choice and would rather be handed a plan.",
        "Personas for both traveller types, a journey map of the full trip lifecycle, and an information architecture on five tabs — home, trips, discover, navigate, saved — so planning, money, packing and memories sit on one spine. The product was storyboarded as a numbered screen flow before any interface was drawn: splash, log-in, verification, preference set-up, home feed, destination page, trip builder, itinerary, bill, payment, essentials, trips library, profile, camera, post.",
        "Onboarding asks five questions once — style, pace, budget, interests, company — so the app never has to ask again. From the home feed ('Morning, Brittany') a destination page opens full-bleed: local weather, friends who have been, restaurants and pins dropped straight onto the photo. 'Customize a trip' takes four inputs and returns a complete plan. A blind-box mode, where the app picks the destination inside your constraints, stayed in the concept round as the playful edge of the same idea.",
        "Early testers liked the generated itinerary but didn't trust it. Iteration put a Change button on every individual stop, a cost line for each day under the plan, and a filter on the day tabs — so the plan reads as a starting point rather than a verdict. The same reasoning governed the surprises: delight only works when the boundaries are visible and one tap gets you out.",
        "A clickable prototype of the whole flow: day tabs with swappable stops, an itemized bill that breaks each day into hotel, meals and small purchases with a total per person, payment approval, an essentials checklist alongside recommended photo locations and an outfit for the forecast, the in-app camera, and the post you share at the end.",
        "One place for the whole arc of a trip. Planning, money and memories share a spine; the trips library holds upcoming, ongoing and finished trips side by side; and the profile carries travel history and preferences forward into the next plan.",
        "The lesson was about risk and reassurance. Anything the app decides for you — the itinerary, the budget, the surprise — is only pleasant when the boundaries are visible and the choice is reversible. The design work wasn't the recommendation, it was the safety net under it."
      ],
      lists: {
        2: ["Planners: cost visibility and control over every detail", "Spontaneous travellers: too many options, too little inspiration", "Both: tired of re-entering the same information in four apps"],
        7: ["Generated itinerary with a Change button on every stop", "Itemized bill, per day and per person", "Essentials, photo spots and an outfit for the forecast", "Trips library: upcoming, ongoing, finished", "In-app camera and one-tap post"]
      }
    },
    zh: {
      kicker: "移动产品 · 用户体验设计 · 2025",
      title: "Luvora——装下整趟旅行的应用",
      lede: "一款个性化旅行应用，承载一趟旅行的全程：从第一次白日梦，到最后发出的那张照片——由应用生成、可以随手替换的行程，逐项列出的账单，行前的携带与穿搭提示，以及旅行结束后它继续留存的地方。",
      meta: ["移动端 UX/UI", "问卷研究", "竞品分析", "18 屏原型", "10 周"],
      bodies: [
        "Luvora 是一款个性化旅行应用，被设计成一条 18 屏的完整流程，从注册一直到最后分享的那张照片。以一趟去伯尔尼的旅行作为示例：应用生成逐日的计划、算清价格、告诉你带什么和哪里的景色最好，并在结束后把这趟旅行收进可以回看的行程库。",
        "如今规划旅行变成了散布在十几个标签页里的项目管理。比价机票、拼凑行程、在表格里追踪预算，然后再琢磨带什么、去哪里拍照：在任何快乐到来之前，成本就已经付出了。",
        "一份问卷，加上对高频与偶尔旅行者的访谈，以及对主流预订与规划应用的竞品拆解。分野很清楚：计划型想要掌控与成本可见；随性型被选择困住，更希望有人直接递上一份计划。",
        "为两类旅行者建立用户画像、绘制完整旅行生命周期的旅程地图，并把信息架构落在五个标签上——首页、行程、发现、导航、收藏——让规划、花费、行前准备与回忆落在同一条主干上。在画任何界面之前，整个产品先以编号的屏幕流程做成故事板：启动页、登录、验证、偏好设置、首页信息流、目的地页、行程生成、逐日行程、账单、支付、行前清单、行程库、个人主页、相机、发布。",
        "引导只问五个问题——风格、节奏、预算、兴趣、同行者——之后应用不再重复询问。从首页信息流（“Morning, Brittany”）进入目的地页，照片满屏铺开：当地天气、去过的朋友、直接落在照片上的餐厅与地点标记。“Customize a trip”只需四项输入，就返回一份完整计划。盲盒模式——在你设定的条件内由应用挑选目的地——留在了概念阶段，作为同一个想法里更好玩的一端。",
        "早期测试者喜欢生成的行程，却不信任它。迭代给每一个单独的停留点都加了“Change”按钮、在计划下方给每一天加了费用行，并在日期标签上加了筛选——让计划读起来像一个起点，而不是一个判决。惊喜功能遵循同样的道理：只有当边界可见、一次点击就能退出时，愉悦才成立。",
        "一个可点击的完整流程原型：带日期标签、停留点可随手替换的行程；把每一天拆成住宿、餐饮与小额消费并给出人均总额的逐项账单；支付确认；行前清单，旁边是推荐拍照地点和按天气推荐的穿搭；应用内相机；以及最后发布的那条分享。",
        "一趟旅行的完整弧线只需一个地方。规划、花费与回忆共用同一条主干；行程库把即将出发、正在进行与已结束的旅行并排收好；个人主页则把旅行历史与偏好带进下一次计划。",
        "这一课关于风险与安心。凡是应用替你决定的东西——行程、预算、惊喜——只有在边界可见、选择可撤回时才让人舒服。设计工作不是那条推荐，而是它下面那张安全网。"
      ],
      lists: {
        2: ["计划型：成本可见，以及对每个细节的掌控", "随性型：选择太多，灵感太少", "两者共同点：厌倦在四个应用里重复填写同样的信息"],
        7: ["生成的行程，每个停留点都能替换", "逐项账单：按天、也按人均", "行前清单、推荐拍照地点与按天气的穿搭", "行程库：即将出发、正在进行、已结束", "应用内相机与一键发布"]
      }
    }
  },
  arboretum: {
    hero: "story-arb-hero",
    slots: { 2: "Visitor interviews on site", 4: "The three experiences — route, stickers, butterflies", 7: "Connection Paths — cues, collection points, memory book" },
    en: {
      kicker: "SERVICE DESIGN · DESIGN STUDIO FOR BUSINESS · 2026",
      title: "Cultivating Connection",
      lede: "Improving customer engagement at the Dallas Arboretum through immersive experiences. A semester of primary research, two rounds of on-site prototyping, and recommendations built on opt-in experiences.",
      meta: ["Design research", "Service design", "On-site prototyping", "Team of 4", "DSIN 7316 · Spring 2026"],
      bodies: [
        "A semester-long Design Studio for Business project with the Dallas Arboretum. The brief was to improve customer engagement: increase visit frequency among non-member visitors, and increase referrals and guest invitations from visitors and members. Our team of four — Prickle Party — worked from primary research through two rounds of on-site prototyping to a set of recommendations.",
        "There is a significant cohort of Arboretum visitors for whom the value proposition does not justify regular engagement. In six interviews with infrequent visitors living in Collin County, all six cited elements of cost — admission price, driving distance, road work, walking in the heat — as key reasons they don't visit more often. This cohort visits almost exclusively around Dallas Blooms and Autumn/Holiday at the Arboretum.",
        "34 interviews, 12 hours, 11 miles: 28 on site (17 members and their guests, 4 tourists, 3 non-members) and 6 off site with non-members, all Collin County residents. Frequent visitors were consistent about why they come back, and the reasons pointed at the Arboretum's core attributes rather than at its programming.",
        "The hypothesis drew on the client brief, secondary research, the Babbage study and our own interviews: we can improve customer engagement by offering novel, opt-in experiences that immerse visitors in the Arboretum's core attributes — peace, safety, nature, roaming. To find a form for that, we looked beyond arboretums and botanical gardens for inspiration in parallel institutions and environments. Testing combined shadowing, on-site surveys and interviews.",
        "Three experiences went to prototype. Surprise and Delight: a self-guided, self-paced curated path with five themed stops, emphasising surprising features off the beaten path. Scenic Views: the same curated structure built around scenic overlooks, with a themed sticker collected at each checkpoint and placed on a map. Treasure Hunt — Golden Butterflies: five butterflies hidden throughout the Arboretum, hunted down with clues and the garden map, with a prize on completion.",
        "Prototype day answered our three questions. The experiences raised the value of a visit — rated against Dallas alternatives such as the Zoo, the Perot and the Aquarium, the Arboretum moved from 2.21 to 1.71 (1 = most value). They also strengthened emotional bonds; the Golden Butterflies and seeing new places came up unprompted as favourite memories. But three things disrupted engagement: navigation competing with attention, unclear purpose at the stops, and audience fit for visitors who would rather wander. Prototype 2.0 — The Water Reset — removed the navigation burden with a human guide and set a clear purpose up front, so participants could decide knowingly whether to join.",
        "Prototype day: 50+ participants across 8 hours on site, documented through shadowing, surveys and interviews. Prototype 2.0 then ran with 8 participants in 3 groups — 6 recruits and 2 opt-ins — focused on water features, direct connection, and instructions clear enough to carry the experience without a map.",
        "The way to improve customer engagement at the Dallas Arboretum is to provide opt-in, immersive experiences that prompt visitors to engage profoundly with what the garden has to offer, and to have an uplifting experience that bonds them emotionally to it. Four design principles carried into two recommendations: Arboretum Connection Paths, with physical navigation cues, landscape-integrated collection points and a memory book keepsake on a seasonal rotation; and Epic Arboretum Treasure Quests for visitors who want more stimulation and challenge.",
        "One participant said it plainly: \"The Arboretum sells itself once you get people to engage with it.\" Our job was not to add attractions but to lower the cost of paying attention. The sharpest lesson was that the element we assumed was most helpful — a curated route — turned out to be the one most likely to get in the way."
      ],
      lists: {
        2: ["Nature and beauty — 54% of frequent visitors", "Exploration and roaming — 21%", "Safety — 14%, peace — 14%", "All six infrequent visitors cited cost"],
        7: ["Let the Landscape Lead — exposure", "Cue Connection — clear task plus uplifting moments", "Different Strokes — audience fit", "Clarity Over Cartography — remove the navigation burden"]
      }
    },
    zh: {
      kicker: "服务设计 · 商业设计工作室 · 2026",
      title: "培育连接",
      lede: "以沉浸式体验提升达拉斯植物园的顾客参与度。一个学期的一手研究、两轮现场原型测试，以及围绕“自愿参与式体验”提出的建议。",
      meta: ["设计研究", "服务设计", "现场原型测试", "四人团队", "DSIN 7316 · 2026 春"],
      bodies: [
        "与达拉斯植物园合作的一学期商业设计工作室项目。课题是提升顾客参与度：提高非会员访客的到访频次，并增加访客与会员带来的推荐与邀约。我们四人组成的团队 Prickle Party，从一手研究出发，经过两轮现场原型测试，最终形成一套建议。",
        "植物园有相当一部分访客，其价值主张不足以支撑他们规律地参与。在与六位居住在科林郡的低频访客的访谈中，六人全部提到与成本相关的因素——门票价格、驾车距离、道路施工、在暑热中步行——作为他们不常来的主要原因。这一群体几乎只在 Dallas Blooms 和秋季／节日活动期间到访。",
        "34 场访谈、12 小时、11 英里：28 场在园内进行（17 位会员及其同行者、4 位游客、3 位非会员），6 场在园外与非会员进行，全部为科林郡居民。高频访客对回访理由的回答高度一致，而这些理由指向的是植物园本身的核心属性，而非它的活动策划。",
        "假设建立在客户简报、二手研究、Babbage 研究与我们自己的访谈之上：通过提供新颖的、自愿参与的体验，让访客沉浸在植物园的核心属性——宁静、安全、自然、漫游——之中，可以提升顾客参与度。为了找到它的形式，我们把视野放到植物园与植物花园之外，从相似的机构与环境中寻找灵感。测试结合了跟随观察、现场问卷与访谈。",
        "三个体验进入原型阶段。惊喜与愉悦：一条自导、自定节奏的策划路线，设五个主题停留点，强调偏离主路的意外之处。风景视角：同样的策划结构，围绕观景点展开，在每个打卡点收集一枚主题贴纸并贴在地图上。寻宝——金蝴蝶：五只蝴蝶藏在园中各处，凭线索与园区地图找出，完成后有奖励。",
        "原型日回答了我们提出的三个问题。这些体验提升了一次到访的价值——与达拉斯的其他选择（动物园、佩罗博物馆、水族馆）相比，植物园从 2.21 提升到 1.71（1 = 价值最高）。它们也强化了情感联结；金蝴蝶和看到新的地方，在“印象最深的记忆”中被主动提起。但有三件事干扰了参与：导航与注意力互相争夺、停留点的目的不清、以及对更愿意随意漫步的访客不够适配。原型 2.0——水的重启——以一位真人引导者去掉了导航负担，并在开始前说明清楚目的，让参与者能在知情的前提下决定是否加入。",
        "原型日：50 多位参与者、8 小时现场测试，通过跟随观察、问卷与访谈记录。原型 2.0 随后与 8 位参与者（3 组：6 位招募、2 位现场自愿）进行，聚焦水景、直接的连接，以及清楚到足以不依赖地图的说明。",
        "提升达拉斯植物园顾客参与度的方式，是提供自愿参与的沉浸式体验，促使访客深入地与园中所拥有的一切互动，并获得一段令人振奋的经历，从情感上与植物园建立联结。四条设计原则落成两项建议：植物园连接路径——实体导航提示、融入景观的收集点，以及作为纪念的记忆手册，并按季节轮换；以及史诗级植物园寻宝任务，面向想要更多刺激与挑战的访客。",
        "一位参与者说得很直白：“只要让人真正参与进来，植物园自己就能把自己卖出去。”我们要做的不是增加景点，而是降低专注所需的成本。最锋利的一课是：我们以为最有帮助的那个元素——一条策划好的路线——反而最容易成为阻碍。"
      ],
      lists: {
        2: ["自然与美——占高频访客的 54%", "探索与漫游——21%", "安全——14%，宁静——14%", "六位低频访客全部提到成本"],
        7: ["让景观领路——曝光", "引导连接——清晰的任务加令人振奋的时刻", "各有所好——受众适配", "清晰胜过地图——去掉导航负担"]
      }
    }
  },
  ideo: {
    hero: "story-ideo-hero",
    slots: { 2: "Audience portraits & market sizing", 4: "Transmedia storyline map", 7: "Campaign creatives — ads, song, series" },
    en: {
      kicker: "BRAND STRATEGY · SOCIAL MEDIA ENGAGEMENT · 2026",
      title: "Design the Future Through Design Thinking",
      lede: "A national campaign proposal for IDEO built around the Super Bowl moment: audience portraits, brand positioning, a transmedia storyline and a five-channel media plan on a three-month, $300K budget.",
      meta: ["Brand strategy", "Audience research", "Transmedia storytelling", "Media planning", "ADV 6320 · Spring 2026"],
      bodies: [
        "A semester-long project for ADV 6320 Social Media Engagement with Professor Andrew Elliott. IDEO is a global design consulting company built on human-centered design, working across healthcare, technology and education. The brief was to plan a national campaign for it — “Design the Future Through Design Thinking,” timed to the Super Bowl moment — from audience portraits and positioning through to channels, KPIs and budget.",
        "The perception gap is the problem. IDEO is “a design company people have heard of” rather than “a go-to partner for solving complex problems through human-centered innovation.” Its target clients feel that gap from the other side: a creative fast-food problem where work chases short-term attention and never connects to business strategy; the risk of losing clients to consulting firms as the conversation shifts from marketing to business solutions; and strong data with weak human understanding — they know what people do, but not why they feel.",
        "Secondary research through IBISWorld and Mergent sized the market and split it by two factors: company size and industry type. Advertising accounts for about 60% of the addressable spend, manufacturing 21%, retail 14% and healthcare 5%, with graphic design a $9B industry. That put the primary audience in large advertising — the global 4A holding groups (WPP, Omnicom, Publicis) and their strategic agencies — and the secondary audience in large technology and manufacturing companies such as Apple, Google and Samsung.",
        "Each audience got a firmographic portrait: company profile, business situation, organizational challenge, annual investment, and pain points. Advertising holding groups invest $100M–$300M a year in technology, design consulting and AI transformation, and struggle with internal silos between creative, data and media teams. Technology and manufacturing companies invest $500M–$2B+ in R&D and UX research, and struggle to translate engineering strength into emotional connection. A competitive read on TR Design (execution-strong, light on innovation strategy) and R/GA (end-to-end, enterprise scale) fixed IDEO's position as a high-end human-centered design and innovation company that turns ideas into real businesses and capabilities.",
        "The communication strategy is transmedia: spreadable and drillable, serial and continuous, immersive and extractable. A catchy campaign song — “Design Thinking for a Better Future” — carries the fast spread; a one-minute “Human vs AI” challenge invites participation; one case broken into weekly design-thinking stages carries the depth; a department-based podcast and designer × client conversations carry the voice; and an offline design experience space with tangible design tools as client gifts makes the method something you can hold. The goal is to move IDEO from a consulting firm to a cultural shorthand: when there's a problem, use design thinking.",
        "The funnel runs cognition → understanding → trust → action, and each channel was chosen and bounded by what it can actually do. Paid ads buy stable, targeted exposure but get skipped and fatigue quickly. Influencers lend a trusted voice for a niche idea but depend on creator selection. Email nurtures people who already engaged but reaches no one new. Long-form video builds evidence but costs time and money. Short-form video reaches furthest but risks feeling too light for a B2B brand. Reading the limits together is what turned five channels into one system, with targets set at 3M+ video views across TikTok, Reels and Shorts within 90 days and a monthly link CTR of at least 2.0%.",
        "The plan specifies each channel down to the creative. Paid ads: a sticky-note sketch of the five steps — Empathy → Define → Ideate → Prototype → Test — headlined “Complex problems can be designed clearly,” targeted at creative directors, product managers and innovation leads on LinkedIn and Meta. Influencers: a 60–90 second overhead desk shot moving sticky notes from Observation → Insight → “How Might We,” ending on brainstorming with a method versus without one. Email: five weekly notes, one insight and one link each, segmented by prospective clients, existing clients and alumni. Long-form video on YouTube as the content hub, in beginner-to-advanced playlists. Short-form video as the top-of-funnel driver, carrying the song, the Human vs AI teaser and a repeatable “from problem to solution” template.",
        "An execution-ready proposal: audience portraits, brand positioning, transmedia storyline, a five-channel plan with metrics and optimization strategy for each, and a $300,000 three-month budget across content production, media buying, creator partnerships, channel operations and email, and data tracking. Short-form and paid ads carry awareness; influencers and long-form video carry understanding and trust; email carries consideration and inquiry — which is what a long B2B decision cycle needs to avoid awareness with no follow-up.",
        "The hard part was marketing an intangible service. Design consulting has no product shot, so the campaign had to make a method visible: reframing design thinking as a tangible driver of business innovation through narrative, and turning an abstract philosophy into content people can sing, watch, try and share. With no access to proprietary internal data, everything rested on public sources cross-referenced against each other — which taught me how much of strategy work is making a defensible argument out of incomplete evidence."
      ],
      lists: {
        2: ["Advertising ≈ 60% of addressable spend; manufacturing 21%, retail 14%, healthcare 5%", "Primary audience: global 4A holding groups and their strategic agencies", "Secondary audience: large technology and manufacturing companies", "Segmentation factors: company size and industry type"],
        7: ["Full funnel: short-form and paid ads → influencers and long-form → email", "Differentiation on process: problem definition → human-centered research → iteration", "Content as a searchable knowledge base for sales conversations", "Engagement data feeding retargeting and lookalike audiences", "$300K across production, media, creators, operations and measurement"]
      }
    },
    zh: {
      kicker: "品牌策略 · 社交媒体传播 · 2026",
      title: "用设计思维设计未来",
      lede: "为 IDEO 撰写的全国性 Campaign 提案，借势超级碗时刻：受众画像、品牌定位、跨媒体叙事，以及三个月、30 万美元预算下的五渠道媒介方案。",
      meta: ["品牌策略", "受众研究", "跨媒体叙事", "媒介规划", "ADV 6320 · 2026 春"],
      bodies: [
        "ADV 6320 社交媒体传播课程的一学期项目，指导教师 Andrew Elliott。IDEO 是一家全球性设计咨询公司，以以人为本的设计为核心，业务横跨医疗、科技与教育。课题是为它策划一场全国性 Campaign——“用设计思维设计未来”，借势超级碗时刻——从受众画像与品牌定位，一直做到渠道、KPI 与预算。",
        "问题在于认知的落差。IDEO 目前是“一家人们听说过的设计公司”，而不是“通过以人为本的创新解决复杂问题的首选伙伴”。它的目标客户从另一侧感受着同样的落差：创意的“快餐化”——作品追逐短期注意力与流量，却难以与核心商业战略连接；客户流失风险——当话题从营销转向商业解决方案，客户更倾向找咨询公司；以及洞察的缺失——数据很强，但对人的理解很弱，他们知道人们“做了什么”，却不知道“为什么会有这种感受”。",
        "通过 IBISWorld 与 Mergent 的二手研究测算市场，并以两个因素切分：公司规模与行业类型。广告业约占可触达支出的 60%，制造业 21%，零售业 14%，医疗 5%，平面设计行业规模约 90 亿美元。由此确定主要受众为大型广告集团——全球 4A 控股集团（WPP、Omnicom、Publicis）及其策略代理；次要受众为大型科技与制造企业，如 Apple、Google、三星。",
        "为两类受众各建立一份企业画像：公司概况、业务处境、组织挑战、年度投入与痛点。广告控股集团每年在技术、设计咨询与 AI 转型上投入 1–3 亿美元，困于创意、数据与媒介团队之间的内部壁垒；科技与制造企业每年在研发、产品设计与用户研究上投入 5 亿至 20 亿美元以上，困于如何把技术优势转化为情感连接。对 TR Design（执行力强、创新策略薄弱）与 R/GA（端到端、企业级规模）的竞品分析，最终把 IDEO 的定位钉在“高端的以人为本设计与创新公司”——把想法变成真实的业务与能力。",
        "传播策略是跨媒体的：可扩散、可深挖，可连续、可延展，可沉浸、可提取。一首上口的 Campaign 主题曲“Design Thinking for a Better Future”承担快速扩散；一分钟的“Human vs AI”挑战邀请参与；把一个案例拆成每周一个设计思维阶段承担深度；分部门的播客与“设计师 × 客户”对话承担声音；线下设计体验空间与作为客户礼物的实体设计工具，让方法成为可以拿在手里的东西。目标是让 IDEO 从一家咨询公司变成一句文化口令：遇到问题，就用设计思维。",
        "漏斗是认知 → 理解 → 信任 → 行动，每个渠道都按它真正能做的事被选择和限定。付费广告能买到稳定且精准的曝光，但容易被划过、也容易疲劳；达人营销为一个小众概念提供可信的声音，但质量取决于人选；邮件能培育已经互动过的人，却触达不到新受众；中长视频能建立证据，但成本与周期都高；短视频触达最广，却有对 B2B 品牌“太轻”的风险。把这些限制一起读，才让五个渠道变成一个系统；目标定为 90 天内在 TikTok、Reels 与 Shorts 累计 300 万以上播放，社媒链接月度点击率不低于 2.0%。",
        "方案把每个渠道细化到创意。付费广告：一张便利贴草图画出五个步骤——共情 → 定义 → 构思 → 原型 → 测试，主标题“复杂的问题可以被清晰地设计”，在 LinkedIn 与 Meta 投向创意总监、产品经理与创新负责人。达人内容：60–90 秒的俯拍桌面镜头，把便利贴从“观察 → 洞察 → How Might We”一步步归组，结尾对比“没有方法的头脑风暴”与“有结构的方法”。邮件：每周五封，一封一个洞察加一个链接，按潜在客户、既有客户与校友社群分层。中长视频以 YouTube 为内容中枢，按“入门到进阶”编成播放列表。短视频作为漏斗顶端的注意力入口，承载主题曲、Human vs AI 预告，以及可复用的“从问题到解决方案”模板。",
        "最终是一份可直接执行的提案：受众画像、品牌定位、跨媒体叙事、含各自衡量指标与优化策略的五渠道方案，以及 30 万美元、为期三个月的预算，分配在内容制作、媒介采买、达人合作、渠道运营与邮件、数据追踪与优化五块。短视频与付费广告承担认知与兴趣，达人与中长视频承担理解与信任，邮件承担考虑与咨询——这正是漫长的 B2B 决策周期所需要的，避免“只有认知、没有后续”。",
        "最难的地方是为一项无形的服务做营销。设计咨询没有产品照，Campaign 必须让一种方法变得可见：通过叙事把设计思维重新框定为可触摸的商业创新驱动力，把抽象的品牌哲学变成可以唱、可以看、可以试、可以转发的内容。由于拿不到企业内部数据，一切都建立在公开信息的交叉验证之上——这让我明白，策略工作很大一部分，是用不完整的证据搭出一个站得住的论证。"
      ],
      lists: {
        2: ["广告业约占可触达支出的 60%；制造 21%、零售 14%、医疗 5%", "主要受众：全球 4A 控股集团及其策略代理", "次要受众：大型科技与制造企业", "细分依据：公司规模与行业类型"],
        7: ["完整漏斗：短视频与付费广告 → 达人与中长视频 → 邮件", "以流程建立差异：问题定义 → 以人为本的研究 → 迭代", "内容沉淀为可检索的知识库，支撑销售对话", "互动数据回流，用于再营销与相似人群", "30 万美元分配于制作、媒介、达人、运营与衡量"]
      }
    }
  },
  solostove: {
    hero: "story-solo-hero",
    slots: { 2: "Research boards & interview quotes", 4: "Concept board & individual sketches", 7: "Final design — renders and product cover" },
    en: {
      kicker: "PRODUCT DESIGN · SOLO STOVE · 2025",
      title: "A cart for the backyard host",
      lede: "How might we facilitate the transportation of Solo Stove outdoor products and accessories in a way that supports the user's experience? Research moved the answer from the campsite to the back patio.",
      meta: ["Product design", "User interviews", "Persona", "Spec development", "Team of 4"],
      bodies: [
        "A final design project for DSIN 7331, delivered May 2025 by a team of four. Solo Stove asked how we might facilitate the transportation of its outdoor products and accessories in a way that supports the user's experience — where transportation means the movement of an item, person or good to another place. Our answer is a cart built around one specific person.",
        "We began with an assumption: that Solo Stove users bring the fire pit with them to outdoor activities. Research broke it. The fire pit is usually static, the main user is the backyard host, and the occasion is family and friends rather than camping. That reframed the problem from long-distance transport to the last fifty feet: gear that is bulky and hard to move, a small garage that makes tidy storage difficult, and a pit that is still hot when the host wants to put it away.",
        "Secondary research covered the Solo Stove website, a competitive analysis, consumer reviews, YouTube videos, and outdoor blogs and forums. Primary research went to online user groups on Facebook and Reddit, and to interviews with SMU's Director of Outdoor Adventures, a Solo Stove industrial designer, and two Solo Stove owners. One of them settled the brief in a sentence: “So we don't camp that much anymore… the majority of the time is probably just me and my girls out back.”",
        "From that we built the persona we designed for: The Friendly Neighborhood Backyard Host — 36, a marketing manager working from home, household income $150,000, married with two kids aged 5 and 7. She hosts BBQs, game nights and family events; she wants easy setup, low maintenance, and products that are safe for kids and guests. A mood board set the material and visual direction before any form was drawn.",
        "Concepting ran through a shared concept board and individual sketches, then an initial design. The recurring insight was that the cart should not be a transport device that happens to hold things, but a piece of the hosting ritual — something that moves, stores and serves in the same object.",
        "Feedback brought six adjustments: a removable strap to secure the Solo Stove, orange detailing, circular edges on the tabletops, removable and washable compartments, positioning the storage as short-term (six months or less), and adjustable wedges so the bay fits the different Solo Stove sizes.",
        "The final design is a cart, 24 × 18 × 32 inches, on a brushed stainless steel frame with three removable water-resistant canvas bins, 8-inch all-terrain rubber wheels, a heat-resistant coated aluminum handle, and a load capacity of 80 lbs at 28 lbs empty — finished in matte charcoal with Solo Stove orange accents, plus a fitted product cover. Each feature answers one experience need: removable bags to wash and swap, a prep surface for food and drinks, all-terrain wheels for grass and patio, and a mid-size storage bay for a Bonfire-sized pit or seasonal tools.",
        "The host's best ally: storage, mobility and aesthetics in one object, designed to become part of the hosting ritual rather than another thing in the garage. In bar mode it sits beside the grill as a mobile prep-and-serve surface; when the season ends it holds the pit and the accessories that would otherwise stay in their boxes.",
        "The lesson was about how quickly research can dissolve a premise. We were asked about transportation and assumed distance; the users told us mobility means moving around your own house — “95% of the time, I am at home.” Designing for the real answer produced a far more useful object than designing for the one we expected."
      ],
      lists: {
        2: ["The fire pit is usually static — the backyard, not the campsite", "Bulky gear and a small garage make tidy storage hard", "Hosts want to put the pit away while it's still hot", "Accessories bought and never unboxed: “it's still in the box sitting in the garage”"],
        7: ["Three removable, washable fabric compartments", "Prep surface — bar mode beside the grill", "8-inch all-terrain wheels and an ergonomic handle", "Mid-size storage bay with adjustable wedges", "Fitted product cover"]
      }
    },
    zh: {
      kicker: "产品设计 · SOLO STOVE · 2025",
      title: "为后院主人设计的推车",
      lede: "我们如何让 Solo Stove 的户外产品与配件更好地被搬动，同时支撑用户的体验？研究把答案从营地移回了后院露台。",
      meta: ["产品设计", "用户访谈", "用户画像", "规格制定", "四人团队"],
      bodies: [
        "DSIN 7331 课程的期末设计项目，2025 年 5 月由四人团队完成。Solo Stove 提出的问题是：如何让它的户外产品与配件更便于搬动，并支撑用户的体验——这里的“搬动”指的是把物品、人或货物移动到另一个地方。我们的答案是一辆围绕一个具体的人设计的推车。",
        "我们最初的假设是：Solo Stove 的用户会把火炉带去各种户外活动。研究推翻了它。火炉通常是固定的，主要用户是“后院主人”，场合是家人和朋友，而不是露营。这让问题从长距离运输，转向了最后十几米：器材笨重、不好搬；车库很小，很难收得整齐；而主人想收起火炉时，它往往还是烫的。",
        "二手研究覆盖 Solo Stove 官网、竞品分析、消费者评论、YouTube 视频，以及户外博客与论坛。一手研究进入 Facebook 与 Reddit 的用户社群，并访谈了 SMU 户外活动主管、一位 Solo Stove 工业设计师，以及两位 Solo Stove 用户。其中一句话就把课题定了下来：“我们现在不太露营了……大部分时间，其实就是我和女儿们在后院。”",
        "由此建立我们真正为之设计的用户画像：亲切的邻家后院主人——36 岁，在家办公的市场经理，家庭年收入 15 万美元，已婚，两个孩子 5 岁和 7 岁。她招待烧烤、游戏夜和家庭聚会；她想要易于搭建、低维护，并且对孩子与客人都安全的产品。在画出任何形态之前，一块情绪板先定下了材质与视觉方向。",
        "概念阶段经过共享的概念板与各自的手绘草图，形成初版设计。反复出现的洞察是：这辆车不该是“顺便能放东西的搬运工具”，而应该是招待仪式的一部分——在同一个物件里完成移动、收纳与服务。",
        "反馈带来六处调整：一条可拆卸的绑带固定 Solo Stove、橙色细节、桌面采用圆角、可拆洗的隔层、把收纳定位为短期（六个月以内），以及可调节的楔块，让储物舱适配不同尺寸的 Solo Stove。",
        "最终设计是一辆 24 × 18 × 32 英寸的推车：拉丝不锈钢管框架，三只可拆卸的防水帆布收纳袋，8 英寸全地形橡胶轮，耐热涂层铝制把手，空重 28 磅、承重 80 磅，哑光炭灰配 Solo Stove 橙色点缀，并配一只贴合的产品罩。每个特征都对应一个体验需求：可拆卸的袋子便于清洗与更换，备餐台面用于处理食物与放置饮品，全地形轮应对草地与露台，中号储物舱容纳 Bonfire 尺寸的火炉或季节性工具。",
        "它是后院主人最好的帮手：把收纳、移动与美观放进同一个物件，让它成为招待仪式的一部分，而不是车库里又多出的一样东西。在“吧台模式”下，它停在烤炉旁边，成为可移动的备餐与出餐台面；季节结束时，它收下火炉，以及那些原本会一直留在包装盒里的配件。",
        "这一课关于研究能多快瓦解一个前提。题目问的是“搬动”，我们默认那意味着距离；用户却告诉我们，移动指的是在自己家里移动——“95% 的时间，我都在家。”按照真实的答案去设计，比按照我们预想的答案去设计，做出了有用得多的东西。"
      ],
      lists: {
        2: ["火炉通常是固定的——在后院，而不是营地", "笨重的器材加上狭小的车库，很难收得整齐", "主人希望在火炉还烫的时候就能收起来", "买了却从未拆封的配件：“它还在盒子里，放在车库。”"],
        7: ["三只可拆卸、可清洗的织物隔层", "备餐台面——停在烤炉旁的“吧台模式”", "8 英寸全地形轮与人机友好的把手", "带可调楔块的中号储物舱", "贴合的产品防护罩"]
      }
    }
  },
  dart: {
    hero: "story-dart-hero",
    slots: { 2: "Field photos — Mockingbird Station", 4: "Rider map & station audit", 7: "Concept sketches — solar bench & shelter" },
    en: {
      kicker: "DESIGN RESEARCH · PUBLIC TRANSIT · 2025",
      title: "What a rail line does to a city",
      lede: "A study of the Dallas Area Rapid Transit rail system: how it was built, how people fold it into daily life, what it does to the city around it — and a concept for what a station could be.",
      meta: ["Design research", "Field observation", "Rider interviews", "Sustainability", "Solo project"],
      bodies: [
        "Dallas is a city where most people drive. DART is the alternative that runs underneath that assumption, connecting neighborhoods, downtowns, campuses and shopping centers by rail, bus and on-demand service. This research followed four questions: how the rail system was built, how people actually use it, what effect it has on the city and its economy, and what should change — ending with a design concept for the station itself.",
        "The system works, and riders still describe the same four frictions: train cars and platforms that are not clean enough, stations that feel unsafe after dark when lighting is poor and staff aren't visible, real-time information that is slow or inconsistent, and a last-mile gap in suburban areas that forces people to drive part of the way anyway. Each one quietly undoes the reason to choose transit over a car.",
        "Field observation at Mockingbird Station and interviews with DART users and classmates, set against DART's own documents — the Sustainability Plan (2024), Mobility Projects Updates (2022), the City of Dallas Joint Update (2024) and the Demographics Study — plus environmental data from the Transportation Research Board and the EPA.",
        "The history and design analysis covers the system from its 1996 opening to the largest light rail network in the United States: 93+ miles of track, four lines (Red, Blue, Green, Orange), 13 cities and over 700 square miles, with DARTzoom's 2022 network reboot raising frequency and reconnecting neighborhoods to trains. Riders were grouped by trip purpose — commuters, students, tourists, and residents without a car — and Mockingbird Station studied as the case: two lines, apartments, shops and offices at the door, and a walkable, bikeable radius that makes short trips possible without driving.",
        "The improvements are ordered by how directly a rider feels them: more frequent cleaning at high-traffic and transfer stations with a mobile reporting tool; better lighting, evening patrols, a video management system, emergency call buttons and interactive kiosks; real-time displays on every platform and a more reliable app; higher peak frequency with tighter rail-to-bus connections; and for the last mile, wider GoLink coverage, park-and-ride with EV charging, and local bike routes built with neighborhoods.",
        "Transit-oriented growth is not free. Property values near stations rise and development follows, but residents close to busy stations report noise from frequent trains and crowding at peak hours and during events. The proposals were revised to hold both sides: expand transit-oriented development while treating quality of life for neighbors as part of the design brief, in line with DART's own Mobility Hub Design Guidelines.",
        "The design concept replaces standard benches and canopies with a sculptural shelter that carries three systems at once: solar panels forming a geometric canopy that casts changing shadows through the day; a curved surface that channels rainwater into a hidden filtration bay under the bench for station cleaning, irrigation and water features; and planting and public art developed with local artists and sustainability engineers.",
        "The research makes the case that DART's value is social and environmental as well as practical. Nearly half of riders have household incomes under $50,000, which makes the system essential rather than convenient for work, education and healthcare. Transit in the US cuts roughly 6.9 million metric tons of CO₂ a year; one person switching a 20-mile round-trip commute to transit avoids about 4,800 pounds of CO₂ annually, in a sector responsible for around 28% of national greenhouse gas emissions. The station concept turns those figures into something a rider can see while waiting.",
        "I depend on this system. As an international student at SMU without a car, living near Mockingbird Station is not a preference but a precondition for getting to campus and around the city. Researching something I use daily made the difference between a complaint and a design brief: cleanliness, lighting and a screen that tells the truth about the next train are not amenities, they are what makes the choice to leave the car at home hold up."
      ],
      lists: {
        2: ["93+ miles of track, four lines, 13 cities, 700+ square miles", "Nearly half of riders have household incomes under $50,000", "US transit avoids ~6.9M metric tons of CO₂ per year (TRB)", "Transportation is ~28% of US greenhouse gas emissions (EPA)"],
        7: ["Solar canopy doubling as shade and sculpture", "Rainwater harvesting into a hidden filtration bay", "Native planting and public art with local artists", "A station that reads as civic space, not just a platform"]
      }
    },
    zh: {
      kicker: "设计研究 · 公共交通 · 2025",
      title: "一条轨道对一座城市做了什么",
      lede: "对达拉斯轻轨系统（DART）的研究：它如何被建成，人们如何把它折进日常，它对周围的城市做了什么——以及一个关于车站本身可以是什么样的设计概念。",
      meta: ["设计研究", "实地观察", "乘客访谈", "可持续", "个人项目"],
      bodies: [
        "达拉斯是一座大多数人开车的城市。DART 就运行在这个默认之下，用轻轨、公交与按需服务把社区、市中心、校园与商圈连起来。这项研究追了四个问题：轻轨系统如何被建成、人们究竟如何使用它、它对城市与经济产生了什么影响、以及什么应该改变——并以一个关于车站的设计概念收尾。",
        "系统是能用的，而乘客反复描述的仍是同样四种摩擦：车厢与站台不够干净；天黑之后照明不足、看不到工作人员，车站让人不安；实时信息更新迟缓或前后不一；以及郊区的“最后一英里”缺口，让人无论如何还得开一段车。每一项都在悄悄抵消“选择公共交通而不是开车”的理由。",
        "在 Mockingbird 站的实地观察，以及对 DART 乘客与同学的访谈，并与 DART 自己的文件相互印证——《可持续发展计划》（2024）、《交通项目更新》（2022）、《DART 与达拉斯市联合更新》（2024）与《乘客人口研究》——另加来自美国交通研究委员会（TRB）与环保署（EPA）的环境数据。",
        "历史与设计分析从 1996 年通车讲到全美最大的轻轨网络：93 英里以上轨道、四条线路（红、蓝、绿、橙）、13 座城市、700 多平方英里；2022 年启动的 DARTzoom 网络重构提高了发车频率，并把社区与轨道重新接上。乘客按出行目的分组——通勤者、学生、游客、以及没有车的居民——并以 Mockingbird 站作为案例研究：两条线交汇、门口就是公寓、商铺与办公楼，步行与骑行可达的半径让不开车的短途出行成为可能。",
        "改进按“乘客感受得多直接”排序：在高客流与换乘车站增加清洁频次，并提供移动端上报入口；改善照明、增加夜间巡逻、引入视频管理系统、在主要车站设置紧急呼叫按钮与交互式信息亭；在每个站台都提供实时信息显示，并让应用更可靠；提高高峰班次密度、收紧轨道与公交的衔接；至于最后一英里——扩大 GoLink 覆盖、建设带电动车充电的驻车换乘、并与社区一起改善本地骑行路线。",
        "以交通为导向的增长并非没有代价。车站附近的房产价值上升、开发随之而来，但住在繁忙车站旁的居民反映列车频繁带来的噪音，以及高峰与活动期间的拥挤。方案因此被修改为同时容纳两端：一边推进 TOD 开发，一边把邻里的生活质量当作设计任务的一部分——这也与 DART 自己的《移动枢纽设计导则》一致。",
        "设计概念用一座雕塑感的候车结构替代标准长椅与雨棚，让它同时承载三套系统：太阳能板构成几何形顶棚，一天之内投下不断变化的阴影；弧形表面把雨水导入长椅下方隐藏的过滤舱，用于车站清洁、绿化灌溉与景观水景；以及与本地艺术家和可持续工程师共同完成的绿植与公共艺术。",
        "研究要说明的是，DART 的价值既是社会性的也是环境性的，而不只是便利。近一半乘客的家庭年收入低于 5 万美元——对他们来说，这套系统关乎工作、教育与就医，是必需而非便利。美国的公共交通每年减少约 690 万公吨二氧化碳；一个人把 20 英里的往返通勤改为公共交通，每年可减少约 4800 磅二氧化碳；而交通部门约占全美温室气体排放的 28%。车站概念要做的，是把这些数字变成候车时看得见的东西。",
        "我依赖这套系统。作为在 SMU 读书、没有车的国际学生，住在 Mockingbird 站附近不是偏好，而是能去学校、能在城里活动的前提。研究一件每天都在用的东西，让抱怨变成了设计任务：干净、照明，以及一块会说真话的到站屏幕，都不是锦上添花——它们决定了“把车留在家里”这个选择能否成立。"
      ],
      lists: {
        2: ["93 英里以上轨道、四条线路、13 座城市、700 多平方英里", "近一半乘客家庭年收入低于 5 万美元", "美国公共交通每年减少约 690 万公吨二氧化碳（TRB）", "交通部门约占全美温室气体排放的 28%（EPA）"],
        7: ["既是遮阳也是雕塑的太阳能顶棚", "把雨水导入隐藏过滤舱回收再用", "与本地艺术家合作的本土绿植与公共艺术", "让车站读起来像公共空间，而不只是一个站台"]
      }
    }
  }
};

const ORDER = ["lactation", "travel", "arboretum", "ideo", "solostove", "dart"];

/* ------------------------------------------------------------------
   Media wiring.

   The design file drove this with fifteen ad-hoc booleans in
   buildChapters(); the same layout is expressed here as data.
   Keys are 0-indexed chapter numbers, so 2 = chapter "03".

   Every entry is one of:
     { img: path, alt, plain }   plain = no frame, no border
     { video: path, half, rate } half = 50% width, rate = playbackRate
     { slot: id, hint, ratio }   a fillable slot -> see SLOTS below
   ------------------------------------------------------------------ */
const CHAPTER_MEDIA = {
  lactation: {
    2: [{ slot: "story-lactation-03", hint: "Research artifacts — interview themes, affinity map" }],
    4: [{ video: "assets/media/lactation-process.mp4" },
        { slot: "story-lactation-05", hint: "Concept design" }],
    7: [{ slot: "story-lactation-08", hint: "The kit — bag, brochure, room map", ratio: "3292 / 1766" }]
  },
  travel: {
    2: [{ slot: "story-travel-03", hint: "Survey findings / persona boards" }],
    3: [{ slot: "story-travel-04", hint: "Screen flow & information architecture" },
        { img: "assets/work/travel-ia.jpg", alt: "Information architecture — five tabs", plain: true }],
    5: [{ slot: "story-travel-06", hint: "Iteration — before & after screens" }],
    6: [{ video: "assets/media/travel-demo.mp4", half: true }],
    7: [{ img: "assets/work/travel-screens.jpg", alt: "Luvora — final screens" }]
  },
  arboretum: {
    2: [{ img: "assets/work/arb-research.png", alt: "Primary research — 34 visitor interviews", plain: true }],
    4: [{ img: "assets/work/arb-ideation.png", alt: "The three prototyped experiences", plain: true }],
    6: [{ img: "assets/work/arb-route.jpg", alt: "Prototype route — Relaxing Garden Walk", plain: true }],
    7: [{ img: "assets/work/arb-final.jpg", alt: "Recommendation — Arboretum Connection Paths", plain: true }]
  },
  ideo: {
    2: [{ img: "assets/work/ideo-market.png", alt: "Market and competition analysis", plain: true }],
    4: [{ img: "assets/work/ideo-strategy.png", alt: "Transmedia communication strategy", plain: true }],
    7: [{ slot: "story-ideo-08", hint: "Campaign creatives — ads, song, series" }]
  },
  solostove: {
    2: [{ slot: "story-solostove-03", hint: "Research boards & interview quotes" }],
    4: [{ slot: "story-solostove-05", hint: "Concept board & individual sketches" }],
    7: [{ img: "assets/work/solo-final.png", alt: "Final cart design", plain: true },
        { video: "assets/media/solo-demo.mp4", rate: 1.8 }]
  },
  dart: {
    2: [{ slot: "story-dart-03", hint: "Field photos — Mockingbird Station" }],
    4: [{ img: "assets/work/dart-ideation.png", alt: "Mobility hub concepts", plain: true }],
    6: [{ img: "assets/work/dart-features.webp", alt: "Station customer features", plain: true }],
    7: [{ img: "assets/work/dart-final.png", alt: "Solar bench with rainwater reuse", plain: true }]
  }
};

/* Card covers in the Projects room, and the hero at the top of each story. */
const COVERS = {
  lactation: "assets/work/lactation-kit.png",
  travel:    "assets/work/travel-poster.jpg",
  arboretum: "assets/work/arb-final.jpg",
  ideo:      "assets/work/ideo-market.png",
  solostove: "assets/work/solo-final.png",
  dart:      "assets/work/dart-final.png"
};
const HEROES = {
  lactation: "assets/work/lactation-title.webp",
  travel:    "assets/work/travel-poster.jpg",
  arboretum: "assets/work/arb-overview.jpg",
  ideo:      "assets/work/ideo-title.webp",
  solostove: "assets/work/solo-title.webp",
  dart:      "assets/work/dart-final.png"
};

/* ------------------------------------------------------------------
   Fillable slots — the replacement for <image-slot>.

   The design tool kept dropped images in a .image-slots.state.json
   sidecar that the export did not include, so these arrived empty.
   Give a slot a path and it renders that image; leave it "" and it
   renders a labelled placeholder. This is the only place to edit.
   ------------------------------------------------------------------ */
const SLOTS = {
  "home-portrait":      "assets/portraits/portrait-about.jpg",
  "about-portrait":     "assets/portraits/portrait-home.jpg",
  "about-sketch":       "assets/portraits/portrait-work.png",
  "poster-2":           "assets/posters/poster-nature.jpg",
  "poster-3":           "assets/posters/poster-blooming.jpg",
  "poster-4":           "assets/posters/poster-flow-a.jpg",
  "poster-5":           "assets/posters/poster-flow-b.jpg",
  "story-lactation-03": "assets/work/lactation-facts.webp",
  "story-lactation-05": "assets/work/lactation-sketches.jpg",
  "story-lactation-08": "assets/work/lactation-kit-slide.webp",
  "story-travel-03":    "",
  "story-travel-04":    "assets/work/travel-flow.png",
  "story-travel-06":    "assets/work/travel-iteration.jpg",
  "story-ideo-08":      "assets/work/ideo-outcome.webp",
  "story-solostove-03": "assets/work/solo-research.webp",
  "story-solostove-05": "assets/work/solo-sketches.webp",
  "story-dart-03":      "assets/work/dart-map.webp"
};

/* Resume rows. { when, color, en, zh, advisor?, descEn?, descZh? } */
const RESUME_PROJECTS = [
  { when:"Feb — May 2026", color:"#C77FA6",
    en:"Super Bowl Advertising Campaign Planning for IDEO", zh:"为 IDEO 策划超级碗广告 Campaign",
    advisorEn:"Advisor: Andrew Elliott", advisorZh:"指导教师：Andrew Elliott",
    descEn:"Secondary research on IDEO's brand positioning and design-consulting industry trends via IBISWorld and Mergent; audience segmentation and positioning that translated human-centered design into commercial language; an integrated transmedia campaign across LinkedIn, YouTube, TikTok, Instagram, Facebook and WeChat, with creative concepts, content calendar, budget and a KPI framework across awareness, engagement and conversion.",
    descZh:"通过 IBISWorld 与 Mergent 完成对 IDEO 品牌定位与设计咨询行业趋势的二手研究；建立受众细分与品牌定位策略，把以人为本的设计理念转译为商业语言；设计横跨 LinkedIn、YouTube、TikTok、Instagram、Facebook 与微信的整合跨媒体方案，含创意概念、内容日历、预算与覆盖认知／互动／转化的 KPI 框架。" },
  { when:"Feb — May 2026", color:"#57A98A",
    en:"How might we improve customer engagement at the Dallas Arboretum", zh:"如何提升达拉斯植物园的顾客参与度",
    advisorEn:"Advisor: Prof. Jessica Burnham", advisorZh:"指导教师：Prof. Jessica Burnham",
    descEn:"On-site field observation of visitor behaviour to find design opportunities; a five-stop experience route with observation prompts and a sticker-collecting system; low- and high-fidelity prototypes in Figma, Illustrator and Photoshop; user testing and iteration, reaching a 75% conversion rate — three of four participants said the redesigned experience would bring them back.",
    descZh:"在园内实地观察访客行为，寻找设计机会；设计含观察提示与集章互动系统的五站体验路线；用 Figma、Illustrator 与 Photoshop 制作低保真与高保真原型；组织用户测试并迭代，转化率达 75%——四位参与者中有三位表示会因这段重新设计的体验再来。" },
  { when:"Aug — Dec 2025", color:"#C77FA6",
    en:"Campus Lactation Room Service Design for SMU", zh:"SMU 校园母乳喂养室服务设计",
    descEn:"Field observation and stakeholder interviews to surface pain points; journey mapping and service blueprinting to visualize service breakdowns across touchpoints; unified minimum room standards; human-centered booking, access and onboarding workflows supported by supervisor-facing resources and a Welcome Kit for returning parents; a four-dimensional proposal balancing usability, safety and administrative feasibility.",
    descZh:"通过实地观察与利益相关者访谈梳理核心痛点；用旅程地图与服务蓝图可视化各触点上的服务断裂；制定统一的房间最低标准；设计以人为本的预约、进入与引导流程，并配套面向主管的资源与给重返岗位父母的 Welcome Kit；最终形成兼顾易用性、安全性与管理可行性的四维方案。" },
  { when:"Aug — Dec 2025", color:"#7B8FD6",
    en:"Luvora — Smart Travel App Design", zh:"Luvora 智能旅行应用设计",
    advisorEn:"Advisor: Justin Childress", advisorZh:"指导教师：Justin Childress",
    descEn:"User interviews, competitive analysis and journey mapping to identify pain points in travel planning and personalization and to define the brand concept and feature set; information architecture and high-fidelity Figma prototypes with end-to-end flows, guided by “Travel Light, Love Life”; iterated through user testing across the full UX lifecycle.",
    descZh:"通过用户访谈、竞品分析与旅程地图识别旅行规划与个性化中的核心痛点，并确定品牌概念与功能集；完成信息架构与端到端交互的高保真 Figma 原型，以 “Travel Light, Love Life” 为主张；通过用户测试反复迭代，验证从研究到原型的完整体验闭环。" },
  { when:"Feb — May 2025", color:"#57A98A",
    en:"Public Transit Experience Redesign for DART", zh:"DART 公共交通体验重新设计",
    advisorEn:"Advisor: Justin Childress", advisorZh:"指导教师：Justin Childress",
    descEn:"Literature and case review of DART's operations and green-mobility contribution, identifying poor sanitation, unsafe night-time conditions and inefficient real-time information; proposals for cleaning protocols, lighting and digital displays; and a solar-powered smart bench integrating photovoltaic generation, rainwater harvesting, planting and public lighting.",
    descZh:"梳理关于 DART 运营与绿色出行贡献的文献与案例，识别卫生状况差、夜间不安全、实时信息获取低效等痛点；提出清洁流程、照明系统与移动／数字信息屏的针对性改进；并设计集光伏发电、雨水收集、绿植与公共照明于一体的太阳能智能候车长椅。" },
  { when:"Feb — May 2025", color:"#C77FA6",
    en:"Solo Stove Transport Cart — Product Design", zh:"Solo Stove 搬运推车 产品设计",
    advisorEn:"Advisor: Seth Orsborn", advisorZh:"指导教师：Seth Orsborn",
    descEn:"Secondary research and interviews with Solo Stove owners, an industrial designer and outdoor staff, which overturned the assumption that users transport their fire pit — identifying the backyard host as the primary user, with pain points in portability, storage and hot equipment; developed the persona, concepts and 3D models (Fusion 360) for a modular cart; delivered a full package of proposal, sketches, 3D models, a spec sheet and a functional prototype.",
    descZh:"通过二手研究与对 Solo Stove 用户、工业设计师及户外活动负责人的访谈，推翻了“用户会搬运火炉外出”的假设，确定“后院主人”为主要用户，识别便携、收纳与器材余温三方面的痛点；建立用户画像，并通过草图与 Fusion 360 建模推进模块化推车的设计；交付完整设计包，含概念提案、设计草图、三维模型、规格表与功能原型。" },
  { when:"Feb — May 2025", color:"#7B8FD6",
    en:"Birdhouse Design — Ecological Product Design", zh:"鸟屋设计 生态产品设计",
    advisorEn:"Advisor: JT Ringer", advisorZh:"指导教师：JT Ringer",
    descEn:"Researched avian habitats and behaviour through environmental analysis, identifying nesting requirements for space, safety and materials; combined natural observation, biomimicry and design experimentation to integrate natural elements with a made object.",
    descZh:"通过环境分析研究鸟类栖息地与行为，明确巢穴在空间、安全与材料上的需求；结合自然观察、环境分析、生物仿生与设计实验，把自然元素融入人造设计。" },
  { when:"Oct 2023 — Jan 2024", color:"#57A98A",
    en:"Nano-scale bionic swimming robot", zh:"纳米尺度仿生游动机器人",
    advisorEn:"Advisor: Dr. Zijie Qu", advisorZh:"指导教师：Dr. Zijie Qu",
    descEn:"Modelled low-Reynolds-number swimming dynamics to analyse micro-scale propulsion in liquid, focused on bacterial locomotion; designed bio-inspired artificial micro-swimmers; implemented computational models in code to evaluate their performance.",
    descZh:"建立低雷诺数游动动力学模型，分析微尺度物体在液体中的推进，聚焦细菌运动机制；基于仿生原理设计人工微游动体；用编程实现计算模型，评估设计与性能。" }
];

const RESUME_EXPERIENCE = [
  { when:"Aug 2026", color:"#C77FA6", en:"Media Planner · Global Education Institute", zh:"媒体策划 · Global Education Institute" },
  { when:"May 2026", color:"#57A98A", en:"Campus Recreation Photographer · SMU Dedman Center for Lifetime Sports", zh:"校园活动摄影师 · SMU Dedman Center for Lifetime Sports" },
  { when:"Mar — May 2026", color:"#7B8FD6", en:"60+ hours of volunteer service · The Dallas Arboretum and Botanical Garden", zh:"60 小时以上志愿服务 · 达拉斯植物园" },
  { when:"Dec 2025 — Feb 2026", color:"#C77FA6", en:"Lab Manual Editor · SMU Lyle", zh:"实验手册编辑 · SMU Lyle 工学院" },
  { when:"May 2025", color:"#57A98A", en:"Lifeguard · SMU Dedman Center for Lifetime Sports", zh:"救生员 · SMU Dedman Center for Lifetime Sports" },
  { when:"2020 — 2023", color:"#7B8FD6",
    en:"Vice Minister, Academic Department · International College Student Union, Shenyang University",
    zh:"学术部副部长 · 沈阳大学国际学院学生会",
    descEn:"Organized campus debate competitions and reading sessions, hosted major campus events, and assisted advisors with daily academic management. Also a member of the Traditional Quyi Arts Club (kuaiban, crosstalk, Jingyun dagu, Peking opera) and the Volleyball Club.",
    descZh:"组织策划校园辩论赛与读书分享会，主持校内大型活动与比赛，协助老师日常教学管理。同时是传统曲艺社（快板、相声、京韵大鼓、京剧）与排球社成员。" }
];

/* Projects room cards. */
const PROJECT_CARDS = [
  { key:"lactation", accent:"#C77FA6", kickerEn:"Service design · Research", kickerZh:"服务设计 · 设计研究",
    titleEn:"The Welcome Back Kit", titleZh:"欢迎回来礼包",
    blurbEn:"The campus lactation room experience, fixed before the door: a kit that lets supervisors support returning parents.",
    blurbZh:"在进门之前解决母乳喂养室的体验：一份礼包，让主管能支持重返岗位的父母。" },
  { key:"travel", accent:"#7B8FD6", kickerEn:"Mobile app · UX/UI", kickerZh:"移动应用 · 用户体验设计",
    titleEn:"Luvora", titleZh:"Luvora",
    blurbEn:"A travel app that holds the whole trip: a plan it builds for you, the bill, what to pack, and the photos after.",
    blurbZh:"装下整趟旅行的应用：替你生成的计划、账单、行前带什么，以及旅行之后的照片。" },
  { key:"arboretum", accent:"#57A98A", kickerEn:"Service design · Dallas Arboretum", kickerZh:"服务设计 · 达拉斯植物园",
    titleEn:"Cultivating Connection", titleZh:"培育连接",
    blurbEn:"Opt-in immersive experiences that get visitors to engage with the garden — researched and prototyped on site.",
    blurbZh:"自愿参与的沉浸式体验，让访客真正与花园互动——经过现场研究与原型测试。" },
  { key:"ideo", accent:"#C9922E", kickerEn:"Brand strategy · IDEO", kickerZh:"品牌策略 · IDEO",
    titleEn:"Design the Future Through Design Thinking", titleZh:"用设计思维设计未来",
    blurbEn:"A national campaign proposal for IDEO: audience portraits, transmedia storyline and a five-channel media plan.",
    blurbZh:"为 IDEO 撰写的全国性 Campaign 提案：受众画像、跨媒体叙事，以及五渠道媒介方案。" },
  { key:"solostove", accent:"#C8734E", kickerEn:"Product design · Solo Stove", kickerZh:"产品设计 · Solo Stove",
    titleEn:"A cart for the backyard host", titleZh:"为后院主人设计的推车",
    blurbEn:"Storage, mobility and a prep surface in one object — research moved the brief from the campsite to the patio.",
    blurbZh:"把收纳、移动与备餐台面放进同一个物件——研究把课题从营地移回了露台。" },
  { key:"dart", accent:"#4E8FA8", kickerEn:"Design research · DART", kickerZh:"设计研究 · DART",
    titleEn:"What a rail line does to a city", titleZh:"一条轨道对一座城市做了什么",
    blurbEn:"Dallas rail: how people use it, what it changes, what should improve — and a solar, rainwater-harvesting station concept.",
    blurbZh:"达拉斯轻轨：人们如何使用、它改变了什么、什么该改进——以及一个太阳能与雨水回收的车站概念。" }
];

/* Photography grid. Files were matched to these captions from the design file. */
const PHOTOS_PORTRAIT = [
  ["p01","Portrait with butterfly, close crop"], ["p07","Veil and red rose, studio portrait"],
  ["p03","Profile portrait with green butterfly"], ["p11","Reflection in water with cherries and flowers"],
  ["p02","Portrait in pale pink beside a fountain"], ["p09","Veil held in both hands, dark background"],
  ["p06","Portrait under violet light"], ["p21","Seated portrait among white doves"],
  ["p08","Two portraits mirrored around candlelight"], ["p10","Soft portrait with rose and cherries"],
  ["p22","Portrait with plush toys, warm light"], ["p23","Portrait at night under city lights"]
];
const PHOTOS_CAMPUS = [
  ["p12","Magician performing with fire at a campus show"], ["p14","Children seated on the floor during a performance"],
  ["p16","Portrait of a child laughing"], ["p15","Science demonstration with dry-ice fog"],
  ["p17","Portrait of a dog on the floor"], ["p04","Candid portrait in warm indoor light"],
  ["p13","Caruth Hall and the Hillcrest Foundation Amphitheater"], ["p05","Candid portrait, smiling"],
  ["p19","Caruth Hall portico through the trees"], ["p18","Caruth Hall rotunda entrance"],
  ["p20","Caruth Hall with the cupola behind the leaves"]
];
