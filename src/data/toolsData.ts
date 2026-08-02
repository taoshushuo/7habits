export interface Flashcard {
  id: string;
  tags: string[];
  question: string;
  answer: string;
  explanation: string;
}

export interface PeerReviewCriterion {
  id: string;
  dimension: string;
  question: string;
  description: string;
}

export const FLASHCARDS_LIST: Flashcard[] = [
  {
    id: 'fc-1',
    tags: ['习惯一', '定理'],
    question: '什么是“产出/产能平衡”（P/PC Balance）？',
    answer: 'P代表产出（Product），PC代表产能（Producer/Capability）。',
    explanation: '金鹅与金蛋的比喻：如果只顾要金蛋（产出），杀掉了金鹅（产能），资产就会枯竭；反之只养鹅不下蛋，就会破产。效能在于两者的平衡。'
  },
  {
    id: 'fc-2',
    tags: ['习惯一', '情绪'],
    question: 'ABCDE 情绪重塑五步法的核心步骤是什么？',
    answer: 'A事件 ➔ B信念与感受 ➔ C后果 ➔ D反驳驳斥 ➔ E激发行动。',
    explanation: '在刺激与回应中间拉开距离，运用独立意志与良知驳斥不理性的盲点，选择符合使命的正面行动。'
  },
  {
    id: 'fc-3',
    tags: ['习惯二', '宪法'],
    question: '为什么每个人都需要一份“个人使命宣言”？',
    answer: '它是个人人生的最高宪法与决策指南。',
    explanation: '环境变化莫测，冲动容易让人偏离轨道。使命宣言确立了核心价值观与人生角色，让你在重大抉择前处变不惊。'
  },
  {
    id: 'fc-4',
    tags: ['习惯三', '时间'],
    question: '为什么“第二象限”（Q2：重要不紧急）是效能的核心？',
    answer: 'Q2 包含了预防危机、建立关系、规划复盘与能力更新。',
    explanation: '投资第二象限能从源头上减少第一象限的突发危机，避免陷入被动救火与疲于奔命的状态。'
  },
  {
    id: 'fc-5',
    tags: ['习惯四', '信任'],
    question: '情感账户（EBA）的 6 大主要存款行为是什么？',
    answer: '理解他人、注意小节、信守承诺、阐明期望、诚恳正直、勇于致歉。',
    explanation: '信任不是凭空产生的。日常真诚的积累是高信任合作与双赢契约的不竭源泉。'
  },
  {
    id: 'fc-6',
    tags: ['习惯五', '沟通'],
    question: '同理沟通中，“观察”与“评论”的区别是什么？',
    answer: '观察是客观无偏差的事实描述；评论是带有主观标签与绝对化的判断。',
    explanation: '“你总是不开会”（评论）会直接引发防御与反驳；“你最近三次例会未出席”（观察）则为理性协商奠定事实基础。'
  },
  {
    id: 'fc-7',
    tags: ['习惯六', '创造'],
    question: '“妥协”与“统合综效”有什么本质区别？',
    answer: '妥协是双方各退一步的 1+1=1.5；统合综效是创造性的 1+1>2 第三方案。',
    explanation: '统合综效建立在互相尊重差异与深层倾听之上，寻找超越双方原方案的全新创造性选择。'
  },
  {
    id: 'fc-8',
    tags: ['习惯一', '选择'],
    question: '人类四大独特天赋分别是什么？它们如何起作用？',
    answer: '自我意识、想象力、良知、独立意志。',
    explanation: '自我意识让我们能审视思想，想象力帮我们构思未来，良知指引对错原则，独立意志赋予我们克服阻力选择行动的能力。'
  },
  {
    id: 'fc-9',
    tags: ['习惯二', '领导'],
    question: '“管理”与“领导”的核心区别是什么？',
    answer: '管理是顺着梯子高效向上爬；领导是确认梯子是否搭在了正确的墙上。',
    explanation: '做对的事情（领导）决定了方向；把事情做对（管理）决定了效率。方向错了，越高效离目标越远。'
  },
  {
    id: 'fc-10',
    tags: ['习惯四', '心态'],
    question: '什么是“匮乏心态”与“富足心态”？',
    answer: '匮乏心态认为资源有限（零和博弈）；富足心态坚信世界充满资源与可能性。',
    explanation: '匮乏心态者嫉妒他人的成功，害怕权力被分享；富足心态者乐于分享荣耀、名声与利益，合作带来更大蛋糕。'
  },
  {
    id: 'fc-11',
    tags: ['习惯五', '陷阱'],
    question: '四大自传式回应陷阱指的是哪四个？',
    answer: '评价（赞同/反对）、探索（按自己逻辑追问）、忠告（急于给建议）、诠释（揣度动机）。',
    explanation: '自传式回应是用自己的经历与逻辑强加给对方，无法提供真正的“心理空气”，会阻碍真诚沟通。'
  },
  {
    id: 'fc-12',
    tags: ['习惯七', '磨刀'],
    question: '习惯七的“不断更新”包含哪四大维度？',
    answer: '身体维度、智力维度、精神维度、社会/情感维度。',
    explanation: '保持四大维度的均衡磨刀与螺旋上升，是维持并提升个人长期产能资产（PC）的最有力武器。'
  }
];

export const PEER_REVIEW_CRITERIA: PeerReviewCriterion[] = [
  {
    id: 'pr-1',
    dimension: '主动积极性 (Be Proactive)',
    question: '案例主人公是否展现了主责担当，聚焦在影响圈而非抱怨外部环境？',
    description: '评估是否使用主动语言，是否调用四大天赋做积极应对。'
  },
  {
    id: 'pr-2',
    dimension: '目标与使命清晰度 (Begin with the End)',
    question: '行动是否符合清晰的长远愿景与使命准则，而非被短期冲动所驱动？',
    description: '评估是否实现了智力创造与终点视角对齐。'
  },
  {
    id: 'pr-3',
    dimension: '第二象限要事投资 (Put First Things First)',
    question: '时间与资源安排是否优先保障了重要不紧急的防患未然事项？',
    description: '评估是否跳出被动救火陷阱，做到了要事第一。'
  },
  {
    id: 'pr-4',
    dimension: '双赢意图与信任资产 (Think Win-Win)',
    question: '方案是否兼顾双方核心利益，情感账户是否有充沛的信任支持？',
    description: '评估是否具备富足心态，拒绝零和博弈。'
  },
  {
    id: 'pr-5',
    dimension: '同理倾听与统合创造 (Seek First to Understand & Synergize)',
    question: '沟通中是否做到了“先理解对方”，并创造性地融会分歧提出第三方案？',
    description: '评估是否真正实现跨立场理解与统合综效。'
  }
];
