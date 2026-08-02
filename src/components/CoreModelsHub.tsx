import React, { useState, useEffect } from 'react';
import { 
  Layers, 
  Target, 
  Clock, 
  CircleDot, 
  Building2, 
  TrendingUp, 
  Compass, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  Lightbulb, 
  Dumbbell, 
  BookOpen, 
  Save, 
  Check, 
  ChevronRight,
  ShieldAlert,
  Users,
  Brain,
  UserCheck,
  HeartHandshake,
  MessageSquare,
  Zap,
  RefreshCw,
  Scale,
  FileText
} from 'lucide-react';

export interface CoreModelData {
  id: string;
  title: string;
  englishTitle: string;
  category: string;
  iconName: string;
  summary: string;
  paradigmShift: string;
  // 内容解读
  interpretation: {
    coreConcept: string;
    keyPrinciples: { title: string; desc: string }[];
    commonPitfalls: string;
  };
  // 例子
  examples: {
    scenarioTitle: string;
    lowEfficiency: string;
    highEfficiency: string;
  }[];
  // 练习
  exercises: {
    id: string;
    title: string;
    instruction: string;
    reflectionPrompt: string;
  }[];
}

export const CORE_MODELS_DATA: CoreModelData[] = [
  {
    id: 'p-pc',
    title: 'P/PC 产出与产能平衡定理',
    englishTitle: 'P / PC Balance (Production & Production Capability)',
    category: '效能基石与资产维护',
    iconName: 'Target',
    summary: '效能在于产出（P：金蛋）与产能（PC：下金蛋的金鹅）的平衡。忽视产能会导致金鹅衰亡，忽视产出会成为无用资产。',
    paradigmShift: '思维转换：从“只盯短期成果与指标”转变为“持续滋养并维护产出资产与信任关系”。',
    interpretation: {
      coreConcept: 'Stephen Covey 在《高效能人士的七个习惯》中提出，效能（Effectiveness）的本质由两个因素构成：P（Production：产出，即想要获得的结果）与 PC（Production Capability：产能，即产生结果的资产或能力）。',
      keyPrinciples: [
        {
          title: '三大类产能资产',
          desc: '① 物质资产（设备、工具、环境）；② 人力资产（员工技能、团队健康、自身体能）；③ 社会情感资产（情感账户信任度、夫妻与亲子关系）。'
        },
        {
          title: '过度追求 P 的代价',
          desc: '单方面追求 P（如为了绩效天天熬夜、暴怒逼迫下属）虽然短时间内能获得金蛋，但会彻底毁掉 PC（身体生大病、员工集体离职、关系破裂）。'
        },
        {
          title: '过度沉溺 PC 的谬误',
          desc: '如果只保养机器却从不投入生产，或者只参加培训却从不交付成果，PC 就会变成没有产出的沉没成本。'
        }
      ],
      commonPitfalls: '误以为“拼命加班=高效能”。真正的效能是保持资产的长期增值，实现可持续的丰硕产出。'
    },
    examples: [
      {
        scenarioTitle: '💼 职场项目交付与团队管理',
        lowEfficiency: '低效做法：项目经理为了冲刺季度指标，强制团队连续1个月996无休。最终指标勉强完成，但3位核心骨干离职，后续上线版本漏洞百出（毁坏PC）。',
        highEfficiency: '高效做法：平时注重团队技能培训与情绪关怀（投资PC），合理排期。攻坚战时团队自发高效协同，上线后系统稳健且团队凝聚力极强（P/PC平衡）。'
      },
      {
        scenarioTitle: '🌱 个人精力与健康管理',
        lowEfficiency: '低效做法：为了考研或拼项目，连续一周只睡4小时并狂喝高糖咖啡（透支P）。考前突然重病发烧卧床，无法正常发挥（破坏PC）。',
        highEfficiency: '高效做法：每天保证7小时优质睡眠与30分钟运动（维护PC）。大脑始终保持清醒敏捷，复习效率与考试表现倍增（P与PC双赢）。'
      }
    ],
    exercises: [
      {
        id: 'p-pc-ex1',
        title: '【PC 资产盘点练习】',
        instruction: '审视你目前的生活与工作，挑选出你最重要的 1 个 PC 资产（如身体健康、核心工作工具、关键合作伙伴关系）。',
        reflectionPrompt: '在过去 30 天里，你是否为了追求短期 P 而损伤了这个 PC 资产？接下来的 7 天内，你将采取什么具体的维护行动？'
      }
    ]
  },

  {
    id: 'quadrant',
    title: '时间管理四象限法则 (Q2 Focus)',
    englishTitle: 'The Time Management Matrix (Quadrant II Focus)',
    category: '要事第一与决策图景',
    iconName: 'Clock',
    summary: '将事务按“重要性”与“紧迫性”划分为四大象限。高效能人士摒弃 Q3/Q4，控制 Q1 救火，将核心精力聚焦于 Q2（重要不紧急）。',
    paradigmShift: '思维转换：从“响应紧急声浪与被动救火”转变为“主动预防危机、规划战略与要事第一”。',
    interpretation: {
      coreConcept: '高效能人士并不以“忙碌度”衡量价值，而是以“要事（Importance）”为指针。时间矩阵将活动划分为四个象限：',
      keyPrinciples: [
        {
          title: '第 I 象限：紧急且重要（救火危机）',
          desc: '突发事件、濒临截止日期的攻坚任务、急诊疾病。常驻 Q1 会导致压力爆棚、倦怠与危机缠身。'
        },
        {
          title: '第 II 象限：不紧急但重要（效能源泉 - 核心 Focus）',
          desc: '预防危机、战略规划、建立信任关系、体能锻炼、自我更新。Q2 是高效能人士最核心的能量场。'
        },
        {
          title: '第 III 象限：紧急但不重要（干扰陷阱）',
          desc: '他人的突发求助、迎合他人的无意义会议、表面紧迫的杂事。人们常误把 Q3 当成 Q1。'
        },
        {
          title: '第 IV 象限：不紧急且不重要（无意义耗能）',
          desc: '无目的刷短视频、逃避现实的无休止娱乐、繁琐闲聊。'
        }
      ],
      commonPitfalls: '许多人以为“只要有事做就是充实”，殊不知大部分时间花在了 Q3（替别人忙）和 Q4（逃避麻痹）上，导致 Q1 永远处于救火状态。'
    },
    examples: [
      {
        scenarioTitle: '💼 职场周度工作排程',
        lowEfficiency: '低效做法：每天上班被各种临时微信消息和无意义突发会议牵着走（Q3），直到下班前才发现核心方案没写，深夜赶工加急（Q1救火）。',
        highEfficiency: '高效做法：每周日固定预留 1 小时做 Q2 周规划（战略对齐、风险预判）。将 Q2 攻坚任务设为最高优先级，屏蔽不必要干扰，工作井井有条。'
      }
    ],
    exercises: [
      {
        id: 'q2-ex1',
        title: '【 yesterday 24 小时时间象限审计】',
        instruction: '回顾你昨天的所有活动，估计在 Q1、Q2、Q3、Q4 四个象限的时间占比（百分比）。',
        reflectionPrompt: '分析你的时间漏斗：哪些 Q3/Q4 活动可以被果断砍掉或授权？你准备把腾出的时间投入到哪件 Q2 核心事项中？'
      }
    ]
  },

  {
    id: 'circle',
    title: '影响圈 vs 关注圈',
    englishTitle: 'Circle of Influence vs Circle of Concern',
    category: '积极主动与能量聚焦',
    iconName: 'CircleDot',
    summary: '关注圈是你关心的事（天气、环境、他人情绪），影响圈是你能够改变的事（自己的态度与行动）。聚焦影响圈能让影响力向外辐射扩大。',
    paradigmShift: '思维转换：从“指责环境与受害者心态”转变为“聚焦影响圈，按下刺激与回应之间的暂停键”。',
    interpretation: {
      coreConcept: '每个人都有关心的事物（关注圈），但其中只有一部分是我们能够掌控和改变的（影响圈）。积极主动的核心，就是把精力集中在影响圈。',
      keyPrinciples: [
        {
          title: '消极被动的负向循环',
          desc: '焦点放在关注圈（抱怨经济大环境、责怪领导决策、嫌弃伴侣性格），能量被怨气消耗，导致原本的影响圈逐渐萎缩。'
        },
        {
          title: '积极主动的正向辐射',
          desc: '焦点放在影响圈（提升自我技能、改变沟通态度、做好眼前小事），产生积极正向能量，影响力自然向外扩充至关注圈。'
        }
      ],
      commonPitfalls: '把全部精力用来愤怒抱怨不可改变的过去或他人的态度，白白消耗心理能量，陷入深深的无力感与焦虑中。'
    },
    examples: [
      {
        scenarioTitle: '💼 面对公司业务调整与困境',
        lowEfficiency: '低效做法：在茶水间抱怨高层决策愚蠢、环境不好（关注圈），工作消极怠工，等待被淘汰。',
        highEfficiency: '高效做法：认清大环境不可控，转而优化自己的交付质量、主动学习新工具（影响圈）。最终在团队中脱颖而出成为核心骨干。'
      }
    ],
    exercises: [
      {
        id: 'circle-ex1',
        title: '【关注圈脱敏与影响圈转化】',
        instruction: '写下目前最让你感到焦虑、挫败或愤怒的 1 件困境。',
        reflectionPrompt: '在这件困境中，分别划出属于关注圈与影响圈的部分，写下你今天就可以采取的 1 个影响圈积极动作。'
      }
    ]
  },

  {
    id: 'eba',
    title: '情感账户 (Emotional Bank Account)',
    englishTitle: 'Emotional Bank Account (EBA)',
    category: '人际关系与信任储备',
    iconName: 'Building2',
    summary: '人际关系如同银行账户。通过理解他人、守信、诚恳关怀进行“存款”；通过失信、傲慢、不体贴而“提款”。高额存款是双赢合作的前提。',
    paradigmShift: '思维转换：从“把人际沟通当成技巧谈判”转变为“持续在他人情感账户中做真诚的信任存款”。',
    interpretation: {
      coreConcept: '情感账户比喻人际关系中的信任程度。当情感存款高时，沟通极其高效顺畅，即使偶尔犯错也会被谅解；当情感账户透支时，沟通充满猜忌与内耗。',
      keyPrinciples: [
        {
          title: '6 大核心存款行为 (Deposits)',
          desc: '① 真正理解对方；② 注意微小的关怀细节；③ 信守承诺；④ 明确彼此的期望；⑤ 保持诚恳忠诚；⑥ 提款时勇于真诚致歉。'
        },
        {
          title: '6 大常见提款行为 (Withdrawals)',
          desc: '① 自我中心拒绝倾听；② 粗鲁轻蔑；③ 背弃承诺；④ 期望模糊；⑤ 背地议论他人；⑥ 傲慢固执拒绝承认错误。'
        }
      ],
      commonPitfalls: '以为偶尔请客就是存款，却忽视了日常沟通中的粗鲁、失信与冷漠对情感账户的大额提款。'
    },
    examples: [
      {
        scenarioTitle: '💼 跨部门协同与领导力',
        lowEfficiency: '低效做法：平时对兄弟部门不理不睬甚至推诿扯皮（透支），遇到急事强行用行政命令压对方，导致合作阻力重重。',
        highEfficiency: '高效做法：平时主动帮助对方解决难题、注意沟通礼貌（日常存款）。遇到突发危机时，兄弟部门全力以赴相助（高效协同）。'
      }
    ],
    exercises: [
      {
        id: 'eba-ex1',
        title: '【24 小时信任存款任务】',
        instruction: '挑选一位近期关系有些紧张或疏离的同事/家人。',
        reflectionPrompt: '写下你准备在 24 小时内为对方做的 1 件微小但真诚的存款动作，并记录执行后的感受。'
      }
    ]
  },

  {
    id: 'paradigm-shift',
    title: '思维定式与认知转维',
    englishTitle: 'Paradigms & Paradigm Shift',
    category: '基础与思维转维',
    iconName: 'Brain',
    summary: '思维定式是看待世界的心理地图。客观现实往往通过思维定式的滤镜呈现。唯有通过“思维转维”，才能打破认知盲区。',
    paradigmShift: '思维转换：从“坚信只有我眼里的世界才是真理”转变为“敏锐觉察自身的认知盲区，主动接纳多维视角”。',
    interpretation: {
      coreConcept: 'Covey 指出，思维定式（Paradigm）源自希腊语，最初是一个科学术语，指看待、理解和解读世界的模式或模型。',
      keyPrinciples: [
        {
          title: '地图非实际路线',
          desc: '思维定式就是心理地图。如果地图本身是错误的，所有的努力都只是在错误的方向上加速。'
        },
        {
          title: '转维的震撼力量',
          desc: '许多人在遇到重大变故（如为人父母、重病、亲人离去）时，会经历剧烈的思维转维，瞬间看清生命的真正优先级。'
        }
      ],
      commonPitfalls: '把个人的主观偏见和经验误认为是“客观事实”，死板坚持己见而抗拒改变。'
    },
    examples: [
      {
        scenarioTitle: '🚉 地铁车厢里的吵闹孩子（经典转维案）',
        lowEfficiency: '低效做法：乘客看到父亲任由小孩在车厢哭闹喧哗，心里充满厌恶并愤怒指责：“你怎么管教孩子的？”',
        highEfficiency: '高效做法：得知孩子的母亲刚在医院去世父亲正处于极度震惊中后，乘客瞬间完成转维，厌恶转化为深深的同情与包容。'
      }
    ],
    exercises: [
      {
        id: 'paradigm-ex1',
        title: '【个人地图与定式审视】',
        instruction: '挑出你工作中最难以理解或沟通的 1 个人。',
        reflectionPrompt: '站在对方的背景和立场，试着用对方的“思维定式地图”重写这件事的经过，记录你的新体会。'
      }
    ]
  },

  {
    id: 'freedom-choice',
    title: '刺激与回应的选择自由',
    englishTitle: 'Freedom to Choose (Between Stimulus & Response)',
    category: '积极主动与能量聚焦',
    iconName: 'UserCheck',
    summary: '在外界刺激与我们的回应之间，存在一个短暂的距离，这个距离里孕育着我们选择回应方式的自由与成长力量。',
    paradigmShift: '思维转换：从“受基因、环境或他人情绪摆布”转变为“动用人类四大天赋，主动选择高品格回应”。',
    interpretation: {
      coreConcept: '维克多·弗兰克尔（Victor Frankl）在集中营的绝境中发现了这个伟大的真理：人最终极的自由，是选择自身态度的自由。',
      keyPrinciples: [
        {
          title: '三大决定论的破灭',
          desc: '基因决定论（祖先基因）、心理决定论（童年教育）、环境决定论（老板与经济）。积极主动者否定宿命论。'
        },
        {
          title: '人类四大独特天赋',
          desc: '自我意识（客观看待自身）、想象力（超越当下）、良知（感知善恶法则）、独立意志（基于原则行动）。'
        }
      ],
      commonPitfalls: '一旦受到冒犯或挫折，就习惯性爆冲，事后辩称“我就是这脾气/是他逼我的”。'
    },
    examples: [
      {
        scenarioTitle: '💬 面对不公正批评或突发质问',
        lowEfficiency: '低效做法：当场反唇相讥或陷入冷战，任由情绪被对方的刺激牵着走。',
        highEfficiency: '高效做法：按下内心 3 秒 Pause 键，深呼吸，动用良知与自我意识，做出有建设性的冷静应答。'
      }
    ],
    exercises: [
      {
        id: 'choice-ex1',
        title: '【3 秒暂停键实操】',
        instruction: '在接下来 24 小时内，当感到怒气上升或沮丧时，立即启动 3 秒 Pause 暂停键。',
        reflectionPrompt: '记录你在这 3 秒内动用了哪一项人类天赋（自我意识/想象力/良知/独立意志），以及回应结果的变化。'
      }
    ]
  },

  {
    id: 'two-creations',
    title: '两次创造法则 (智力与体力创造)',
    englishTitle: 'The Law of Two Creations',
    category: '以终为始与愿景领导',
    iconName: 'Compass',
    summary: '所有事物都是先在头脑中设计（第一代创造），然后在现实中建造（第二代创造）。缺乏第一代创造会导致盲目执行。',
    paradigmShift: '思维转换：从“拿来就干、走一步算一步”转变为“先在智力层面构筑完美蓝图，再行体力落实”。',
    interpretation: {
      coreConcept: '盖房子前必须先绘制施工图纸（智力创造），而后工人按照图纸砌砖盖楼（体力创造）。人生与项目亦是如此。',
      keyPrinciples: [
        {
          title: '第一代创造：智力/设计 (First Creation)',
          desc: '确立愿景、明确目标、设定标准、制定计划。这是自我领导（Self-Leadership）的核心。'
        },
        {
          title: '第二代创造：体力/实践 (Second Creation)',
          desc: '克服阻力、踏实执行、落地交付。这是自我管理（Self-Management）的核心。'
        }
      ],
      commonPitfalls: '没有想清楚最终交付物与核心价值（第一代创造不足），就急于扑上去写代码或做PPT，导致大幅返工。'
    },
    examples: [
      {
        scenarioTitle: '🏗️ 软件开发与产品研发',
        lowEfficiency: '低效做法：没有做清晰的需求分析与架构设计，直接开始敲代码，边写边改，最后架构崩塌完全重写。',
        highEfficiency: '高效做法：充分做好需求梳理与原型设计（第一代创造），确认后高效编码（第二代创造），交付质量极高。'
      }
    ],
    exercises: [
      {
        id: 'two-ex1',
        title: '【项目第一代创造蓝图】',
        instruction: '选择你本周要开展的 1 项核心工作。',
        reflectionPrompt: '在启动前，在纸上清晰列出该工作的终极交付形态、衡量标准与核心边界。'
      }
    ]
  },

  {
    id: 'principle-center',
    title: '以原则为中心 (Principle-Centered)',
    englishTitle: 'Principle-Centered Living',
    category: '以终为始与愿景领导',
    iconName: 'Scale',
    summary: '生活的中心决定了你的安全感、方向、智慧与力量。以不变的普遍原则（诚信、公平、贡献）为中心，才能立于不败之地。',
    paradigmShift: '思维转换：从“以金钱/名利/他人情绪为中心”转变为“以恪守普遍法则与品格原则为中心”。',
    interpretation: {
      coreConcept: '每个人生活都有一个支点（中心）。许多人以金钱、工作、配偶、名声或敌人为中心，结果生活随外界风吹草动而剧烈摇摆。',
      keyPrinciples: [
        {
          title: '常见中心失衡分析',
          desc: '工作中心（沦为工作狂忽视家庭）；金钱中心（陷入焦虑）；配偶中心（患得患失过分依赖）。'
        },
        {
          title: '原则中心的四大支柱',
          desc: '① 安全感（源于不变的道德品格）；② 方向（源于明晰的人生指南针）；③ 智慧（源于对现实的深刻洞察）；④ 力量（源于行动与意志的统一）。'
        }
      ],
      commonPitfalls: '把短暂的外部成果（如股票涨跌、领导赞许）当成内心的唯一安全感来源。'
    },
    examples: [
      {
        scenarioTitle: '⚖️ 面对利益诱惑与伦理抉择',
        lowEfficiency: '低效做法：以金钱或客户喜好为中心，为了短期的订单违规操作，埋下毁掉职业生涯的巨大隐患。',
        highEfficiency: '高效做法：以原则（诚信与质量）为中心，坦诚告知风险并提供合规方案，最终赢得长期客户深厚信任。'
      }
    ],
    exercises: [
      {
        id: 'principle-ex1',
        title: '【生活中心诊断与校准】',
        instruction: '回顾过去一周你感到最焦虑或纠结的 1 个决策时刻。',
        reflectionPrompt: '分析当时支配你决策的真正中心是什么（金钱/别人的看法/原则）？如果换成“原则中心”，你会做出怎样的选择？'
      }
    ]
  },

  {
    id: 'win-win-agreement',
    title: '双赢协议 5 要素',
    englishTitle: '5 Elements of Win-Win Agreement',
    category: '双赢思维与人际领导',
    iconName: 'FileText',
    summary: '真正的双赢合作需要通过明确的协议来保障。双赢协议明确预期结果、指导方针、可用资源、责任归属与奖惩后果。',
    paradigmShift: '思维转换：从“单向命令与微观管制”转变为“建立透明、自治且互利共赢的书面/口头协议”。',
    interpretation: {
      coreConcept: '在团队管理或人际合作中，模糊的期望是冲突的温床。双赢协议（Win-Win Agreement）将管理转变为自我监督。',
      keyPrinciples: [
        {
          title: '1. 预期结果 (Desired Results)',
          desc: '明确干什么、达到什么质量标准，但不限定具体微观步骤。'
        },
        {
          title: '2. 指导方针 (Guidelines)',
          desc: '明确评估标准、底线限制与应避开的坑。'
        },
        {
          title: '3. 可用资源 (Resources)',
          desc: '明确可调动的财务、人力、技术与培训支持。'
        },
        {
          title: '4. 责任归属 (Accountability)',
          desc: '明确考评的时间节点与评估指标。'
        },
        {
          title: '5. 奖惩后果 (Consequences)',
          desc: '明确达成或未达成协议所带来的利弊结果。'
        }
      ],
      commonPitfalls: '管理者不说明评价标准，下属凭感觉干，最后评估时双方互相指责期望破裂。'
    },
    examples: [
      {
        scenarioTitle: '🤝 团队任务委派与跨部门合作',
        lowEfficiency: '低效做法：口头交代“把这个方案尽快搞定”，没有说明质量标准与截止时间，交付后大发雷霆。',
        highEfficiency: '高效做法：用双赢协议 5 要素梳理任务，下属明确知道成果标准与自治空间，高效按期交付。'
      }
    ],
    exercises: [
      {
        id: 'agreement-ex1',
        title: '【草拟双赢协议草案】',
        instruction: '挑选你目前正在推进的 1 个合作项目或下属委派任务。',
        reflectionPrompt: '按 5 要素写出该项目的双赢协议框架，并找合作方进行对齐确认。'
      }
    ]
  },

  {
    id: 'empathic-listening',
    title: '同理心倾听与诊断',
    englishTitle: 'Empathic Listening & Diagnosis',
    category: '知彼解己与移情沟通',
    iconName: 'MessageSquare',
    summary: '同理心倾听要求站在对方的思考与感受框架中倾听，先诊断病情再开药方。戒除评价、追问、忠告、诠释自传式回应。',
    paradigmShift: '思维转换：从“为了准备反驳而听”转变为“为了真正理解对方的内心空气而倾听”。',
    interpretation: {
      coreConcept: '正如人的身体需要氧气，人的心灵也极度需要“心理空气”（被理解、被认可、被肯定）。同理心倾听就是给对方提供心理空气。',
      keyPrinciples: [
        {
          title: '诊断后再开方',
          desc: '未经诊断就给出的建议毫无价值，甚至会激起对方的强烈防御心。'
        },
        {
          title: '四大自传式回应陷阱',
          desc: '评价（同意/不同意）、探索（追问细节）、忠告（急于给建议）、诠释（自以为是的心理分析）。'
        }
      ],
      commonPitfalls: '当对方刚倾诉一句抱怨，就迫不及待地开始教对方做事（给忠告/评价）。'
    },
    examples: [
      {
        scenarioTitle: '👂 应对员工或伴侣的情绪倾诉',
        lowEfficiency: '低效做法：伴侣吐槽“今天工作烦死了”，你直接说：“多大点事，你就是心太软，按我说的做...”',
        highEfficiency: '高效做法：同理心回应：“听起来你今天在公司受了不少委屈，感觉特别疲惫对吗？”对方感到被听懂后情绪大幅降温。'
      }
    ],
    exercises: [
      {
        id: 'listening-ex1',
        title: '【纯倾听练习】',
        instruction: '在今天的一次重要对话中，约束自己不给出任何忠告与评价。',
        reflectionPrompt: '用自己的话复述对方表达的内容与感受，记录对方反应的变化。'
      }
    ]
  },

  {
    id: 'third-alternative',
    title: '第三条道路与协同',
    englishTitle: 'The 3rd Alternative & Synergy',
    category: '统合综效与创造性合作',
    iconName: 'Zap',
    summary: '当面临观点对立时，既不妥协也不输赢，而是尊重差异，共同探寻远优于双方原始预期的“第三条道路（The 3rd Alternative）”。',
    paradigmShift: '思维转换：从“非黑即白、非你即我的二元对立”转变为“尊重差异，共同创造 1+1>2 的方案 C”。',
    interpretation: {
      coreConcept: '妥协意味着双方都做出了让步，都感到有些委屈；而统合综效的“第三条道路”是双方都大获全胜的突破性方案。',
      keyPrinciples: [
        {
          title: '珍视差异',
          desc: '差异是创新的源泉。如果两个人观点完全一样，其中一个人就是多余的。'
        },
        {
          title: '创造第三条道路的三步曲',
          desc: '① 明确双赢意愿；② 移情理解双方真正的底线需求；③ 开展无拘无束的头脑风暴。'
        }
      ],
      commonPitfalls: '陷入“听我的还是听你的”权力拉锯战，把争论变成了尊严之争。'
    },
    examples: [
      {
        scenarioTitle: '✈️ 假期旅行地点的家庭分歧',
        lowEfficiency: '低效做法：丈夫想去山里徒步，妻子想去海边度假，两人大吵一架，最后各让一步去了一个都不想去的地方（低质量妥协）。',
        highEfficiency: '高效做法：探讨背后的真实需求（丈夫想放松解压，妻子想看风景拍照），最终找到一个有山有海的全新度假村（第三条道路）。'
      }
    ],
    exercises: [
      {
        id: 'alternative-ex1',
        title: '【探寻方案 C 练习】',
        instruction: '找出一个你目前与他人存在意见分歧的事情。',
        reflectionPrompt: '写下对方的核心底线需求与你的核心底线需求，并脑力风暴出 2 个全新的“第三条道路”替代方案。'
      }
    ]
  },

  {
    id: 'maturity',
    title: '人类成熟度图谱',
    englishTitle: 'The Maturity Continuum (Dependence to Interdependence)',
    category: '由内而外成长路径',
    iconName: 'Compass',
    summary: '个体成长经历“依赖期”（你照顾我）、“独立期”（我负责）和“互赖期”（我们合作）。七习惯是通往互赖的阶梯。',
    paradigmShift: '思维转换：从“责怪外界的依赖思维”走向“自主负责的独立思维”，最终升华为“协同创新的互赖思维”。',
    interpretation: {
      coreConcept: 'Covey 将人类的成长划分为三个连续阶段，七个习惯构成了从依赖到互赖的成长成长图谱：',
      keyPrinciples: [
        {
          title: '1. 依赖期 (Dependence)',
          desc: '以“你”为中心。认为“你必须照顾我”、“都是你的错”。缺乏自主选择权。'
        },
        {
          title: '2. 独立期 (Independence - 个人领域的成功)',
          desc: '以“我”为中心。通过习惯一、二、三摆脱依赖，实现自我主宰。'
        },
        {
          title: '3. 互赖期 (Interdependence - 公众领域的成功)',
          desc: '以“我们”为中心。通过习惯四、五、六组合独立个体的智慧，创造 1+1>2 的伟业。'
        }
      ],
      commonPitfalls: '误以为“独立就是不理任何人，单打独斗”。真正的成熟是互赖——通过高信任合作实现更大价值。'
    },
    examples: [
      {
        scenarioTitle: '💼 职业发展的三个阶段',
        lowEfficiency: '依赖期：新员工全靠主管喂饭，遇到困难就抱怨公司制度不好。',
        highEfficiency: '互赖期：既具备独立高效攻坚能力，又善于跨团队调动资源，创造统合综效的项目成果。'
      }
    ],
    exercises: [
      {
        id: 'maturity-ex1',
        title: '【成熟度阶段自我定位】',
        instruction: '评估你在工作与人际交往中，处于依赖、独立还是互赖阶段？',
        reflectionPrompt: '写下阻碍你走向互赖（高信任合作）的 1 个思维定式，并写出突破方案。'
      }
    ]
  },

  {
    id: 'spiral',
    title: '螺旋式上升与不断更新',
    englishTitle: 'The Upward Spiral (Sharpen the Saw)',
    category: '磨刀法则与持续进化',
    iconName: 'TrendingUp',
    summary: '通过“学习、承诺、实践”三部曲，并在更高层次重复，实现身体、智力、精神与社会情感四大维度的螺旋式上升。',
    paradigmShift: '思维转换：从“疲于砍柴无暇磨刀”转变为“定期磨刀，保持四大维度的均衡更新”。',
    interpretation: {
      coreConcept: '成长是一个螺旋式上升的过程。习惯七（不断更新）是维持其他六个习惯效能的能量源泉。',
      keyPrinciples: [
        {
          title: '四大维度更新 (Four Dimensions)',
          desc: '① 身体（营养/运动/睡眠）；② 智力（阅读/写作/思考）；③ 精神（价值观/冥想/自然）；④ 社会情感（人际信任/同理倾听）。'
        },
        {
          title: '螺旋上升三部曲',
          desc: 'Learn (学习新知) -> Commit (恪守承诺) -> Do (践行行动)。在更高的品格层次重复此循环。'
        }
      ],
      commonPitfalls: '只知埋头砍柴却不肯停下来磨刀，最终锯齿变钝，付出双倍汗水却收效甚微。'
    },
    examples: [
      {
        scenarioTitle: '🌱 研发工程师与知识工作者',
        lowEfficiency: '低效做法：天天加班赶工无暇学习新架构与提升体能（不磨刀），技术逐渐落伍，身体疲态百出。',
        highEfficiency: '高效做法：每周保障 5 小时深度阅读与体育锻炼（磨刀），开发效率与视野倍增，精力充沛。'
      }
    ],
    exercises: [
      {
        id: 'spiral-ex1',
        title: '【本周四大维度磨刀计划】',
        instruction: '为身体、智力、精神、社会情感四大维度各写下 1 个本周可执行的微小更新动作。',
        reflectionPrompt: '写下你的磨刀日程安排，并在本周日复盘磨刀带来的精力提升体验。'
      }
    ]
  }
];

interface CoreModelsHubProps {
  initialModelId?: string;
}

export const CoreModelsHub: React.FC<CoreModelsHubProps> = ({ initialModelId }) => {
  const [selectedModelId, setSelectedModelId] = useState<string | null>(initialModelId || null);

  useEffect(() => {
    if (initialModelId) {
      setSelectedModelId(initialModelId);
    }
  }, [initialModelId]);
  const [exerciseNotes, setExerciseNotes] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('covey_model_exercises');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [savedSuccessMsg, setSavedSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('covey_model_exercises', JSON.stringify(exerciseNotes));
  }, [exerciseNotes]);

  const selectedModel = CORE_MODELS_DATA.find(m => m.id === selectedModelId);

  const handleSaveExerciseNote = (exId: string) => {
    setSavedSuccessMsg(exId);
    setTimeout(() => setSavedSuccessMsg(null), 2000);
  };

  const renderIcon = (name: string) => {
    const className = "w-5 h-5 text-[#e5ac38]";
    switch (name) {
      case 'Target': return <Target className={className} />;
      case 'Clock': return <Clock className={className} />;
      case 'CircleDot': return <CircleDot className={className} />;
      case 'Building2': return <Building2 className={className} />;
      case 'Compass': return <Compass className={className} />;
      case 'TrendingUp': return <TrendingUp className={className} />;
      case 'Brain': return <Brain className={className} />;
      case 'UserCheck': return <UserCheck className={className} />;
      case 'Scale': return <Scale className={className} />;
      case 'FileText': return <FileText className={className} />;
      case 'MessageSquare': return <MessageSquare className={className} />;
      case 'Zap': return <Zap className={className} />;
      case 'RefreshCw': return <RefreshCw className={className} />;
      default: return <Layers className={className} />;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-[#2a1317] via-[#221013] to-[#1a0c0e] border border-[#4a222a] rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#b91c1c]/20 border border-[#b91c1c]/40 text-[#f87171] text-xs font-semibold mb-3 shadow-sm">
              <Layers className="w-3.5 h-3.5 text-[#e5ac38]" />
              <span>底层决策图景与 13 大认知框架</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
              七个习惯核心模型中心 ({CORE_MODELS_DATA.length})
            </h1>
            <p className="text-[#d8c3bc] text-sm max-w-3xl leading-relaxed">
              真正的效能提升源于底层思维定式（Paradigm）的转维。点击下方 **{CORE_MODELS_DATA.length} 个核心模型卡片**，深入查看各个模型的**内容解读**、**现实例子**与**落地练习**。
            </p>
          </div>

          {selectedModelId && (
            <button
              onClick={() => setSelectedModelId(null)}
              className="px-4 py-2.5 rounded-xl bg-[#28151a] border border-[#d99b26]/40 text-[#e5ac38] hover:bg-[#331b21] text-xs font-semibold flex items-center space-x-1.5 shrink-0 transition-all cursor-pointer shadow-sm"
            >
              <ArrowLeft className="w-4 h-4 text-[#e5ac38]" />
              <span>返回模型卡片列表</span>
            </button>
          )}
        </div>
      </div>

      {/* Model Detail View (When a card is selected) */}
      {selectedModel ? (
        <div className="bg-[#141417] border border-[#2a2a30] rounded-2xl p-6 sm:p-8 space-y-8 animate-fade-in">
          {/* Detail Header */}
          <div className="border-b border-[#26262a] pb-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-[#c9a86a]/15 text-[#c9a86a] font-semibold">
                {selectedModel.category}
              </span>
              <span className="text-xs text-gray-400 font-mono">{selectedModel.englishTitle}</span>
            </div>
            <h2 className="text-2xl font-serif font-bold text-white mb-2 flex items-center gap-3">
              {renderIcon(selectedModel.iconName)}
              <span>{selectedModel.title}</span>
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed mb-4">
              {selectedModel.summary}
            </p>
            <div className="p-4 rounded-xl bg-[#1c1a16] border border-[#c9a86a]/40 text-xs text-[#c9a86a] flex items-start space-x-2.5">
              <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-[#c9a86a]" />
              <div className="leading-relaxed font-medium">
                {selectedModel.paradigmShift}
              </div>
            </div>
          </div>

          {/* Section 1: 内容解读 (Deep Content Interpretation) */}
          <div className="space-y-4">
            <h3 className="text-lg font-serif font-bold text-white flex items-center space-x-2 border-l-4 border-[#c9a86a] pl-3">
              <BookOpen className="w-5 h-5 text-[#c9a86a]" />
              <span>一、 内容解读 (Core Principles & Analysis)</span>
            </h3>

            <div className="bg-[#1c1c20] border border-[#2a2a30] rounded-xl p-5 space-y-4">
              <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-sans">
                {selectedModel.interpretation.coreConcept}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
                {selectedModel.interpretation.keyPrinciples.map((principle, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#141416] border border-[#26262c]">
                    <h4 className="text-xs font-serif font-bold text-[#c9a86a] mb-1.5 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c9a86a] mr-1"></span>
                      <span>{principle.title}</span>
                    </h4>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      {principle.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-[#18181e] border border-amber-500/30 text-xs text-amber-200/90 flex items-start space-x-2">
                <ShieldAlert className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
                <div>
                  <span className="font-bold text-amber-400 mr-1">常见误区剖析：</span>
                  {selectedModel.interpretation.commonPitfalls}
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: 例子 (Real-World Examples & Contrasts) */}
          <div className="space-y-4">
            <h3 className="text-lg font-serif font-bold text-white flex items-center space-x-2 border-l-4 border-[#c9a86a] pl-3">
              <Lightbulb className="w-5 h-5 text-[#c9a86a]" />
              <span>二、 现实典型例子与对立剖析 (Real-World Examples)</span>
            </h3>

            <div className="space-y-4">
              {selectedModel.examples.map((eg, idx) => (
                <div key={idx} className="bg-[#1c1c20] border border-[#2a2a30] rounded-xl p-5 space-y-3">
                  <h4 className="text-sm font-serif font-bold text-[#c9a86a] mb-2">{eg.scenarioTitle}</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 text-xs leading-relaxed space-y-1">
                      <span className="font-bold text-rose-400 block mb-1">❌ 低效/旧思维应对：</span>
                      <p className="text-gray-300">{eg.lowEfficiency}</p>
                    </div>

                    <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-xs leading-relaxed space-y-1">
                      <span className="font-bold text-emerald-400 block mb-1">✅ 高效能/七习惯应对：</span>
                      <p className="text-gray-300">{eg.highEfficiency}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: 练习 (Interactive Action Exercises) */}
          <div className="space-y-4">
            <h3 className="text-lg font-serif font-bold text-white flex items-center space-x-2 border-l-4 border-[#c9a86a] pl-3">
              <Dumbbell className="w-5 h-5 text-[#c9a86a]" />
              <span>三、 落地实践练习 (Action Exercises)</span>
            </h3>

            <div className="space-y-4">
              {selectedModel.exercises.map((ex) => {
                const currentNote = exerciseNotes[ex.id] || '';
                const isSaved = savedSuccessMsg === ex.id;

                return (
                  <div key={ex.id} className="bg-[#1c1c20] border border-[#2a2a30] rounded-xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-serif font-bold text-[#c9a86a] flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-[#c9a86a]" />
                        <span>{ex.title}</span>
                      </h4>
                      {isSaved && (
                        <span className="text-xs text-emerald-400 font-medium flex items-center space-x-1 animate-fade-in">
                          <Check className="w-3.5 h-3.5" />
                          <span>练习反思已归档</span>
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-gray-300">{ex.instruction}</p>
                    
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-400 mb-1">
                        👉 {ex.reflectionPrompt}
                      </label>
                      <textarea
                        value={currentNote}
                        onChange={(e) => setExerciseNotes(prev => ({ ...prev, [ex.id]: e.target.value }))}
                        rows={3}
                        placeholder="写下你的思考与行动计划..."
                        className="w-full bg-[#141417] border border-[#2a2a32] rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a] leading-relaxed"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={() => handleSaveExerciseNote(ex.id)}
                        className="px-4 py-2 rounded-xl bg-[#c9a86a] text-black font-bold text-xs hover:brightness-110 flex items-center space-x-1.5 transition-all"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>保存练习反思成果</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Card Grid View (When no model is selected) */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_MODELS_DATA.map((model) => (
            <div
              key={model.id}
              onClick={() => setSelectedModelId(model.id)}
              className="bg-[#1a1013] border border-[#381e23] hover:border-[#b91c1c]/70 rounded-2xl p-6 flex flex-col justify-between space-y-4 cursor-pointer transition-all duration-200 hover:bg-[#221317] group shadow-xl shadow-black/40"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#b91c1c]/20 text-[#f87171] border border-[#b91c1c]/30">
                    {model.category}
                  </span>
                  <div className="p-2 rounded-xl bg-[#28151a] border border-[#381e23] group-hover:border-[#d99b26]/50 transition-colors">
                    {renderIcon(model.iconName)}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-serif font-bold text-white group-hover:text-[#f87171] transition-colors mb-1">
                    {model.title}
                  </h3>
                  <p className="text-[11px] font-mono text-[#8f6e66] mb-2 truncate">
                    {model.englishTitle}
                  </p>
                  <p className="text-xs text-[#c7a49a] line-clamp-3 leading-relaxed">
                    {model.summary}
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-3 border-t border-[#30181e]">
                {/* Feature Chips */}
                <div className="flex items-center space-x-1.5 text-[10px] text-[#c7a49a]">
                  <span className="px-2 py-0.5 rounded bg-[#24151a] border border-[#381e23]">📖 内容解读</span>
                  <span className="px-2 py-0.5 rounded bg-[#24151a] border border-[#381e23]">💡 典型例子</span>
                  <span className="px-2 py-0.5 rounded bg-[#24151a] border border-[#381e23]">🏋️ 落地练习</span>
                </div>

                <div className="flex items-center justify-between text-xs text-[#e5ac38] font-semibold pt-1">
                  <span>查看详情与实践指引</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#e5ac38]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
