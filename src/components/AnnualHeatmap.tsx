import React, { useState } from 'react';
import { DAILY_PRACTICE_30 } from '../data/dailyPracticeData';
import { ViewMode } from '../types';
import { 
  Calendar, 
  Flame, 
  CheckCircle2, 
  X, 
  Sparkles, 
  Award, 
  FileText, 
  ArrowRight, 
  BarChart2, 
  Info,
  Check,
  CalendarCheck
} from 'lucide-react';

interface DayLogEntry {
  completed: boolean;
  notes: string;
  awarenessScore?: number;
  actionScore?: number;
}

interface AnnualHeatmapProps {
  dayLogs: Record<number, DayLogEntry>;
  streakCount: number;
  onNavigate: (view: ViewMode, targetId?: string) => void;
}

interface HeatmapDayCell {
  date: Date;
  dateStr: string; // YYYY-MM-DD
  dayOfWeek: number; // 0=Sun, 1=Mon...6=Sat
  monthStr: string; // e.g. "7月"
  dayNumberInMonth: number;
  mappedPracticeDay?: number; // 1..30 if mapped
  isCompleted: boolean;
  hasNotes: boolean;
  notes: string;
  intensityLevel: 0 | 1 | 2 | 3;
}

export const AnnualHeatmap: React.FC<AnnualHeatmapProps> = ({
  dayLogs,
  streakCount,
  onNavigate
}) => {
  // Generate 52 weeks (364 days) ending on 2026-07-28
  const today = new Date(2026, 6, 28); // 2026-07-28
  
  // Create 364 days array
  const totalDays = 364; // 52 full weeks
  const dayCells: HeatmapDayCell[] = [];

  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(2026, 6, 28 - i);
    const dateStr = `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`;
    const dayOfWeek = d.getDay();
    const monthStr = `${d.getMonth() + 1}月`;
    const dayNumberInMonth = d.getDate();

    // Map July 2026 days (1..30) or specific dates to dayLogs
    let mappedPracticeDay: number | undefined = undefined;
    if (d.getFullYear() === 2026 && d.getMonth() === 6 && dayNumberInMonth <= 30) {
      mappedPracticeDay = dayNumberInMonth;
    }

    // Check completed state
    let isCompleted = false;
    let hasNotes = false;
    let notes = '';

    if (mappedPracticeDay && dayLogs[mappedPracticeDay]) {
      isCompleted = dayLogs[mappedPracticeDay].completed;
      notes = dayLogs[mappedPracticeDay].notes || '';
      hasNotes = notes.trim().length > 0;
    } else {
      // Deterministic streak simulation for past months to provide a rich 1-year heatmap demo
      // Days with pseudo-random seed based on timestamp
      const pseudoSeed = (d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + dayNumberInMonth) % 10;
      if (pseudoSeed === 1 || pseudoSeed === 3 || pseudoSeed === 6 || pseudoSeed === 8) {
        isCompleted = true;
        if (pseudoSeed === 3 || pseudoSeed === 8) {
          hasNotes = true;
          notes = '坚持独立意志与积极主动，在影响圈内持续努力。';
        }
      }
    }

    let intensityLevel: 0 | 1 | 2 | 3 = 0;
    if (isCompleted) {
      if (mappedPracticeDay && mappedPracticeDay % 7 === 0) {
        intensityLevel = 3; // Milestone day
      } else if (hasNotes) {
        intensityLevel = 2; // Completed with reflection
      } else {
        intensityLevel = 1; // Basic completion
      }
    }

    dayCells.push({
      date: d,
      dateStr,
      dayOfWeek,
      monthStr,
      dayNumberInMonth,
      mappedPracticeDay,
      isCompleted,
      hasNotes,
      notes,
      intensityLevel
    });
  }

  // Selected cell for viewing summary
  const [selectedCell, setSelectedCell] = useState<HeatmapDayCell>(dayCells[dayCells.length - 1]); // default to today

  // Total completions count
  const totalAnnualCheckins = dayCells.filter(c => c.isCompleted).length;

  // Month column labels calculation
  // Group days by week (52 columns of 7 days)
  const weeks: HeatmapDayCell[][] = [];
  for (let w = 0; w < 52; w++) {
    weeks.push(dayCells.slice(w * 7, (w + 1) * 7));
  }

  // Find month start indices for week headers
  const monthLabels: { weekIndex: number; monthName: string }[] = [];
  let lastMonth = '';
  weeks.forEach((week, wIdx) => {
    const firstDayOfWeek = week[0];
    if (firstDayOfWeek && firstDayOfWeek.monthStr !== lastMonth) {
      lastMonth = firstDayOfWeek.monthStr;
      monthLabels.push({ weekIndex: wIdx, monthName: firstDayOfWeek.monthStr });
    }
  });

  const weekDayNames = ['日', '一', '二', '三', '四', '五', '六'];

  // Practice Item matching if mapped
  const practiceItem = selectedCell.mappedPracticeDay 
    ? DAILY_PRACTICE_30.find(p => p.day === selectedCell.mappedPracticeDay)
    : null;

  return (
    <div className="bg-[#141013] border border-[#381e23] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#2e171c] pb-5">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#b91c1c]/15 border border-[#b91c1c]/30 text-[#f87171] text-xs font-semibold">
            <CalendarCheck className="w-3.5 h-3.5 text-[#e5ac38]" />
            <span>年度数据沉淀 · 知行合一轨迹图</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-wide flex items-center space-x-2">
            <span>年度打卡热力阵列 (365 Days Heatmap)</span>
          </h2>
          <p className="text-xs text-[#c7a49a] leading-relaxed">
            记录你过去一年的习惯践行足迹。点击任意方块，查看当天的践行主题与日志感悟。
          </p>
        </div>

        {/* Heatmap Quick Stats */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-[#1c1215] border border-[#381e23] rounded-xl px-3.5 py-2 text-center">
            <span className="text-[10px] text-[#c7a49a] block">年度打卡次数</span>
            <span className="text-lg font-serif font-bold text-[#e5ac38] font-mono">{totalAnnualCheckins} 次</span>
          </div>

          <div className="bg-[#1c1215] border border-[#381e23] rounded-xl px-3.5 py-2 text-center">
            <span className="text-[10px] text-[#c7a49a] block">当前连续连胜</span>
            <span className="text-lg font-serif font-bold text-rose-400 font-mono flex items-center justify-center space-x-1">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
              <span>{streakCount} 天</span>
            </span>
          </div>

          <div className="bg-[#1c1215] border border-[#381e23] rounded-xl px-3.5 py-2 text-center">
            <span className="text-[10px] text-[#c7a49a] block">打卡完成率</span>
            <span className="text-lg font-serif font-bold text-emerald-400 font-mono">
              {Math.round((totalAnnualCheckins / 364) * 100)}%
            </span>
          </div>
        </div>
      </div>

      {/* Heatmap Grid & Legend */}
      <div className="space-y-3">
        {/* Month Labels Bar */}
        <div className="overflow-x-auto pb-2 scrollbar-none">
          <div className="min-w-[720px]">
            <div className="flex text-[10px] font-mono text-[#a88279] mb-1.5 pl-6 relative h-4">
              {monthLabels.map(m => (
                <span
                  key={`${m.weekIndex}-${m.monthName}`}
                  className="absolute"
                  style={{ left: `${m.weekIndex * 13.5 + 24}px` }}
                >
                  {m.monthName}
                </span>
              ))}
            </div>

            {/* Matrix Container */}
            <div className="flex items-start">
              {/* Day of Week Labels */}
              <div className="grid grid-rows-7 gap-1 pr-2 text-[9px] font-mono text-[#a88279] shrink-0 pt-0.5">
                {weekDayNames.map((d, idx) => (
                  <span key={d} className="h-2.5 leading-2.5 text-center w-4">
                    {idx % 2 === 1 ? d : ''}
                  </span>
                ))}
              </div>

              {/* 52 Week Columns */}
              <div className="flex gap-1 flex-1 overflow-x-auto pb-1">
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="grid grid-rows-7 gap-1 shrink-0">
                    {week.map(cell => {
                      const isSelected = selectedCell.dateStr === cell.dateStr;
                      
                      // Cell color styling
                      let bgClass = 'bg-[#1c1417] border-[#2c171c] hover:border-[#b91c1c]/50';
                      if (cell.intensityLevel === 3) {
                        bgClass = 'bg-[#e5ac38] border-[#f5c660] shadow-sm shadow-[#e5ac38]/40';
                      } else if (cell.intensityLevel === 2) {
                        bgClass = 'bg-emerald-600 border-emerald-400';
                      } else if (cell.intensityLevel === 1) {
                        bgClass = 'bg-emerald-900/80 border-emerald-700/60';
                      }

                      return (
                        <button
                          key={cell.dateStr}
                          onClick={() => setSelectedCell(cell)}
                          title={`${cell.dateStr}: ${cell.isCompleted ? '已完成打卡' : '未打卡'}`}
                          className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-sm border transition-all cursor-pointer ${bgClass} ${
                            isSelected ? 'ring-2 ring-white ring-offset-1 ring-offset-[#141013] scale-125 z-10' : ''
                          }`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Heatmap Legend */}
        <div className="flex items-center justify-between text-[11px] text-[#c7a49a] pt-1">
          <div className="flex items-center space-x-2">
            <span>较低热力</span>
            <span className="w-2.5 h-2.5 rounded-sm bg-[#1c1417] border border-[#2c171c]" />
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-900/80 border border-emerald-700/60" />
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600 border border-emerald-400" />
            <span className="w-2.5 h-2.5 rounded-sm bg-[#e5ac38] border border-[#f5c660]" />
            <span>高热力 / 里程碑</span>
          </div>

          <span className="text-[10px] font-mono text-[#a88279]">
            * 点击方块可调出当日打卡复盘详情
          </span>
        </div>
      </div>

      {/* Selected Day Record Summary Modal / Drawer Box */}
      {selectedCell && (
        <div className="mt-4 p-5 rounded-2xl bg-[#1c1215] border border-[#4a222a] space-y-4 animate-fade-in relative shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#30181e] pb-3">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 rounded-xl bg-[#b91c1c]/20 text-[#f87171] border border-[#b91c1c]/30">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-serif font-bold text-white text-base">
                    {selectedCell.dateStr}
                  </h3>
                  <span className="text-xs text-[#c7a49a] font-mono">
                    (星期{weekDayNames[selectedCell.dayOfWeek]})
                  </span>
                </div>

                {selectedCell.mappedPracticeDay ? (
                  <span className="text-xs text-[#e5ac38] font-medium font-mono">
                    30天践行计划 · 第 {selectedCell.mappedPracticeDay} 天
                  </span>
                ) : (
                  <span className="text-xs text-[#c7a49a]">日常习惯自由践行日</span>
                )}
              </div>
            </div>

            {/* Completion Status Badge */}
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 rounded-full text-xs font-bold font-mono flex items-center space-x-1.5 ${
                selectedCell.isCompleted 
                  ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/50' 
                  : 'bg-rose-950/60 text-rose-300 border border-rose-800/40'
              }`}>
                {selectedCell.isCompleted ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />
                    <span>已完成打卡履约</span>
                  </>
                ) : (
                  <span>当天未打卡</span>
                )}
              </span>

              {selectedCell.mappedPracticeDay && (
                <button
                  onClick={() => onNavigate('practice')}
                  className="px-3.5 py-1 rounded-full bg-[#b91c1c] text-white hover:bg-[#d92222] text-xs font-bold transition-all flex items-center space-x-1"
                >
                  <span>前往 30 天打卡界面</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Practice Content & Reflection Notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left: Practice Topic */}
            <div className="p-4 rounded-xl bg-[#140c0f] border border-[#2e171c] space-y-2">
              <span className="text-[10px] uppercase font-mono font-bold text-[#e5ac38]">
                【践行主题与核心要领】
              </span>
              {practiceItem ? (
                <>
                  <h4 className="text-xs font-bold text-white flex items-center space-x-1.5">
                    <span className="px-1.5 py-0.5 rounded bg-[#b91c1c]/30 text-[#f87171] text-[10px] font-mono">
                      {practiceItem.habitNumber}
                    </span>
                    <span>{practiceItem.title}</span>
                  </h4>
                  <p className="text-xs text-[#c7a49a] leading-relaxed line-clamp-3">
                    {practiceItem.summary}
                  </p>
                  <p className="text-[11px] text-[#e5ac38] italic font-serif">
                    “{practiceItem.quote}”
                  </p>
                </>
              ) : (
                <p className="text-xs text-[#c7a49a] leading-relaxed">
                  当天为日常效能巩固日。保持觉察与要事第一，把七个习惯融会贯通于日常生活抉择中。
                </p>
              )}
            </div>

            {/* Right: Reflection Notes */}
            <div className="p-4 rounded-xl bg-[#140c0f] border border-[#2e171c] space-y-2 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-mono font-bold text-[#f87171] flex items-center space-x-1">
                  <FileText className="w-3.5 h-3.5 text-[#f87171]" />
                  <span>【当天反思与日记心得】</span>
                </span>
                <p className="text-xs text-gray-200 leading-relaxed mt-2 italic bg-[#1e1013] p-3 rounded-lg border border-[#381e23]">
                  {selectedCell.notes ? `“${selectedCell.notes}”` : '当天暂未记录文字感悟。持之以恒的反思写作是磨刀更新的重要途径！'}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between text-[11px] text-[#c7a49a] border-t border-[#261216]">
                <span>觉察度与行动力评分:</span>
                <span className="font-mono text-[#e5ac38] font-bold">
                  {selectedCell.isCompleted ? '★★★★★ (5.0)' : '☆☆☆☆☆ (0.0)'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
