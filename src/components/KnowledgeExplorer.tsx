import React, { useState } from 'react';
import { HABITS_DATA } from '../data/habitsData';
import { AssessmentQuiz } from './AssessmentQuiz';
import { BookOpen, Search, Sparkles, HelpCircle, CheckCircle2 } from 'lucide-react';

interface KnowledgeExplorerProps {
  onQuizCompleted: (score: number) => void;
}

export const KnowledgeExplorer: React.FC<KnowledgeExplorerProps> = ({ onQuizCompleted }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHabitId, setSelectedHabitId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'cards' | 'quiz'>('cards');

  const filteredHabits = HABITS_DATA.filter((h) => 
    h.name.includes(searchQuery) ||
    h.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.summary.includes(searchQuery) ||
    h.corePrinciple.includes(searchQuery)
  );

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#2a1317] via-[#221013] to-[#1a0c0e] border border-[#4a222a] rounded-2xl p-6 sm:p-8 shadow-2xl">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#b91c1c]/20 border border-[#b91c1c]/40 text-[#f87171] text-xs font-semibold mb-3 shadow-sm">
          <BookOpen className="w-3.5 h-3.5 text-[#e5ac38]" />
          <span>全书知识卡片与原理测试</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
          七个习惯知识宝库
        </h1>
        <p className="text-[#d8c3bc] text-sm max-w-2xl">
          精准查阅《高效能人士的七个习惯》核心知识条目，或参加原理综合评估进行认知检测。
        </p>

        {/* Tab Selection */}
        <div className="flex space-x-2 mt-6 pt-6 border-t border-[#381e23]">
          <button
            onClick={() => setActiveTab('cards')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'cards'
                ? 'bg-gradient-to-r from-[#b91c1c] to-[#a31818] text-white font-bold shadow-md shadow-[#b91c1c]/30 border border-[#dc2626]'
                : 'bg-[#28151a] text-[#c7a49a] hover:text-white border border-[#381e23]'
            }`}
          >
            知识卡片与原理精要
          </button>
          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'quiz'
                ? 'bg-gradient-to-r from-[#b91c1c] to-[#a31818] text-white font-bold shadow-md shadow-[#b91c1c]/30 border border-[#dc2626]'
                : 'bg-[#28151a] text-[#c7a49a] hover:text-white border border-[#381e23]'
            }`}
          >
            综合知识考核评估
          </button>
        </div>
      </div>

      {activeTab === 'cards' ? (
        <div className="space-y-6">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#c7a49a] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索习惯名称、核心概念（如：影响圈、情感账户、产出/产能）..."
              className="w-full bg-[#1a1013] border border-[#381e23] rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-[#8f6e66] focus:outline-none focus:border-[#b91c1c]"
            />
          </div>

          {/* Habit Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredHabits.map((habit) => (
              <div
                key={habit.id}
                className="bg-[#1a1013] border border-[#381e23] rounded-2xl p-6 hover:border-[#b91c1c]/60 transition-all space-y-4 shadow-lg"
              >
                <div className="flex items-center justify-between border-b border-[#30181e] pb-3">
                  <div>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#b91c1c]/20 text-[#f87171] font-semibold border border-[#b91c1c]/30">
                      {habit.number}
                    </span>
                    <h3 className="font-serif font-bold text-white text-lg mt-1">{habit.name}</h3>
                    <p className="text-xs text-[#e5ac38] font-mono">{habit.englishName}</p>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[#28151a] text-[#c7a49a] border border-[#381e23]">
                    {habit.category}
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-[#d8c3bc] leading-relaxed">{habit.summary}</p>
                  <p className="text-xs text-[#e5ac38] italic bg-[#24151a] p-3 rounded-lg border border-[#3d2027]">
                    {habit.quote}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#30181e]">
                  <h4 className="text-xs font-bold text-white flex items-center space-x-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#e5ac38]" />
                    <span>核心法则：</span>
                  </h4>
                  <p className="text-xs text-[#c7a49a] leading-relaxed">{habit.corePrinciple}</p>
                </div>

                <div className="space-y-1.5 pt-2">
                  <h4 className="text-xs font-bold text-[#c7a49a]">日常行持要领：</h4>
                  {habit.keyPractices.map((practice, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-[#d8c3bc]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#e5ac38] shrink-0 mt-0.5" />
                      <span>{practice}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <AssessmentQuiz onQuizCompleted={onQuizCompleted} />
      )}
    </div>
  );
};
