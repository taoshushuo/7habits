import React, { useState } from 'react';
import { 
  BookOpenCheck, 
  Sparkles, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  Search, 
  Bookmark, 
  Lightbulb, 
  Quote, 
  Brain, 
  UserCheck, 
  Compass, 
  Clock, 
  HeartHandshake, 
  Users, 
  MessageSquare, 
  Zap, 
  RefreshCw,
  Briefcase,
  Home,
  User,
  GraduationCap,
  AlertTriangle,
  ArrowRight,
  ShieldAlert,
  Layers,
  HelpCircle,
  ArrowLeft,
  LayoutGrid
} from 'lucide-react';

export interface ScenarioMigration {
  domain: '💼 职场管理与团队协同' | '🏠 家庭沟通与亲密关系' | '🌱 个人成长与精力管理' | '🎓 学习突破与认知进化';
  scenarioTitle: string;
  painPoint: string;
  paradigmShift: string;
  actionSOP: string[];
}

export interface AntiPattern {
  misconception: string;
  truth: string;
  correction: string;
}

export interface InterpretationModule {
  id: string;
  moduleNumber: string;
  title: string;
  englishTitle: string;
  habitTag?: string;
  category: '基础与思维转维' | '个人领域的成功' | '公众领域的成功' | '自我提升与复盘';
  iconName: string;
  coreEssence: string;
  goldenQuote: string;
  keyConcepts: {
    conceptName: string;
    subtitle: string;
    explanation: string;
    actionableKey: string;
  }[];
  scenarioMigrations: ScenarioMigration[];
  antiPatterns: AntiPattern[];
  practicalTakeaways: string[];
  reflectionQuestion: string;
}

export const BOOK_INTERPRETATION_MODULES: InterpretationModule[] = [
  {
    id: 'module-0',
    moduleNumber: '模块一',
    title: '由内而外：思维定式与品格基石',
    englishTitle: 'Inside-Out: Paradigms & Character Ethic',
    category: '基础与思维转维',
    iconName: 'Brain',
    coreEssence: '真正的效能提升不是学习表面的人际话术或速成技巧，而是深入内心重塑品格，实现思维定式（Paradigm Shift）的转维，坚持“由内而外”的成长路径。',
    goldenQuote: '“思维定式是人们看待世界的方式——不是观察眼前的世界，而是观察你心目中的世界。”',
    keyConcepts: [
      {
        conceptName: '品格伦理 vs 个性伦理',
        subtitle: 'Character Ethic vs Personality Ethic',
        explanation: '近百年的成功学书籍过度强调“个性伦理”（人际技巧、公关形象、速成权谋），这如同树木的枝叶；而一战前上百年的成功论述则强调“品格伦理”（诚信、谦逊、勤勉、忠诚、节制），这才是树木深扎的根基。没有品格作支撑，技巧只是伪装。',
        actionableKey: '停止寻求“3秒搞定人际关系”的速成捷径，转而锤炼诚信与可预测的品格。'
      },
      {
        conceptName: '思维定式与转维',
        subtitle: 'Paradigms & Paradigm Shift',
        explanation: '思维定式是我们看世界的“信念地图”。地图如果印错了，你越努力、跑得越快，反而离目标越远。思维转维（Paradigm Shift）就是重新绘制准确的地图，实现认知维度的跃迁。',
        actionableKey: '当遇到困境时，先问自己：“我是不是拿着一张错误的地图在看这件事？”'
      },
      {
        conceptName: '由内而外 (Inside-Out)',
        subtitle: 'The Inside-Out Approach',
        explanation: '“由外而内”（Outside-In）的人总是抱怨外界、期望别人先改变；“由内而外”（Inside-Out）的人明白：要想拥有和谐的婚姻，先做能带来阳光的伴侣；要想团队高效，先做守信的领导者。',
        actionableKey: '把焦距从“他应该怎么做”收回到“我现在能主动改变什么”。'
      },
      {
        conceptName: '效能的定义：P/PC 平衡',
        subtitle: 'Production / Production Capability Balance',
        explanation: '效能（Effectiveness）包含两个要素：P（产出，如金钱、业绩）与 PC（产能，如资产、健康、团队关系）。只顾下金蛋（P）而杀鸡取卵（破坏 PC），最终会导致系统全面崩溃。',
        actionableKey: '在追求短期业绩成果（P）的同时，必须持续投资保养生产工具与关系（PC）。'
      }
    ],
    scenarioMigrations: [
      {
        domain: '💼 职场管理与团队协同',
        scenarioTitle: '团队跨部门协作推诿、进度拖延',
        painPoint: '抱怨对方部门不配合，认为“都是他们的错，他们不改我们没办法推动”。',
        paradigmShift: '从【由外而内：等待对方改变】转维为【由内而外：我先建立可信度，主动厘清接口与共同利益】。',
        actionSOP: [
          '主动梳理本部门可以预先提供的标准数据接口，降低对方配合门槛。',
          '与对方负责人面对面沟通，了解对方部门目前的考核KPI与痛点。',
          '在沟通中展示本部门的品格诚信，用行动而非指责建立共同契约。'
        ]
      },
      {
        domain: '🏠 家庭沟通与亲密关系',
        scenarioTitle: '伴侣感情变淡，经常因为家务和孩子教育争吵',
        painPoint: '指责伴侣不体贴、不爱家，希望对方“按我的标准立刻改正”。',
        paradigmShift: '从【希望伴侣先变成完美伴侣】转维为【自己先做一个充满关爱、尊重与理解的伴侣】。',
        actionSOP: [
          '连续 7 天不抱怨对方的缺点，改为每天记录并表达对伴侣的一个具体感谢。',
          '主动承担一项对方最头疼的家务，作为无条件的“情感存款”。',
          '在讨论孩子教育前，先放下自己的固执，真诚倾听伴侣内心的焦虑。'
        ]
      },
      {
        domain: '🌱 个人成长与精力管理',
        scenarioTitle: '长期熬夜加班导致身体亚健康、精神焦虑',
        painPoint: '认为“行业太卷，我不加班就会被淘汰”，把身体变差归咎于环境。',
        paradigmShift: '从【牺牲产能（PC身体）换取产出（P工作）】转维为【守护PC才能持续输出高质量P】。',
        actionSOP: [
          '将运动与睡眠重新定义为最核心的“生产力投资”，而非闲暇时的奢侈品。',
          '设置晚上 11 点强制断网关机机制，保护身体资产。',
          '提升工作时间的专注于 Q2 深度工作，用高效率替代低效拖延式加班。'
        ]
      }
    ],
    antiPatterns: [
      {
        misconception: '误以为“由内而外”就是凡事都怪自己、盲目自责内卷。',
        truth: '“由内而外”是掌控自己的责任与选择权，而非盲目承担不属于自己的罪责。',
        correction: '区分关注圈与影响圈，在影响圈内积极努力，对外界不可控因素保持平静。'
      },
      {
        misconception: '以为学了几套高情商话术和心理学技巧，就能快速搞定复杂人际关系。',
        truth: '技巧若缺乏深厚诚信的品格支撑，很快就会被识破为虚伪的算计与操纵。',
        correction: '把 80% 的精力用于提升品格、履行承诺，20% 的精力放在沟通技巧上。'
      }
    ],
    practicalTakeaways: [
      '梳理自己的核心动机，区别表面话术（个性伦理）与内在品格（品格伦理）。',
      '在面对冲突时，保持对自身“思维定式”的觉察，主动寻找并刷新认知地图。',
      '践行“由内而外”：先改善自己的独立品格，再寻求人际关系的突变。'
    ],
    reflectionQuestion: '在你目前最感焦虑的一个难题中，你是否正试图用“由外而内”（要求别人变）的方法解决问题？如果换成“由内而外”，你第一步可以改变什么？'
  },

  {
    id: 'module-1',
    moduleNumber: '模块二',
    title: '习惯一：积极主动 —— 操之在我',
    englishTitle: 'Habit 1: Be Proactive',
    habitTag: '习惯一',
    category: '个人领域的成功',
    iconName: 'UserCheck',
    coreEssence: '人不仅有选择的自由，更有对自身生命完全负责的义务。在刺激与回应之间，存在着选择的自由，这是人类四大独特天赋的体现。',
    goldenQuote: '“除非你同意，否则没有任何人能伤害你；未经你的同意，他们无法剥夺你的尊严。”',
    keyConcepts: [
      {
        conceptName: '刺激与回应之间的选择自由',
        subtitle: 'Freedom to Choose between Stimulus & Response',
        explanation: '消极被动者被动响应“刺激”（情绪受天气、别人态度决定）；积极主动者在“刺激”与“回应”之间保留了短暂的暂停，动用自我意识、想象力、良知和独立意志做出最具效能的选择。',
        actionableKey: '受到批评或情绪被激怒时，按下心中 3 秒钟的“Pause 暂停键”。'
      },
      {
        conceptName: '人类四大独特天赋',
        subtitle: 'Four Unique Human Endowments',
        explanation: '① 自我意识（客观审视自身思维的能力）；② 想象力（超越现实创造新事物的能力）；③ 良知（深刻感知善恶与原则的能力）；④ 独立意志（基于原则克服阻力行动的能力）。',
        actionableKey: '在决定行动前，同时调用良知与想象力，而不单凭本能情绪应答。'
      },
      {
        conceptName: '影响圈 vs 关注圈',
        subtitle: 'Circle of Influence vs Circle of Concern',
        explanation: '关注圈是你关心但无法控制的事（天气、股市、他人性格）；影响圈是你能够改变的事（自己的习惯、态度、技能）。聚焦影响圈，你的正能量会让影响圈向外辐射变大。',
        actionableKey: '每天记录并清理你的“抱怨清单”，把 80% 精力投入到影响圈行动中。'
      },
      {
        conceptName: '语言转维与承诺恪守',
        subtitle: 'Proactive Language & Making Commitments',
        explanation: '积极主动者的语言是“我可以”、“我选择”、“我来准备”；消极被动者的语言是“我不得不”、“如果他变了就好了”。积极主动最核心的表现是立下并恪守一个微小的承诺。',
        actionableKey: '连续 30 天，绝不说“我不得不”，并每天完成一个 100% 恪守的微小承诺。'
      }
    ],
    scenarioMigrations: [
      {
        domain: '💼 职场管理与团队协同',
        scenarioTitle: '面对公司突如其来的架构调整或裁员危机',
        painPoint: '陷入恐慌与愤怒，每天与同事讨论公司八卦，工作效率严重滑坡。',
        paradigmShift: '从【关注圈：抱怨公司政策与市场大环境】转维为【影响圈：提升个人核心技能与不可替代性】。',
        actionSOP: [
          '立刻停止参与茶水间的消极八卦讨论（削减关注圈消耗）。',
          '盘点个人核心技能，列出未来 30 天可完成的业务高光项目（聚焦影响圈）。',
          '主动找上级沟通，提出针对新架构下的业务优化提案，展现主动担当。'
        ]
      },
      {
        domain: '🏠 家庭沟通与亲密关系',
        scenarioTitle: '伴侣今天情绪不好，回家后说话带刺或者冷漠',
        painPoint: '情绪被瞬间点燃，立刻回击或陷入冷战，导致家庭气氛冰封。',
        paradigmShift: '从【刺激-回应直接联动（以牙还牙）】转维为【使用选择的自由（暂停-同理包容）】。',
        actionSOP: [
          '深呼吸 3 秒，在心中对对自己说：“这是他的情绪，我有选择回应方式的自由”。',
          '倒一杯温水递给伴侣，关切询问：“今天工作累了吗？需要我听你说说吗？”',
          '用积极主动的温暖化解冰霜，避免陷入互相伤害的消极循环。'
        ]
      },
      {
        domain: '🎓 学习突破与认知进化',
        scenarioTitle: '面对难度极高的新技能（如 AI 工具/编程/财报）学习受挫',
        painPoint: '认为自己“没有天赋/年纪大了学不会”，产生逃避心理。',
        paradigmShift: '从【被动消极语言：我学不会】转维为【积极主动语言：我选择拆解问题，每天攻克一个小知识点】。',
        actionSOP: [
          '替换口头禅：将“太难了”改为“我暂时还没掌握方法”。',
          '制定最小可行性学习微习惯：每天专注学习 20 分钟并做笔记。',
          '对学习成果立下每周践行承诺，逐步积累成就感与自信。'
        ]
      }
    ],
    antiPatterns: [
      {
        misconception: '误以为“积极主动”就是逞强揽包袱，不拒绝任何不合理要求。',
        truth: '积极主动是对自己的目标与价值观负责，懂得基于原则坚定而优雅地拒绝 Q3 干扰。',
        correction: '区分主动担当与盲目讨好，保持边界感。'
      },
      {
        misconception: '以为关注圈的事可以完全装作不知道、冷漠对待。',
        truth: '关注圈的事并非不重要，而是你无法通过抱怨改变它，只能通过扩大影响圈间接作用。',
        correction: '关注大局，但行动始终聚焦在影响圈。'
      }
    ],
    practicalTakeaways: [
      '用“我选择”代替“我不得不”，重握生命的主导权。',
      '面对挫折时，快速识别属于关注圈还是影响圈，立即启动影响圈内的改善行动。',
      '通过对小事立下承诺并严格恪守，逐步建立自信与个人诚信。'
    ],
    reflectionQuestion: '过去 24 小时内，你是否使用过“我没办法/是他逼我的”等消极语言？你现在打算如何用积极主动的行动来改写这个局面？'
  },

  {
    id: 'module-2',
    moduleNumber: '模块三',
    title: '习惯二：以终为始 —— 愿景与自我领导',
    englishTitle: 'Habit 2: Begin with the End in Mind',
    habitTag: '习惯二',
    category: '个人领域的成功',
    iconName: 'Compass',
    coreEssence: '万物皆有两次创造。以终为始是关于自我领导（Self-Leadership）的习惯，要求我们厘清人生终极愿景，以不变的原则为中心，书写属于自己的个人使命宣言。',
    goldenQuote: '“效率是把事情做对（Do things right），效能则是做对的事情（Do the right things）。”',
    keyConcepts: [
      {
        conceptName: '两次创造法则',
        subtitle: 'The Law of Two Creations',
        explanation: '一切事物都是先在头脑中设计（第一代创造：智力/设计），然后在现实中建造（第二代创造：体力/实践）。如果不进行主动的第一代创造，你的生命就会被他人的剧本和环境无意识地改写。',
        actionableKey: '在启动任何项目或人生规划前，先在纸上勾勒出最终成果的清晰蓝图。'
      },
      {
        conceptName: '领导 vs 管理',
        subtitle: 'Leadership vs Management',
        explanation: '管理是顺着梯子快速向上爬；而领导是确认梯子是否搭在了正确的墙上。许多人忙于把梯子爬得很高效，却发现搭错了墙（方向性错误）。',
        actionableKey: '每周抽出时间做“领导视角”复盘，确认自己的努力方向是否偏离初衷。'
      },
      {
        conceptName: '原则中心 vs 各种中心',
        subtitle: 'Principle-Centered Living',
        explanation: '以金钱、工作、配偶、名利或敌人为中心，生活会因外界波动而剧烈摇摆；唯有以不变的自然法则与品格“原则”为中心，才能获得恒久的安全感、人生方向、智慧与力量。',
        actionableKey: '审视你做决策时的终极依据：是怕别人不高兴，还是符合你的核心原则？'
      },
      {
        conceptName: '个人使命宣言',
        subtitle: 'Personal Mission Statement',
        explanation: '个人使命宣言是人生的“宪法”。它明确了你想成为什么样的人（品格）、想做出什么成就（贡献），以及你据以立身的原则。',
        actionableKey: '将个人使命宣言拆解到不同的生活角色（如：父母、工程师、健康追求者）中落地。'
      }
    ],
    scenarioMigrations: [
      {
        domain: '💼 职场管理与团队协同',
        scenarioTitle: '新项目启动，团队成员方向不一、各忙各的',
        painPoint: '大家陷入琐碎细节的“执行忙碌”，但交出的结果与客户期望相去甚远。',
        paradigmShift: '从【直接投入第二代创造（体力干活）】转维为【先做好第一代创造（明确定义终局交付物与验收标准）】。',
        actionSOP: [
          '在启动会上与所有核心成员共同描绘“项目成功时的具体画面与验收KPI”。',
          '形成一页纸的项目使命与里程碑蓝图，作为项目研发的北极星。',
          '在日常对齐时，反复询问：“我们当下的操作是否服务于最初的终局蓝图？”'
        ]
      },
      {
        domain: '🌱 个人成长与精力管理',
        scenarioTitle: '30 岁后的职业焦虑，不知道未来 5 年该往哪里走',
        painPoint: '每天被 KPI 和月度房贷追着跑，感觉像是在别人的剧本里打工，内心空虚。',
        paradigmShift: '从【以金钱/眼前的职级为中心】转维为【撰写个人使命宣言，以自我原则与终极贡献为中心】。',
        actionSOP: [
          '做“追悼会冥想”：想象自己八十岁时，希望挚友与家人如何评价自己的人生。',
          '提炼出 3-5 条不随外界环境动摇的底线原则（如：诚信、持续学习、家庭陪伴）。',
          '根据个人使命宣言，筛选并砍掉不符合长远愿景的无效社交与兼职机会。'
        ]
      },
      {
        domain: '🏠 家庭沟通与亲密关系',
        scenarioTitle: '家庭理财与买房/教育决策分歧巨大',
        painPoint: '夫妻双方为了细枝末节的开支互相责备，陷入无休止的情绪内耗。',
        paradigmShift: '从【纠结于琐碎决策】转维为【共同制定家庭愿景宣言与财务原则】。',
        actionSOP: [
          '安排一次温馨的晚餐，共同讨论：“我们希望建立一个怎样的家庭文化与财务安全网？”',
          '起草一份简短的《家庭愿景协议》，明确家庭的核心价值观。',
          '将买房、选学校等重大决策对照家庭愿景协议进行客观评估。'
        ]
      }
    ],
    antiPatterns: [
      {
        misconception: '误以为使命宣言写完后就可以一劳永逸挂在墙上当作口号。',
        truth: '使命宣言是一份活的文件，需要定期复盘、修正并融入每周规划中。',
        correction: '每周规划时重新阅读使命宣言，让它指导日常行为。'
      },
      {
        misconception: '以为以终为始会导致缺乏灵活性，无法应对突发变化。',
        truth: '有了明确的原则中心与终极愿景，你反而能在面对变化时更快调整航向，而不迷失方向。',
        correction: '保持目标的坚定性与策略的灵活性。'
      }
    ],
    practicalTakeaways: [
      '想象自己八十岁生日聚会上的场景，明确希望亲友对你品格与贡献的真实评价。',
      '撰写并迭代自己的个人使命宣言，使其成为所有重大决策的终极判准。',
      '确保项目或每日工作都有清晰的第一代创造（智力蓝图）再启动执行。'
    ],
    reflectionQuestion: '如果你现在手头的忙碌工作是一把梯子，它是否搭在了符合你人生终极价值观的正确墙壁上？'
  },

  {
    id: 'module-3',
    moduleNumber: '模块四',
    title: '习惯三：要事第一 —— 时间管理与自我管理',
    englishTitle: 'Habit 3: Put First Things First',
    habitTag: '习惯三',
    category: '个人领域的成功',
    iconName: 'Clock',
    coreEssence: '习惯三是习惯一（意志力）和习惯二（愿景）的体力创造与现实落实。核心是自我管理，摒弃紧急偏执，将最大精力聚焦于第 II 象限（重要不紧急）事项。',
    goldenQuote: '“要事不能顺从次要的事，也不应受制于紧急的事。”',
    keyConcepts: [
      {
        conceptName: '时间管理四象限矩阵',
        subtitle: 'The Time Management Matrix (Q2 Focus)',
        explanation: '时间分为 Q1（紧急重要：危机）、Q2（不紧急重要：预防/规划/磨刀）、Q3（紧急不重要：干扰）、Q4（不紧急不重要：浪费）。高效能人士控制 Q1，砍掉 Q3/Q4，把 60%-80% 精力投入 Q2。',
        actionableKey: '每天早晨优先排定 1-2 项 Q2 核心事项，并在最精力充沛时完成它。'
      },
      {
        conceptName: '以周为单位的周计划六步法',
        subtitle: 'Weekly Organizing (6-Step Framework)',
        explanation: '日计划视角太窄容易救火，月计划太远难以操盘。以“周”为单位进行规划是效能黄金平衡点：明确角色 -> 确定 Q2 目标 -> 周排程 -> 每日调整。',
        actionableKey: '每周日晚上预留 30 分钟，按照“角色-Q2目标”进行下周规划。'
      },
      {
        conceptName: '充分信任型授权',
        subtitle: 'Stewardship Delegation vs Gofer Delegation',
        explanation: '“指令型授权”（Gofer）微观管理过程，累死管理者；“充分信任型授权”（Stewardship）关注终极结果，明确5要素（预期结果、规范、资源、责任、后果），让下属发挥创造力。',
        actionableKey: '在委派工作时，只规定结果标准与底线，把具体做法交给被授权者。'
      }
    ],
    scenarioMigrations: [
      {
        domain: '💼 职场管理与团队协同',
        scenarioTitle: '管理者每天被琐碎弹窗和突发邮件打断，忙到深夜',
        painPoint: '整天都在救火（Q1/Q3），没有时间做团队战略规划与流程优化（Q2），团队整体产能底下。',
        paradigmShift: '从【响应式救火者（以紧急度驱动）】转维为【Q2 架构师（预留大块时间，做充分信任型授权）】。',
        actionSOP: [
          '每天设立 2 小时无打扰“深度工作块”（Block Time），关闭微信与邮件提示。',
          '将重复性日常事务通过“充分信任型授权”交由下属办理，明确预期结果与底线。',
          '对非核心部门的临时插队需求，学会坚定而礼貌地提出顺延或拒绝。'
        ]
      },
      {
        domain: '🌱 个人成长与精力管理',
        scenarioTitle: '计划运动、阅读和学英语，但总说“今天太忙没时间”',
        painPoint: '把提升自己的事排在“等有空的时候”，但时间总是被手机刷视频（Q4）和突发杂事占用。',
        paradigmShift: '从【在日程表里找空档（Fill in the gaps）】转维为【先把大石头（Q2要事）放进水桶，再填小沙子】。',
        actionSOP: [
          '每周日晚把運動和阅读直接预约进日历，设置为“不可取消的约会”。',
          '每天起床后第一小时，不看微信消息，先完成 30 分钟 Q2 个人更新。',
          '卸载低质量娱乐 App，大幅减少 Q4 消耗。'
        ]
      },
      {
        domain: '🎓 学习突破与认知进化',
        scenarioTitle: '备考或攻克难题时陷入“假勤奋”，做了很多笔记但没效果',
        painPoint: '把时间花在抄写和整理好看的排版（Q3/Q4），逃避真正费脑的深度思考与刷真题（Q2）。',
        paradigmShift: '从【追求形式上的忙碌感】转维为【直面要事：主动攻克高难度知识卡点】。',
        actionSOP: [
          '运用费曼学习法，把最难理解的核心概念用自己的话讲出来（Q2 核心要事）。',
          '将备考任务拆解为每周的角色目标（如：本周作为“逻辑解题者”完成3个难点模块）。',
          '拒绝无意义的资料收集与精美排版，聚焦于知识的真正迁移。'
        ]
      }
    ],
    antiPatterns: [
      {
        misconception: '以为要事第一就是把每天的时间表排得满满当当、连轴转。',
        truth: '要事第一是关于选择和拒绝的艺术，留白与 Q2 规划比塞满日程更重要。',
        correction: '日程表保留 20% 的弹性缓冲时间应对突发情况。'
      },
      {
        misconception: '授权之后完全放手不管，等结果差了再发脾气。',
        truth: '充分信任型授权需要前期明确规范、资源与责任考评时间点，是“有监控的信任”。',
        correction: '在授权五要素中设立明确的中途 Checkpoint。'
      }
    ],
    practicalTakeaways: [
      '学会对表面紧迫但实际上不重要的 Q3 事务，优雅坚定地表达“不”。',
      '建立 Q2 块时间（Block Time），在此期间屏蔽微信与临时干扰，专注深度工作。',
      '通过充分信任型授权提升团队总产能，释放管理者的高维精力。'
    ],
    reflectionQuestion: '在你的生活或工作中，有哪一件事情如果你持续坚持去做（比如每天运动、每周阅读、建立人际信任），将会对你的生命带来巨大的积极改观？它为什么现在还没成为你的优先级？'
  },

  {
    id: 'module-4',
    moduleNumber: '模块五',
    title: '公众领域的成功：情感账户与信任大厦',
    englishTitle: 'Public Victory: Emotional Bank Account',
    category: '公众领域的成功',
    iconName: 'HeartHandshake',
    coreEssence: '没有独立的自我（习惯一二三），就没有高质量的互赖（习惯四五六）。人际信任的建立如同在“情感账户”中进行日常存款，高信任是所有高效合作的润滑剂。',
    goldenQuote: '“在人际交往中，微小的事情往往就是最伟大的事情。”',
    keyConcepts: [
      {
        conceptName: '情感账户 (Emotional Bank Account)',
        subtitle: 'Building Trust Investments',
        explanation: '情感账户比喻人际关系中的信任储备。每次真诚理解、信守承诺、微小关怀都是“存款”；每一次粗鲁、失信、傲慢、背后议论都是“大额提款”。存款越丰厚，沟通成本越低。',
        actionableKey: '针对核心干系人（伴侣/核心下属/关键客户），保持定期的信誉存款。'
      },
      {
        conceptName: '六大核心存款行为',
        subtitle: 'Six Primary Deposits',
        explanation: '① 理解他人（最大的存款）；② 注意微小的关怀与礼貌；③ 信守承诺；④ 明确彼此的期望（避免误解）；⑤ 保持诚恳忠诚（不在背后议论人）；⑥ 提款时勇于真诚致歉。',
        actionableKey: '在背后谈论他人时，如同当面谈论一样恪守忠诚品格。'
      },
      {
        conceptName: '问题的本质是契机',
        subtitle: 'Problems are Deposit Opportunities',
        explanation: '在互赖关系中，遇到的摩擦和难题不应被视为烦人的障碍，而应被看作深入理解对方、增加情感账户存款的黄金契机。',
        actionableKey: '当对方情绪爆发或遇到难题时，敏锐感知并将其转化为深度存款时机。'
      }
    ],
    scenarioMigrations: [
      {
        domain: '💼 职场管理与团队协同',
        scenarioTitle: '新任管理者接手老团队，成员戒备心强、推动工作吃力',
        painPoint: '管理者一上来就发号施令，导致下属消极怠工、私下抱怨。',
        paradigmShift: '从【凭职权压人（强制提款）】转维为【先建立高信任的情感账户（真诚存款）】。',
        actionSOP: [
          '与每位团队成员进行 1v1 倾听沟通，了解他们的个人职业诉求与困难（理解他人）。',
          '在团队面前公开兑现一个微小的福利承诺（信守承诺）。',
          '不在任何下属面前议论其他同事的短处，展现高度忠诚度。'
        ]
      },
      {
        domain: '🏠 家庭沟通与亲密关系',
        scenarioTitle: '青春期孩子闭门不沟通，对父母的关心反感抵触',
        painPoint: '父母过去充斥着“说教、批评与打压”（持续大额提款），导致情感账户严重透支。',
        paradigmShift: '从【强行管教】转维为【长期的无条件理解与微小关怀（修复情感账户）】。',
        actionSOP: [
          '停止任何形式的居高临下式说教与批评，承认过去的沟通失误。',
          '关注孩子感兴趣的领域（如游戏/动漫），给予尊重的心理空间。',
          '每天做微小存款（递一杯牛奶、一句温暖的晚安），不附加任何条件。'
        ]
      },
      {
        domain: '🌱 个人成长与精力管理',
        scenarioTitle: '与重要合作伙伴产生严重合同纠纷或误会',
        painPoint: '双方剑拔弩张，准备走诉讼流程，合作关系濒临破裂。',
        paradigmShift: '从【互相伤害与防御】转维为【明确彼此隐含期望 + 勇于真诚道歉】。',
        actionSOP: [
          '约对方在私密安静的环境面对面沟通，首先对自己的沟通纰漏真诚致歉。',
          '将双方最初合作时的“隐含期望”逐条摆上桌面重新对齐。',
          '以修复情感账户为先导，重新签署补充双赢协议。'
        ]
      }
    ],
    antiPatterns: [
      {
        misconception: '以为“存款”就是功利性地送礼、阿谀奉承讨好对方。',
        truth: '虚伪的奉承是最严重的大额提款，真正的存款来自真诚的品格、尊重与理解。',
        correction: '保持内心的真诚与正直，做发自内心的存款。'
      },
      {
        misconception: '以为情感账户存了一次就可以终身享受，不需要持续维护。',
        truth: '情感账户如同植物，不持续浇水就会枯萎，日常的忽略本身就是隐性提款。',
        correction: '将定期存款制度化，融入日常微小的习惯中。'
      }
    ],
    practicalTakeaways: [
      '明确在所有重要人际关系中，没有“小事”——微小的冷漠都是大额提款。',
      '在合作启动前，彻底明确双方的隐含期望，防止事后预期破裂。',
      '犯错时放下骄傲，迅速、真诚地道歉，止住情感账户透支。'
    ],
    reflectionQuestion: '在你最重要的三个人际关系中，哪一个账户目前处于“低额存款”或“透支”状态？你今天可以做哪一件具体的“存款”动作？'
  },

  {
    id: 'module-5',
    moduleNumber: '模块六',
    title: '习惯四：双赢思维 —— 互利共赢与富足心态',
    englishTitle: 'Habit 4: Think Win-Win',
    habitTag: '习惯四',
    category: '公众领域的成功',
    iconName: 'Users',
    coreEssence: '双赢不是简单的妥协或好人主义，而是一种基于“富足心态”的坚定哲学。要求在人际关系中追求互利共赢，若无法达成双赢，则宁可选择“无协议则不合（No Deal）”。',
    goldenQuote: '“双赢不是技术，而是基于高尚品格与人际信任的处世哲学。”',
    keyConcepts: [
      {
        conceptName: '六大人际模式',
        subtitle: 'Six Paradigms of Human Interaction',
        explanation: '① 双赢（Win-Win）；② 赢/输（Win-Lose：零和博弈/竞争）；③ 输/赢（Lose-Win：讨好委屈）；④ 输/输（Lose-Lose：玉石俱焚）；⑤ 独赢（Win：自私）；⑥ 双赢或无协议（Win-Win or No Deal）。',
        actionableKey: '在谈判或合作前，将“双赢或不合”确立为坚定的底线态度。'
      },
      {
        conceptName: '富足心态 vs 匮乏心态',
        subtitle: 'Abundance Mentality vs Scarcity Mentality',
        explanation: '匮乏心态者认为“蛋糕只有这么大，别人多了我就少了”，导致嫉妒与内耗；富足心态者坚信“资源与机会是无限的，每个人都能分享果实”，乐于分享名声、权力与收益。',
        actionableKey: '真心为竞争对手或同事的卓越成就与奖项鼓掌喝彩。'
      },
      {
        conceptName: '双赢协议的五要素',
        subtitle: 'Five Performance Elements of Win-Win Agreement',
        explanation: '① 预期结果（明确干什么与质量）；② 指导方针（明确评估标准与底线）；③ 可用资源（人力/财务/技术）；④ 责任归属（考评时间与标准）；⑤ 奖惩后果（结果带来的利弊）。',
        actionableKey: '用清晰的书面或口头“双赢协议”替代传统的单向指令管理。'
      }
    ],
    scenarioMigrations: [
      {
        domain: '💼 职场管理与团队协同',
        scenarioTitle: '商业谈判或供应商采购价格僵持不下',
        painPoint: '采购极力压价（Win-Lose），供应商偷工减料（Lose-Win/Lose-Lose），合作难以为继。',
        paradigmShift: '从【零和博弈砍价】转维为【共同把蛋糕做大，制定双赢协议】。',
        actionSOP: [
          '深入了解供应商的真实成本结构与回款痛点。',
          '提出“长短期阶梯采购量 + 优先结算”换取供应商的高品质让利。',
          '在合同中明确双赢五要素（明确质量指标、奖励分红机制与惩罚底线）。'
        ]
      },
      {
        domain: '🏠 家庭沟通与亲密关系',
        scenarioTitle: '周末休假，丈夫想看球赛，妻子想去逛街聚会',
        painPoint: '一方强行妥协（Lose-Win）积攒怨气，或者大吵一架谁也没去成（Lose-Lose）。',
        paradigmShift: '从【二选一竞争】转维为【探寻双方背后的真实需求，寻求 Win-Win 或无协议】。',
        actionSOP: [
          '表达同理心：了解妻子想要放松社交的需求，妻子理解丈夫需要放松看球的渴望。',
          '设计双赢方案：下午陪妻子逛街，晚上妻子与闺蜜聚餐，丈夫在家看球赛。',
          '若时间冲突无法调和，坦诚协议“本周分头行动，下周共同安排出行”。'
        ]
      },
      {
        domain: '🌱 个人成长与精力管理',
        scenarioTitle: '同干事同事升职加薪，自己内心酸溜溜与焦虑',
        painPoint: '受困于匮乏心态，把同事的成功看作对自己的威胁，产生妒忌与排斥。',
        paradigmShift: '从【匮乏心态：资源是有限的零和游戏】转维为【富足心态：市场空间广阔，别人的卓越值得学习】。',
        actionSOP: [
          '主动向升职同事送上真诚的祝贺，并请教其优秀的经验（向优秀者靠拢）。',
          '关注自身的价值创造与成长，而非盯着他人的盘子。',
          '在团队中主动分享知识与资源，用富足心态赢得更多合作机会。'
        ]
      }
    ],
    antiPatterns: [
      {
        misconception: '误以为“双赢”就是折中妥协、各让一步（如 50-50 割肉）。',
        truth: '妥协往往是低信任下的无奈举措，真正的双赢是创造出 100%-100% 双方满意的创新方案。',
        correction: '不满足于低质量妥协，积极寻找第三条道路。'
      },
      {
        misconception: '以为只要我坚持双赢，对方就一定会配合我双赢。',
        truth: '如果对方执意要追求赢/输，且无法沟通，你需要勇敢选择“无协议（No Deal）”保护自己。',
        correction: '把“无协议”作为双赢自由度的坚实后盾。'
      }
    ],
    practicalTakeaways: [
      '培育诚信、成熟与富足心态这三大双赢品格。',
      '在冲突沟通中，既有勇气表达自己的需求，又有同理心体谅对方的利益。',
      '在无法达成双方满意的双赢方案时，勇敢选择“无协议”，保持高品质信任。'
    ],
    reflectionQuestion: '你在处理人际冲突时，是否常陷入“赢/输”（必须我说了算）或“输/赢”（委屈妥协）的旧思维？你如何将其改写为双赢？'
  },

  {
    id: 'module-6',
    moduleNumber: '模块七',
    title: '习惯五：知彼解己 —— 移情沟通与同理心倾听',
    englishTitle: 'Habit 5: Seek First to Understand, Then to be Understood',
    habitTag: '习惯五',
    category: '公众领域的成功',
    iconName: 'MessageSquare',
    coreEssence: '首先去理解对方，然后再争取让对方理解自己。同理心倾听要求我们放下评价、诊断与建议，站在对方的角度去感受与感知，这是高效沟通的黄金法则。',
    goldenQuote: '“大多数人倾听的目的不是为了理解，而是为了做出回应。”',
    keyConcepts: [
      {
        conceptName: '诊断后再开方',
        subtitle: 'Diagnose Before You Prescribe',
        explanation: '庸医在没有诊断病情前就乱开药方必然引发医疗事故；沟通中如果在没有真正听懂对方感受与诉求前就急于给建议，只会招致防御与反感。',
        actionableKey: '在给出任何建议或决定前，先问对方：“我的理解对吗？你感到...”'
      },
      {
        conceptName: '四大自传式回应陷阱',
        subtitle: 'Four Autobiographical Responses',
        explanation: '人们最常犯的沟通错误是以己度人：① 评价（同意或不同意）；② 探索（按自己的逻辑追问）；③ 忠告（急于给建议）；④ 诠释（用自己的动机揣度对方）。',
        actionableKey: '当对方情绪激动时，坚决克制住给出这 4 种自传式回应的冲动。'
      },
      {
        conceptName: '同理心倾听的四个进阶阶段',
        subtitle: 'Four Stages of Empathic Listening',
        explanation: '① 阶段一：复述内容（鹦鹉学舌）；② 阶段二：重述内容（用自己的话概括）；③ 阶段三：表达感受（体会对方的情绪）；④ 阶段四：结合内容与感受（“你感到...是因为...”）。',
        actionableKey: '练习阶段四，用同理心语言帮助对方澄清内心的真实情绪。'
      }
    ],
    scenarioMigrations: [
      {
        domain: '💼 职场管理与团队协同',
        scenarioTitle: '重要客户对产品方案表达严重不满，电话里情绪激动',
        painPoint: '销售或客服立刻打断客户并极力辩解规避责任，导致客户怒火升级要退单。',
        paradigmShift: '从【急于自我防卫与辩解（解己）】转维为【先提供“心理空气”，深度移情倾听（知彼）】。',
        actionSOP: [
          '保持克制，不打断客户的诉求倾倒。',
          '使用阶段四同理心复述：“张总，您感到非常愤怒和失望，是因为这次交付的延期直接影响了你们下周的发布会，对吗？”',
          '等客户的情绪被彻底理解、降温后，再清楚表述补救措施（解己）。'
        ]
      },
      {
        domain: '🏠 家庭沟通与亲密关系',
        scenarioTitle: '伴侣下班回家后抱怨“今天领导太恶心，不想干了”',
        painPoint: '习惯性给忠告：“你想得太多了，哪个领导不这样，你要学会适应”（自传式忠告与评价），引发夫妻大吵。',
        paradigmShift: '从【给忠告开药方】转维为【卸下自传式回应，给予纯粹的情感倾听】。',
        actionSOP: [
          '收起手机，看着伴侣的眼睛，给予全神贯注的陪伴。',
          '同理对方的情绪：“听起来你今天受了很大的委屈，这个领导确实太不尊重人了。”',
          '除非对方主动要求，否则绝不急于给出“教他怎么做”的忠告。'
        ]
      },
      {
        domain: '🎓 学习突破与认知进化',
        scenarioTitle: '跨学科交流时，遇到思维模式完全不同的专家',
        painPoint: '用自己原有的专业框架评价对方“不专业/胡说八道”，错失认知升级机会。',
        paradigmShift: '从【用自己的旧框架进行诊断】转维为【换位思考，理解对方学科的底层假设】。',
        actionSOP: [
          '追问：“您得出这个结论背后的核心逻辑和基本假设是什么？”',
          '尝试用对方的专业术语重新表述其观点，确认自己真正听懂了。',
          '在充分知彼的基础上，融会贯通形成跨界认知。'
        ]
      }
    ],
    antiPatterns: [
      {
        misconception: '误以为“移情倾听”就是同意对方的所有观点。',
        truth: '倾听是为了深度理解对方的内心世界，理解不等于赞同，你依然保留客观评判的权利。',
        correction: '区分“理解”与“赞同”，先知彼，再解己。'
      },
      {
        misconception: '以为同理心倾听只是一种谈判技巧，只要假装在听就行。',
        truth: '缺乏真诚的“假装倾听”会被对方的直觉敏锐捕捉，从而破坏信任。',
        correction: '倾听不仅用耳朵，更要用真诚的心和眼神。'
      }
    ],
    practicalTakeaways: [
      '倾听不仅用耳朵，更要用心灵、眼睛去感受对方背后的语言与情绪空气。',
      '在对方的情绪账户被充分倾听并降温前，绝不强行推销自己的逻辑。',
      '在“知彼”（理解对方）之后，运用勇气与理性清楚表达“解己”（自己的观点）。'
    ],
    reflectionQuestion: '在与家人或同事沟通时，你是否常在对方还没说完时就在脑海里构思如何反驳？你准备如何在下次沟通中练习同理心倾听？'
  },

  {
    id: 'module-7',
    moduleNumber: '模块八',
    title: '习惯六：统合综效 —— 创造第三条道路',
    englishTitle: 'Habit 6: Synergize',
    habitTag: '习惯六',
    category: '公众领域的成功',
    iconName: 'Zap',
    coreEssence: '统合综效是所有其他习惯的集大成与终极检验。通过尊重差异、开放心态与深度合作，创造出远优于双方原始方案的“第三条道路（The 3rd Alternative）”，实现 1+1>2。',
    goldenQuote: '“如果两个人意见完全相同，那么其中一个人就是多余的。”',
    keyConcepts: [
      {
        conceptName: '尊重与珍惜差异',
        subtitle: 'Valuing Differences',
        explanation: '统合综效的精髓在于尊重人与人之间的心理、生理与背景差异。差异不是冲突的根源，而是互补与创新的宝贵财富。',
        actionableKey: '当别人提出与你截然相反的意见时，欣喜地说：“太好了！你看待问题的角度和我完全不同，请告诉我你的思考。”'
      },
      {
        conceptName: '寻找“第三条道路”',
        subtitle: 'The 3rd Alternative',
        explanation: '统合综效绝不是“妥协”（双方各让一步都受委屈），也不是“输赢”（一方征服另一方），而是通过集思广益创造出一种让双方都大获全胜的全新“第三条道路”。',
        actionableKey: '当面对争执时，提出：“我们能否找到方案 C，既满足你的核心需求，又符合我的底线？”'
      },
      {
        conceptName: '沟通的三大层次',
        subtitle: 'Three Levels of Communication',
        explanation: '① 低信任（防卫型沟通，导致 Win-Lose 或 Lose-Win）；② 中信任（尊重型沟通，导致妥协）；③ 高信任（统合综效型沟通，导致全新的 Win-Win 解决方案）。',
        actionableKey: '通过先做情感存款与同理心倾听，将团队沟通拉升至高信任的统合综效层。'
      }
    ],
    scenarioMigrations: [
      {
        domain: '💼 职场管理与团队协同',
        scenarioTitle: '产品经理与研发主管就功能上线节点爆发激烈冲突',
        painPoint: '产品要求全功能按时上线（方案A），研发坚持砍掉一半功能保证稳定性（方案B），双方互不相让。',
        paradigmShift: '从【二选一对抗】转维为【尊重差异，开展头脑风暴，探索第三条道路（方案C）】。',
        actionSOP: [
          '创造安全开放的沟通氛围，确认双方共同目标：保障用户体验与公司商业效益。',
          '倾听研发对技术债务的担忧，倾听产品对核心卖点的执念。',
          '创造方案C：采用灰度发布模式，核心高频功能先上线，次要功能通过插件按周迭代，既保质又保时。'
        ]
      },
      {
        domain: '🏠 家庭沟通与亲密关系',
        scenarioTitle: '关于春节去哪家过年发生冷战',
        painPoint: '去男方家还是女方家陷入非黑即白的抉择，涉及孝道与尊严。',
        paradigmShift: '从【不是听你的就是听我的】转维为【统合综效：寻找兼顾双方父母关怀的创新方案】。',
        actionSOP: [
          '真诚表达对双方父母的敬爱与思念。',
          '设计方案C：年前提前一周接一方父母来居住度假，春节期间回另一方家；或者两家父母共同出游过年。',
          '打破陈规，用创意让爱意倍增。'
        ]
      },
      {
        domain: '🎓 学习突破与认知进化',
        scenarioTitle: '团队跨界研讨，文科思维与工科思维产生剧烈碰撞',
        painPoint: '互相排斥对方的思维模型，认为对方“不严谨”或“缺乏人文情怀”。',
        paradigmShift: '从【排斥异己】转维为【珍惜差异，交融创造全新认知体系】。',
        actionSOP: [
          '主动邀请不同知识背景的人加入自己的学习小组。',
          '用工科的严谨逻辑重构文科的洞察，用文科的直觉丰富工科的产品设计。',
          '形成 1+1>3 的跨界知识复用成果。'
        ]
      }
    ],
    antiPatterns: [
      {
        misconception: '误以为统合综效就是少数服从多数、或者强行求同存异。',
        truth: '求同存异掩盖了差异，而统合综效是珍惜并利用差异创造新价值。',
        correction: '主动拥抱反对意见，挖掘差异背后的新可能。'
      },
      {
        misconception: '以为不需要前面的习惯（一二三四五），直接搞头脑风暴就能统合综效。',
        truth: '没有独立的品格、情感账户存款和同理倾听，头脑风暴只会演变为互相推诿和无休止辩论。',
        correction: '以习惯四五为基石催化习惯六。'
      }
    ],
    practicalTakeaways: [
      '将团队中的不同声音视为碰撞创新火花的珍贵资源。',
      '在陷入僵局时，主动创造安全开放的讨论环境，开展无拘无束的头脑风暴。',
      '运用习惯四（双赢）与习惯五（知彼）作为基石，催化习惯六（统合综效）。'
    ],
    reflectionQuestion: '你最近是否在一个重要决策中与他人陷入了“非黑即白”的二元对立？你如何引导大家一起寻找充满创意的“第三条道路”？'
  },

  {
    id: 'module-8',
    moduleNumber: '模块九',
    title: '习惯七：不断更新 —— 四大维度螺旋式上升',
    englishTitle: 'Habit 7: Sharpen the Saw',
    habitTag: '习惯七',
    category: '自我提升与复盘',
    iconName: 'RefreshCw',
    coreEssence: '习惯七是“磨刀不误砍柴工”的艺术。通过在身体、智力、精神和社会/情感四大维度进行有计划的平衡更新，维持并提升自身最核心的“产能资产”，实现螺旋式上升。',
    goldenQuote: '“你最宝贵的投资，就是对自己的投资——因为你是你自己所有成就的唯一工具。”',
    keyConcepts: [
      {
        conceptName: '四大维度的平衡更新',
        subtitle: 'Renewal in Four Dimensions',
        explanation: '① 身体（营养、运动、睡眠、压力管理）；② 智力（阅读、写作、思考、规划）；③ 精神（价值观重申、冥想、自然体验、艺术）；④ 社会/情感（信任存款、同理倾听、协同合作）。',
        actionableKey: '每周为四大维度各安排至少 1-2 次不可侵犯的更新时间块。'
      },
      {
        conceptName: '向上螺旋演进模型',
        subtitle: 'The Upward Spiral (Learn, Commit, Do)',
        explanation: '成长是一个不断向上演进的螺旋。在每一个更高层次上，我们遵循“学习新知（Learn） -> 立下恪守承诺（Commit） -> 付诸实践（Do）”的三部曲，持续超越自我。',
        actionableKey: '将复盘与学习制度化，不断推高自己的品格与技能天花板。'
      },
      {
        conceptName: '平衡发展的陷阱与突破',
        subtitle: 'Balanced Renewal',
        explanation: '过度偏向某一维度（如狂热健身却不读书，或拼命工作却破坏人际关系）会导致整个人生系统失衡破裂。四大维度必须并行不悖、互相促进。',
        actionableKey: '每周做一次“四大维度平衡仪表盘”检查，及时补齐短板。'
      }
    ],
    scenarioMigrations: [
      {
        domain: '💼 职场管理与团队协同',
        scenarioTitle: '遭遇 35 岁职业中年危机，感觉知识结构老化、焦虑不堪',
        painPoint: '每天重复机械劳动，没有时间学习新知识，害怕被年轻人和 AI 淘汰。',
        paradigmShift: '从【被动消耗技能】转维为【每周主动排定 Q2 智力与技能更新（磨刀）】。',
        actionSOP: [
          '每周预留 4 小时“智力更新块”，深度研读行业最新前沿报告与经典书籍。',
          '将 AI 工具融入日常工作流程，开展自动化效率革命。',
          '输出学习笔记与团队内部分享，通过“教是最好的学”强化技能。'
        ]
      },
      {
        domain: '🌱 个人成长与精力管理',
        scenarioTitle: '长期高压加班，睡眠质量差、情绪易怒暴躁',
        painPoint: '陷入“越累越刷手机放松、越刷手机越失眠”的恶性循环，精神濒临崩溃。',
        paradigmShift: '从【将放纵等同于休息】转维为【进行四大维度的系统性积极休养】。',
        actionSOP: [
          '身体更新：每周 3 次 30 分钟有氧跑步，释放内啡肽。',
          '精神更新：每天早晨 10 分钟冥想或大自然散步，重温个人使命宣言。',
          '社交情感更新：每周与知心好友进行一次不带功利目的的高质量倾诉交流。'
        ]
      },
      {
        domain: '🎓 学习突破与认知进化',
        scenarioTitle: '学习陷入瓶颈期，感觉“看了很多书但用不上”',
        painPoint: '只有输入没有输出与实践，学习停留在浅层信息积累，未形成知识内化。',
        paradigmShift: '从【单向信息吞吐】转维为【向上螺旋：学习(Learn)-承诺(Commit)-实践(Do)】。',
        actionSOP: [
          '每读完一本书，写下一份【30 天践行清单】（立下承诺）。',
          '在实际工作或生活中强制应用其中的 1 个工具（付诸实践）。',
          '按月复盘实践效果，推动认知螺旋式上升。'
        ]
      }
    ],
    antiPatterns: [
      {
        misconception: '误以为“磨刀”是浪费时间，认为“我太忙了没有时间去运动或读书”。',
        truth: '用钝刀砍柴才会越砍越累，磨刀正是为了让后续的砍柴事半功倍。',
        correction: '把磨刀时间视为最不可剥夺的最高优先级投资。'
      },
      {
        misconception: '把休息更新当成刷短视频、酗酒打游戏的低质娱乐。',
        truth: '低质娱乐只会进一步消耗你的注意力资产，真正的更新是能滋养身心与精神的活动。',
        correction: '用高质量的有氧运动、阅读、冥想替代被动刷屏。'
      }
    ],
    practicalTakeaways: [
      '每天至少花费 1 小时进行“个人领域的胜利”更新（身体/智力/精神）。',
      '把读书、写作、深度冥想与定期体育锻炼纳入生命中最不可剥夺的 Q2 习惯中。',
      '通过对自我的持续投资，为践行前六个习惯提供源源不断的充沛精力与智慧。'
    ],
    reflectionQuestion: '你上一次静下心来读完一本经典好书、给身体做一次深度修养或在自然中进行精神冥想是什么时候？你打算本周哪一天安排“磨刀”？'
  }
];

interface BookInterpretationProps {
  initialModuleId?: string;
}

export const BookInterpretation: React.FC<BookInterpretationProps> = ({ initialModuleId }) => {
  const [activeModuleId, setActiveModuleId] = useState<string>(initialModuleId || 'module-0');
  const [isDetailView, setIsDetailView] = useState<boolean>(!!initialModuleId);

  React.useEffect(() => {
    if (initialModuleId) {
      setActiveModuleId(initialModuleId);
      setIsDetailView(true);
    }
  }, [initialModuleId]);

  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'concepts' | 'migrations' | 'pitfalls' | 'takeaways'>('concepts');
  const [selectedDomainFilter, setSelectedDomainFilter] = useState<string>('ALL');

  const [bookmarkedConcepts, setBookmarkedConcepts] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('covey_bookmarked_concepts');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [notesMap, setNotesMap] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('covey_interpretation_notes');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [savedSuccessMsg, setSavedSuccessMsg] = useState<string | null>(null);

  const toggleBookmark = (conceptKey: string) => {
    setBookmarkedConcepts(prev => {
      const next = prev.includes(conceptKey)
        ? prev.filter(k => k !== conceptKey)
        : [...prev, conceptKey];
      localStorage.setItem('covey_bookmarked_concepts', JSON.stringify(next));
      return next;
    });
  };

  const handleSaveNote = (moduleId: string) => {
    localStorage.setItem('covey_interpretation_notes', JSON.stringify(notesMap));
    setSavedSuccessMsg(moduleId);
    setTimeout(() => setSavedSuccessMsg(null), 2000);
  };

  const activeModule = BOOK_INTERPRETATION_MODULES.find(m => m.id === activeModuleId) || BOOK_INTERPRETATION_MODULES[0];
  const activeModuleIndex = BOOK_INTERPRETATION_MODULES.findIndex(m => m.id === activeModule.id);
  const prevModule = activeModuleIndex > 0 ? BOOK_INTERPRETATION_MODULES[activeModuleIndex - 1] : null;
  const nextModule = activeModuleIndex < BOOK_INTERPRETATION_MODULES.length - 1 ? BOOK_INTERPRETATION_MODULES[activeModuleIndex + 1] : null;

  const filteredModules = BOOK_INTERPRETATION_MODULES.filter(m => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      m.title.toLowerCase().includes(term) ||
      m.coreEssence.toLowerCase().includes(term) ||
      m.keyConcepts.some(c => c.conceptName.toLowerCase().includes(term) || c.explanation.toLowerCase().includes(term)) ||
      m.scenarioMigrations.some(s => s.scenarioTitle.toLowerCase().includes(term) || s.painPoint.toLowerCase().includes(term))
    );
  });

  const renderIcon = (iconName: string) => {
    const className = "w-5 h-5 text-[#e5ac38]";
    switch (iconName) {
      case 'Brain': return <Brain className={className} />;
      case 'UserCheck': return <UserCheck className={className} />;
      case 'Compass': return <Compass className={className} />;
      case 'Clock': return <Clock className={className} />;
      case 'HeartHandshake': return <HeartHandshake className={className} />;
      case 'Users': return <Users className={className} />;
      case 'MessageSquare': return <MessageSquare className={className} />;
      case 'Zap': return <Zap className={className} />;
      case 'RefreshCw': return <RefreshCw className={className} />;
      default: return <BookOpenCheck className={className} />;
    }
  };

  const filteredMigrations = activeModule.scenarioMigrations.filter(s => {
    if (selectedDomainFilter === 'ALL') return true;
    return s.domain.includes(selectedDomainFilter);
  });

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-[#2a1317] via-[#221013] to-[#1a0c0e] border border-[#4a222a] rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#b91c1c]/20 border border-[#b91c1c]/40 text-[#f87171] text-xs font-semibold mb-3 shadow-sm">
              <BookOpenCheck className="w-3.5 h-3.5 text-[#e5ac38]" />
              <span>原著章节核心全景解读与场景实战迁移</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
              《高效能人士的七个习惯》内容解读矩阵
            </h1>
            <p className="text-[#d8c3bc] text-sm leading-relaxed">
              精选原著九大核心篇章。点击下方 3×3 九大模块卡片，进入**底层概念深度拆解**、**跨场景 SOP 迁移**、**认知避坑指南** 以及 **研读反思笔记**。
            </p>
          </div>

          {/* Quick Search & Back Button */}
          <div className="w-full lg:w-72 shrink-0 space-y-3">
            {isDetailView && (
              <button
                onClick={() => setIsDetailView(false)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#28151a] hover:bg-[#331b21] text-[#e5ac38] border border-[#d99b26]/40 text-xs font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-sm"
              >
                <LayoutGrid className="w-4 h-4 text-[#e5ac38]" />
                <span>返回 3×3 九大模块卡片矩阵</span>
              </button>
            )}

            <div className="relative">
              <Search className="w-4 h-4 text-[#c7a49a] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="搜索概念、案例、场景迁移..."
                className="w-full bg-[#120a0c] border border-[#381e23] rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-[#8f6e66] focus:outline-none focus:border-[#b91c1c]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mode 1: 3x3 Cards Grid Overview */}
      {!isDetailView ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-sm font-serif font-bold text-[#c7a49a] uppercase tracking-wider flex items-center space-x-2">
              <LayoutGrid className="w-4 h-4 text-[#e5ac38]" />
              <span>原著九大核心篇章矩阵 (点击卡片查看深度解读)</span>
            </h2>
            <span className="text-xs text-[#e5ac38] font-mono">
              共 {filteredModules.length} 个解构篇章
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModules.map((m) => (
              <div
                key={m.id}
                onClick={() => {
                  setActiveModuleId(m.id);
                  setIsDetailView(true);
                }}
                className="bg-[#1a1013] border border-[#381e23] hover:border-[#b91c1c]/70 rounded-2xl p-6 hover:bg-[#221317] group transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-4 shadow-xl"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-[#b91c1c]/20 text-[#f87171] border border-[#b91c1c]/30">
                      {m.moduleNumber}
                    </span>
                    {m.habitTag && (
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[#d99b26]/20 text-[#e5ac38] border border-[#d99b26]/30">
                        {m.habitTag}
                      </span>
                    )}
                    <span className="text-[11px] text-[#8f6e66] font-mono ml-auto">{m.category}</span>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="p-2.5 rounded-xl bg-[#28151a] border border-[#381e23] group-hover:border-[#d99b26]/50 transition-colors shrink-0 mt-0.5">
                      {renderIcon(m.iconName)}
                    </div>
                    <div>
                      <h3 className="text-base font-serif font-bold text-white group-hover:text-[#f87171] transition-colors leading-snug">
                        {m.title}
                      </h3>
                      <p className="text-[11px] font-mono text-[#8f6e66] mt-0.5">
                        {m.englishTitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-[#c7a49a] line-clamp-3 leading-relaxed">
                    {m.coreEssence}
                  </p>

                  {m.goldenQuote && (
                    <div className="p-3 rounded-xl bg-[#24151a] border border-[#3d2027] text-xs text-[#e5ac38] italic line-clamp-2 leading-relaxed">
                      "{m.goldenQuote}"
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-[#30181e] flex items-center justify-between text-xs">
                  <span className="text-[11px] text-[#8f6e66]">
                    {m.keyConcepts.length} 核心概念 · {m.scenarioMigrations.length} 实战 SOP
                  </span>
                  <div className="text-[#e5ac38] font-bold flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                    <span>进入精读</span>
                    <ChevronRight className="w-4 h-4 text-[#e5ac38]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Mode 2: Full-Width Detail Reader View */
        <div className="space-y-8 animate-fade-in">
          {/* Top Control Bar with 9 Dots Navigation */}
          <div className="bg-[#1a1013] border border-[#381e23] rounded-2xl p-4 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={() => setIsDetailView(false)}
              className="px-4 py-2.5 rounded-xl bg-[#28151a] hover:bg-[#331b21] text-[#e5ac38] border border-[#d99b26]/40 text-xs font-bold flex items-center justify-center space-x-2 shrink-0 transition-all cursor-pointer shadow-sm"
            >
              <LayoutGrid className="w-4 h-4 text-[#e5ac38]" />
              <span>← 返回 3×3 九大模块矩阵</span>
            </button>

            {/* 9 Dots Navigation */}
            <div className="flex items-center space-x-3 sm:space-x-4 bg-[#221317] border border-[#381e23] px-5 py-2.5 rounded-full shadow-inner">
              {BOOK_INTERPRETATION_MODULES.map((m) => {
                const isActive = m.id === activeModule.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setActiveModuleId(m.id)}
                    title={`${m.moduleNumber} ${m.title}`}
                    aria-label={`${m.moduleNumber} ${m.title}`}
                    className={`relative group flex items-center justify-center transition-all duration-300 cursor-pointer focus:outline-none ${
                      isActive ? 'scale-125' : 'hover:scale-110'
                    }`}
                  >
                    <span
                      className={`rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-4 h-4 bg-gradient-to-r from-[#b91c1c] via-[#e5ac38] to-[#b91c1c] shadow-lg shadow-[#b91c1c]/60 ring-2 ring-[#e5ac38]'
                          : 'w-3 h-3 bg-[#381e23] border border-[#4a242c] hover:bg-[#b91c1c]/70 hover:border-[#f87171]'
                      }`}
                    />
                    {/* Hover Tooltip */}
                    <div className="absolute bottom-full mb-2.5 hidden group-hover:flex flex-col items-center pointer-events-none z-30 whitespace-nowrap">
                      <div className="bg-[#2a1317] border border-[#4a222a] text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg shadow-xl">
                        <span className="text-[#e5ac38] font-mono mr-1.5">{m.moduleNumber}</span>
                        <span>{m.title}</span>
                      </div>
                      <div className="w-2 h-2 bg-[#2a1317] border-r border-b border-[#4a222a] rotate-45 -mt-1"></div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="text-xs font-mono text-[#c7a49a] shrink-0 hidden md:block">
              第 <span className="text-[#e5ac38] font-bold">{activeModule.moduleNumber}</span> / 09 模块
            </div>
          </div>

          {/* Full-Width Module Deep Reader Card */}
          <div className="bg-[#1a1013] border border-[#381e23] rounded-3xl p-6 sm:p-10 space-y-8 shadow-2xl">
          {/* Active Module Header */}
          <div className="border-b border-[#30181e] pb-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-0.5 rounded bg-[#b91c1c]/20 text-[#f87171] text-xs font-mono font-bold border border-[#b91c1c]/30">
                  {activeModule.moduleNumber}
                </span>
                {activeModule.habitTag && (
                  <span className="px-2.5 py-0.5 rounded bg-[#d99b26]/20 text-[#e5ac38] text-xs font-mono font-semibold border border-[#d99b26]/30">
                    {activeModule.habitTag}
                  </span>
                )}
                <span className="text-xs text-[#c7a49a] font-mono">{activeModule.category}</span>
              </div>
              <span className="text-xs text-[#8f6e66] font-mono">{activeModule.englishTitle}</span>
            </div>

            <h2 className="text-2xl font-serif font-bold text-white flex items-center space-x-3">
              {renderIcon(activeModule.iconName)}
              <span>{activeModule.title}</span>
            </h2>

            {/* Core Essence Box */}
            <div className="p-4 rounded-xl bg-[#24151a] border border-[#3d2027] text-xs text-[#d8c3bc] leading-relaxed space-y-1">
              <span className="font-bold text-[#e5ac38] block">📌 模块核心精髓摘要：</span>
              <p>{activeModule.coreEssence}</p>
            </div>

            {/* Golden Quote */}
            <div className="p-4 rounded-xl bg-[#281518] border border-[#d99b26]/40 text-xs text-[#e5ac38] flex items-start space-x-3 shadow-sm">
              <Quote className="w-5 h-5 shrink-0 text-[#e5ac38] mt-0.5" />
              <div className="italic font-serif leading-relaxed text-sm">
                {activeModule.goldenQuote}
              </div>
            </div>

            {/* Reader Sub-Navigation Tabs */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                onClick={() => setActiveTab('concepts')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                  activeTab === 'concepts'
                    ? 'bg-gradient-to-r from-[#b91c1c] to-[#a31818] text-white shadow-md border border-[#dc2626] font-bold'
                    : 'bg-[#221317] text-[#c7a49a] hover:text-white border border-[#381e23]'
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5 text-[#e5ac38]" />
                <span>一、核心概念拆解 ({activeModule.keyConcepts.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('migrations')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                  activeTab === 'migrations'
                    ? 'bg-gradient-to-r from-[#b91c1c] to-[#a31818] text-white shadow-md border border-[#dc2626] font-bold'
                    : 'bg-[#221317] text-[#c7a49a] hover:text-white border border-[#381e23]'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-[#e5ac38]" />
                <span>二、跨场景迁移与实战 SOP ({activeModule.scenarioMigrations.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('pitfalls')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                  activeTab === 'pitfalls'
                    ? 'bg-gradient-to-r from-[#b91c1c] to-[#a31818] text-white shadow-md border border-[#dc2626] font-bold'
                    : 'bg-[#221317] text-[#c7a49a] hover:text-white border border-[#381e23]'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5 text-[#e5ac38]" />
                <span>三、认知避坑指南 ({activeModule.antiPatterns.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('takeaways')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                  activeTab === 'takeaways'
                    ? 'bg-gradient-to-r from-[#b91c1c] to-[#a31818] text-white shadow-md border border-[#dc2626] font-bold'
                    : 'bg-[#221317] text-[#c7a49a] hover:text-white border border-[#381e23]'
                }`}
              >
                <Brain className="w-3.5 h-3.5 text-[#e5ac38]" />
                <span>四、践行总结与反思笔记</span>
              </button>
            </div>
          </div>

          {/* TAB 1: 核心概念拆解 */}
          {activeTab === 'concepts' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-base font-serif font-bold text-white flex items-center space-x-2 border-l-4 border-[#c9a86a] pl-3">
                  <Lightbulb className="w-5 h-5 text-[#c9a86a]" />
                  <span>核心底层概念逐一精细拆解</span>
                </h3>
                <span className="text-xs text-gray-500">点击右上角书签可收藏要点</span>
              </div>

              <div className="space-y-4">
                {activeModule.keyConcepts.map((concept, idx) => {
                  const conceptKey = `${activeModule.id}-concept-${idx}`;
                  const isBookmarked = bookmarkedConcepts.includes(conceptKey);

                  return (
                    <div key={idx} className="bg-[#1a1a1e] border border-[#28282e] rounded-xl p-5 space-y-3 relative group hover:border-[#383842] transition-colors">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center space-x-2 mb-0.5">
                            <span className="w-2 h-2 rounded-full bg-[#c9a86a]"></span>
                            <h4 className="text-sm font-serif font-bold text-white">{concept.conceptName}</h4>
                          </div>
                          <p className="text-[11px] text-gray-500 font-mono pl-4">{concept.subtitle}</p>
                        </div>

                        <button
                          onClick={() => toggleBookmark(conceptKey)}
                          className={`p-2 rounded-lg border text-xs transition-colors ${
                            isBookmarked 
                              ? 'bg-[#c9a86a]/20 border-[#c9a86a] text-[#c9a86a]' 
                              : 'bg-[#121215] border-[#2a2a30] text-gray-500 hover:text-white'
                          }`}
                          title={isBookmarked ? '已收藏此概念' : '收藏此概念'}
                        >
                          <Bookmark className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed pl-4 border-l-2 border-[#2a2a32]">
                        {concept.explanation}
                      </p>

                      <div className="ml-4 p-3 rounded-lg bg-[#141416] border border-[#2a2a32] text-xs text-amber-200/90 flex items-start space-x-2">
                        <Sparkles className="w-3.5 h-3.5 shrink-0 text-[#c9a86a] mt-0.5" />
                        <div>
                          <span className="font-bold text-[#c9a86a] mr-1">落地行动抓手：</span>
                          {concept.actionableKey}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: 跨场景迁移与实战 SOP */}
          {activeTab === 'migrations' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#222228] pb-3">
                <h3 className="text-base font-serif font-bold text-white flex items-center space-x-2 border-l-4 border-[#c9a86a] pl-3">
                  <Layers className="w-5 h-5 text-[#c9a86a]" />
                  <span>真实跨场景迁移与实践落地 SOP</span>
                </h3>

                {/* Domain Category Filter */}
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  {[
                    { id: 'ALL', label: '全部场景' },
                    { id: '职场', label: '💼 职场协同' },
                    { id: '家庭', label: '🏠 家庭沟通' },
                    { id: '个人', label: '🌱 个人/精力' },
                    { id: '学习', label: '🎓 学习突破' }
                  ].map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => setSelectedDomainFilter(filter.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                        selectedDomainFilter === filter.id
                          ? 'bg-[#c9a86a]/20 text-[#c9a86a] border border-[#c9a86a]/50'
                          : 'bg-[#18181c] text-gray-400 border border-[#26262a] hover:text-white'
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredMigrations.length === 0 ? (
                <div className="p-8 text-center text-xs text-gray-500 bg-[#18181c] rounded-xl border border-[#26262a]">
                  暂无此分类下的场景案例，请选择其他筛选标签。
                </div>
              ) : (
                <div className="space-y-5">
                  {filteredMigrations.map((migration, idx) => (
                    <div key={idx} className="bg-[#18181c] border border-[#2a2a32] rounded-2xl p-5 space-y-4 hover:border-[#c9a86a]/40 transition-all">
                      <div className="flex items-center justify-between border-b border-[#24242a] pb-3">
                        <span className="px-3 py-1 rounded-full bg-[#c9a86a]/10 border border-[#c9a86a]/30 text-[#c9a86a] text-xs font-semibold">
                          {migration.domain}
                        </span>
                        <span className="text-[11px] text-gray-500 font-mono">实战案例 #{idx + 1}</span>
                      </div>

                      <h4 className="text-base font-serif font-bold text-white flex items-center space-x-2">
                        <span className="w-2 h-2 rounded-full bg-[#c9a86a]"></span>
                        <span>{migration.scenarioTitle}</span>
                      </h4>

                      {/* Pain point */}
                      <div className="p-3 rounded-xl bg-[#1f1a1a] border border-red-500/20 text-xs text-red-200 space-y-1">
                        <span className="font-bold text-red-400 block">🚨 常见现实痛点与卡点：</span>
                        <p className="text-gray-300">{migration.painPoint}</p>
                      </div>

                      {/* Paradigm Shift */}
                      <div className="p-3 rounded-xl bg-[#1a1f1b] border border-emerald-500/20 text-xs text-emerald-200 space-y-1">
                        <span className="font-bold text-emerald-400 block">🔄 核心思维转维 (Paradigm Shift)：</span>
                        <p className="text-gray-200">{migration.paradigmShift}</p>
                      </div>

                      {/* Action SOP */}
                      <div className="space-y-2 pt-1">
                        <span className="text-xs font-bold text-[#c9a86a] flex items-center space-x-1">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>具体落地践行步骤 SOP：</span>
                        </span>
                        <div className="space-y-2">
                          {migration.actionSOP.map((step, sIdx) => (
                            <div key={sIdx} className="flex items-start space-x-2.5 p-2.5 rounded-lg bg-[#141416] border border-[#26262c] text-xs text-gray-300">
                              <span className="w-5 h-5 shrink-0 rounded bg-[#c9a86a]/20 text-[#c9a86a] font-mono text-[11px] font-bold flex items-center justify-center">
                                {sIdx + 1}
                              </span>
                              <span className="leading-relaxed mt-0.5">{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: 认知避坑与误区警示 */}
          {activeTab === 'pitfalls' && (
            <div className="space-y-4">
              <h3 className="text-base font-serif font-bold text-white flex items-center space-x-2 border-l-4 border-amber-500 pl-3">
                <ShieldAlert className="w-5 h-5 text-amber-500" />
                <span>经典误区与认知避坑指南</span>
              </h3>

              <div className="space-y-4">
                {activeModule.antiPatterns.map((pitfall, idx) => (
                  <div key={idx} className="bg-[#1a1917] border border-amber-500/30 rounded-xl p-5 space-y-3">
                    <div className="flex items-center space-x-2 text-xs font-bold text-amber-400">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>误区警示 #{idx + 1}：{pitfall.misconception}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                      <div className="p-3 rounded-lg bg-[#141312] border border-[#2a2620] text-xs space-y-1">
                        <span className="font-bold text-gray-400 block">💡 事实真相与本质：</span>
                        <p className="text-gray-300 leading-relaxed">{pitfall.truth}</p>
                      </div>

                      <div className="p-3 rounded-lg bg-[#141312] border border-[#2a2620] text-xs space-y-1">
                        <span className="font-bold text-[#c9a86a] block">🛠️ 纠偏指南与正确动作：</span>
                        <p className="text-gray-300 leading-relaxed">{pitfall.correction}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: 践行总结与反思笔记 */}
          {activeTab === 'takeaways' && (
            <div className="space-y-6">
              {/* Section 1: 践行要点 */}
              <div className="space-y-3">
                <h3 className="text-base font-serif font-bold text-white flex items-center space-x-2 border-l-4 border-[#c9a86a] pl-3">
                  <CheckCircle2 className="w-5 h-5 text-[#c9a86a]" />
                  <span>模块践行要点总结</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {activeModule.practicalTakeaways.map((takeaway, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-[#18181c] border border-[#26262a] text-xs leading-relaxed space-y-2">
                      <div className="w-6 h-6 rounded-lg bg-[#c9a86a]/15 text-[#c9a86a] font-mono font-bold flex items-center justify-center">
                        0{idx + 1}
                      </div>
                      <p className="text-gray-300">{takeaway}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 2: 深度反思与研读笔记 */}
              <div className="space-y-4 pt-4 border-t border-[#26262a]">
                <h3 className="text-base font-serif font-bold text-white flex items-center space-x-2 border-l-4 border-[#c9a86a] pl-3">
                  <Brain className="w-5 h-5 text-[#c9a86a]" />
                  <span>深度启发式反思与个人研读笔记</span>
                </h3>

                <div className="bg-[#18181c] border border-[#2a2a30] rounded-xl p-5 space-y-4">
                  <div className="p-3.5 rounded-lg bg-[#121215] border border-[#222228] text-xs text-[#c9a86a] space-y-1">
                    <span className="font-bold block text-[#c9a86a]">🤔 本章节启发式反思提问：</span>
                    <p className="text-gray-200">{activeModule.reflectionQuestion}</p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1.5">
                      ✏️ 记录你对【{activeModule.title}】的研读心得与改进行动笔记：
                    </label>
                    <textarea
                      value={notesMap[activeModule.id] || ''}
                      onChange={(e) => setNotesMap({ ...notesMap, [activeModule.id]: e.target.value })}
                      rows={5}
                      placeholder="写下你在本模块精读过程中的顿悟、改进行动 SOP，或真实生活案例记录..."
                      className="w-full bg-[#121215] border border-[#2a2a32] rounded-xl p-3.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a] leading-relaxed"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    {savedSuccessMsg === activeModule.id ? (
                      <span className="text-xs text-emerald-400 font-medium flex items-center space-x-1">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>研读笔记已实时保存在本地</span>
                      </span>
                    ) : (
                      <span className="text-[11px] text-gray-500">笔记将自动保存在本地浏览器</span>
                    )}

                    <button
                      onClick={() => handleSaveNote(activeModule.id)}
                      className="px-5 py-2.5 rounded-xl bg-[#b91c1c] text-white font-bold text-xs hover:bg-[#a31818] flex items-center space-x-1.5 transition-all shadow-md cursor-pointer"
                    >
                      <span>保存研读笔记</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Module Navigation Footer */}
          <div className="pt-8 border-t border-[#30181e] flex flex-col sm:flex-row items-center justify-between gap-4">
            {prevModule ? (
              <button
                onClick={() => {
                  setActiveModuleId(prevModule.id);
                  window.scrollTo({ top: 100, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#28151a] hover:bg-[#331b21] text-[#c7a49a] hover:text-white border border-[#381e23] text-xs font-semibold flex items-center justify-center space-x-2 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#e5ac38]" />
                <span>上一章：{prevModule.title}</span>
              </button>
            ) : <div />}

            <button
              onClick={() => setIsDetailView(false)}
              className="px-5 py-3 rounded-xl bg-[#221317] text-[#e5ac38] border border-[#381e23] hover:border-[#d99b26]/40 text-xs font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4 text-[#e5ac38]" />
              <span>返回 3×3 九大模块矩阵</span>
            </button>

            {nextModule ? (
              <button
                onClick={() => {
                  setActiveModuleId(nextModule.id);
                  window.scrollTo({ top: 100, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#28151a] hover:bg-[#331b21] text-[#c7a49a] hover:text-white border border-[#381e23] text-xs font-semibold flex items-center justify-center space-x-2 transition-all cursor-pointer"
              >
                <span>下一章：{nextModule.title}</span>
                <ChevronRight className="w-4 h-4 text-[#e5ac38]" />
              </button>
            ) : <div />}
          </div>
        </div>
      </div>
      )}
    </div>
  );
};
