import React, { useState, useEffect } from 'react';
import { FLASHCARDS_LIST, PEER_REVIEW_CRITERIA } from '../data/toolsData';
import { ScenarioSelector } from './ScenarioSelector';
import { MissionExportModal } from './MissionExportModal';
import { HabitBalanceRadarAndHeatmap } from './HabitBalanceRadarAndHeatmap';
import { 
  Wrench, 
  PenTool, 
  Clock, 
  Users, 
  Compass, 
  CheckCircle2, 
  Sparkles, 
  RotateCcw, 
  Copy, 
  Check, 
  HeartHandshake,
  Target,
  MessageSquare,
  Zap,
  RefreshCw,
  AlertCircle,
  Brain,
  ShieldCheck,
  Flame,
  ArrowRight,
  Smile,
  Frown,
  Sliders,
  HelpCircle,
  Lightbulb,
  Image as ImageIcon,
  TrendingUp,
  Plus,
  Trash2,
  Share2
} from 'lucide-react';

interface ToolsHubProps {
  onToolUsed: (toolId: string) => void;
  onOpenCoachWithScenario?: (scenarioText: string) => void;
  dayLogs?: Record<number, { completed: boolean; notes: string; awarenessScore?: number; actionScore?: number }>;
  streakCount?: number;
}

type SubTab = 
  | 'scenario' 
  | 'mission' 
  | 'q2' 
  | 'eba' 
  | 'winwin' 
  | 'circle' 
  | 'empathic' 
  | 'synergy' 
  | 'saw' 
  | 'radar'
  | 'flashcards' 
  | 'peer';

interface EBAContactItem {
  id: string;
  name: string;
  relation: string; // e.g. 家人, 同事, 合作伙伴
  deposits: string[];
  withdrawals: string[];
}

export const ToolsHub: React.FC<ToolsHubProps> = ({ 
  onToolUsed, 
  onOpenCoachWithScenario,
  dayLogs = {},
  streakCount = 1
}) => {
  const [activeSubTab, setActiveSubTab] = useState<SubTab>('scenario');

  // Mission Statement Builder State
  const [values, setValues] = useState('诚信正直，关爱家庭，追求卓越，保持终身学习');
  const [roles, setRoles] = useState('在家庭中做温暖有爱心的倾听者；在职场做赋能下属的教练；对自己做自律的健康管理者');
  const [goals, setGoals] = useState('用专业知识帮助他人成长，创造更多互信与合作');
  const [generatedMission, setGeneratedMission] = useState('');
  const [copiedMission, setCopiedMission] = useState(false);
  const [isMissionExportModalOpen, setIsMissionExportModalOpen] = useState(false);

  // Q2 Planner State
  const [q2Tasks, setQ2Tasks] = useState<{ id: string; role: string; task: string }[]>(() => {
    try {
      const saved = localStorage.getItem('covey_synced_q2_tasks');
      return saved ? JSON.parse(saved) : [
        { id: '1', role: '健康/精力管理者', task: '每周二、四、六早晨进行 45 分钟有氧跑步与拉伸' },
        { id: '2', role: '团队管理者', task: '与核心下属进行 1v1 同理心倾听与职业发展沟通' },
        { id: '3', role: '家庭成员/伴侣', task: '每周日安排无手机打扰的家庭深度品质陪伴时间' }
      ];
    } catch {
      return [
        { id: '1', role: '健康/精力管理者', task: '每周二、四、六早晨进行 45 分钟有氧跑步与拉伸' },
        { id: '2', role: '团队管理者', task: '与核心下属进行 1v1 同理心倾听与职业发展沟通' }
      ];
    }
  });
  const [newRole, setNewRole] = useState('');
  const [newTask, setNewTask] = useState('');
  const [syncedToPracticeSuccess, setSyncedToPracticeSuccess] = useState(false);

  // Win-Win State
  const [winWinPartner, setWinWinPartner] = useState('');
  const [winWinResult, setWinWinResult] = useState('');
  const [winWinGuidelines, setWinWinGuidelines] = useState('');
  const [winWinResources, setWinWinResources] = useState('');
  const [generatedAgreement, setGeneratedAgreement] = useState('');
  const [copiedAgreement, setCopiedAgreement] = useState(false);

  // Multi-Contact EBA State
  const [ebaContacts, setEbaContacts] = useState<EBAContactItem[]>(() => {
    try {
      const saved = localStorage.getItem('covey_eba_contacts');
      return saved ? JSON.parse(saved) : [
        {
          id: 'c1',
          name: '伴侣 / 配偶',
          relation: '家人',
          deposits: ['真诚理解对方的真实需求与难处', '恪守每一个微小承诺与约定'],
          withdrawals: []
        },
        {
          id: 'c2',
          name: '张经理 (核心搭档)',
          relation: '同事',
          deposits: ['注意微小的礼貌与关怀细节'],
          withdrawals: ['轻率打断、粗暴评价对方']
        },
        {
          id: 'c3',
          name: '李总 (战略客户)',
          relation: '合作伙伴',
          deposits: ['预先明确彼此的隐性期望'],
          withdrawals: []
        }
      ];
    } catch {
      return [
        { id: 'c1', name: '伴侣 / 配偶', relation: '家人', deposits: ['真诚理解对方的真实需求与难处'], withdrawals: [] }
      ];
    }
  });

  const [activeContactId, setActiveContactId] = useState<string>('c1');
  const [newContactName, setNewContactName] = useState('');
  const [newContactRelation, setNewContactRelation] = useState<'家人' | '同事' | '合作伙伴'>('家人');
  const [generatedEbaPlan, setGeneratedEbaPlan] = useState('');

  // Save EBA contacts to localStorage
  useEffect(() => {
    localStorage.setItem('covey_eba_contacts', JSON.stringify(ebaContacts));
  }, [ebaContacts]);

  // Circle Transformer State
  const [concernInput, setConcernInput] = useState('');
  const [concernItems, setConcernItems] = useState<string[]>([]);
  const [influenceItems, setInfluenceItems] = useState<string[]>([]);
  const [proactiveActions, setProactiveActions] = useState<string[]>([]);

  // Empathic Script Generator State
  const [otherPersonSaid, setOtherPersonSaid] = useState('');
  const [emotionCategory, setEmotionCategory] = useState<'挫败焦虑' | '委屈愤怒' | '迷茫无助' | '疲惫被忽视'>('挫败焦虑');
  const [generatedEmpathicScript, setGeneratedEmpathicScript] = useState('');

  // Synergize Option C State
  const [myPosition, setMyPosition] = useState('');
  const [otherPosition, setOtherPosition] = useState('');
  const [coreInterest, setCoreInterest] = useState('');
  const [generatedOptionC, setGeneratedOptionC] = useState('');

  // Sharpen the Saw State
  const [physicalRating, setPhysicalRating] = useState(3);
  const [mentalRating, setMentalRating] = useState(4);
  const [spiritualRating, setSpiritualRating] = useState(2);
  const [socialRating, setSocialRating] = useState(3);
  const [generatedSawPlan, setGeneratedSawPlan] = useState('');

  // Flashcards state
  const [cardIdx, setCardIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  // Handlers
  const handleGenerateMission = () => {
    if (!values || !roles) return;
    const result = `【个人使命宣言 (Personal Mission Statement)】

一、我的核心价值观与人生准则：
${values}

二、我的核心人生角色与使命承诺：
${roles}

三、我追求的长远价值与愿景目标：
${goals || '保持谦逊、正直、终身学习与社会贡献。'}

四、终生宪法宣誓：
在生活的动荡与抉择中，我将坚守上述核心准则。以由内而外的品德为基石，聚焦影响圈，要事第一，践行双赢与同理沟通，在不断更新中实现生命的螺旋式上升！`;

    setGeneratedMission(result);
    onToolUsed('missionCreated');
  };

  const handleAddQ2Task = () => {
    if (!newTask.trim()) return;
    const updated = [...q2Tasks, { id: Date.now().toString(), role: newRole || '通用角色', task: newTask }];
    setQ2Tasks(updated);
    localStorage.setItem('covey_synced_q2_tasks', JSON.stringify(updated));
    setNewTask('');
    onToolUsed('q2PlannerUsed');
  };

  const handleSyncQ2ToPractice = () => {
    localStorage.setItem('covey_synced_q2_tasks', JSON.stringify(q2Tasks));
    setSyncedToPracticeSuccess(true);
    setTimeout(() => setSyncedToPracticeSuccess(false), 3000);
    onToolUsed('q2PlannerUsed');
  };

  const handleRemoveQ2Task = (id: string) => {
    const updated = q2Tasks.filter(t => t.id !== id);
    setQ2Tasks(updated);
    localStorage.setItem('covey_synced_q2_tasks', JSON.stringify(updated));
  };

  const handleGenerateWinWin = () => {
    if (!winWinPartner || !winWinResult) return;
    const result = `【双赢契约协议 (Win-Win Agreement)】

协议双方：我 与 ${winWinPartner}

1. 预期结果 (Desired Results)：
${winWinResult}

2. 指导方针与边界 (Guidelines)：
${winWinGuidelines || '相互尊重、开放沟通、坦诚透明、绝不暗度陈仓。'}

3. 可用资源与支持 (Resources)：
${winWinResources || '双方现有技能、时间、授权与必要的软硬件资源。'}

4. 责任归属与评估 (Accountability)：
建立周度/月度检查节点，用同理心评估达标程度。

5. 双方后果与收益 (Consequences)：
达标后共享项目分红/信任提级；未达标时按约定重构流程。`;

    setGeneratedAgreement(result);
    onToolUsed('winWinCreated');
  };

  // EBA Calculations & Multi-contact management
  const depositList = [
    { id: 'd1', label: '真诚理解对方的真实需求与难处 (+20分)', val: 20, name: '真诚理解对方的真实需求与难处' },
    { id: 'd2', label: '注意微小的礼貌与关怀细节 (+15分)', val: 15, name: '注意微小的礼貌与关怀细节' },
    { id: 'd3', label: '100% 恪守并兑现每一个承诺 (+25分)', val: 25, name: '100% 恪守并兑现每一个承诺' },
    { id: 'd4', label: '预先明确彼此的隐性期望 (+15分)', val: 15, name: '预先明确彼此的隐性期望' },
    { id: 'd5', label: '在背后保持忠诚，不议论短处 (+20分)', val: 20, name: '在背后保持忠诚，不议论短处' },
    { id: 'd6', label: '犯错时真诚主动地道歉 (+20分)', val: 20, name: '犯错时真诚主动地道歉' }
  ];

  const withdrawalList = [
    { id: 'w1', label: '轻率打断、粗暴评价对方 (-20分)', val: -20, name: '轻率打断、粗暴评价对方' },
    { id: 'w2', label: '违背约定或食言 (-30分)', val: -30, name: '违背约定或食言' },
    { id: 'w3', label: '在背后评判议论短处 (-25分)', val: -25, name: '在背后评判议论短处' },
    { id: 'w4', label: '强加自己的主观标准 (-15分)', val: -15, name: '强加自己的主观标准' },
    { id: 'w5', label: '傲慢拒听对方的心声 (-20分)', val: -20, name: '傲慢拒听对方的心声' },
    { id: 'w6', label: '犯错时推诿辩解 (-20分)', val: -20, name: '犯错时推诿辩解' }
  ];

  const activeContact = ebaContacts.find(c => c.id === activeContactId) || ebaContacts[0];

  const handleAddEbaContact = () => {
    if (!newContactName.trim()) return;
    const newC: EBAContactItem = {
      id: Date.now().toString(),
      name: newContactName.trim(),
      relation: newContactRelation,
      deposits: ['真诚理解对方的真实需求与难处'],
      withdrawals: []
    };
    setEbaContacts(prev => [...prev, newC]);
    setActiveContactId(newC.id);
    setNewContactName('');
  };

  const handleDeleteContact = (id: string) => {
    if (ebaContacts.length <= 1) return;
    setEbaContacts(prev => prev.filter(c => c.id !== id));
    setActiveContactId(ebaContacts[0].id);
  };

  const toggleDeposit = (depositName: string) => {
    if (!activeContact) return;
    setEbaContacts(prev => prev.map(c => {
      if (c.id !== activeContact.id) return c;
      const exists = c.deposits.includes(depositName);
      return {
        ...c,
        deposits: exists ? c.deposits.filter(x => x !== depositName) : [...c.deposits, depositName]
      };
    }));
  };

  const toggleWithdrawal = (withdrawalName: string) => {
    if (!activeContact) return;
    setEbaContacts(prev => prev.map(c => {
      if (c.id !== activeContact.id) return c;
      const exists = c.withdrawals.includes(withdrawalName);
      return {
        ...c,
        withdrawals: exists ? c.withdrawals.filter(x => x !== withdrawalName) : [...c.withdrawals, withdrawalName]
      };
    }));
  };

  const calculateEbaScore = (contactItem: EBAContactItem) => {
    let score = 50; // base score
    contactItem.deposits.forEach(dName => {
      const item = depositList.find(x => x.name === dName);
      if (item) score += item.val;
    });
    contactItem.withdrawals.forEach(wName => {
      const item = withdrawalList.find(x => x.name === wName);
      if (item) score += item.val;
    });
    return Math.max(0, Math.min(100, score));
  };

  const currentContactScore = activeContact ? calculateEbaScore(activeContact) : 50;

  const handleGenerateEbaPlan = () => {
    if (!activeContact) return;
    const score = currentContactScore;
    let statusText = '';
    if (score >= 80) statusText = '【高信任区 (High Trust)】 沟通成本极低，具备极高的协同效能。';
    else if (score >= 50) statusText = '【正常信任区 (Moderate Trust)】 存在微小隐患，需要持续日常微存款。';
    else if (score >= 30) statusText = '【预警低信任区 (Low Trust Warning)】 沟通容易产生防御与误解，急需停止提款！';
    else statusText = '【透支破产区 (Overdrawn Trust)】 关系极度脆弱，必须启动 7 天急救存款行动。';

    const text = `【情感账户 (EBA) 信任诊断与 7 天修复行动计划】

目标联系人：${activeContact.name} (${activeContact.relation})
当前信任指数评估：${score} 分 / 100 分
诊断状态：${statusText}

已确认的存款因子：
${activeContact.deposits.length ? activeContact.deposits.map(d => `  ✓ ${d}`).join('\n') : '  （暂无明确存款）'}

已确认的提款警告：
${activeContact.withdrawals.length ? activeContact.withdrawals.map(w => `  ⚠ ${w}`).join('\n') : '  （近期无重大提款）'}

【未来 7 天专属存款行动 S.O.P】：
1. 第 1-2 天（停止提款）：坚决不在对方面前表达负面批评，不在背后议论。
2. 第 3-4 天（深度知彼）：安排一次 20 分钟无打扰的同理心倾听，了解其近期最大痛点。
3. 第 5-6 天（微小兑现）：立下一个 100% 可完成的小承诺并精确兑现。
4. 第 7 天（感谢表达）：对其近期的努力或陪伴给予一个不求回报的具体真诚感谢。`;

    setGeneratedEbaPlan(text);
    onToolUsed('ebaToolUsed');
  };

  // Circle Transformer
  const handleAnalyzeCircle = () => {
    if (!concernInput.trim()) return;
    const text = concernInput;
    setConcernItems([
      `不可控因素 A：宏观环境/公司政策/他人既定态度中涉及“${text.slice(0, 10)}...”的部分`,
      '不可控因素 B：过去已经发生的事实与既定损失',
      '不可控因素 C：他人的情绪爆发与主观偏见'
    ]);
    setInfluenceItems([
      `可控因素 A：我对于“${text.slice(0, 8)}”的个人认知与情绪回应方式`,
      '可控因素 B：我今天可以在影响圈内发起的 1 个积极行动提案',
      '可控因素 C：我自己的沟通表达、技能提升与时间分配'
    ]);
    setProactiveActions([
      `语言改写：将“我不得不面对${text.slice(0, 6)}”改为“我选择主动调整策略”`,
      '影响圈第一步：今晚前梳理出一个针对该难题的可行性应对 Checklist',
      '建立边界：把 80% 精力退出无意义的抱怨，投入到技能提升与 1v1 沟通中'
    ]);
    onToolUsed('circleToolUsed');
  };

  // Empathic Script Generator
  const handleGenerateEmpathicScript = () => {
    if (!otherPersonSaid.trim()) return;
    let emotionKey = '';
    if (emotionCategory === '挫败焦虑') emotionKey = '深层的挫败感与对未知的焦虑';
    else if (emotionCategory === '委屈愤怒') emotionKey = '被误解、被轻视后的委屈与愤怒';
    else if (emotionCategory === '迷茫无助') emotionKey = '面对复杂局面时的迷茫与孤立无援';
    else emotionKey = '长期付出未被认可的疲惫感';

    const script = `【知彼解己 - 同理心倾听三段式话术卡】

对方的原话/表达：
“${otherPersonSaid}”

感知到的核心情绪：${emotionKey}

--- 推荐话术 1：心理空气营造（降温同理） ---
“我听到你这么说，能深刻感受到你现在心里承受的压力和${emotionCategory}。换作是我经历这些，我也同样会感到非常不容易。”

--- 推荐话术 2：结合内容与情绪复述（阶段四同理） ---
“听起来，你感到特别${emotionCategory}，是因为你投入了这么多精力，却没有得到预期的支持与认可，对吗？”

--- 推荐话术 3：开放式确认与探询（确认知彼） ---
“我非常想听听你内心的真实想法。你觉得目前最卡住你的是哪一部分？我能为你做些什么配合？”`;

    setGeneratedEmpathicScript(script);
    onToolUsed('empathicToolUsed');
  };

  // Synergize Option C
  const handleGenerateOptionC = () => {
    if (!myPosition || !otherPosition) return;
    const result = `【统合综效 - 第三条道路 (Option C) 创想卡】

立场 A (我的诉求)：${myPosition}
立场 B (对方诉求)：${otherPosition}
双方底层共同利益：${coreInterest || '确保项目高效高质量成功，且双方关系获得提升'}

--- 创想方案 C1：灰度分期迭代法 ---
不走非黑即白的二选一，将方案拆解为 Phase 1 核心MVP快速推进，Phase 2 深度完善，兼顾速度与质量。

--- 创想方案 C2：资源互换与机制创新 ---
在立场 A 的核心指标上做保全，在立场 B 的流程操作上给予充分授权，引入新的自动化/辅助资源平衡冲突。

--- 创想方案 C3：第三路径协商导引语 ---
“我们双方的目标其实都是为了让项目成功。与其在 A 和 B 方案之间各退一步（低效妥协），不如我们看看能否设计出方案 C，既满足你最看重的点，又能保住我的底线？”`;

    setGeneratedOptionC(result);
    onToolUsed('synergyToolUsed');
  };

  // Sharpen the Saw
  const handleGenerateSawPlan = () => {
    const avg = (physicalRating + mentalRating + spiritualRating + socialRating) / 4;
    const plan = `【习惯七：四大维度精力磨刀 weekly 计划】

四大维度能量评估：
- 身体维度 (Physical)：${'★'.repeat(physicalRating)}${'☆'.repeat(5 - physicalRating)} (${physicalRating}/5)
- 智力维度 (Mental)：${'★'.repeat(mentalRating)}${'☆'.repeat(5 - mentalRating)} (${mentalRating}/5)
- 精神维度 (Spiritual)：${'★'.repeat(spiritualRating)}${'☆'.repeat(5 - spiritualRating)} (${spiritualRating}/5)
- 社会/情感 (Social)：${'★'.repeat(socialRating)}${'☆'.repeat(5 - socialRating)} (${socialRating}/5)

综合能量指数：${avg.toFixed(1)} / 5.0

【本周重点补给建议】：
${physicalRating <= 3 ? '· [身体更新]：本周增加 2 次 30 分钟无手机徒步，保证晚上 11 点前入睡。' : ''}
${mentalRating <= 3 ? '· [智力更新]：本周阅读 1 本经典书籍章节，并用费曼学习法写 300 字卡片笔记。' : ''}
${spiritualRating <= 3 ? '· [精神更新]：每周日早晨预留 20 分钟静坐冥想，重新阅读个人使命宣言。' : ''}
${socialRating <= 3 ? '· [社会情感]：本周主动为 2 位重要朋友/同事做一次不求回报的情感账户存款。' : ''}
· [磨刀承诺]：将上述更新时间直接锁定在日历中，作为不可侵犯的 Q2 重要日程！`;

    setGeneratedSawPlan(plan);
    onToolUsed('sawToolUsed');
  };

  const currentFlashcard = FLASHCARDS_LIST[cardIdx];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#18181c] via-[#1c1c22] to-[#18181c] border border-[#2a2a30] rounded-2xl p-6 sm:p-8">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#c9a86a]/10 border border-[#c9a86a]/30 text-[#c9a86a] text-xs font-semibold mb-3">
          <Wrench className="w-3.5 h-3.5" />
          <span>深度实战工具链升级（把理论转化为日常行动）</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
          高效能人士的 7 个习惯 · 深度实战工具链
        </h1>
        <p className="text-gray-400 text-sm max-w-3xl leading-relaxed">
          把全书经典理念转化为可操作、可交互的终生宪法生成器、Q2周计划打卡联动、多联系人情感存折与七习惯平衡雷达。
        </p>

        {/* Sub Tabs Navigation */}
        <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-[#26262c]">
          <button
            onClick={() => setActiveSubTab('scenario')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'scenario'
                ? 'bg-[#c9a86a] text-black font-bold shadow-md shadow-[#c9a86a]/20'
                : 'bg-[#222226] text-gray-400 hover:text-white'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>习惯情境选择器</span>
          </button>

          <button
            onClick={() => setActiveSubTab('mission')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'mission'
                ? 'bg-[#c9a86a] text-black font-bold shadow-md shadow-[#c9a86a]/20'
                : 'bg-[#222226] text-gray-400 hover:text-white'
            }`}
          >
            <PenTool className="w-4 h-4" />
            <span>使命宣言生成器</span>
          </button>

          <button
            onClick={() => setActiveSubTab('q2')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'q2'
                ? 'bg-[#c9a86a] text-black font-bold shadow-md shadow-[#c9a86a]/20'
                : 'bg-[#222226] text-gray-400 hover:text-white'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Q2 周计划排程</span>
          </button>

          <button
            onClick={() => setActiveSubTab('eba')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'eba'
                ? 'bg-[#c9a86a] text-black font-bold shadow-md shadow-[#c9a86a]/20'
                : 'bg-[#222226] text-gray-400 hover:text-white'
            }`}
          >
            <HeartHandshake className="w-4 h-4" />
            <span>情感账户多联系人存折</span>
          </button>

          <button
            onClick={() => setActiveSubTab('radar')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'radar'
                ? 'bg-[#c9a86a] text-black font-bold shadow-md shadow-[#c9a86a]/20'
                : 'bg-[#222226] text-gray-400 hover:text-white'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>成长雷达与热力复盘</span>
          </button>

          <button
            onClick={() => setActiveSubTab('winwin')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'winwin'
                ? 'bg-[#c9a86a] text-black font-bold shadow-md shadow-[#c9a86a]/20'
                : 'bg-[#222226] text-gray-400 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>双赢协议契约</span>
          </button>

          <button
            onClick={() => setActiveSubTab('circle')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'circle'
                ? 'bg-[#c9a86a] text-black font-bold shadow-md shadow-[#c9a86a]/20'
                : 'bg-[#222226] text-gray-400 hover:text-white'
            }`}
          >
            <Target className="w-4 h-4" />
            <span>影响圈焦虑转换</span>
          </button>

          <button
            onClick={() => setActiveSubTab('empathic')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'empathic'
                ? 'bg-[#c9a86a] text-black font-bold shadow-md shadow-[#c9a86a]/20'
                : 'bg-[#222226] text-gray-400 hover:text-white'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>同理心倾听演练</span>
          </button>

          <button
            onClick={() => setActiveSubTab('synergy')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'synergy'
                ? 'bg-[#c9a86a] text-black font-bold shadow-md shadow-[#c9a86a]/20'
                : 'bg-[#222226] text-gray-400 hover:text-white'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>第三条道路风暴</span>
          </button>

          <button
            onClick={() => setActiveSubTab('saw')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'saw'
                ? 'bg-[#c9a86a] text-black font-bold shadow-md shadow-[#c9a86a]/20'
                : 'bg-[#222226] text-gray-400 hover:text-white'
            }`}
          >
            <RefreshCw className="w-4 h-4" />
            <span>四大维度磨刀</span>
          </button>

          <button
            onClick={() => setActiveSubTab('flashcards')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'flashcards'
                ? 'bg-[#c9a86a] text-black font-bold shadow-md shadow-[#c9a86a]/20'
                : 'bg-[#222226] text-gray-400 hover:text-white'
            }`}
          >
            <Brain className="w-4 h-4" />
            <span>原理概念闪卡</span>
          </button>
        </div>
      </div>

      {/* 0. Habit Scenario Selector */}
      {activeSubTab === 'scenario' && (
        <ScenarioSelector
          onOpenCoachWithScenario={onOpenCoachWithScenario}
          onToolUsed={onToolUsed}
        />
      )}

      {/* 1. Mission Builder */}
      {activeSubTab === 'mission' && (
        <div className="bg-[#141417] border border-[#26262a] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#222226] pb-4">
            <div className="flex items-center space-x-2 text-[#c9a86a]">
              <PenTool className="w-5 h-5" />
              <h2 className="font-serif font-bold text-white text-lg">个人使命宣言（Habit 2: 以终为始）分步引流撰写器</h2>
            </div>

            <button
              onClick={() => setIsMissionExportModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#c9a86a] to-[#a88648] text-black font-bold text-xs hover:brightness-110 shadow-md shadow-[#c9a86a]/20 flex items-center space-x-1.5"
            >
              <ImageIcon className="w-4 h-4" />
              <span>一键导出卡片 (壁纸/图库)</span>
            </button>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">
            以终为始的核心是确立人生宪法。提供“人生角色（父母/管理者/学习者）+ 核心价值观 + 终极愿景”分步引导模版，一键排版为高颜值图库卡片：
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">1. 你最重要的核心价值观与准则（如：诚信、同理、卓越、健康）：</label>
              <input
                type="text"
                value={values}
                onChange={(e) => setValues(e.target.value)}
                placeholder="例：正直诚信，关爱家庭，追求精益求精，保持终身学习..."
                className="w-full bg-[#1c1c20] border border-[#2a2a30] rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">2. 你的核心人生角色与使命承诺（如：称职的父母、可靠的团队领袖、自我健康管理者）：</label>
              <textarea
                value={roles}
                onChange={(e) => setRoles(e.target.value)}
                rows={2}
                placeholder="例：在家庭中做温暖的倾听者；在职场做赋能团队的教练；对自我做健康的管理者..."
                className="w-full bg-[#1c1c20] border border-[#2a2a30] rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">3. 你的终极愿景与希望给社会带来的价值贡献：</label>
              <textarea
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                rows={2}
                placeholder="例：用专业知识帮助他人成长，创造更多信任与合作..."
                className="w-full bg-[#1c1c20] border border-[#2a2a30] rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a]"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-3">
              <button
                onClick={handleGenerateMission}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#c9a86a] to-[#a88648] text-black font-bold text-xs hover:brightness-110 shadow-md shadow-[#c9a86a]/20"
              >
                生成我的个人宪章宣言
              </button>

              <button
                onClick={() => setIsMissionExportModalOpen(true)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#1e1e24] border border-[#2e2e38] text-xs text-gray-300 hover:text-white flex items-center justify-center space-x-1.5"
              >
                <ImageIcon className="w-4 h-4 text-[#c9a86a]" />
                <span>生成手机/桌面壁纸卡片</span>
              </button>
            </div>
          </div>

          {generatedMission && (
            <div className="pt-6 border-t border-[#26262a] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#c9a86a]">个人宪章文本结果：</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(generatedMission);
                    setCopiedMission(true);
                    setTimeout(() => setCopiedMission(false), 2000);
                  }}
                  className="text-xs text-gray-400 hover:text-white flex items-center space-x-1"
                >
                  {copiedMission ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedMission ? '已复制到剪贴板' : '复制宣言文本'}</span>
                </button>
              </div>
              <pre className="bg-[#121215] p-4 rounded-xl border border-[#282830] text-xs text-gray-200 whitespace-pre-wrap font-sans leading-relaxed">
                {generatedMission}
              </pre>
            </div>
          )}

          {/* Mission Export Modal */}
          <MissionExportModal
            isOpen={isMissionExportModalOpen}
            onClose={() => setIsMissionExportModalOpen(false)}
            values={values}
            roles={roles}
            goals={goals}
            missionText={generatedMission || values}
          />
        </div>
      )}

      {/* 2. Q2 Planner */}
      {activeSubTab === 'q2' && (
        <div className="bg-[#141417] border border-[#26262a] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#222226] pb-4">
            <div className="flex items-center space-x-2 text-[#c9a86a]">
              <Clock className="w-5 h-5" />
              <h2 className="font-serif font-bold text-white text-lg">Weekly Q2 周计划器（Habit 3: 要事第一）</h2>
            </div>

            <button
              onClick={handleSyncQ2ToPractice}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-500 shadow-md flex items-center space-x-1.5 transition-all"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>同步至 30 天每日打卡清单</span>
            </button>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">
            角色分解法：每周日引导按角色设置 1~2 个“重要不紧急 (Q2)”关键目标，并联动同步至每日打卡清单形成规划-打卡-复盘闭环：
          </p>

          {/* Preset Roles Quick Selector */}
          <div>
            <span className="text-[11px] font-semibold text-gray-400 block mb-2">快速选择或输入角色：</span>
            <div className="flex flex-wrap gap-2">
              {['父母/伴侣', '团队管理者', '专业技能学习者', '健康/精力管理者', '社区/社会贡献者'].map(r => (
                <button
                  key={r}
                  onClick={() => setNewRole(r)}
                  className={`px-2.5 py-1 rounded-lg text-xs transition-all ${
                    newRole === r
                      ? 'bg-[#c9a86a] text-black font-bold'
                      : 'bg-[#1c1c20] text-gray-400 border border-[#2a2a30] hover:text-white'
                  }`}
                >
                  + {r}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              placeholder="角色 (如：父母/伴侣、研发管理者)"
              className="bg-[#1c1c20] border border-[#2a2a30] rounded-xl px-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a] sm:w-1/3"
            />
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Q2 重要不紧急事项 (如：本周二跟核心搭档进行 1v1 倾听)"
              className="bg-[#1c1c20] border border-[#2a2a30] rounded-xl px-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a] flex-1"
            />
            <button
              onClick={handleAddQ2Task}
              className="px-5 py-2 rounded-xl bg-[#c9a86a] text-black font-bold text-xs hover:brightness-110 shrink-0"
            >
              添加 Q2 要事
            </button>
          </div>

          {syncedToPracticeSuccess && (
            <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/50 text-emerald-300 text-xs flex items-center space-x-2 animate-fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>成功！已将本周 Q2 目标同步至“30 天打卡”界面，形成完整的“规划-打卡-复盘”闭环。</span>
            </div>
          )}

          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-gray-300">本周按角色锁定的 Q2 核心要事清单：</h3>
              <span className="text-[11px] text-gray-500">共 {q2Tasks.length} 项关键目标</span>
            </div>

            {q2Tasks.length === 0 ? (
              <p className="text-xs text-gray-500 italic">暂未添加 Q2 要事，请在上方录入你的重要不紧急计划。</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {q2Tasks.map((item) => (
                  <div key={item.id} className="p-3.5 rounded-xl bg-[#1c1c20] border border-[#282830] flex items-start justify-between space-x-3 group">
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-4 h-4 text-[#c9a86a] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] text-[#c9a86a] font-mono font-semibold px-1.5 py-0.5 bg-[#c9a86a]/10 rounded">
                          {item.role}
                        </span>
                        <p className="text-xs text-white mt-1 leading-relaxed">{item.task}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleRemoveQ2Task(item.id)}
                      className="text-gray-500 hover:text-rose-400 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. Multi-Contact EBA Ledger */}
      {activeSubTab === 'eba' && (
        <div className="bg-[#141417] border border-[#26262a] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#222226] pb-4">
            <div className="flex items-center space-x-2 text-[#c9a86a]">
              <HeartHandshake className="w-5 h-5" />
              <h2 className="font-serif font-bold text-white text-lg">情感账户 (Emotional Bank Account) 多联系人交互存折</h2>
            </div>

            <span className="text-xs font-mono font-bold text-[#c9a86a] bg-[#c9a86a]/10 border border-[#c9a86a]/30 px-3 py-1 rounded-full">
              当前联系人信任余额：{currentContactScore} / 100 分
            </span>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">
            为关键关系（家人、同事、合作伙伴）建立专属情感存折，记录存款行为（如倾听、守诺、诚恳道歉）与提款行为（如失信、发怒），实时诊断信任状态：
          </p>

          {/* Contact Cards Tabs */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-300">选择或新增人际存折：</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {ebaContacts.map(contact => {
                const isActive = contact.id === activeContactId;
                const score = calculateEbaScore(contact);
                return (
                  <div key={contact.id} className="relative group">
                    <button
                      onClick={() => setActiveContactId(contact.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all flex items-center space-x-2 ${
                        isActive
                          ? 'bg-[#c9a86a] text-black font-bold shadow-md'
                          : 'bg-[#1c1c20] text-gray-300 border border-[#2a2a30] hover:text-white'
                      }`}
                    >
                      <span>{contact.name}</span>
                      <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${
                        isActive ? 'bg-black/20 text-black' : 'bg-[#282832] text-[#c9a86a]'
                      }`}>
                        {score}分
                      </span>
                    </button>

                    {ebaContacts.length > 1 && (
                      <button
                        onClick={() => handleDeleteContact(contact.id)}
                        className="absolute -top-1.5 -right-1.5 bg-rose-900 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Add New Contact Form */}
            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <input
                type="text"
                value={newContactName}
                onChange={(e) => setNewContactName(e.target.value)}
                placeholder="新增联系人姓名 (例：张总、儿子)"
                className="bg-[#1c1c20] border border-[#2a2a30] rounded-xl px-3 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a] sm:w-1/3"
              />
              <select
                value={newContactRelation}
                onChange={(e) => setNewContactRelation(e.target.value as any)}
                className="bg-[#1c1c20] border border-[#2a2a30] rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none"
              >
                <option value="家人">家人 (Family)</option>
                <option value="同事">同事 (Colleague)</option>
                <option value="合作伙伴">合作伙伴 (Partner)</option>
              </select>
              <button
                onClick={handleAddEbaContact}
                className="px-4 py-1.5 rounded-xl bg-[#282832] border border-[#3a3a48] text-xs text-[#c9a86a] font-bold hover:bg-[#32323f] shrink-0 flex items-center justify-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>新建存折</span>
              </button>
            </div>
          </div>

          {/* Active Contact Ledger Details */}
          {activeContact && (
            <div className="space-y-4 pt-4 border-t border-[#26262a]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Deposits Checkboxes */}
                <div className="p-4 rounded-xl bg-[#18181c] border border-emerald-900/30 space-y-3">
                  <h3 className="text-xs font-bold text-emerald-400 flex items-center space-x-1.5">
                    <Smile className="w-4 h-4" />
                    <span>【{activeContact.name}】存款行为 (Deposits)</span>
                  </h3>
                  <div className="space-y-2">
                    {depositList.map(item => (
                      <label key={item.id} className="flex items-center space-x-2 text-xs text-gray-300 cursor-pointer hover:text-white">
                        <input
                          type="checkbox"
                          checked={activeContact.deposits.includes(item.name)}
                          onChange={() => toggleDeposit(item.name)}
                          className="rounded border-gray-700 text-[#c9a86a] focus:ring-0"
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Withdrawals Checkboxes */}
                <div className="p-4 rounded-xl bg-[#18181c] border border-rose-900/30 space-y-3">
                  <h3 className="text-xs font-bold text-rose-400 flex items-center space-x-1.5">
                    <Frown className="w-4 h-4" />
                    <span>【{activeContact.name}】提款警告 (Withdrawals)</span>
                  </h3>
                  <div className="space-y-2">
                    {withdrawalList.map(item => (
                      <label key={item.id} className="flex items-center space-x-2 text-xs text-gray-300 cursor-pointer hover:text-white">
                        <input
                          type="checkbox"
                          checked={activeContact.withdrawals.includes(item.name)}
                          onChange={() => toggleWithdrawal(item.name)}
                          className="rounded border-gray-700 text-[#c9a86a] focus:ring-0"
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-[#1a1a20] border border-[#2a2a32]">
                <div>
                  <span className="text-xs text-gray-400">联系人信任状态：</span>
                  <span className="text-sm font-bold font-mono text-[#c9a86a] ml-2">
                    {currentContactScore >= 80 ? '高信任度合作区' : currentContactScore >= 50 ? '正常维护区' : '急需停止提款区'}
                  </span>
                </div>
                <button
                  onClick={handleGenerateEbaPlan}
                  className="px-5 py-2 rounded-xl bg-[#c9a86a] text-black font-bold text-xs hover:brightness-110"
                >
                  生成专属 7 天存款急救 S.O.P
                </button>
              </div>

              {generatedEbaPlan && (
                <pre className="bg-[#121215] p-4 rounded-xl border border-[#282830] text-xs text-gray-200 whitespace-pre-wrap font-sans leading-relaxed">
                  {generatedEbaPlan}
                </pre>
              )}
            </div>
          )}
        </div>
      )}

      {/* 4. Radar & Heatmap Tab */}
      {activeSubTab === 'radar' && (
        <HabitBalanceRadarAndHeatmap
          dayLogs={dayLogs}
          streakCount={streakCount}
        />
      )}

      {/* 5. Win-Win Agreement */}
      {activeSubTab === 'winwin' && (
        <div className="bg-[#141417] border border-[#26262a] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center space-x-2 text-[#c9a86a]">
            <Users className="w-5 h-5" />
            <h2 className="font-serif font-bold text-white text-lg">双赢契约协议 5 要素生成工具</h2>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">
            习惯四（双赢思维）要求明确预期结果、指导方针、资源、责任归属与后果，打造高信任合作文件：
          </p>

          <div className="space-y-3">
            <input
              type="text"
              value={winWinPartner}
              onChange={(e) => setWinWinPartner(e.target.value)}
              placeholder="合作对象/对方姓名 (如：项目搭档张经理、孩子)"
              className="w-full bg-[#1c1c20] border border-[#2a2a30] rounded-xl px-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a]"
            />
            <textarea
              value={winWinResult}
              onChange={(e) => setWinWinResult(e.target.value)}
              rows={2}
              placeholder="1. 预期结果：双方共同认可的最终达标标准与质量描述..."
              className="w-full bg-[#1c1c20] border border-[#2a2a30] rounded-xl px-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a]"
            />
            <textarea
              value={winWinGuidelines}
              onChange={(e) => setWinWinGuidelines(e.target.value)}
              rows={2}
              placeholder="2. 指导方针与原则：不能违背的底线、价值观与沟通准则..."
              className="w-full bg-[#1c1c20] border border-[#2a2a30] rounded-xl px-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a]"
            />
            <textarea
              value={winWinResources}
              onChange={(e) => setWinWinResources(e.target.value)}
              rows={2}
              placeholder="3. 可用资源与支持：人力、资金、技术与授权范围..."
              className="w-full bg-[#1c1c20] border border-[#2a2a30] rounded-xl px-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a]"
            />
            <button
              onClick={handleGenerateWinWin}
              className="px-6 py-2 rounded-xl bg-[#c9a86a] text-black font-bold text-xs hover:brightness-110"
            >
              生成双赢协议文件
            </button>
          </div>

          {generatedAgreement && (
            <div className="pt-4 border-t border-[#26262a] space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-[#c9a86a]">生成的双赢契约：</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(generatedAgreement);
                    setCopiedAgreement(true);
                    setTimeout(() => setCopiedAgreement(false), 2000);
                  }}
                  className="text-xs text-gray-400 hover:text-white flex items-center space-x-1"
                >
                  {copiedAgreement ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedAgreement ? '已复制' : '复制文件'}</span>
                </button>
              </div>
              <pre className="bg-[#121215] p-4 rounded-xl border border-[#282830] text-xs text-gray-200 whitespace-pre-wrap font-sans leading-relaxed">
                {generatedAgreement}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* 6. Circle Transformer */}
      {activeSubTab === 'circle' && (
        <div className="bg-[#141417] border border-[#26262a] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center space-x-2 text-[#c9a86a]">
            <Target className="w-5 h-5" />
            <h2 className="font-serif font-bold text-white text-lg">关注圈 ➔ 影响圈 焦虑转化器</h2>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">
            习惯一（积极主动）的核心是区分关注圈与影响圈。输入你目前的困扰或焦虑，将其拆解并转化为积极行动：
          </p>

          <div className="space-y-3">
            <textarea
              value={concernInput}
              onChange={(e) => setConcernInput(e.target.value)}
              rows={2}
              placeholder="请输入你目前的痛点或抱怨（如：部门预算被大幅削减，下属士气不振，项目面临延期风险）..."
              className="w-full bg-[#1c1c20] border border-[#2a2a30] rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a]"
            />
            <button
              onClick={handleAnalyzeCircle}
              className="px-6 py-2 rounded-xl bg-[#c9a86a] text-black font-bold text-xs hover:brightness-110"
            >
              启动影响圈拆解
            </button>
          </div>

          {proactiveActions.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[#26262a]">
              <div className="p-4 rounded-xl bg-[#18181c] border border-rose-900/30 space-y-2">
                <h3 className="text-xs font-bold text-rose-400 flex items-center space-x-1">
                  <AlertCircle className="w-4 h-4" />
                  <span>关注圈不可控要素（停止内耗，学会接纳）</span>
                </h3>
                <ul className="space-y-1.5 text-xs text-gray-400">
                  {concernItems.map((item, idx) => (
                    <li key={idx}>· {item}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-[#18181c] border border-emerald-900/30 space-y-2">
                <h3 className="text-xs font-bold text-emerald-400 flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>影响圈可控要素（立即聚焦，开启行动）</span>
                </h3>
                <ul className="space-y-1.5 text-xs text-emerald-200">
                  {influenceItems.map((item, idx) => (
                    <li key={idx}>✓ {item}</li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-2 p-4 rounded-xl bg-[#1a1a20] border border-[#c9a86a]/30 space-y-2">
                <h3 className="text-xs font-bold text-[#c9a86a] flex items-center space-x-1">
                  <Sparkles className="w-4 h-4" />
                  <span>积极主动改写 S.O.P】：</span>
                </h3>
                <div className="space-y-1 text-xs text-gray-200">
                  {proactiveActions.map((act, idx) => (
                    <p key={idx}>{act}</p>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 7. Empathic Listening Script */}
      {activeSubTab === 'empathic' && (
        <div className="bg-[#141417] border border-[#26262a] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center space-x-2 text-[#c9a86a]">
            <MessageSquare className="w-5 h-5" />
            <h2 className="font-serif font-bold text-white text-lg">知彼解己 - 同理心倾听演练与话术生成器</h2>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">
            习惯五（知彼解己）要求“诊断后再开方”。输入对方的抱怨或倾诉，生成三段式同理心倾听话术，避免自传式陷阱：
          </p>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">1. 对方的原话、诉求或抱怨内容：</label>
              <textarea
                value={otherPersonSaid}
                onChange={(e) => setOtherPersonSaid(e.target.value)}
                rows={2}
                placeholder="例：我真的受够了这个项目，天天改需求，加班到深夜还没人认可！"
                className="w-full bg-[#1c1c20] border border-[#2a2a30] rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">2. 识别对方背后的核心情感状态：</label>
              <div className="flex flex-wrap gap-2">
                {(['挫败焦虑', '委屈愤怒', '迷茫无助', '疲惫被忽视'] as const).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setEmotionCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs transition-all ${
                      emotionCategory === cat ? 'bg-[#c9a86a] text-black font-bold' : 'bg-[#1c1c20] text-gray-400 border border-[#2a2a30]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerateEmpathicScript}
              className="px-6 py-2 rounded-xl bg-[#c9a86a] text-black font-bold text-xs hover:brightness-110"
            >
              生成同理心倾听话术
            </button>
          </div>

          {generatedEmpathicScript && (
            <pre className="bg-[#121215] p-4 rounded-xl border border-[#282830] text-xs text-gray-200 whitespace-pre-wrap font-sans leading-relaxed">
              {generatedEmpathicScript}
            </pre>
          )}
        </div>
      )}

      {/* 8. Synergize Option C */}
      {activeSubTab === 'synergy' && (
        <div className="bg-[#141417] border border-[#26262a] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center space-x-2 text-[#c9a86a]">
            <Zap className="w-5 h-5" />
            <h2 className="font-serif font-bold text-white text-lg">统合综效 - 第三条道路 (Option C) 头脑风暴卡</h2>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">
            习惯六（统合综效）拒绝低效妥协，追求 1+1&gt;2。摆脱二元对立，探索兼顾双方利益的创造性第 3 方案：
          </p>

          <div className="space-y-3">
            <input
              type="text"
              value={myPosition}
              onChange={(e) => setMyPosition(e.target.value)}
              placeholder="我的立场 / 方案 A (如：坚持采用新技术栈提升扩展性)"
              className="w-full bg-[#1c1c20] border border-[#2a2a30] rounded-xl px-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a]"
            />
            <input
              type="text"
              value={otherPosition}
              onChange={(e) => setOtherPosition(e.target.value)}
              placeholder="对方立场 / 方案 B (如：坚持用旧技术栈保证按时上线)"
              className="w-full bg-[#1c1c20] border border-[#2a2a30] rounded-xl px-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a]"
            />
            <input
              type="text"
              value={coreInterest}
              onChange={(e) => setCoreInterest(e.target.value)}
              placeholder="双方共同底层利益 (如：保证项目按期交付且未来具备可扩展性)"
              className="w-full bg-[#1c1c20] border border-[#2a2a30] rounded-xl px-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a]"
            />
            <button
              onClick={handleGenerateOptionC}
              className="px-6 py-2 rounded-xl bg-[#c9a86a] text-black font-bold text-xs hover:brightness-110"
            >
              风暴第三条道路 (Option C)
            </button>
          </div>

          {generatedOptionC && (
            <pre className="bg-[#121215] p-4 rounded-xl border border-[#282830] text-xs text-gray-200 whitespace-pre-wrap font-sans leading-relaxed">
              {generatedOptionC}
            </pre>
          )}
        </div>
      )}

      {/* 9. Sharpen the Saw */}
      {activeSubTab === 'saw' && (
        <div className="bg-[#141417] border border-[#26262a] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center space-x-2 text-[#c9a86a]">
            <RefreshCw className="w-5 h-5" />
            <h2 className="font-serif font-bold text-white text-lg">四大维度磨刀（Sharpen the Saw）weekly 充能排程</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-[#1c1c20] border border-[#282830]">
              <span className="font-bold text-gray-200 block mb-1">1. 身体维度 (Physical)：{physicalRating} 分</span>
              <input type="range" min="1" max="5" value={physicalRating} onChange={(e) => setPhysicalRating(Number(e.target.value))} className="w-full accent-[#c9a86a]" />
            </div>

            <div className="p-3.5 rounded-xl bg-[#1c1c20] border border-[#282830]">
              <span className="font-bold text-gray-200 block mb-1">2. 智力维度 (Mental)：{mentalRating} 分</span>
              <input type="range" min="1" max="5" value={mentalRating} onChange={(e) => setMentalRating(Number(e.target.value))} className="w-full accent-[#c9a86a]" />
            </div>

            <div className="p-3.5 rounded-xl bg-[#1c1c20] border border-[#282830]">
              <span className="font-bold text-gray-200 block mb-1">3. 精神维度 (Spiritual)：{spiritualRating} 分</span>
              <input type="range" min="1" max="5" value={spiritualRating} onChange={(e) => setSpiritualRating(Number(e.target.value))} className="w-full accent-[#c9a86a]" />
            </div>

            <div className="p-3.5 rounded-xl bg-[#1c1c20] border border-[#282830]">
              <span className="font-bold text-gray-200 block mb-1">4. 社会/情感 (Social)：{socialRating} 分</span>
              <input type="range" min="1" max="5" value={socialRating} onChange={(e) => setSocialRating(Number(e.target.value))} className="w-full accent-[#c9a86a]" />
            </div>
          </div>

          <button
            onClick={handleGenerateSawPlan}
            className="px-6 py-2 rounded-xl bg-[#c9a86a] text-black font-bold text-xs hover:brightness-110"
          >
            生成磨刀每周更新计划
          </button>

          {generatedSawPlan && (
            <pre className="bg-[#121215] p-4 rounded-xl border border-[#282830] text-xs text-gray-200 whitespace-pre-wrap font-sans leading-relaxed">
              {generatedSawPlan}
            </pre>
          )}
        </div>
      )}

      {/* 10. Flashcards */}
      {activeSubTab === 'flashcards' && (
        <div className="bg-[#141417] border border-[#26262a] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-[#c9a86a]">
              <Brain className="w-5 h-5" />
              <h2 className="font-serif font-bold text-white text-lg">原理概念闪卡 ({cardIdx + 1} / {FLASHCARDS_LIST.length})</h2>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => {
                  setShowAnswer(false);
                  setCardIdx(prev => (prev > 0 ? prev - 1 : FLASHCARDS_LIST.length - 1));
                }}
                className="px-3 py-1.5 rounded-lg bg-[#1c1c20] border border-[#2a2a30] text-xs text-gray-300 hover:text-white"
              >
                上一张
              </button>
              <button
                onClick={() => {
                  setShowAnswer(false);
                  setCardIdx(prev => (prev < FLASHCARDS_LIST.length - 1 ? prev + 1 : 0));
                }}
                className="px-3 py-1.5 rounded-lg bg-[#c9a86a] text-black font-bold text-xs hover:brightness-110"
              >
                下一张
              </button>
            </div>
          </div>

          {currentFlashcard && (
            <div className="p-8 rounded-2xl bg-[#1a1a20] border border-[#2a2a34] text-center space-y-6 min-h-[220px] flex flex-col items-center justify-center relative">
              <span className="px-3 py-1 rounded-full bg-[#c9a86a]/10 border border-[#c9a86a]/30 text-[#c9a86a] text-xs font-mono font-bold">
                {currentFlashcard.tags.join(' · ')}
              </span>

              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white max-w-lg">
                {currentFlashcard.question}
              </h3>

              {!showAnswer ? (
                <button
                  onClick={() => setShowAnswer(true)}
                  className="px-6 py-2 rounded-xl bg-[#282832] border border-[#3a3a48] text-xs text-[#c9a86a] font-bold hover:bg-[#32323f]"
                >
                  点击翻面查看解析与法则
                </button>
              ) : (
                <div className="p-4 rounded-xl bg-[#121215] border border-[#c9a86a]/40 text-xs text-gray-200 max-w-xl leading-relaxed text-left space-y-2 animate-fade-in">
                  <div className="font-bold text-[#c9a86a]">【核心真谛与解答】：</div>
                  <p>{currentFlashcard.answer}</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
