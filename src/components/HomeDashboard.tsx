import React from 'react';
import { HabitInfo, ViewMode } from '../types';
import { DailyQuoteBanner } from './DailyQuoteBanner';
import { HabitsMindMap } from './HabitsMindMap';
import { AnnualHeatmap } from './AnnualHeatmap';
import { ThirtyDayTrendChart } from './ThirtyDayTrendChart';
import { 
  Flame, 
  Calendar, 
  ArrowRight, 
  Sparkles, 
  BookOpen, 
  BookOpenCheck,
  Layers, 
  Wrench,
  ChevronRight,
  Compass
} from 'lucide-react';

interface HomeDashboardProps {
  habits: HabitInfo[];
  streakCount: number;
  dayLogs: Record<number, { completed: boolean; notes: string }>;
  onNavigate: (view: ViewMode, targetId?: string) => void;
}

const HABIT_TARGETS: Record<number, { moduleId: string; modelId: string }> = {
  0: { moduleId: 'module-0', modelId: 'paradigm-shift' },
  1: { moduleId: 'module-1', modelId: 'circle' },
  2: { moduleId: 'module-2', modelId: 'two-creations' },
  3: { moduleId: 'module-3', modelId: 'quadrant' },
  4: { moduleId: 'module-5', modelId: 'win-win-agreement' },
  5: { moduleId: 'module-6', modelId: 'empathic-listening' },
  6: { moduleId: 'module-7', modelId: 'third-alternative' },
  7: { moduleId: 'module-8', modelId: 'spiral' },
};

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  habits,
  streakCount,
  dayLogs,
  onNavigate
}) => {
  const completedDaysCount = Object.keys(dayLogs).filter(d => dayLogs[Number(d)]?.completed).length;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Daily Golden Quote Banner with Share Card Generator */}
      <DailyQuoteBanner onNavigate={onNavigate} />

      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-[#2a1317] via-[#221013] to-[#1a0c0e] border border-[#4a222a] rounded-2xl p-6 sm:p-8 overflow-hidden shadow-2xl">
        <div className="absolute -top-12 -right-12 w-80 h-80 bg-[#b91c1c]/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-12 -left-12 w-80 h-80 bg-[#d99b26]/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#b91c1c]/20 border border-[#b91c1c]/40 text-[#f87171] text-xs font-semibold mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#d99b26]" />
              <span>《高效能人士的七个习惯》30周年纪念版实践指南</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-wide leading-tight mb-3">
              知行合一 · 由内而外的全面重塑
            </h1>
            <p className="text-[#d8c3bc] text-sm sm:text-base leading-relaxed">
              真正的改变源于思维定式（Paradigm）的转维与每日的行持打卡。通过核心模型交互学习、30天行动手册打卡与实践工具包，打造个人与公众领域的卓越成果。
            </p>
          </div>

          {/* Quick Action Button Group */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <button
              onClick={() => onNavigate('interpretation')}
              className="flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#b91c1c] via-[#a31818] to-[#801313] text-white font-bold text-sm shadow-lg shadow-[#b91c1c]/30 hover:brightness-110 active:scale-95 transition-all cursor-pointer border border-[#dc2626]"
            >
              <BookOpenCheck className="w-4 h-4 text-[#e5ac38]" />
              <span>逐一解读书籍核心模块</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('practice')}
              className="flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-[#28151a] hover:bg-[#331b21] text-[#e5ac38] border border-[#d99b26]/40 font-medium text-sm transition-all cursor-pointer shadow-sm"
            >
              <Calendar className="w-4 h-4 text-[#d99b26]" />
              <span>进入 30 天践行打卡</span>
            </button>
          </div>
        </div>
      </div>

      {/* Progress Section */}
      <div 
        onClick={() => onNavigate('practice')}
        className="bg-[#1a1013] border border-[#381e23] hover:border-[#b91c1c]/60 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 cursor-pointer transition-all duration-200 group shadow-lg"
      >
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-[#b91c1c]/20 border border-[#b91c1c]/40 text-[#f87171] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-inner">
            <Flame className="w-6 h-6 text-[#e5ac38]" />
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-serif font-bold text-white font-mono">{streakCount}</span>
              <span className="text-sm text-[#c7a49a]">天连续打卡</span>
            </div>
            <p className="text-xs text-[#c7a49a] mt-0.5">已累计完成 30 天手册中的 <span className="text-[#e5ac38] font-bold font-mono">{completedDaysCount}</span> 天打卡练习</p>
          </div>
        </div>

        <div className="w-full md:w-1/2 space-y-2">
          <div className="flex justify-between text-xs text-[#c7a49a]">
            <span className="group-hover:text-[#e5ac38] transition-colors flex items-center space-x-1">
              <span>30 天践行总体进度</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#e5ac38]" />
            </span>
            <span className="font-mono text-[#e5ac38] font-bold">{Math.round((completedDaysCount / 30) * 100)}%</span>
          </div>
          <div className="w-full h-3 bg-[#120a0c] rounded-full overflow-hidden p-0.5 border border-[#381e23]">
            <div 
              className="h-full bg-gradient-to-r from-[#b91c1c] to-[#e5ac38] rounded-full transition-all duration-500 shadow-sm"
              style={{ width: `${(completedDaysCount / 30) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Recharts 30-Day Check-in & Habit Progress Trend Chart */}
      <ThirtyDayTrendChart
        dayLogs={dayLogs}
        streakCount={streakCount}
        onNavigate={onNavigate}
      />

      {/* Interactive 7 Habits Mind Map Section */}
      <HabitsMindMap onNavigate={onNavigate} />

      {/* Navigation Feature Cards */}
      <div>
        <h2 className="text-xl font-serif font-bold text-white mb-4 flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-[#b91c1c]"></span>
          <span>系统五大核心导航模块</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div 
            onClick={() => onNavigate('interpretation')}
            className="p-5 rounded-2xl bg-[#1a1013] border border-[#381e23] hover:border-[#b91c1c]/60 cursor-pointer transition-all duration-200 group shadow-md"
          >
            <div className="w-10 h-10 rounded-xl bg-[#b91c1c]/20 text-[#f87171] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <BookOpenCheck className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-white text-base mb-1 group-hover:text-[#f87171] transition-colors">内容解读</h3>
            <p className="text-xs text-[#c7a49a] leading-relaxed">逐一精细解读书籍九大篇章核心模块，包含概念拆解、金句与研读笔记。</p>
          </div>

          <div 
            onClick={() => onNavigate('models')}
            className="p-5 rounded-2xl bg-[#1a1013] border border-[#381e23] hover:border-[#b91c1c]/60 cursor-pointer transition-all duration-200 group shadow-md"
          >
            <div className="w-10 h-10 rounded-xl bg-[#d99b26]/20 text-[#e5ac38] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-white text-base mb-1 group-hover:text-[#e5ac38] transition-colors">核心模型中心</h3>
            <p className="text-xs text-[#c7a49a] leading-relaxed">扩展至 13 大底层决策模型：P/PC平衡、四象限、转维、双赢协议与同理心倾听。</p>
          </div>

          <div 
            onClick={() => onNavigate('knowledge')}
            className="p-5 rounded-2xl bg-[#1a1013] border border-[#381e23] hover:border-[#b91c1c]/60 cursor-pointer transition-all duration-200 group shadow-md"
          >
            <div className="w-10 h-10 rounded-xl bg-[#b91c1c]/20 text-[#f87171] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-white text-base mb-1 group-hover:text-[#f87171] transition-colors">知识与测试</h3>
            <p className="text-xs text-[#c7a49a] leading-relaxed">全书知识卡片检索，配合 7 习惯综合测试评估，检验习惯掌握度。</p>
          </div>

          <div 
            onClick={() => onNavigate('tools')}
            className="p-5 rounded-2xl bg-[#1a1013] border border-[#381e23] hover:border-[#b91c1c]/60 cursor-pointer transition-all duration-200 group shadow-md"
          >
            <div className="w-10 h-10 rounded-xl bg-[#d99b26]/20 text-[#e5ac38] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Wrench className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-white text-base mb-1 group-hover:text-[#e5ac38] transition-colors">实践工具箱</h3>
            <p className="text-xs text-[#c7a49a] leading-relaxed">习惯情境选择器、使命宣言生成器、Q2 时间周计划与双赢契约模板。</p>
          </div>

          <div 
            onClick={() => onNavigate('practice')}
            className="p-5 rounded-2xl bg-[#1a1013] border border-[#381e23] hover:border-[#b91c1c]/60 cursor-pointer transition-all duration-200 group shadow-md"
          >
            <div className="w-10 h-10 rounded-xl bg-[#b91c1c]/20 text-[#f87171] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-white text-base mb-1 group-hover:text-[#f87171] transition-colors">30 天践行打卡</h3>
            <p className="text-xs text-[#c7a49a] leading-relaxed">每日1个习惯微练习，记录反思日志，培养由内而外的效能品格。</p>
          </div>
        </div>
      </div>

      {/* 7 Habits Quick Cards Grid */}
      <div>
        <h2 className="text-xl font-serif font-bold text-white mb-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#b91c1c]"></span>
            <span>七习惯全景地图</span>
          </div>
          <span className="text-xs text-[#c7a49a] font-normal">点击卡片直接跳转对应模块研读</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {habits.map((h) => {
            const target = HABIT_TARGETS[h.id];
            return (
              <div
                key={h.id}
                onClick={() => target && onNavigate('interpretation', target.moduleId)}
                className="p-5 rounded-xl bg-[#1a1013] border border-[#381e23] hover:border-[#b91c1c]/60 transition-all cursor-pointer flex flex-col justify-between space-y-3 hover:bg-[#221419] group shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#b91c1c]/20 text-[#f87171] font-semibold border border-[#b91c1c]/30">
                      {h.number}
                    </span>
                    <span className="text-[11px] text-[#c7a49a]">{h.category}</span>
                  </div>
                  <h3 className="font-serif font-bold text-white text-base group-hover:text-[#f87171] transition-colors">{h.name}</h3>
                  <p className="text-[11px] text-[#e5ac38] font-mono mb-2">{h.englishName}</p>
                  <p className="text-xs text-[#c7a49a] line-clamp-2 leading-relaxed">{h.summary}</p>
                </div>

                <div className="pt-2 border-t border-[#30181e] flex items-center justify-between text-[11px]">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      if (target) onNavigate('interpretation', target.moduleId);
                    }}
                    className="text-[#c7a49a] hover:text-[#f87171] transition-colors flex items-center space-x-1"
                  >
                    <span>📖 章节解读</span>
                  </button>

                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      if (target) onNavigate('models', target.modelId);
                    }}
                    className="text-[#c7a49a] hover:text-[#e5ac38] transition-colors flex items-center space-x-1"
                  >
                    <span>🧩 核心模型</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#e5ac38]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Annual Check-in Heatmap Array at the bottom of Dashboard */}
      <AnnualHeatmap
        dayLogs={dayLogs}
        streakCount={streakCount}
        onNavigate={onNavigate}
      />
    </div>
  );
};
