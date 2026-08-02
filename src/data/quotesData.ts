export interface QuoteItem {
  id: string;
  quote: string;
  englishQuote: string;
  habit: string;
  category: string;
  explanation: string;
}

export const GOLDEN_QUOTES: QuoteItem[] = [
  {
    id: 'quote-1',
    quote: '在刺激与回应之间，存在着一段距离。在这段距离中，蕴含着我们选择回应的自由与能力；而我们的成长和幸福，就取决于我们的回应。',
    englishQuote: 'Between stimulus and response there is a space. In that space is our power to choose our response. In our response lies our growth and our freedom.',
    habit: '习惯一：积极主动',
    category: '人类终极自由',
    explanation: '我们无法改变外界刺激，但永远拥有选择自我态度的自由，这就是积极主动的根本力量。'
  },
  {
    id: 'quote-2',
    quote: '以终为始的精髓，在于以你的核心原则为轴心，撰写你人生的宪法与愿景宣言。',
    englishQuote: 'Begin with the end in mind means to start with a clear understanding of your destination.',
    habit: '习惯二：以终为始',
    category: '人生愿景与第一次创造',
    explanation: '所有事物都是先在智力上被创造出来（第一次创造），然后在肉体上被实现出来（第二次创造）。'
  },
  {
    id: 'quote-3',
    quote: '有效管理是把重要的事情放在第一位，由自律和内心的价值观驱动执行。',
    englishQuote: 'Organize and execute around priorities. Effective management is putting first things first.',
    habit: '习惯三：要事第一',
    category: '时间与自我管理',
    explanation: '区分“紧急”与“重要”，把精力集中在第二类事务（重要不紧急）上，是高效能人士的核心。'
  },
  {
    id: 'quote-4',
    quote: '双赢不是一种技巧，而是一种全心全意的思维定式。它是寻找对双方都有利的可持续解决方案。',
    englishQuote: 'Win-Win is a frame of mind and heart that constantly seeks mutual benefit in all human interactions.',
    habit: '习惯四：双赢思维',
    category: '人际领导力',
    explanation: '双赢基于丰盛心态（Abundance Mentality），深信世间资源充足，足够大家共同分享。'
  },
  {
    id: 'quote-5',
    quote: '知彼解己：首先寻求去理解对方，然后才是争取被对方理解。',
    englishQuote: 'Seek first to understand, then to be understood. This principle is the key to effective interpersonal communication.',
    habit: '习惯五：知彼解己',
    category: '移情沟通',
    explanation: '绝大多数人在听的时候并不是为了理解，而是为了准备回答。学会移情聆听是人际关系的解药。'
  },
  {
    id: 'quote-6',
    quote: '统合综效的本质是尊重差异——建立在珍惜彼此认知、心理和情绪差异的基础上。',
    englishQuote: 'Valuing the differences is the essence of synergy - the mental, the emotional, the psychological differences between people.',
    habit: '习惯六：统合综效',
    category: '创造性合作',
    explanation: '整体大于部分之和（1+1>2）。面对分歧时，寻找“第三条道路”才能实现真正的创新合作。'
  },
  {
    id: 'quote-7',
    quote: '不断更新是维持和提升你最大资产——你自身的四大维度：身体、精神、智力、社会/情感。',
    englishQuote: 'Preserve and enhance the greatest asset you have - you. Sharpening the saw means renewing the four dimensions of your nature.',
    habit: '习惯七：不断更新',
    category: '磨刀不误砍柴工',
    explanation: '持续在身体、精神、智力与情感四方面投入时间“磨刀”，才能源源不断地保持生产力与产能均衡。'
  },
  {
    id: 'quote-8',
    quote: '我们看待事物的方式本身，就是问题的根源。如果你想实现微小改变，关注行为；如果你想实现颠覆性突破，关注你的思维定式。',
    englishQuote: 'If you want small changes in your life, work on your attitude. But if you want big, primary changes, work on your paradigm.',
    habit: '由内而外',
    category: '思维定式',
    explanation: '思维定式（Paradigm）是我们看待世界的心灵地图。只有由内而外改变定式，才能实现根本性蜕变。'
  },
  {
    id: 'quote-9',
    quote: '情感账户（Emotional Bank Account）代表了你在一段关系中所建立的信任与安全感。',
    englishQuote: 'An Emotional Bank Account is a metaphor that describes the amount of trust that has been built up in a relationship.',
    habit: '公众领域的成功',
    category: '人际信任',
    explanation: '通过理解他人、恪守承诺、诚实正直和礼貌关怀存入信任；减少无意的伤害与撤款。'
  },
  {
    id: 'quote-10',
    quote: '专注你的影响圈，而不是抱怨你的关注圈。当你改变自己时，你的影响圈就会自然扩大。',
    englishQuote: 'Proactive people focus their efforts on the Circle of Influence. They work on the things they can do something about.',
    habit: '习惯一：积极主动',
    category: '影响圈与关注圈',
    explanation: '将时间与精力投向自己能掌控的事物（影响圈），焦虑就会递减，影响力就会递增。'
  },
  {
    id: 'quote-11',
    quote: '品德是树，名声是影子。我们往往过分关注影子，却忘了树才是实实在在的存在。',
    englishQuote: 'Character is like a tree and reputation like a shadow. The shadow is what we think of it; the tree is the real thing.',
    habit: '品德基础',
    category: '品德与能力',
    explanation: '品德伦理（Character Ethic）是效能的基石，技巧与成功学伦理只是表象的枝叶。'
  },
  {
    id: 'quote-12',
    quote: '产出与产能的平衡（P/PC Balance）是效能的精髓。不要只顾着要金蛋，却杀死了下金蛋的鹅。',
    englishQuote: 'Effectiveness lies in the balance — what I call the P/PC Balance. P stands for production... PC stands for production capability.',
    habit: '效能定义',
    category: 'P/PC 平衡',
    explanation: '真正的效能包含两个要素：产出（金蛋）与产能（下金蛋的鹅）。忽略产能维护终将招致枯竭。'
  }
];

export function getTodayQuote(): QuoteItem {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
  const index = dayOfYear % GOLDEN_QUOTES.length;
  return GOLDEN_QUOTES[index];
}
