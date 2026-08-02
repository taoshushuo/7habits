export interface QuizQuestion {
  id: number;
  text: string;
  type: 'observation_comment' | 'feeling_thought';
  correctAnswer: string; // 'observation' | 'comment' | 'feeling' | 'thought'
  explanation: string;
}

export interface PracticeDayItem {
  day: number;
  title: string;
  habitNumber: string;
  habitName: string;
  category: string;
  summary: string;
  quote: string;
  actionGuidance: string[];
  formPrompt: {
    label: string;
    placeholder: string;
  };
  interactiveType?: 
    | 'careerBrand' 
    | 'abcde' 
    | 'circle' 
    | 'vision' 
    | 'matrix' 
    | 'eba' 
    | 'listenRating' 
    | 'quiz23' 
    | 'quiz24' 
    | 'empathicScript' 
    | 'saw' 
    | 'supervisor' 
    | 'rest';
  quizQuestions?: QuizQuestion[];
  exampleCase?: {
    title: string;
    content: string;
  };
}

export const DAILY_PRACTICE_30: PracticeDayItem[] = [
  // Day 1
  {
    day: 1,
    title: '打造职业品牌',
    habitNumber: '习惯一',
    habitName: '积极主动',
    category: '个人领域的成功',
    summary: '打打工就是经营自己的过程。把你的一生当作企业来经营，你销售的产品就是你的能力，产品的品牌就是你在行业里的口碑。',
    quote: '“自己的产品 = 时间管理 + 行动 + 业绩；产品的品牌 = 业绩 + 知识分享 + 培养其他同事。”',
    actionGuidance: [
      '分析你目前的职业现状与产品价值。',
      '厘清你的短期回报（薪资/福利/股票）与长期回报（成长/期权/人脉/平台）。',
      '制定未来一年你将做什么来打造你自己的职业品牌。'
    ],
    formPrompt: {
      label: '未来一年职业品牌打造计划与承诺：',
      placeholder: '写下你在业绩突破、知识分享、团队培养等方面的具体行动计划...'
    },
    interactiveType: 'careerBrand'
  },

  // Day 2
  {
    day: 2,
    title: '使用主动的语言',
    habitNumber: '习惯一',
    habitName: '积极主动',
    category: '个人领域的成功',
    summary: '消极被动的人不断用负向语言强化宿命论；主动积极的人语言充满正能量，以“我”为主语掌控自我。',
    quote: '“消极的人：我没办法/他让我太生气了；积极的人：我选择/我决定/我可以。”',
    actionGuidance: [
      '今天刻意留意并审视自己的语言表达。',
      '将“我不得不…”替换为“我选择/我决定…”。',
      '记录今天使用主动语言后的心理与行为效果。'
    ],
    formPrompt: {
      label: '主动语言刻意练习与效果记录：',
      placeholder: '写下今天你捕捉到的被动表达，以及替换为“我选择...”后的感觉与实际改变...'
    }
  },

  // Day 3
  {
    day: 3,
    title: 'ABCDE情绪掌控原则',
    habitNumber: '习惯一',
    habitName: '积极主动',
    category: '个人领域的成功',
    summary: '人类的幸福蕴含于刺激与回应中间的距离。利用自知、想象力、良知与独立意志四大天赋反驳负面消极。',
    quote: '“在刺激与回应之间，你有选择的自由。”',
    actionGuidance: [
      'A：记录客观发生的事件（发生了什么？）。',
      'B：审查当时的想法和感受。',
      'C：推演这件事继续发展可能带来的后果。',
      'D：用良知与理性反驳不合理的消极信念。',
      'E：激发积极行动，明确“我该如何做”。'
    ],
    formPrompt: {
      label: 'ABCDE 情绪解构与积极行动练习：',
      placeholder: '依照 A事件/B想法/C后果/D反驳/E行动 步骤记录你今天的掌控过程...'
    },
    interactiveType: 'abcde',
    exampleCase: {
      title: '第3天参考例子（部门进度落后）',
      content: `A（发生了什么）：部门进度又落后了，老板铁定要来数落我了。
B（想法和感受）：为什么同事不能尽职尽责？我已经示范过了。老板雇我是监督他们的，现在老板一定认为全是我的错。非常沮丧和懊恼。
C（后果如何）：讨厌同事想骂他们，害怕老板解雇而选择回避。
D（反驳力量）：业绩不好是事实但部门很多新人。需要时间练习。我需要耐心给新人指导，主动向老板汇报。
E（激发行动）：心平气和与同事讨论进度，不再焦虑解雇，主动找老板沟通进展与困难。`
    }
  },

  // Day 4
  {
    day: 4,
    title: '聚焦影响圈',
    habitNumber: '习惯一',
    habitName: '积极主动',
    category: '个人领域的成功',
    summary: '你可以控制的只有三件事情：你的思想、言论和行为。把精力放在影响圈内，能量就会源源不断。',
    quote: '“长时间关注关注圈会丧失力量；聚焦影响圈则能逐步扩大你的掌控力。”',
    actionGuidance: [
      '描述近期困扰你的一件事情。',
      '评估这件事情属于关注圈还是影响圈。',
      '列出在这件事情中你能够直接影响的具体行为。'
    ],
    formPrompt: {
      label: '影响圈行动梳理：',
      placeholder: '描述困扰事项，列出你今天可以在影响圈发起的 1-2 个具体行动...'
    },
    interactiveType: 'circle'
  },

  // Day 5
  {
    day: 5,
    title: '心理实验：假想葬礼悼词',
    habitNumber: '习惯二',
    habitName: '以终为始',
    category: '个人领域的成功',
    summary: '假想在人生终点的纪念会上，亲朋好友与同事向你告别，你希望他们如何评价你的一生？',
    quote: '“不要等到爬到梯子顶端才发现梯子搭错了墙。”',
    actionGuidance: [
      '找个僻静角落，抛开杂念，走进这段心灵之旅。',
      '设想你希望家人评价你是个怎样的称职伴侣/父母/子女。',
      '设想同事与朋友希望记住你的哪些品格、成就与贡献。'
    ],
    formPrompt: {
      label: '终点悼词与人生品格期许记录：',
      placeholder: '我希望挚爱的家人、同事与朋友这样评价我的一生与品格...'
    }
  },

  // Day 6
  {
    day: 6,
    title: '休息一下：大自然与善意',
    habitNumber: '阶段恢复',
    habitName: '精力充能',
    category: '精力与心灵更新',
    summary: '对人容易心生怨恨，是因为远离大自然太久了。生活就是心怀最大的善意在荆棘中穿行，不被恶人改变。',
    quote: '“看看星空大海高山，万事皆成空。不放弃对世界的善意，不让挫折失去勇气。”',
    actionGuidance: [
      '出门看看草长莺飞、星空或高山，感受生命的宽阔。',
      '不被旁人的贬低或敌对打乱阵脚。',
      '今天完成一个无求回报的纯粹善意举动。'
    ],
    formPrompt: {
      label: '今日自然感悟与善意践行：',
      placeholder: '写下今天你观察到的自然感受或完成的善意微动作...'
    },
    interactiveType: 'rest'
  },

  // Day 7
  {
    day: 7,
    title: '检查你的愿景',
    habitNumber: '习惯二',
    habitName: '以终为始',
    category: '个人领域的成功',
    summary: '对自己的生活状况进行全面体检与愿景审视，重新校准人生的方向盘。',
    quote: '“方向决定成败。定期检查愿景，确保脚下的路通向理想的终点。”',
    actionGuidance: [
      '回答问题1：我现在的生活状况如何？它是否让我快乐？',
      '回答问题2：我最感兴趣的是什么？',
      '回答问题3：我目前有什么遗憾？',
      '回答问题4：我做什么事情最擅长？我的显著优点和优势是什么？'
    ],
    formPrompt: {
      label: '愿景四大问题深度反思：',
      placeholder: '依次写下对生活状况/快乐、兴趣、遗憾、擅长优势的真实答案...'
    },
    interactiveType: 'vision'
  },

  // Day 8
  {
    day: 8,
    title: '写出工作目标与贡献',
    habitNumber: '习惯二',
    habitName: '以终为始',
    category: '个人领域的成功',
    summary: '以终为始就是把结束当作开始。回顾你的KPI与岗位职责，把目标转化为明确的贡献。',
    quote: '“展望未来，将自己带过去。你的价值取决于你做出的真实贡献。”',
    actionGuidance: [
      '清晰梳理自己的岗位职责与关键指标（KPI）。',
      '写下你在未来一段时间最希望达成的 3 个核心工作目标。',
      '明确你为团队和公司能创造的独特价值与贡献。'
    ],
    formPrompt: {
      label: '工作核心目标与价值贡献清单：',
      placeholder: '写下我的核心工作目标 1、2、3 以及我承诺做出的贡献...'
    }
  },

  // Day 9
  {
    day: 9,
    title: '撰写个人使命宣言',
    habitNumber: '习惯二',
    habitName: '以终为始',
    category: '个人领域的成功',
    summary: '使命宣言是你的个人宪法与基本信念。无论世事如何变化，它都能帮你做出符合内心的决策。',
    quote: '“有了使命宣言，你的选择不再出自冲动，而是基于内心的价值观与原则。”',
    actionGuidance: [
      '提炼你最看重的人生哲学与核心价值观。',
      '撰写一份 100-200 字的个人使命宣言。',
      '将其保存在随时可见的地方，作为每日行动的北极星。'
    ],
    formPrompt: {
      label: '我的个人使命宣言（人生宪法）：',
      placeholder: '我的人生使命是：坚守...原则，在...领域，创造...的价值，成为...的人。'
    }
  },

  // Day 10
  {
    day: 10,
    title: '制订家庭使命宣言',
    habitNumber: '习惯二',
    habitName: '以终为始',
    category: '个人领域的成功',
    summary: '家庭使命宣言是所有家庭成员对“真正想要干什么和成为什么”的综合统一表达。',
    quote: '“第一步探究责任与相处；第二步写出共识并在晚饭后读给全家听；第三步按宣言行事。”',
    actionGuidance: [
      '询问全家人：家庭成员彼此的责任是什么？如何相处？出现矛盾如何解决？',
      '总结全家共识，起草一份家庭使命宣言。',
      '晚饭后读给全家人听，共同确认并挂在客厅或醒目处。'
    ],
    formPrompt: {
      label: '我的家庭使命宣言草案：',
      placeholder: '写下全家人共同认可的沟通、相处与家庭价值观宣言...'
    }
  },

  // Day 11~12
  {
    day: 11,
    title: '制订部门使命宣言',
    habitNumber: '习惯二',
    habitName: '以终为始',
    category: '个人领域的成功',
    summary: '业绩优秀的部门都有共同的理念和使命。召集全员回答 3 个关键问题，凝聚团队合力。',
    quote: '“全员参与讨论与制订，才是团队使命共识诞生的唯一途径。”',
    actionGuidance: [
      '召集部门所有同事进行共创讨论。',
      '探讨 3 个问题：1. 部门为什么存在？2. 我们如何做得更好？3. 我们如何与彼此共事？',
      '汇总讨论结果，确立部门使命宣言终稿并全员宣布。'
    ],
    formPrompt: {
      label: '部门使命宣言（部门宪法）：',
      placeholder: '写下部门存在的终极意义、客户服务准则与内部协作约定...'
    }
  },

  // Day 13
  {
    day: 13,
    title: '休息一下：藏着的小幸福',
    habitNumber: '阶段恢复',
    habitName: '精力充能',
    category: '精力与心灵更新',
    summary: '你是自己生活的制片人、编剧兼主角！别人夸你骂你，都只是想成为配角，决定权在你手里。',
    quote: '“为自己藏很多小幸福：想读未读的书、想去未去的风景、经典的电影...随时拿出来惊艳生活。”',
    actionGuidance: [
      '清空被他人评价干扰的心态，对不客气的声音说“你差远了”。',
      '列出 3 个你为自己预留的“藏着的小幸福”。',
      '今天选其中一个立即兑现，让生活立刻有小满与小确幸。'
    ],
    formPrompt: {
      label: '我的藏着的小幸福兑现记录：',
      placeholder: '写下你今天享受的小幸福以及内心的丰盈体验...'
    },
    interactiveType: 'rest'
  },

  // Day 14
  {
    day: 14,
    title: '你在救火还是防火？',
    habitNumber: '习惯三',
    habitName: '要事第一',
    category: '个人领域的成功',
    summary: '从根源审视生活与工作中的拖延与混乱，做未雨绸缪的防火员，而非疲于奔命的救火员。',
    quote: '“有些人在应付紧急事务的同时，着眼于重要性事务，防患于未然。”',
    actionGuidance: [
      '问题一：目前生活中有哪些能彻底改观个人生活但一直没做的事？',
      '问题二：目前工作中有哪些能彻底改观工作局面但一直没做的事？',
      '问题三：深入剖析“为什么一直没有去做”的底层原因。'
    ],
    formPrompt: {
      label: '“改观局面的要事”深层剖析：',
      placeholder: '写下能彻底改观个人与工作局面的关键事项，以及未执行的真实原因...'
    }
  },

  // Day 15
  {
    day: 15,
    title: '紧急还是重要？',
    habitNumber: '习惯三',
    habitName: '要事第一',
    category: '个人领域的成功',
    summary: '紧急是以时间轴为标准的（靠近当下）；重要是以使命为标准的（促成使命）。',
    quote: '“不要被紧急的鞭策沦为救火员，要用重要性指导你的优先选择。”',
    actionGuidance: [
      '梳理今天处理的所有事项。',
      '分析哪些是重要事项？为什么它们重要？',
      '分析哪些是紧急事项？为什么它们紧急？'
    ],
    formPrompt: {
      label: '今日重要 vs 紧急事项分类分析：',
      placeholder: '列出今天处理的重要事项与紧急事项，并写明判定理由...'
    }
  },

  // Day 16
  {
    day: 16,
    title: '时间管理矩阵应用',
    habitNumber: '习惯三',
    habitName: '要事第一',
    category: '个人领域的成功',
    summary: '明白重要与紧急两个维度后，用四个象限主动规划时间，牢记个人、家庭与部门使命宣言。',
    quote: '“高效能人士用矩阵掌控时间，把精力集中在产生最高杠杆效应的领域。”',
    actionGuidance: [
      '将今天的事项填入时间管理矩阵（Q1 救火 / Q2 规划 / Q3 干扰 / Q4 浪费）。',
      '审查自己在 Q2（重要不紧急）投入的时间。',
      '削减 Q3 和 Q4 事项，为 Q2 预留固定深空时间。'
    ],
    formPrompt: {
      label: '时间矩阵四象限分布记录：',
      placeholder: '写下你在四个象限分别安排的事项及 Q2 事项占比...'
    },
    interactiveType: 'matrix'
  },

  // Day 17
  {
    day: 17,
    title: '生活在第二象限',
    habitNumber: '习惯三',
    habitName: '要事第一',
    category: '个人领域的成功',
    summary: '越幸福的人对第二象限（重要不紧急）的掌控越好。是第二象限真正打造了你的生活品质。',
    quote: '“如果你成为紧急的奴隶，就很难真正有所成就。”',
    actionGuidance: [
      '写出你认为属于你生活第二象限的所有要事（如健康、学习、规划、关系深度）。',
      '将第二象限事项直接锁定在每周的固定日历中。',
      '在以后的生活中牢记并严格执行。'
    ],
    formPrompt: {
      label: '我的第二象限（Q2）要事清单与锁定计划：',
      placeholder: '列出对你生命至关重要的 Q2 事项（健身、阅读、深度沟通等）...'
    }
  },

  // Day 18
  {
    day: 18,
    title: '休息一下：沉没成本与交友原则',
    habitNumber: '阶段恢复',
    habitName: '精力充能',
    category: '精力与心灵更新',
    summary: '买车/结婚发生后不要再纠结价格，那是沉没成本；朋友交往守住 4 原则，珍惜同行的时光。',
    quote: '“君子把欢信任优先，尊重底线不说三道四，好聚好散不出恶言。”',
    actionGuidance: [
      '释放一件纠结已久的“沉没成本”事件，转向如何享受当下的乐趣。',
      '检视交友 4 原则：保护隐私、不说三道四、尊重底线、绝不出恶言。',
      '向一位陪伴你同行的朋友表达真诚感谢。'
    ],
    formPrompt: {
      label: '沉没成本释放与朋友感谢记录：',
      placeholder: '写下你放下的沉没成本，以及对同伴的感恩心得...'
    },
    interactiveType: 'rest'
  },

  // Day 19
  {
    day: 19,
    title: '存取款的情感账户',
    habitNumber: '习惯四',
    habitName: '双赢思维',
    category: '公众领域的成功',
    summary: '情感账户存入的是信任与关系。以礼貌、善良、诚实、守信对待他人是存款；无礼不敬是取款。',
    quote: '“良好关系的秘诀在于源源不断的情感账户储蓄。”',
    actionGuidance: [
      '选择一位关键互动对象（伴侣/同事/客户/子女）。',
      '记录今天你对该对象发起的“存款”行为（如关怀、守信、理解）。',
      '警惕并避免任何潜在的“取款”行为（如打断、急躁、评判）。'
    ],
    formPrompt: {
      label: '情感账户存取款记录：',
      placeholder: '填写互动人名、日期、具体的存款动作（如赞美、倾听）与取款警示...'
    },
    interactiveType: 'eba'
  },

  // Day 20
  {
    day: 20,
    title: '传递能量：教是最好的学习',
    habitNumber: '习惯四',
    habitName: '双赢思维',
    category: '公众领域的成功',
    summary: '把情感账户的概念传授给另一位同事或家人，让他们明白每次行为背后引发的存取款效应。',
    quote: '“通过教会他人，你自己将对概念产生颠覆性的深层理解。”',
    actionGuidance: [
      '用案例或生活故事向同事/家人解释“情感账户”。',
      '观察对方是否接受并产生共鸣。',
      '记录你在讲授过程中对情感账户产生的新理解。'
    ],
    formPrompt: {
      label: '情感账户概念输出与教学反思：',
      placeholder: '记录你讲解该概念的方式、对方的反应以及你产生的新顿悟...'
    }
  },

  // Day 21
  {
    day: 21,
    title: '倾听的力量：先诊断后开方',
    habitNumber: '习惯五',
    habitName: '知彼解己',
    category: '公众领域的成功',
    summary: '交流是生活中最重要的技能。首先理解别人是核心原则。只有内心成熟的人才能倾听。',
    quote: '“正如内心没有爱的人很难爱别人，不能施予对方你没有的东西。”',
    actionGuidance: [
      '认真关注自己在沟通中的倾听行为。',
      '对自己在不同维度关系中的倾听能力进行 1-5 分评价。',
      '针对评分较低的关系，寻找改进切入点。'
    ],
    formPrompt: {
      label: '倾听能力自测与改善计划：',
      placeholder: '评估你跟上司、爱人、父母、朋友、同事沟通时的倾听得分与改善方向...'
    },
    interactiveType: 'listenRating'
  },

  // Day 22
  {
    day: 22,
    title: '同理心倾听演练',
    habitNumber: '习惯五',
    habitName: '知彼解己',
    category: '公众领域的成功',
    summary: '倾听能够引发力量。练习同理心倾听的 5 种阶梯方式：重复、改述、沟通情感、沟通情感加改述、保持姿态。',
    quote: '“如果你不了解我，你的话再好我也听不进去。先给予心理空气。”',
    actionGuidance: [
      '保持完全倾听的姿态（放下手机、眼神接触、不急于反驳）。',
      '练习阶段一/二：重复与改述对方的内容。',
      '练习阶段三/四：识别并回应对方的情感（“听起来你感到很屈辱...”）。'
    ],
    formPrompt: {
      label: '同理心倾听实战记录与心态感受：',
      placeholder: '记录今天与他人沟通时你使用的同理倾听方式与对方的心扉打开过程...'
    }
  },

  // Day 23
  {
    day: 23,
    title: '区分观察与评论',
    habitNumber: '习惯五',
    habitName: '知彼解己',
    category: '公众领域的成功',
    summary: '表达观察而非评论。客观不带绝对化评判的观察能降低防御，避免沟通冲突。',
    quote: '“绝对化的评论容易产生对抗，基于特定时间环境的观察创造理解。”',
    actionGuidance: [
      '在今天沟通中，只说客观事实（观察），不發表主观标签（评论）。',
      '将“你怎么从来不配合”改为“最近三次活动你都表达了不参加”。',
      '完成下方 4 个语句在线测试与判别。'
    ],
    formPrompt: {
      label: '观察 vs 评论转换练习记录：',
      placeholder: '写下你今天捕捉到的评价性语言，并重构为客观观察句...'
    },
    interactiveType: 'quiz23',
    quizQuestions: [
      {
        id: 1,
        text: '开会时，经理没有问我意见。',
        type: 'observation_comment',
        correctAnswer: 'observation',
        explanation: '这是在特定事件中发生的客观事实（观察），不带主观评判。'
      },
      {
        id: 2,
        text: '我父亲是个好人。',
        type: 'observation_comment',
        correctAnswer: 'comment',
        explanation: '“好人”是主观价值标签（评论），每个人对“好人”的标准不同。'
      },
      {
        id: 3,
        text: '我儿子总是不刷牙。',
        type: 'observation_comment',
        correctAnswer: 'comment',
        explanation: '“总是”是绝对化词汇（评论）。客观观察应为“本周有三天睡前没刷牙”。'
      },
      {
        id: 4,
        text: '我同事告诉我，我穿黄色衣服不好看。',
        type: 'observation_comment',
        correctAnswer: 'observation',
        explanation: '陈述“同事告诉我该话语”是发生的客观事实（观察）。'
      }
    ]
  },

  // Day 24
  {
    day: 24,
    title: '区分感受与想法',
    habitNumber: '习惯五',
    habitName: '知彼解己',
    category: '公众领域的成功',
    summary: '表达感受（我感到...）而非想法（我觉得.../判断）。感受容易让对方接受，想法容易引发对抗。',
    quote: '“感受是自己情绪的真实反应，想法是对他人和事情的批判。”',
    actionGuidance: [
      '时刻提醒自己用“我感到（沮丧/温暖/焦虑）”代替“我觉得你…”。',
      '避免在表达感受时隐藏对对方的指责。',
      '完成下方 4 个测试语句的判定。'
    ],
    formPrompt: {
      label: '感受 vs 想法表达记录：',
      placeholder: '写下今天你成功用“我感到...”表达真实情绪的体验...'
    },
    interactiveType: 'quiz24',
    quizQuestions: [
      {
        id: 1,
        text: '我觉得你不爱我了。',
        type: 'feeling_thought',
        correctAnswer: 'thought',
        explanation: '这是对对方态度的推测与判断（想法），而非表达自己的情绪状态。'
      },
      {
        id: 2,
        text: '你要离开，我很难过。',
        type: 'feeling_thought',
        correctAnswer: 'feeling',
        explanation: '“难过”是直接表达自己内心的真实情绪反应（感受）。'
      },
      {
        id: 3,
        text: '你能来，我很高兴。',
        type: 'feeling_thought',
        correctAnswer: 'feeling',
        explanation: '“高兴”是表达内心的正面情绪反应（感受）。'
      },
      {
        id: 4,
        text: '你是个没用的人。',
        type: 'feeling_thought',
        correctAnswer: 'thought',
        explanation: '这是对人格的负面评判与攻击（想法），不是感受。'
      }
    ]
  },

  // Day 25
  {
    day: 25,
    title: '休息一下：挫折应对与道歉的学问',
    habitNumber: '阶段恢复',
    habitName: '精力充能',
    category: '精力与心灵更新',
    summary: '永远关注主流，面对挫折用自嘲/看传记/旅行/找朋友畅谈；道歉不仅是道歉，还要推进一步赞美对方。',
    quote: '“道歉不仅是恢复到零分，更要加一句真诚赞美，让关系正向推进。”',
    actionGuidance: [
      '用自嘲或寻找朋友畅谈的方式化解近期的一个小挫折。',
      '对挫折说：“谢谢你，让我成长。生命一定给了我更好的选择。”',
      '练习高质量道歉公式：说对不起（恢复零分）+ 加上一句真诚赞美（推进一步）。'
    ],
    formPrompt: {
      label: '挫折化解与“道歉+赞美”践行记录：',
      placeholder: '写下你如何面对挫折，以及尝试“道歉+赞美”带来的积极变化...'
    },
    interactiveType: 'rest'
  },

  // Day 26
  {
    day: 26,
    title: '提出具体要求与同理沟通全流程',
    habitNumber: '习惯五',
    habitName: '知彼解己',
    category: '公众领域的成功',
    summary: '同理心沟通 4 步：同理心倾听 ➔ 表达观察 ➔ 表达感受 ➔ 提出具体请求（非命令）。',
    quote: '“请求是表达对对方的期望；命令是强行要求行为。请求更容易获得合作。”',
    actionGuidance: [
      '阅读后页艾伦与卡特戒烟同理心沟通经典对话案例。',
      '运用 4 步法向他人提出一个具体的请求（如：“你能提前一点回家陪我吗？”）。',
      '观察对方的态度转变。'
    ],
    formPrompt: {
      label: '同理心 4 步沟通请求实践记录：',
      placeholder: '记录你按照 1倾听 2观察 3感受 4请求 进行沟通的全过程...'
    },
    interactiveType: 'empathicScript',
    exampleCase: {
      title: '第26天参考案例（艾伦与卡特戒烟对话）',
      content: `卡特: 我怎么就是戒不掉烟呢!
艾伦: 你看上去很烦。(同理情绪)
卡特: 我该怎么做呢?
艾伦: 你愿意戒烟吗?
卡特: 我希望我能做到。
艾伦: 你不想戒烟，是因为你担心自己做不到?(改述)
卡特: 是的，多次戒烟都没成功，别人肯定觉得我没用。
艾伦: 我没有看轻你，我只是希望你再试一次。
卡特: 谢谢，但我从别人眼里可以看出他们觉得我没用。
艾伦: 如果不是担心别人的看法，你就会再次戒烟?(体会感受)
卡特: 我不喜欢自己有烟瘾，不喜欢听任烟瘾摆布。
艾伦: (艾伦点点头，保持倾听姿态，表达关心)
卡特: 我的意思是，我已经不喜欢抽烟了，特别是在公共场合。
艾伦: 听起来你很想戒烟，可是又担心失败影响信心。
卡特: 是的，我想戒烟，但不想给任何人压力。
艾伦: 我不希望你有包袱，但我会尽力帮你。
卡特: 我真的很感激你，我现在做不到，你会介意吗?
艾伦: 当然不会，我只希望你健康能变好。(提出请求，而非命令)
卡特: 谢谢，我会再试一次，你现在不会告诉别人，对吗?
艾伦: 好的，你放心，我不会告诉别人。`
    }
  },

  // Day 27
  {
    day: 27,
    title: '尊重差异与统合综效',
    habitNumber: '习惯六',
    habitName: '统合综效',
    category: '公众领域的成功',
    summary: '统合综效是整体大于部分之和。通过尊重差异与深层沟通，寻找超越双方原方案的第三方案。',
    quote: '“1+1>2 的关键在于珍惜差异，寻找第三条道路。”',
    actionGuidance: [
      '第一步：表达双赢的期望。',
      '第二步：倾听对方，并且之后让对方了解自己。',
      '第三步：集思广益寻找第三方解决方案。'
    ],
    formPrompt: {
      label: '统合综效第三方案实践记录：',
      placeholder: '写下你与他人化解冲突、创造性达成 1+1>2 第三方案的过程...'
    }
  },

  // Day 28
  {
    day: 28,
    title: '不断更新：四大维度磨刀',
    habitNumber: '习惯七',
    habitName: '不断更新',
    category: '自我提升与复盘',
    summary: '习惯7是花时间磨刀，保护并强化你拥有的最宝贵财富——你自己。在四大维度全面投资。',
    quote: '“磨砺身体、智力、精神与社会/情感，保持长期产能资产（PC）。”',
    actionGuidance: [
      '身体：开展一项体育锻炼（设定频率与时间）。',
      '智力：开始读书（设定时间节点读完哪一本书）。',
      '精神：拿出生命使命宣言检视并每天冥想。',
      '情感：修复跟别人的关系，保持正向互动。'
    ],
    formPrompt: {
      label: '四大维度磨刀充能计划与执行记录：',
      placeholder: '写下你今天在身体锻炼、读书、精神冥想、情感修复上的具体动作...'
    },
    interactiveType: 'saw'
  },

  // Day 29
  {
    day: 29,
    title: '回顾总结与面谈准备',
    habitNumber: '综合总结',
    habitName: '阶段复盘',
    category: '自我提升与复盘',
    summary: '克服地球引力冲出大气层！整理前 28 天的心得与改变，准备迎接明天跟监督人的终极面谈。',
    quote: '“摆脱旧习惯需要巨大的推力，一旦突破大气层，你将在无重力中获得无限潜力。”',
    actionGuidance: [
      '全面整理前 28 天的打卡记录、成果与心得。',
      '总结你最大的思维定式转变与行为改进。',
      '梳理面谈提纲，准备明天与监督人的反馈总结会。'
    ],
    formPrompt: {
      label: '前 28 天蜕变整理与面谈准备：',
      placeholder: '总结你的 30 天核心收获、最大突破以及准备向监督人展示的成果...'
    }
  },

  // Day 30
  {
    day: 30,
    title: '监督人反馈与终极验收',
    habitNumber: '综合总结',
    habitName: '终极验收',
    category: '自我提升与复盘',
    summary: '恭喜你到达终点！在检查完手册所有行动后，邀请监督人给出终极鉴定评语并签字留念。',
    quote: '“签名即代表承诺，反馈指引未来。在螺旋式上升中开启人生新篇章！”',
    actionGuidance: [
      '将《30天改进手册》全部记录提交给监督人检查。',
      '邀请监督人填写最终反馈意见并电子签名/认可。',
      '制定未来 90 天的延伸改进目标。'
    ],
    formPrompt: {
      label: '监督人评语与 90 天延伸承诺：',
      placeholder: '填写监督人给出的宝贵反馈意见，以及你的未来 90 天延续承诺...'
    },
    interactiveType: 'supervisor'
  }
];
