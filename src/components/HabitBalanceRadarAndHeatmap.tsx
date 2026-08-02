import React, { useState, useRef } from 'react';
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  Tooltip as RechartsTooltip,
  Legend
} from 'recharts';
import { toPng } from 'html-to-image';
import { 
  TrendingUp, 
  Flame, 
  Award, 
  CalendarCheck, 
  Sparkles, 
  Check, 
  Copy, 
  Download, 
  Info, 
  RotateCcw, 
  ShieldCheck, 
  Sliders,
  Target,
  Brain,
  Lightbulb
} from 'lucide-react';

interface HabitBalanceRadarAndHeatmapProps {
  dayLogs: Record<number, { completed: boolean; notes: string; awarenessScore?: number; actionScore?: number }>;
  streakCount: number;
  quizScore?: number;
}

export const HabitBalanceRadarAndHeatmap: React.FC<HabitBalanceRadarAndHeatmapProps> = ({
  dayLogs,
  streakCount,
  quizScore = 85
}) => {
  const [selectedMonth, setSelectedMonth] = useState<string>('2026-07');
  const [copiedReport, setCopiedReport] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  // Custom slider adjustments if user wants to fine-tune self-awareness
  const [customScores, setCustomScores] = useState<Record<string, number>>({
    '习惯一': 80,
    '习惯二': 75,
    '习惯三': 85,
    '习惯四': 70,
    '习惯五': 65,
    '习惯六': 75,
    '习惯七': 90
  });

  const handleSliderChange = (habitName: string, val: number) => {
    setCustomScores(prev => ({ ...prev, [habitName]: val }));
  };

  // Helper to calculate habit completions from dayLogs
  const getHabitCompletionScore = (startDay: number, endDay: number) => {
    let completed = 0;
    const total = endDay - startDay + 1;
    for (let d = startDay; d <= endDay; d++) {
      if (dayLogs[d]?.completed) completed++;
    }
    return Math.round((completed / total) * 40); // 40 points from practice
  };

  // 7 Habits Radar Data Computation
  const habit1Score = Math.min(100, (customScores['习惯一'] || 80) / 2 + getHabitCompletionScore(1, 4) + 20);
  const habit2Score = Math.min(100, (customScores['习惯二'] || 75) / 2 + getHabitCompletionScore(5, 8) + 20);
  const habit3Score = Math.min(100, (customScores['习惯三'] || 85) / 2 + getHabitCompletionScore(9, 12) + 20);
  const habit4Score = Math.min(100, (customScores['习惯四'] || 70) / 2 + getHabitCompletionScore(13, 16) + 20);
  const habit5Score = Math.min(100, (customScores['习惯五'] || 65) / 2 + getHabitCompletionScore(17, 20) + 20);
  const habit6Score = Math.min(100, (customScores['习惯六'] || 75) / 2 + getHabitCompletionScore(21, 24) + 20);
  const habit7Score = Math.min(100, (customScores['习惯七'] || 90) / 2 + getHabitCompletionScore(25, 28) + 20);

  const radarData = [
    { subject: 'Habit 1 积极主动', A: habit1Score, fullMark: 100, category: '个人领域的成功' },
    { subject: 'Habit 2 以终为始', A: habit2Score, fullMark: 100, category: '个人领域的成功' },
    { subject: 'Habit 3 要事第一', A: habit3Score, fullMark: 100, category: '个人领域的成功' },
    { subject: 'Habit 4 双赢思维', A: habit4Score, fullMark: 100, category: '公众领域的成功' },
    { subject: 'Habit 5 知彼解己', A: habit5Score, fullMark: 100, category: '公众领域的成功' },
    { subject: 'Habit 6 统合综效', A: habit6Score, fullMark: 100, category: '公众领域的成功' },
    { subject: 'Habit 7 不断更新', A: habit7Score, fullMark: 100, category: '自我提升与复盘' }
  ];

  // Category average calculations
  const privateVictoryAvg = Math.round((habit1Score + habit2Score + habit3Score) / 3);
  const publicVictoryAvg = Math.round((habit4Score + habit5Score + habit6Score) / 3);
  const renewalAvg = Math.round(habit7Score);
  const overallAvg = Math.round((privateVictoryAvg + publicVictoryAvg + renewalAvg) / 3);

  // Diagnosis Text
  let balanceDiagnosis = '';
  if (privateVictoryAvg > publicVictoryAvg + 15) {
    balanceDiagnosis = '【个人成功 > 公众成功】：你具备极强的自我约束与目标导向，但在团队协同与同理倾听（习惯四/五/六）上有提升空间。建议本月多进行情感账户存款。';
  } else if (publicVictoryAvg > privateVictoryAvg + 15) {
    balanceDiagnosis = '【公众成功 > 个人成功】：你的人际吸引力极佳，但可能在独立意志与要事第一（习惯一/二/三）上容易被外界打乱。建议强化 Q2 计划锁死“大石头”。';
  } else {
    balanceDiagnosis = '【均衡螺旋上升】：你的“个人成功”与“公众成功”保持高度均衡，由内而外地展现出卓越领导力！持续保持习惯七的磨刀更新。';
  }

  // GitHub-Style Heatmap Array Setup
  // Generate 30 days grid or 12-week grid (84 days)
  const heatmapDays = Array.from({ length: 30 }, (_, i) => {
    const dayNumber = i + 1;
    const log = dayLogs[dayNumber];
    const isDone = log?.completed;
    return {
      day: dayNumber,
      isDone,
      notes: log?.notes || '',
      dateStr: `2026-07-${dayNumber.toString().padStart(2, '0')}`
    };
  });

  const totalCompletedDays = Object.keys(dayLogs).filter(d => dayLogs[Number(d)]?.completed).length;

  const generateMonthlyReportText = () => {
    return `【《高效能人士的7个习惯》成长月度复盘报告】
复盘月份：2026 年 07 月
累计完成打卡：${totalCompletedDays} / 30 天
当前连续连胜：${streakCount} 天
习惯均衡总得分：${overallAvg} 分 / 100 分

三大领域维度评分：
1. 个人领域的成功 (Habit 1-3)：${privateVictoryAvg} 分
2. 公众领域的成功 (Habit 4-6)：${publicVictoryAvg} 分
3. 自我提升与磨刀更新 (Habit 7)：${renewalAvg} 分

高效能诊断与行动建议：
${balanceDiagnosis}

下月核心改善 Q2 计划：
- 持续坚守个人使命宣言，把要事第一落实在每周日排程中！`;
  };

  const handleCopyReport = () => {
    navigator.clipboard.writeText(generateMonthlyReportText());
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 2000);
  };

  const handleExportPNG = async () => {
    if (!reportRef.current) return;
    try {
      setIsExporting(true);
      const dataUrl = await toPng(reportRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#121215'
      });
      const link = document.createElement('a');
      link.download = `Habit_Balance_Report_${selectedMonth}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Export report PNG failed:', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-[#18181c] via-[#1c1c22] to-[#18181c] border border-[#2a2a30] rounded-2xl p-6 sm:p-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#c9a86a]/10 border border-[#c9a86a]/30 text-[#c9a86a] text-xs font-semibold">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>数据沉淀 · 七个习惯平衡度与热力阵列</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              七个习惯成长雷达图与打卡热力复盘
            </h1>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              根据 30 天日常行为打卡、知识测试与磨刀评估，多维量化自身在“个人成功”、“公众成功”与“自我更新”上的均衡度，可视化见证效能提升。
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full md:w-auto">
            <div className="bg-[#121215] border border-[#2a2a30] rounded-xl p-3.5 text-center">
              <span className="text-[10px] text-gray-400 block">综合习惯指数</span>
              <span className="text-xl font-serif font-bold text-[#c9a86a] font-mono">{overallAvg} 分</span>
              <span className="text-[10px] text-emerald-400 block">由内而外</span>
            </div>

            <div className="bg-[#121215] border border-[#2a2a30] rounded-xl p-3.5 text-center">
              <span className="text-[10px] text-gray-400 block">打卡总天数</span>
              <span className="text-xl font-serif font-bold text-emerald-400 font-mono">{totalCompletedDays} / 30 天</span>
              <span className="text-[10px] text-gray-500 block">履约知行合一</span>
            </div>

            <div className="bg-[#121215] border border-[#2a2a30] rounded-xl p-3.5 text-center col-span-2 sm:col-span-1">
              <span className="text-[10px] text-gray-400 block">连续打卡连胜</span>
              <span className="text-xl font-serif font-bold text-orange-400 font-mono">{streakCount} 天</span>
              <span className="text-[10px] text-gray-500 block">保持热力势能</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Radar Chart & Diagnosis + Sliders */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Radar Chart (7 Cols) */}
        <div className="lg:col-span-7 bg-[#141417] border border-[#26262a] rounded-2xl p-6 space-y-6 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-[#222226] pb-4">
            <div className="flex items-center space-x-2 text-[#c9a86a]">
              <Target className="w-5 h-5" />
              <h2 className="font-serif font-bold text-white text-lg">七维度习惯效能雷达图 (Habit Balance Radar)</h2>
            </div>
            <span className="text-xs text-gray-400 font-mono">Full Score: 100</span>
          </div>

          {/* Recharts Radar */}
          <div className="w-full h-[320px] sm:h-[380px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                <PolarGrid stroke="#33333d" />
                <PolarAngleAxis 
                  dataKey="subject" 
                  tick={{ fill: '#c9a86a', fontSize: 11, fontWeight: 'bold' }} 
                />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#444450" />
                <Radar 
                  name="我的习惯效能得分" 
                  dataKey="A" 
                  stroke="#c9a86a" 
                  fill="#c9a86a" 
                  fillOpacity={0.4} 
                />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#18181c', borderColor: '#c9a86a', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', color: '#ccc', paddingTop: '10px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Diagnosis Block */}
          <div className="p-4 rounded-xl bg-[#1a1a20] border border-[#c9a86a]/30 space-y-2">
            <div className="flex items-center space-x-2 text-[#c9a86a]">
              <Sparkles className="w-4 h-4" />
              <h3 className="text-xs font-bold text-white">高效能平衡度 AI 诊断：</h3>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              {balanceDiagnosis}
            </p>
          </div>
        </div>

        {/* Sliders & Dimension Scores (5 Cols) */}
        <div className="lg:col-span-5 bg-[#141417] border border-[#26262a] rounded-2xl p-6 space-y-6">
          <div className="flex items-center space-x-2 text-[#c9a86a] border-b border-[#222226] pb-4">
            <Sliders className="w-5 h-5" />
            <h2 className="font-serif font-bold text-white text-lg">习惯得分微调与三大领域评估</h2>
          </div>

          {/* Domain Breakdown */}
          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-[#18181c] border border-amber-900/30 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-amber-400 block">个人领域的成功 (Habit 1~3)</span>
                <span className="text-[10px] text-gray-400">积极主动 · 以终为始 · 要事第一</span>
              </div>
              <span className="text-lg font-bold font-mono text-amber-400">{privateVictoryAvg} 分</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#18181c] border border-blue-900/30 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-blue-400 block">公众领域的成功 (Habit 4~6)</span>
                <span className="text-[10px] text-gray-400">双赢思维 · 知彼解己 · 统合综效</span>
              </div>
              <span className="text-lg font-bold font-mono text-blue-400">{publicVictoryAvg} 分</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#18181c] border border-emerald-900/30 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-emerald-400 block">自我提升与磨刀更新 (Habit 7)</span>
                <span className="text-[10px] text-gray-400">身体 · 智力 · 精神 · 社会情感</span>
              </div>
              <span className="text-lg font-bold font-mono text-emerald-400">{renewalAvg} 分</span>
            </div>
          </div>

          {/* Interactive Sliders for Custom Self-assessment */}
          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-semibold text-gray-300">主观行为评估滑块 (Self-Adjustment)：</h3>
            {radarData.map(item => (
              <div key={item.subject} className="space-y-1">
                <div className="flex justify-between text-[11px] text-gray-300 font-medium">
                  <span>{item.subject}</span>
                  <span className="text-[#c9a86a] font-mono">{item.A} 分</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="100"
                  value={item.A}
                  onChange={(e) => handleSliderChange(item.subject.split(' ')[1] || item.subject, Number(e.target.value))}
                  className="w-full accent-[#c9a86a] h-1.5 bg-[#22222a] rounded-lg cursor-pointer"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* GitHub-Style Heatmap Array Section */}
      <div className="bg-[#141417] border border-[#26262a] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#222226] pb-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-[#c9a86a]">
              <CalendarCheck className="w-5 h-5" />
              <h2 className="font-serif font-bold text-white text-lg">GitHub 风格 · 30 天知行合一打卡热力阵列</h2>
            </div>
            <p className="text-xs text-gray-400">
              每一个亮起的绿色/金色方块，代表着一次践行与自我重塑。保持点亮，形成不间断的效能习惯链！
            </p>
          </div>

          <div className="flex items-center space-x-2 text-xs text-gray-400">
            <span>低热力</span>
            <span className="w-3.5 h-3.5 rounded-md bg-[#222228] border border-[#30303a]" />
            <span className="w-3.5 h-3.5 rounded-md bg-[#c9a86a]/30 border border-[#c9a86a]/50" />
            <span className="w-3.5 h-3.5 rounded-md bg-emerald-600/60 border border-emerald-500" />
            <span className="w-3.5 h-3.5 rounded-md bg-emerald-400 shadow-sm shadow-emerald-400/50" />
            <span>高热力</span>
          </div>
        </div>

        {/* Heatmap Grid */}
        <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-15 gap-2.5 p-4 bg-[#101012] rounded-2xl border border-[#222228]">
          {heatmapDays.map(item => (
            <div
              key={item.day}
              className={`group relative p-2.5 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                item.isDone
                  ? 'bg-gradient-to-br from-emerald-950 to-emerald-900/80 border-emerald-500/60 text-emerald-200 shadow-md shadow-emerald-950/50 hover:scale-105'
                  : 'bg-[#18181c] border-[#26262e] text-gray-500 hover:border-gray-600'
              }`}
            >
              <span className="text-[10px] font-mono font-bold">D{item.day}</span>
              <span className={`w-2 h-2 rounded-full mt-1 ${item.isDone ? 'bg-emerald-400 animate-pulse' : 'bg-gray-700'}`} />

              {/* Hover Tooltip */}
              <div className="absolute bottom-full mb-2 hidden group-hover:block z-30 w-48 p-2.5 rounded-xl bg-[#1c1c22] border border-[#c9a86a] text-[11px] text-gray-200 shadow-xl pointer-events-none">
                <div className="font-bold text-[#c9a86a]">第 {item.day} 天打卡记录</div>
                <div className="mt-1 text-gray-300 line-clamp-2">
                  {item.isDone ? (item.notes || '已完成打卡') : '尚未完成今日打卡'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Performance Review Report Export */}
      <div 
        ref={reportRef}
        className="bg-[#141417] border border-[#26262a] rounded-2xl p-6 sm:p-8 space-y-6 relative"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#222226] pb-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-[#c9a86a]">
              <Award className="w-5 h-5" />
              <h2 className="font-serif font-bold text-white text-lg">月度/年度高效能成长复盘报告导出</h2>
            </div>
            <p className="text-xs text-gray-400">
              汇总全月习惯打卡、七维度雷达得分与核心诊断，一键导出用于复盘存档或朋友圈分享。
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleCopyReport}
              className="px-4 py-2 rounded-xl bg-[#1e1e24] border border-[#2e2e38] text-xs text-gray-300 hover:text-white flex items-center space-x-1.5 transition-all"
            >
              {copiedReport ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copiedReport ? '已复制文本报告' : '复制复盘文本'}</span>
            </button>

            <button
              onClick={handleExportPNG}
              disabled={isExporting}
              className="px-5 py-2 rounded-xl bg-[#c9a86a] text-black font-bold text-xs hover:brightness-110 shadow-md shadow-[#c9a86a]/20 flex items-center space-x-1.5 disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>{isExporting ? '正在生成...' : '导出复盘长图 (PNG)'}</span>
            </button>
          </div>
        </div>

        {/* Report Preview Box */}
        <pre className="bg-[#101012] p-5 rounded-2xl border border-[#262630] text-xs text-gray-200 font-sans leading-relaxed whitespace-pre-wrap">
          {generateMonthlyReportText()}
        </pre>
      </div>
    </div>
  );
};
