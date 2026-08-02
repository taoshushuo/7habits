import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  ComposedChart, 
  Bar, 
  Line, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  Legend 
} from 'recharts';
import { DAILY_PRACTICE_30 } from '../data/dailyPracticeData';
import { ViewMode } from '../types';
import { 
  TrendingUp, 
  Flame, 
  CalendarCheck, 
  CheckCircle2, 
  Sparkles, 
  Award, 
  ArrowRight,
  BarChart2,
  Activity,
  Layers
} from 'lucide-react';

interface ThirtyDayTrendChartProps {
  dayLogs: Record<number, { completed: boolean; notes: string }>;
  streakCount: number;
  onNavigate: (view: ViewMode, targetId?: string) => void;
}

export const ThirtyDayTrendChart: React.FC<ThirtyDayTrendChartProps> = ({
  dayLogs,
  streakCount,
  onNavigate
}) => {
  const [chartType, setChartType] = useState<'all' | 'rate' | 'cumulative'>('all');

  // Build data array for 30 days
  let runningCumulative = 0;
  const chartData = Array.from({ length: 30 }, (_, idx) => {
    const dayNum = idx + 1;
    const isCompleted = !!dayLogs[dayNum]?.completed;
    if (isCompleted) {
      runningCumulative += 1;
    }

    // 7-day moving average
    const startDay = Math.max(1, dayNum - 6);
    let movingSum = 0;
    const movingWindow = dayNum - startDay + 1;
    for (let d = startDay; d <= dayNum; d++) {
      if (dayLogs[d]?.completed) movingSum++;
    }
    const moving7AvgRate = Math.round((movingSum / movingWindow) * 100);

    const practiceItem = DAILY_PRACTICE_30.find(p => p.day === dayNum);

    return {
      day: dayNum,
      dayLabel: `D${dayNum}`,
      isCompleted: isCompleted ? 1 : 0,
      dailyStatusText: isCompleted ? '已履约' : '未打卡',
      cumulative: runningCumulative,
      cumulativeRate: Math.round((runningCumulative / dayNum) * 100),
      overall30Rate: Math.round((runningCumulative / 30) * 100),
      moving7AvgRate,
      title: practiceItem?.title || `第 ${dayNum} 天践行`,
      habitName: practiceItem?.habitName || '七习惯精进',
      notes: dayLogs[dayNum]?.notes || ''
    };
  });

  const totalCompleted = runningCumulative;
  const overallRate = Math.round((totalCompleted / 30) * 100);

  // Determine Habit Formation Stage
  let stageName = '觉察探索期 (Awareness)';
  let stageDesc = '建立习惯意识，开始迈出第一步';
  let stageBadgeColor = 'bg-[#b91c1c]/20 text-[#f87171] border-[#b91c1c]/40';

  if (totalCompleted >= 22) {
    stageName = '自动内化期 (Internalization)';
    stageDesc = '思维习惯已深入潜意识，成为自然反应';
    stageBadgeColor = 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50';
  } else if (totalCompleted >= 15) {
    stageName = '习惯固化期 (Consolidation)';
    stageDesc = '能够稳定践行，阻力显著降低';
    stageBadgeColor = 'bg-[#e5ac38]/20 text-[#e5ac38] border-[#e5ac38]/40';
  } else if (totalCompleted >= 8) {
    stageName = '行为重塑期 (Reshaping)';
    stageDesc = '正突破原有习惯舒适区，持续积累势能';
    stageBadgeColor = 'bg-blue-950/80 text-blue-300 border-blue-500/50';
  }

  // Custom Tooltip for Recharts
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#181013] border border-[#e5ac38]/60 p-3.5 rounded-xl shadow-2xl text-xs space-y-2 min-w-[200px]">
          <div className="flex items-center justify-between border-b border-[#381e23] pb-2">
            <span className="font-bold text-[#e5ac38] font-mono">第 {data.day} 天 (Day {data.day})</span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
              data.isCompleted ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50' : 'bg-rose-950 text-rose-300 border border-rose-800/40'
            }`}>
              {data.dailyStatusText}
            </span>
          </div>

          <div>
            <p className="font-bold text-white leading-tight">{data.title}</p>
            <p className="text-[10px] text-[#c7a49a] font-mono mt-0.5">{data.habitName}</p>
          </div>

          <div className="space-y-1 pt-1 text-[11px] font-mono text-gray-300 border-t border-[#2a1317]">
            <div className="flex justify-between">
              <span className="text-[#c7a49a]">累计完成天数:</span>
              <span className="font-bold text-[#e5ac38]">{data.cumulative} / 30 天</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#c7a49a]">滑动 7 天打卡率:</span>
              <span className="font-bold text-emerald-400">{data.moving7AvgRate}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#c7a49a]">截至当天下履约率:</span>
              <span className="font-bold text-blue-400">{data.cumulativeRate}%</span>
            </div>
          </div>

          {data.notes && (
            <div className="mt-1 p-2 rounded bg-[#10080a] border border-[#2e171c] text-[10px] text-gray-300 italic line-clamp-2">
              “{data.notes}”
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-[#1a1013] border border-[#381e23] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#b91c1c]/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#30181e] pb-5 relative z-10">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#e5ac38]/15 border border-[#e5ac38]/30 text-[#e5ac38] text-xs font-semibold">
            <Activity className="w-3.5 h-3.5 text-[#e5ac38]" />
            <span>30 天践行轨迹 · Recharts 趋势量化分析</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-wide flex items-center space-x-2">
            <span>30 天打卡完成率与习惯养成趋势图</span>
          </h2>
          <p className="text-xs text-[#c7a49a] leading-relaxed">
            实时可视移动 7 天平均履约率与 30 天累计习惯固化曲线，量化从“意识觉察”到“自动内化”的重塑之旅。
          </p>
        </div>

        {/* Header Stats Pill Group */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="bg-[#120a0c] border border-[#381e23] rounded-xl px-3.5 py-2 text-center">
            <span className="text-[10px] text-[#c7a49a] block">30天完成率</span>
            <span className="text-lg font-serif font-bold text-[#e5ac38] font-mono">{overallRate}%</span>
          </div>

          <div className="bg-[#120a0c] border border-[#381e23] rounded-xl px-3.5 py-2 text-center">
            <span className="text-[10px] text-[#c7a49a] block">累计已践行</span>
            <span className="text-lg font-serif font-bold text-emerald-400 font-mono">{totalCompleted} / 30 天</span>
          </div>

          <div className="bg-[#120a0c] border border-[#381e23] rounded-xl px-3.5 py-2 text-center">
            <span className="text-[10px] text-[#c7a49a] block">习惯养成阶段</span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded border font-mono mt-0.5 inline-block ${stageBadgeColor}`}>
              {stageName.split(' ')[0]}
            </span>
          </div>
        </div>
      </div>

      {/* Habit Stage & Chart Controls Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-[#120a0c] p-4 rounded-xl border border-[#2e171c]">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-[#e5ac38] shrink-0" />
          <div className="text-xs">
            <span className="font-bold text-white mr-1.5">当前进阶阶段: {stageName}</span>
            <span className="text-[#c7a49a]">({stageDesc})</span>
          </div>
        </div>

        {/* View Filter Buttons */}
        <div className="flex items-center space-x-1.5 self-end sm:self-auto shrink-0">
          <button
            onClick={() => setChartType('all')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              chartType === 'all'
                ? 'bg-[#e5ac38] text-black shadow-md'
                : 'bg-[#1e1013] text-[#c7a49a] border border-[#381e23] hover:text-white'
            }`}
          >
            双轴全景
          </button>
          <button
            onClick={() => setChartType('rate')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              chartType === 'rate'
                ? 'bg-[#e5ac38] text-black shadow-md'
                : 'bg-[#1e1013] text-[#c7a49a] border border-[#381e23] hover:text-white'
            }`}
          >
            滑动7天打卡率
          </button>
          <button
            onClick={() => setChartType('cumulative')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              chartType === 'cumulative'
                ? 'bg-[#e5ac38] text-black shadow-md'
                : 'bg-[#1e1013] text-[#c7a49a] border border-[#381e23] hover:text-white'
            }`}
          >
            累计天数增长
          </button>
        </div>
      </div>

      {/* Recharts Chart Canvas */}
      <div className="w-full h-[280px] sm:h-[340px] pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 15, left: -15, bottom: 0 }}>
            <defs>
              <linearGradient id="colorCumulative" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#e5ac38" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#e5ac38" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorMovingRate" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#2e171c" vertical={false} />
            <XAxis 
              dataKey="dayLabel" 
              stroke="#a88279" 
              fontSize={10} 
              tickLine={false} 
              interval={1}
            />
            {/* Left Y Axis for Cumulative Days (0-30) */}
            <YAxis 
              yAxisId="left" 
              domain={[0, 30]} 
              stroke="#e5ac38" 
              fontSize={10} 
              tickLine={false}
              axisLine={false}
              unit="天"
            />
            {/* Right Y Axis for Completion Rate % (0-100%) */}
            <YAxis 
              yAxisId="right" 
              orientation="right" 
              domain={[0, 100]} 
              stroke="#34d399" 
              fontSize={10} 
              tickLine={false}
              axisLine={false}
              unit="%"
            />

            <RechartsTooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ fontSize: '11px', color: '#c7a49a', paddingTop: '12px' }} 
            />

            {/* Daily completion status bars */}
            {(chartType === 'all' || chartType === 'rate') && (
              <Bar 
                yAxisId="right" 
                dataKey="isCompleted" 
                name="当日打卡履约 (0/1)" 
                fill="#b91c1c" 
                opacity={0.3} 
                barSize={6}
                radius={[3, 3, 0, 0]}
              />
            )}

            {/* Cumulative days filled area */}
            {(chartType === 'all' || chartType === 'cumulative') && (
              <Area 
                yAxisId="left" 
                type="monotone" 
                dataKey="cumulative" 
                name="累计打卡天数" 
                stroke="#e5ac38" 
                strokeWidth={2.5} 
                fillOpacity={1} 
                fill="url(#colorCumulative)" 
              />
            )}

            {/* 7-day moving completion rate smooth line */}
            {(chartType === 'all' || chartType === 'rate') && (
              <Line 
                yAxisId="right" 
                type="monotone" 
                dataKey="moving7AvgRate" 
                name="滑动 7 天打卡率 (%)" 
                stroke="#34d399" 
                strokeWidth={2.5} 
                dot={{ r: 3, fill: '#34d399', strokeWidth: 1 }}
                activeDot={{ r: 6, fill: '#10b981', stroke: '#ffffff' }}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Footer Quick Action */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-[#30181e] text-xs text-[#c7a49a]">
        <div className="flex items-center space-x-2">
          <Flame className="w-4 h-4 text-[#e5ac38]" />
          <span>连续打卡势能: <strong className="text-white font-mono">{streakCount} 天</strong></span>
        </div>

        <button
          onClick={() => onNavigate('practice')}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#b91c1c] to-[#a31818] text-white font-bold hover:brightness-110 flex items-center space-x-1.5 shadow-md transition-all cursor-pointer"
        >
          <CalendarCheck className="w-4 h-4" />
          <span>前往 30 天打卡中心践行</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
