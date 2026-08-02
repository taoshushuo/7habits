export interface QuizQuestion {
  id: number;
  habitId: number;
  habitName: string;
  question: string;
  options: {
    key: string;
    text: string;
    isCorrect: boolean;
  }[];
  explanation: string;
}

export const COVEY_ASSESSMENT_QUIZ: QuizQuestion[] = [
  {
    id: 1,
    habitId: 1,
    habitName: '习惯一：积极主动',
    question: '在柯维的理论体系中，“产出/产能平衡”（P/PC Balance）里的 PC 代表什么？',
    options: [
      { key: 'A', text: 'Personal Control（个人掌控力）', isCorrect: false },
      { key: 'B', text: 'Producer/Capability（产生结果的资产、能力与工具）', isCorrect: true },
      { key: 'C', text: 'Positive Communication（积极正向沟通）', isCorrect: false },
      { key: 'D', text: 'Primary Culture（核心文化要素）', isCorrect: false }
    ],
    explanation: 'P代表产出（Product），PC代表产生产出的产能（Producer/Capability）。只有维持P与PC的平衡，才能实现可持续的个人与组织效能。'
  },
  {
    id: 2,
    habitId: 1,
    habitName: '习惯一：积极主动',
    question: '当你面对不顺心的外部环境或别人的指责时，积极主动的人会如何反应？',
    options: [
      { key: 'A', text: '抱怨命运不公，认为自己是环境的牺牲品', isCorrect: false },
      { key: 'B', text: '在刺激与回应中间发挥四大人类天赋，主动选择合乎原则的回应', isCorrect: true },
      { key: 'C', text: '把精力全部放在无法控制的“关注圈”上寻求解脱', isCorrect: false },
      { key: 'D', text: '选择直接反击对方，捍卫自己的尊严', isCorrect: false }
    ],
    explanation: '积极主动的核心在于意识到：在刺激和回应之间，人类拥有选择的自由，并能调用自我意识、想象力、良知与独立意志。'
  },
  {
    id: 3,
    habitId: 2,
    habitName: '习惯二：以终为始',
    question: '“所有事物都经过两次创造”，这两次创造分别指什么？',
    options: [
      { key: 'A', text: '第一次是个人创造，第二次是团队创造', isCorrect: false },
      { key: 'B', text: '第一次是智力/心智上的构想，第二次是体力/物质上的实现', isCorrect: true },
      { key: 'C', text: '第一次是计划制定，第二次是效果评估', isCorrect: false },
      { key: 'D', text: '第一次是理想憧憬，第二次是遭遇挫折时的修正', isCorrect: false }
    ],
    explanation: '以终为始的基础是两次创造定理：必须先有清晰的心智蓝图（智力创造），才能精准高效地落实在现实中（体力创造）。'
  },
  {
    id: 4,
    habitId: 3,
    habitName: '习惯三：要事第一',
    question: '在时间管理四象限矩阵中，高效能人士最核心关注与投入的时间集中在哪个象限？',
    options: [
      { key: 'A', text: '第一象限（紧急且重要）：处理各种突发危机与紧迫任务', isCorrect: false },
      { key: 'B', text: '第二象限（不紧急但重要）：预防危机、长远规划、建立关系与自我更新', isCorrect: true },
      { key: 'C', text: '第三象限（紧急但不重要）：应对他人的紧急要求与干扰应酬', isCorrect: false },
      { key: 'D', text: '第四象限（不紧急且不重要）：无意义的消遣与逃避', isCorrect: false }
    ],
    explanation: '第二象限（Q2）是效能的核心领域。通过投资第二象限，可以从根本上减少第一象限的救火危机，提高生活与工作品质。'
  },
  {
    id: 5,
    habitId: 4,
    habitName: '习惯四：双赢思维',
    question: '在人际交往与合作中，建立“双赢”（Win-Win）协议的关键基础是什么？',
    options: [
      { key: 'A', text: '妥协放弃自己的核心利益，以讨好对方', isCorrect: false },
      { key: 'B', text: '丰富的“情感账户”储蓄与富足心态（Abundance Mindset）', isCorrect: true },
      { key: 'C', text: '利用强权或法律约束逼迫对方服从', isCorrect: false },
      { key: 'D', text: '尽量减少与对方的深入沟通', isCorrect: false }
    ],
    explanation: '双赢思维源于高信任度的情感账户（EBA）储蓄和相信资源/机遇充裕的“富足心态”，而非损人利己的“匮乏心态”。'
  },
  {
    id: 6,
    habitId: 5,
    habitName: '习惯五：知彼解己',
    question: '同理心倾听（Empathic Listening）与一般听话的最大差别在于什么？',
    options: [
      { key: 'A', text: '带着自传式视角，随时准备给出忠告和评估', isCorrect: false },
      { key: 'B', text: '站在对方的参照系里去理解对方的情感与意图，先诊断后开处方', isCorrect: true },
      { key: 'C', text: '仅仅礼貌性地点头，心不在焉', isCorrect: false },
      { key: 'D', text: '迅速找出对方话语里的逻辑漏洞并予以驳斥', isCorrect: false }
    ],
    explanation: '同理心倾听要求倾听者走出自己的“自传”，用眼睛看、用耳朵听、用心体会，精准重述对方的内容与情感，让对方真正感到被理解。'
  },
  {
    id: 7,
    habitId: 6,
    habitName: '习惯六：统合综效',
    question: '统合综效（Synergize）的核心精髓是什么？',
    options: [
      { key: 'A', text: '双方各让一步，达成 1+1=1.5 的折中妥协', isCorrect: false },
      { key: 'B', text: '尊重并珍惜人与人之间的差异，共同创造 1+1>2 的“第三方案”', isCorrect: true },
      { key: 'C', text: '消除所有不同意见，让全团队思想保持高度统一', isCorrect: false },
      { key: 'D', text: '少数服从多数的表决机制', isCorrect: false }
    ],
    explanation: '统合综效不是简单的妥协或同化，而是视差异为财富，在开放包容的基础上寻求优于原先任何一方方案的“第三方案”。'
  },
  {
    id: 8,
    habitId: 7,
    habitName: '习惯七：不断更新',
    question: '习惯七“不断更新”（Sharpen the Saw）要求我们在哪四个天性维度上维持平衡与磨刀？',
    options: [
      { key: 'A', text: '金钱、名誉、地位、人脉', isCorrect: false },
      { key: 'B', text: '身体、智力、精神、社会/情感', isCorrect: true },
      { key: 'C', text: '饮食、运动、加班、娱乐', isCorrect: false },
      { key: 'D', text: '过去、现在、未来、当下', isCorrect: false }
    ],
    explanation: '不断更新是自我投资的根本，围绕身体（健康）、智力（学习）、精神（使命）、社会情感（信任与服务）四大维度螺旋式上升。'
  }
];
