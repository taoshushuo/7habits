import React, { useState, useEffect } from 'react';
import { DAILY_PRACTICE_30, PracticeDayItem } from '../data/dailyPracticeData';
import { 
  CalendarCheck, 
  Flame, 
  CheckCircle2, 
  Sparkles, 
  Save, 
  Award, 
  Star, 
  Share2, 
  Briefcase, 
  Brain, 
  Compass, 
  HeartHandshake, 
  Users, 
  Target, 
  MessageSquare, 
  Zap, 
  RefreshCw, 
  Clock, 
  HelpCircle, 
  Check, 
  Copy, 
  UserCheck, 
  FileText, 
  TrendingUp, 
  Smile, 
  Frown, 
  Lightbulb, 
  ChevronRight,
  RotateCcw,
  Sliders,
  CheckSquare
} from 'lucide-react';

interface DayLogData {
  completed: boolean;
  notes: string;
  awarenessScore?: number; // 觉察度 1-5
  actionScore?: number;    // 行动力 1-5
  influenceScore?: number; // 影响力 1-5
  supervisorName?: string;
  supervisorNotes?: string;
  supervisorSigned?: boolean;
}

interface DailyPractice30Props {
  dayLogs: Record<number, DayLogData>;
  streakCount: number;
  onSaveDayLog: (day: number, notes: string, extraData?: Partial<DayLogData>) => void;
}

export const DailyPractice30: React.FC<DailyPractice30Props> = ({
  dayLogs,
  streakCount,
  onSaveDayLog
}) => {
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');

  // Synced Q2 Tasks State from localStorage
  const [syncedQ2Tasks, setSyncedQ2Tasks] = useState<{ id: string; role: string; task: string; completed?: boolean }[]>(() => {
    try {
      const saved = localStorage.getItem('covey_synced_q2_tasks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleQ2TaskDone = (id: string) => {
    const updated = syncedQ2Tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    setSyncedQ2Tasks(updated);
    localStorage.setItem('covey_synced_q2_tasks', JSON.stringify(updated));
  };

  // Selected Day log details
  const practiceItem = DAILY_PRACTICE_30.find((p) => p.day === selectedDay) || DAILY_PRACTICE_30[0];
  const currentLog = dayLogs[selectedDay] || { completed: false, notes: '' };

  const [notesInput, setNotesInput] = useState<string>(currentLog.notes || '');
  const [awarenessScore, setAwarenessScore] = useState<number>(currentLog.awarenessScore || 4);
  const [actionScore, setActionScore] = useState<number>(currentLog.actionScore || 4);
  const [influenceScore, setInfluenceScore] = useState<number>(currentLog.influenceScore || 4);

  // Widget States
  const [copiedSuccess, setCopiedSuccess] = useState(false);
  const [showExampleCase, setShowExampleCase] = useState(false);

  // Day 1: Career Brand Widget
  const [brandAction, setBrandAction] = useState('');
  const [brandShare, setBrandShare] = useState('');
  const [brandCulture, setBrandCulture] = useState('');

  // Day 3: ABCDE Widget
  const [stepA, setStepA] = useState('');
  const [stepB, setStepB] = useState('');
  const [stepC, setStepC] = useState('');
  const [stepD, setStepD] = useState('');
  const [stepE, setStepE] = useState('');

  // Day 4: Circle Widget
  const [circleMatter, setCircleMatter] = useState('');
  const [circleInfluenceAction, setCircleInfluenceAction] = useState('');

  // Day 19: EBA Ledger Widget
  const [ebaTargetName, setEbaTargetName] = useState('关键伙伴/同事');
  const [ebaEntries, setEbaEntries] = useState<{ id: string; type: 'deposit' | 'withdrawal'; action: string; amount: number }[]>([
    { id: '1', type: 'deposit', action: '开会时认真做笔记并同理倾听', amount: 20 },
    { id: '2', type: 'deposit', action: '恪守约定准时交付需求文档', amount: 25 }
  ]);
  const [newEbaAction, setNewEbaAction] = useState('');
  const [newEbaType, setNewEbaType] = useState<'deposit' | 'withdrawal'>('deposit');

  // Day 21: Listening Sliders
  const [bossListen, setBossListen] = useState(4);
  const [partnerListen, setPartnerListen] = useState(3);
  const [parentListen, setParentListen] = useState(3);
  const [friendListen, setFriendListen] = useState(4);
  const [colleagueListen, setColleagueListen] = useState(4);

  // Day 23 & 24 Quiz Answers
  const [userQuizAnswers, setUserQuizAnswers] = useState<Record<number, string>>({});

  // Day 26: Empathic Script Read & Build
  const [showCarterScript, setShowCarterScript] = useState(false);
  const [reqListen, setReqListen] = useState('');
  const [reqObs, setReqObs] = useState('');
  const [reqFeel, setReqFeel] = useState('');
  const [reqAction, setReqAction] = useState('');

  // Day 28: Sharpen the Saw Sliders
  const [physScore, setPhysScore] = useState(4);
  const [mentScore, setMentScore] = useState(4);
  const [spirScore, setSpirScore] = useState(3);
  const [socScore, setSocScore] = useState(4);

  // Day 30: Supervisor Sign-off
  const [supervisorName, setSupervisorName] = useState(currentLog.supervisorName || '');
  const [supervisorNotes, setSupervisorNotes] = useState(currentLog.supervisorNotes || '');
  const [supervisorSigned, setSupervisorSigned] = useState(currentLog.supervisorSigned || false);

  // Synchronize state when selectedDay changes
  useEffect(() => {
    const log = dayLogs[selectedDay] || { completed: false, notes: '' };
    setNotesInput(log.notes || '');
    setAwarenessScore(log.awarenessScore || 4);
    setActionScore(log.actionScore || 4);
    setInfluenceScore(log.influenceScore || 4);
    setSupervisorName(log.supervisorName || '');
    setSupervisorNotes(log.supervisorNotes || '');
    setSupervisorSigned(log.supervisorSigned || false);
    setShowExampleCase(false);
  }, [selectedDay, dayLogs]);

  // Overall statistics calculation
  const completedDaysList = Object.keys(dayLogs).filter((d) => dayLogs[Number(d)]?.completed);
  const completedCount = completedDaysList.length;
  const completionPercentage = Math.round((completedCount / 30) * 100);

  // Average 3D Scores
  let totalAwareness = 0;
  let totalAction = 0;
  let totalInfluence = 0;
  let scoredCount = 0;

  completedDaysList.forEach((dStr) => {
    const d = Number(dStr);
    const log = dayLogs[d];
    if (log && log.awarenessScore) {
      totalAwareness += log.awarenessScore || 4;
      totalAction += log.actionScore || 4;
      totalInfluence += log.influenceScore || 4;
      scoredCount++;
    }
  });

  const avgAwareness = scoredCount ? (totalAwareness / scoredCount).toFixed(1) : '4.0';
  const avgAction = scoredCount ? (totalAction / scoredCount).toFixed(1) : '4.0';
  const avgInfluence = scoredCount ? (totalInfluence / scoredCount).toFixed(1) : '4.0';

  // Category filter
  const categoryOptions = [
    { id: 'all', label: '全部 30 天' },
    { id: '习惯一', label: '习惯一：积极主动' },
    { id: '习惯二', label: '习惯二：以终为始' },
    { id: '习惯三', label: '习惯三：要事第一' },
    { id: '习惯四', label: '习惯四：双赢思维' },
    { id: '习惯五', label: '习惯五：知彼解己' },
    { id: '习惯六', label: '习惯六：统合综效' },
    { id: '习惯七', label: '习惯七：不断更新' },
    { id: '阶段恢复', label: '精力与阶段充能' }
  ];

  const filteredDays = DAILY_PRACTICE_30.filter((item) => {
    if (activeCategoryFilter === 'all') return true;
    return item.habitNumber === activeCategoryFilter || item.category.includes(activeCategoryFilter);
  });

  // Handlers
  const handleSave = () => {
    let finalNotes = notesInput;

    // Append rich widget info if applicable
    if (practiceItem.interactiveType === 'careerBrand' && brandAction) {
      if (!finalNotes.includes('【职业品牌算盘】')) {
        finalNotes = `${finalNotes}\n\n【职业品牌算盘行动】\n业绩与行动：${brandAction}\n知识分享：${brandShare}\n培养同事：${brandCulture}`;
      }
    } else if (practiceItem.interactiveType === 'abcde' && stepA) {
      if (!finalNotes.includes('【ABCDE解构】')) {
        finalNotes = `${finalNotes}\n\n【ABCDE情绪解构记录】\nA(事件): ${stepA}\nB(想法): ${stepB}\nC(后果): ${stepC}\nD(反驳): ${stepD}\nE(行动): ${stepE}`;
      }
    } else if (practiceItem.interactiveType === 'eba') {
      const ebaSummary = ebaEntries.map(e => `${e.type === 'deposit' ? '➕存款' : '➖取款'} ${e.action} (+${e.amount}分)`).join('；');
      if (!finalNotes.includes('【情感账户明细】')) {
        finalNotes = `${finalNotes}\n\n【情感账户明细账】\n对象：${ebaTargetName}\n变动记录：${ebaSummary}`;
      }
    } else if (practiceItem.interactiveType === 'listenRating') {
      const listenAvg = ((bossListen + partnerListen + parentListen + friendListen + colleagueListen) / 5).toFixed(1);
      if (!finalNotes.includes('【倾听得分】')) {
        finalNotes = `${finalNotes}\n\n【倾听能力自测得分】上司:${bossListen} | 伴侣:${partnerListen} | 父母:${parentListen} | 朋友:${friendListen} | 同事:${colleagueListen} (均分:${listenAvg})`;
      }
    } else if (practiceItem.interactiveType === 'supervisor') {
      if (!finalNotes.includes('【监督人签署】')) {
        finalNotes = `${finalNotes}\n\n【监督人终极验收】\n监督人：${supervisorName || '已确认'}\n反馈评语：${supervisorNotes || '全面达成30天改进承诺！'}`;
      }
    }

    onSaveDayLog(selectedDay, finalNotes, {
      awarenessScore,
      actionScore,
      influenceScore,
      supervisorName,
      supervisorNotes,
      supervisorSigned
    });
  };

  const handleCopyDaySummary = () => {
    const text = `【7个习惯 30天打卡 - 第 ${practiceItem.day} 天】
主题：${practiceItem.title} (${practiceItem.habitName})
核心金句：${practiceItem.quote}
我的打卡记录：
${notesInput || '已完成今日知行合一微动作！'}
评分：觉察度 ${awarenessScore}★ | 行动力 ${actionScore}★ | 影响力 ${influenceScore}★`;

    navigator.clipboard.writeText(text);
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 2000);
  };

  // Helper for adding EBA entry
  const handleAddEbaEntry = () => {
    if (!newEbaAction.trim()) return;
    const amount = newEbaType === 'deposit' ? 20 : -20;
    setEbaEntries(prev => [...prev, { id: Date.now().toString(), type: newEbaType, action: newEbaAction, amount }]);
    setNewEbaAction('');
  };

  const ebaTotalScore = ebaEntries.reduce((acc, curr) => acc + curr.amount, 50);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Visual Header Banner */}
      <div className="bg-gradient-to-r from-[#18181c] via-[#1c1c22] to-[#18181c] border border-[#2a2a30] rounded-2xl p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-[#c9a86a]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#c9a86a]/10 border border-[#c9a86a]/30 text-[#c9a86a] text-xs font-semibold">
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>《高效能人士的 7 个习惯》30 天全景改进手册</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              30 天知行合一可视化打卡与成长追踪
            </h1>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              严格参照 Covey 30 天改进手册，通过每日微动作、ABCDE 情绪解构、情感账户明细账与监督人验收机制，完成由内而外的习惯蜕变！
            </p>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
            <div className="bg-[#121215] border border-[#2a2a30] rounded-xl p-3.5 text-center">
              <span className="text-[10px] text-gray-400 block">打卡完成率</span>
              <span className="text-xl font-serif font-bold text-[#c9a86a] font-mono">{completionPercentage}%</span>
              <span className="text-[10px] text-gray-500 block">{completedCount} / 30 天</span>
            </div>

            <div className="bg-[#121215] border border-[#2a2a30] rounded-xl p-3.5 text-center">
              <span className="text-[10px] text-gray-400 block">连续打卡连胜</span>
              <span className="text-xl font-serif font-bold text-orange-400 font-mono">{streakCount} 天</span>
              <span className="text-[10px] text-gray-500 block">保持势能</span>
            </div>

            <div className="bg-[#121215] border border-[#2a2a30] rounded-xl p-3.5 text-center">
              <span className="text-[10px] text-gray-400 block">均分 · 觉察度</span>
              <span className="text-xl font-serif font-bold text-emerald-400 font-mono">{avgAwareness} ★</span>
              <span className="text-[10px] text-gray-500 block">由内而外</span>
            </div>

            <div className="bg-[#121215] border border-[#2a2a30] rounded-xl p-3.5 text-center">
              <span className="text-[10px] text-gray-400 block">均分 · 行动力</span>
              <span className="text-xl font-serif font-bold text-blue-400 font-mono">{avgAction} ★</span>
              <span className="text-[10px] text-gray-500 block">知行合一</span>
            </div>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className="mt-6 pt-6 border-t border-[#26262a] space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400">整体 30 天习惯重塑履约进度：</span>
            <span className="text-[#c9a86a] font-mono font-bold">{completedCount} / 30 天已打卡 ({completionPercentage}%)</span>
          </div>
          <div className="w-full h-2.5 bg-[#121215] rounded-full overflow-hidden border border-[#282830]">
            <div 
              className="h-full bg-gradient-to-r from-[#a88648] via-[#c9a86a] to-emerald-400 transition-all duration-500 rounded-full"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Synced Q2 Weekly Goals Banner */}
      {syncedQ2Tasks.length > 0 && (
        <div className="bg-[#141417] border border-[#26262a] rounded-2xl p-4 sm:p-5 space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-[#c9a86a]">
              <Target className="w-4 h-4" />
              <h3 className="font-bold text-xs sm:text-sm text-white">【要事第一 · 本周 Q2 关键目标联动打卡】</h3>
            </div>
            <span className="text-[11px] font-mono text-gray-400">
              已完成 {syncedQ2Tasks.filter(t => t.completed).length} / {syncedQ2Tasks.length} 项
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {syncedQ2Tasks.map(item => (
              <button
                key={item.id}
                onClick={() => toggleQ2TaskDone(item.id)}
                className={`p-3 rounded-xl border text-left transition-all flex items-start space-x-2.5 ${
                  item.completed
                    ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-300'
                    : 'bg-[#1a1a20] border-[#2a2a34] text-gray-200 hover:border-[#3a3a46]'
                }`}
              >
                <div className={`w-4 h-4 rounded border mt-0.5 shrink-0 flex items-center justify-center ${
                  item.completed ? 'bg-emerald-500 border-emerald-400 text-black' : 'border-gray-600'
                }`}>
                  {item.completed && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-mono font-semibold text-[#c9a86a] px-1 py-0.2 bg-[#c9a86a]/10 rounded block truncate">
                    {item.role}
                  </span>
                  <p className={`text-xs mt-1 leading-snug ${item.completed ? 'line-through text-emerald-400/80' : 'text-gray-200'}`}>
                    {item.task}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Category Filter Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs text-gray-500 shrink-0 font-medium mr-1">筛选分类：</span>
        {categoryOptions.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategoryFilter(cat.id)}
            className={`px-3 py-1.5 rounded-xl text-xs whitespace-nowrap transition-all ${
              activeCategoryFilter === cat.id
                ? 'bg-[#c9a86a] text-black font-bold shadow-md shadow-[#c9a86a]/20'
                : 'bg-[#18181c] text-gray-400 border border-[#282830] hover:text-white'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid Matrix View of 30 Days */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3">
        {filteredDays.map((item) => {
          const isDone = dayLogs[item.day]?.completed;
          const isSelected = selectedDay === item.day;

          return (
            <button
              key={item.day}
              onClick={() => setSelectedDay(item.day)}
              className={`p-3 rounded-2xl border text-left transition-all relative flex flex-col justify-between min-h-[96px] ${
                isSelected
                  ? 'bg-[#1e1e24] border-[#c9a86a] ring-2 ring-[#c9a86a]/30 shadow-lg'
                  : isDone
                  ? 'bg-emerald-950/20 border-emerald-500/30 text-gray-200'
                  : 'bg-[#141417] border-[#222226] text-gray-400 hover:bg-[#18181c] hover:border-[#33333a]'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                  isSelected ? 'bg-[#c9a86a] text-black' : 'bg-[#222228] text-[#c9a86a]'
                }`}>
                  D{item.day}
                </span>

                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-gray-600" />
                )}
              </div>

              <div>
                <p className="text-xs font-bold text-white line-clamp-1 mt-1">{item.title}</p>
                <p className="text-[10px] text-gray-500 line-clamp-1">{item.habitName}</p>
              </div>

              {dayLogs[item.day]?.awarenessScore && (
                <div className="flex items-center space-x-0.5 text-[10px] text-amber-400 mt-1">
                  <Star className="w-2.5 h-2.5 fill-amber-400" />
                  <span>{dayLogs[item.day]?.awarenessScore}</span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Workspace for Selected Day */}
      <div className="bg-[#141417] border border-[#26262a] rounded-2xl p-6 sm:p-8 space-y-8">
        {/* Day Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#222226] pb-6">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-md bg-[#c9a86a]/20 text-[#c9a86a] text-xs font-mono font-bold">
                第 {practiceItem.day} 天 · {practiceItem.habitName}
              </span>
              <span className="text-xs text-gray-400 font-medium">{practiceItem.category}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-white mt-1">
              {practiceItem.title}
            </h2>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleCopyDaySummary}
              className="px-3 py-1.5 rounded-xl bg-[#1c1c20] border border-[#2a2a30] text-xs text-gray-300 hover:text-white flex items-center space-x-1.5 transition-all"
            >
              {copiedSuccess ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedSuccess ? '已复制打卡总结' : '一键分享日志'}</span>
            </button>

            {currentLog.completed && (
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>已完成打卡</span>
              </span>
            )}
          </div>
        </div>

        {/* Covey Golden Quote */}
        <div className="p-4 rounded-xl bg-[#1a1a1f] border border-[#282832] relative">
          <div className="text-xs text-[#c9a86a] italic font-serif leading-relaxed">
            {practiceItem.quote}
          </div>
          <span className="text-[10px] text-gray-500 block text-right mt-1">— 《高效能人士的 7 个习惯 30天手册》</span>
        </div>

        {/* Action Guidance Checklist */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-gray-300 flex items-center space-x-1.5">
            <Sparkles className="w-4 h-4 text-[#c9a86a]" />
            <span>今日知行合一微动作要领：</span>
          </h3>
          <div className="grid grid-cols-1 gap-2">
            {practiceItem.actionGuidance.map((step, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-[#18181c] border border-[#26262a] flex items-start space-x-3">
                <span className="w-5 h-5 rounded-full bg-[#c9a86a]/20 text-[#c9a86a] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <p className="text-xs text-gray-200 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= SPECIALIZED INTERACTIVE WIDGETS ================= */}

        {/* DAY 1: Career Brand Calculator */}
        {practiceItem.interactiveType === 'careerBrand' && (
          <div className="p-5 rounded-2xl bg-[#18181c] border border-[#282830] space-y-4">
            <div className="flex items-center space-x-2 text-[#c9a86a]">
              <Briefcase className="w-4 h-4" />
              <h4 className="text-xs font-bold text-white">【第1天专属交互】职业品牌算盘与资产盘点</h4>
            </div>

            <p className="text-xs text-gray-400">
              自己的产品 = 时间管理 + 行动 + 业绩；产品的品牌 = 业绩 + 知识分享 + 培养同事
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-gray-300 mb-1">1. 业绩与行动突破：</label>
                <input
                  type="text"
                  value={brandAction}
                  onChange={(e) => setBrandAction(e.target.value)}
                  placeholder="例：本季完成核心产品线重构..."
                  className="w-full bg-[#121215] border border-[#2a2a30] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c9a86a]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-300 mb-1">2. 知识分享与沉淀：</label>
                <input
                  type="text"
                  value={brandShare}
                  onChange={(e) => setBrandShare(e.target.value)}
                  placeholder="例：每周团队技术内训与文档整理..."
                  className="w-full bg-[#121215] border border-[#2a2a30] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c9a86a]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-300 mb-1">3. 培养同事与赋能：</label>
                <input
                  type="text"
                  value={brandCulture}
                  onChange={(e) => setBrandCulture(e.target.value)}
                  placeholder="例：带教 2 位新同事掌握核心业务..."
                  className="w-full bg-[#121215] border border-[#2a2a30] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c9a86a]"
                />
              </div>
            </div>
          </div>
        )}

        {/* DAY 3: ABCDE Emotion Deconstruction */}
        {practiceItem.interactiveType === 'abcde' && (
          <div className="p-5 rounded-2xl bg-[#18181c] border border-[#282830] space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-[#c9a86a]">
                <Brain className="w-4 h-4" />
                <h4 className="text-xs font-bold text-white">【第3天专属交互】ABCDE 情绪解构与自我对话</h4>
              </div>

              {practiceItem.exampleCase && (
                <button
                  onClick={() => setShowExampleCase(!showExampleCase)}
                  className="text-xs text-[#c9a86a] hover:underline flex items-center space-x-1"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{showExampleCase ? '隐藏参考范例' : '查看手册官方范例'}</span>
                </button>
              )}
            </div>

            {showExampleCase && practiceItem.exampleCase && (
              <pre className="bg-[#121215] p-4 rounded-xl border border-[#2a2a32] text-xs text-gray-300 whitespace-pre-wrap font-sans leading-relaxed">
                {practiceItem.exampleCase.content}
              </pre>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-gray-300 font-semibold mb-1">A - 发生了什么客观事实？</label>
                <input
                  type="text"
                  value={stepA}
                  onChange={(e) => setStepA(e.target.value)}
                  placeholder="例：项目进度落后，收到上级严厉质问..."
                  className="w-full bg-[#121215] border border-[#2a2a30] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#c9a86a]"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">B - 你的即时想法与消极情绪：</label>
                <input
                  type="text"
                  value={stepB}
                  onChange={(e) => setStepB(e.target.value)}
                  placeholder="例：觉得同事不给力，担心老板认为全是我错..."
                  className="w-full bg-[#121215] border border-[#2a2a30] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#c9a86a]"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">C - 如果任由发展，后果会如何？</label>
                <input
                  type="text"
                  value={stepC}
                  onChange={(e) => setStepC(e.target.value)}
                  placeholder="例：对团队发脾气、逃避上级沟通、陷入内耗..."
                  className="w-full bg-[#121215] border border-[#2a2a30] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#c9a86a]"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">D - 启动良知与理性的反驳证据：</label>
                <input
                  type="text"
                  value={stepD}
                  onChange={(e) => setStepD(e.target.value)}
                  placeholder="例：业绩落后有客观新人培训期，我过往表现优秀..."
                  className="w-full bg-[#121215] border border-[#2a2a30] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#c9a86a]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[#c9a86a] font-bold mb-1">E - 激发积极行动（我该如何）：</label>
                <input
                  type="text"
                  value={stepE}
                  onChange={(e) => setStepE(e.target.value)}
                  placeholder="例：主动找老板汇报难点并争取支持，心平气和辅导新人..."
                  className="w-full bg-[#121215] border border-[#c9a86a]/40 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#c9a86a]"
                />
              </div>
            </div>
          </div>
        )}

        {/* DAY 4: Circle of Influence */}
        {practiceItem.interactiveType === 'circle' && (
          <div className="p-5 rounded-2xl bg-[#18181c] border border-[#282830] space-y-4">
            <div className="flex items-center space-x-2 text-[#c9a86a]">
              <Target className="w-4 h-4" />
              <h4 className="text-xs font-bold text-white">【第4天专属交互】影响圈与关注圈行为拆解</h4>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                value={circleMatter}
                onChange={(e) => setCircleMatter(e.target.value)}
                placeholder="描述困扰你的事项 (例：团队预算被削减 20%)"
                className="w-full bg-[#121215] border border-[#2a2a30] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c9a86a]"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-900/30">
                  <span className="font-bold text-rose-400 block mb-1">关注圈 (无法直接掌控的外部事实)</span>
                  <p className="text-gray-400">宏观经济、公司既定政策、别人的既定情绪、已发生的既成事实。</p>
                </div>

                <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-900/30">
                  <span className="font-bold text-emerald-400 block mb-1">影响圈 (你可以发起的积极行动)</span>
                  <input
                    type="text"
                    value={circleInfluenceAction}
                    onChange={(e) => setCircleInfluenceAction(e.target.value)}
                    placeholder="写下你今天可直接影响的 1 个行为..."
                    className="w-full bg-[#121215] border border-emerald-500/30 rounded-lg px-2.5 py-1.5 text-white focus:outline-none mt-1"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* DAY 19: EBA Ledger */}
        {practiceItem.interactiveType === 'eba' && (
          <div className="p-5 rounded-2xl bg-[#18181c] border border-[#282830] space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-[#c9a86a]">
                <HeartHandshake className="w-4 h-4" />
                <h4 className="text-xs font-bold text-white">【第19天专属交互】情感账户（EBA）交互账本</h4>
              </div>
              <span className="text-xs font-mono font-bold text-[#c9a86a]">
                估计信任积分：{ebaTotalScore} 分
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-xs text-gray-400 shrink-0">互动对象：</span>
              <input
                type="text"
                value={ebaTargetName}
                onChange={(e) => setEbaTargetName(e.target.value)}
                className="bg-[#121215] border border-[#2a2a30] rounded-lg px-3 py-1 text-xs text-white focus:outline-none focus:border-[#c9a86a]"
              />
            </div>

            {/* Entry Table */}
            <div className="space-y-2">
              {ebaEntries.map((e) => (
                <div key={e.id} className="flex items-center justify-between p-2.5 rounded-xl bg-[#121215] border border-[#26262a] text-xs">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      e.type === 'deposit' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                    }`}>
                      {e.type === 'deposit' ? '存款' : '取款'}
                    </span>
                    <span className="text-gray-200">{e.action}</span>
                  </div>
                  <span className={`font-mono font-bold ${e.type === 'deposit' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {e.type === 'deposit' ? `+${e.amount}` : e.amount} 分
                  </span>
                </div>
              ))}
            </div>

            {/* Add Entry */}
            <div className="flex flex-col sm:flex-row gap-2">
              <select
                value={newEbaType}
                onChange={(e) => setNewEbaType(e.target.value as 'deposit' | 'withdrawal')}
                className="bg-[#121215] border border-[#2a2a30] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                <option value="deposit">存款 (Deposit)</option>
                <option value="withdrawal">取款 (Withdrawal)</option>
              </select>
              <input
                type="text"
                value={newEbaAction}
                onChange={(e) => setNewEbaAction(e.target.value)}
                placeholder="记录一次存/取款行为 (例：真诚倾听其困扰)"
                className="flex-1 bg-[#121215] border border-[#2a2a30] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c9a86a]"
              />
              <button
                onClick={handleAddEbaEntry}
                className="px-4 py-2 rounded-xl bg-[#c9a86a] text-black font-bold text-xs hover:brightness-110 shrink-0"
              >
                记一笔
              </button>
            </div>
          </div>
        )}

        {/* DAY 21: Listening Sliders */}
        {practiceItem.interactiveType === 'listenRating' && (
          <div className="p-5 rounded-2xl bg-[#18181c] border border-[#282830] space-y-4">
            <div className="flex items-center space-x-2 text-[#c9a86a]">
              <MessageSquare className="w-4 h-4" />
              <h4 className="text-xs font-bold text-white">【第21天专属交互】5 维度倾听能力评估</h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-[#121215] border border-[#26262a]">
                <div className="flex justify-between font-bold text-gray-200 mb-1">
                  <span>跟上司倾听：</span>
                  <span className="text-[#c9a86a] font-mono">{bossListen} 分</span>
                </div>
                <input type="range" min="1" max="5" value={bossListen} onChange={(e) => setBossListen(Number(e.target.value))} className="w-full accent-[#c9a86a]" />
              </div>

              <div className="p-3 rounded-xl bg-[#121215] border border-[#26262a]">
                <div className="flex justify-between font-bold text-gray-200 mb-1">
                  <span>跟爱人倾听：</span>
                  <span className="text-[#c9a86a] font-mono">{partnerListen} 分</span>
                </div>
                <input type="range" min="1" max="5" value={partnerListen} onChange={(e) => setPartnerListen(Number(e.target.value))} className="w-full accent-[#c9a86a]" />
              </div>

              <div className="p-3 rounded-xl bg-[#121215] border border-[#26262a]">
                <div className="flex justify-between font-bold text-gray-200 mb-1">
                  <span>跟父母倾听：</span>
                  <span className="text-[#c9a86a] font-mono">{parentListen} 分</span>
                </div>
                <input type="range" min="1" max="5" value={parentListen} onChange={(e) => setParentListen(Number(e.target.value))} className="w-full accent-[#c9a86a]" />
              </div>

              <div className="p-3 rounded-xl bg-[#121215] border border-[#26262a]">
                <div className="flex justify-between font-bold text-gray-200 mb-1">
                  <span>跟朋友倾听：</span>
                  <span className="text-[#c9a86a] font-mono">{friendListen} 分</span>
                </div>
                <input type="range" min="1" max="5" value={friendListen} onChange={(e) => setFriendListen(Number(e.target.value))} className="w-full accent-[#c9a86a]" />
              </div>

              <div className="p-3 rounded-xl bg-[#121215] border border-[#26262a] sm:col-span-2">
                <div className="flex justify-between font-bold text-gray-200 mb-1">
                  <span>跟同事倾听：</span>
                  <span className="text-[#c9a86a] font-mono">{colleagueListen} 分</span>
                </div>
                <input type="range" min="1" max="5" value={colleagueListen} onChange={(e) => setColleagueListen(Number(e.target.value))} className="w-full accent-[#c9a86a]" />
              </div>
            </div>
          </div>
        )}

        {/* DAY 23 & 24 QUIZZES */}
        {(practiceItem.interactiveType === 'quiz23' || practiceItem.interactiveType === 'quiz24') && practiceItem.quizQuestions && (
          <div className="p-5 rounded-2xl bg-[#18181c] border border-[#282830] space-y-4">
            <div className="flex items-center space-x-2 text-[#c9a86a]">
              <CheckSquare className="w-4 h-4" />
              <h4 className="text-xs font-bold text-white">
                【手册在线测试】{practiceItem.interactiveType === 'quiz23' ? '观察 vs 评论判别' : '感受 vs 想法判别'}
              </h4>
            </div>

            <div className="space-y-3">
              {practiceItem.quizQuestions.map((q) => {
                const userAns = userQuizAnswers[q.id];
                const isAnswered = !!userAns;
                const isCorrect = userAns === q.correctAnswer;

                const optA = practiceItem.interactiveType === 'quiz23' ? 'observation' : 'feeling';
                const optALabel = practiceItem.interactiveType === 'quiz23' ? '观察' : '感受';

                const optB = practiceItem.interactiveType === 'quiz23' ? 'comment' : 'thought';
                const optBLabel = practiceItem.interactiveType === 'quiz23' ? '评论' : '想法';

                return (
                  <div key={q.id} className="p-3.5 rounded-xl bg-[#121215] border border-[#26262a] space-y-2 text-xs">
                    <p className="font-semibold text-white">{q.id}. “{q.text}”</p>

                    <div className="flex space-x-3">
                      <button
                        onClick={() => setUserQuizAnswers(prev => ({ ...prev, [q.id]: optA }))}
                        className={`px-3 py-1.5 rounded-lg border text-xs transition-all ${
                          userAns === optA 
                            ? 'bg-[#c9a86a] text-black font-bold' 
                            : 'bg-[#1c1c20] text-gray-300 border-[#2a2a30]'
                        }`}
                      >
                        是{optALabel}
                      </button>

                      <button
                        onClick={() => setUserQuizAnswers(prev => ({ ...prev, [q.id]: optB }))}
                        className={`px-3 py-1.5 rounded-lg border text-xs transition-all ${
                          userAns === optB 
                            ? 'bg-[#c9a86a] text-black font-bold' 
                            : 'bg-[#1c1c20] text-gray-300 border-[#2a2a30]'
                        }`}
                      >
                        是{optBLabel}
                      </button>
                    </div>

                    {isAnswered && (
                      <div className={`p-2.5 rounded-lg mt-2 text-[11px] ${
                        isCorrect ? 'bg-emerald-950/30 border border-emerald-500/30 text-emerald-300' : 'bg-rose-950/30 border border-rose-500/30 text-rose-300'
                      }`}>
                        <span className="font-bold">{isCorrect ? '✓ 回答正确！' : '✕ 回答有误。'} </span>
                        <span>官方解析：{q.explanation}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* DAY 26: Empathic Script Builder & Carter Case */}
        {practiceItem.interactiveType === 'empathicScript' && (
          <div className="p-5 rounded-2xl bg-[#18181c] border border-[#282830] space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-[#c9a86a]">
                <FileText className="w-4 h-4" />
                <h4 className="text-xs font-bold text-white">【手册参考案例】艾伦与卡特戒烟同理心沟通</h4>
              </div>
              <button
                onClick={() => setShowCarterScript(!showCarterScript)}
                className="text-xs text-[#c9a86a] hover:underline"
              >
                {showCarterScript ? '收起完整对话' : '展开阅读 20 句对话案例'}
              </button>
            </div>

            {showCarterScript && practiceItem.exampleCase && (
              <pre className="bg-[#121215] p-4 rounded-xl border border-[#282830] text-xs text-gray-300 whitespace-pre-wrap font-sans leading-relaxed max-h-72 overflow-y-auto">
                {practiceItem.exampleCase.content}
              </pre>
            )}
          </div>
        )}

        {/* DAY 28: Sharpen the Saw Sliders */}
        {practiceItem.interactiveType === 'saw' && (
          <div className="p-5 rounded-2xl bg-[#18181c] border border-[#282830] space-y-4">
            <div className="flex items-center space-x-2 text-[#c9a86a]">
              <RefreshCw className="w-4 h-4" />
              <h4 className="text-xs font-bold text-white">【第28天专属交互】四大维度精力充能电池</h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#121215] border border-[#26262a]">
                <div className="flex justify-between text-gray-200 font-bold mb-1">
                  <span>身体维度 (运动/睡眠/营养)：</span>
                  <span className="text-[#c9a86a]">{physScore} / 5</span>
                </div>
                <input type="range" min="1" max="5" value={physScore} onChange={(e) => setPhysScore(Number(e.target.value))} className="w-full accent-[#c9a86a]" />
              </div>

              <div className="p-3 rounded-xl bg-[#121215] border border-[#26262a]">
                <div className="flex justify-between text-gray-200 font-bold mb-1">
                  <span>智力维度 (读书/写作/规划)：</span>
                  <span className="text-[#c9a86a]">{mentScore} / 5</span>
                </div>
                <input type="range" min="1" max="5" value={mentScore} onChange={(e) => setMentScore(Number(e.target.value))} className="w-full accent-[#c9a86a]" />
              </div>

              <div className="p-3 rounded-xl bg-[#121215] border border-[#26262a]">
                <div className="flex justify-between text-gray-200 font-bold mb-1">
                  <span>精神维度 (使命重温/冥想)：</span>
                  <span className="text-[#c9a86a]">{spirScore} / 5</span>
                </div>
                <input type="range" min="1" max="5" value={spirScore} onChange={(e) => setSpirScore(Number(e.target.value))} className="w-full accent-[#c9a86a]" />
              </div>

              <div className="p-3 rounded-xl bg-[#121215] border border-[#26262a]">
                <div className="flex justify-between text-gray-200 font-bold mb-1">
                  <span>情感维度 (服务/深度陪伴)：</span>
                  <span className="text-[#c9a86a]">{socScore} / 5</span>
                </div>
                <input type="range" min="1" max="5" value={socScore} onChange={(e) => setSocScore(Number(e.target.value))} className="w-full accent-[#c9a86a]" />
              </div>
            </div>
          </div>
        )}

        {/* DAY 30: Supervisor Sign-off */}
        {practiceItem.interactiveType === 'supervisor' && (
          <div className="p-5 rounded-2xl bg-[#18181c] border border-[#c9a86a]/40 space-y-4">
            <div className="flex items-center space-x-2 text-[#c9a86a]">
              <UserCheck className="w-5 h-5" />
              <h4 className="text-sm font-bold text-white">【第30天终极验收】监督人在线面谈与签署卡</h4>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-gray-300 font-semibold mb-1">监督人姓名 (领导/同事/家人/朋友)：</label>
                <input
                  type="text"
                  value={supervisorName}
                  onChange={(e) => setSupervisorName(e.target.value)}
                  placeholder="例：张建华 (项目总监 / 监督人)"
                  className="w-full bg-[#121215] border border-[#2a2a30] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#c9a86a]"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">监督人反馈意见与评语：</label>
                <textarea
                  value={supervisorNotes}
                  onChange={(e) => setSupervisorNotes(e.target.value)}
                  rows={3}
                  placeholder="监督人写下针对使用者过去 30 天表现的肯定与宝贵建议..."
                  className="w-full bg-[#121215] border border-[#2a2a30] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#c9a86a]"
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="supCheck"
                  checked={supervisorSigned}
                  onChange={(e) => setSupervisorSigned(e.target.checked)}
                  className="rounded border-gray-700 text-[#c9a86a] focus:ring-0"
                />
                <label htmlFor="supCheck" className="text-xs text-gray-200 font-bold cursor-pointer">
                  监督人已完成手册全套检查并确认签署承诺
                </label>
              </div>
            </div>
          </div>
        )}

        {/* 3-DIMENSIONAL DAILY RATING SYSTEM */}
        <div className="p-4 rounded-xl bg-[#18181c] border border-[#26262a] space-y-3">
          <h4 className="text-xs font-bold text-gray-300 flex items-center space-x-1">
            <TrendingUp className="w-4 h-4 text-[#c9a86a]" />
            <span>今日三维度自评与觉察打分 (1-5 星)：</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <div className="flex justify-between text-gray-300 mb-1">
                <span>1. 觉察度 (Awareness)：</span>
                <span className="text-amber-400 font-bold font-mono">{awarenessScore} 星</span>
              </div>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    onClick={() => setAwarenessScore(s)}
                    className={`p-1.5 rounded-lg border text-xs transition-all ${
                      s <= awarenessScore ? 'bg-amber-500/20 border-amber-500/40 text-amber-400' : 'bg-[#121215] border-gray-800 text-gray-600'
                    }`}
                  >
                    ★ {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-gray-300 mb-1">
                <span>2. 行动力 (Action)：</span>
                <span className="text-blue-400 font-bold font-mono">{actionScore} 星</span>
              </div>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    onClick={() => setActionScore(s)}
                    className={`p-1.5 rounded-lg border text-xs transition-all ${
                      s <= actionScore ? 'bg-blue-500/20 border-blue-500/40 text-blue-400' : 'bg-[#121215] border-gray-800 text-gray-600'
                    }`}
                  >
                    ★ {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-gray-300 mb-1">
                <span>3. 影响力 (Influence)：</span>
                <span className="text-emerald-400 font-bold font-mono">{influenceScore} 星</span>
              </div>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    onClick={() => setInfluenceScore(s)}
                    className={`p-1.5 rounded-lg border text-xs transition-all ${
                      s <= influenceScore ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400' : 'bg-[#121215] border-gray-800 text-gray-600'
                    }`}
                  >
                    ★ {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* MAIN TEXTAREA FORM FOR REFLECTION */}
        <div className="space-y-3 pt-2">
          <label className="block text-xs font-bold text-white">
            {practiceItem.formPrompt.label}
          </label>

          <textarea
            value={notesInput}
            onChange={(e) => setNotesInput(e.target.value)}
            rows={5}
            placeholder={practiceItem.formPrompt.placeholder}
            className="w-full bg-[#1c1c20] border border-[#2a2a30] rounded-xl p-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a] leading-relaxed"
          />

          <div className="flex items-center justify-between pt-2">
            <div className="text-[11px] text-gray-500">
              提示：填写完成后点击提交，系统将保存至本地离线日记库并刷新连胜天数。
            </div>

            <button
              onClick={handleSave}
              className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#c9a86a] to-[#a88648] text-black font-bold text-xs hover:brightness-110 shadow-md shadow-[#c9a86a]/20"
            >
              <Save className="w-4 h-4" />
              <span>{currentLog.completed ? '保存并更新打卡日志' : '提交今日打卡日志'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
