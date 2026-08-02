import React, { useState, useEffect } from 'react';
import { ViewMode } from './types';
import { HABITS_DATA } from './data/habitsData';
import { Navbar } from './components/Navbar';
import { HomeDashboard } from './components/HomeDashboard';
import { BookInterpretation } from './components/BookInterpretation';
import { CoreModelsHub } from './components/CoreModelsHub';
import { KnowledgeExplorer } from './components/KnowledgeExplorer';
import { ToolsHub } from './components/ToolsHub';
import { DailyPractice30 } from './components/DailyPractice30';

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [selectedModuleId, setSelectedModuleId] = useState<string | undefined>(undefined);
  const [selectedModelId, setSelectedModelId] = useState<string | undefined>(undefined);

  const handleNavigate = (view: ViewMode, targetId?: string) => {
    setCurrentView(view);
    if (view === 'interpretation' && targetId) {
      setSelectedModuleId(targetId);
    } else if (view === 'models' && targetId) {
      setSelectedModelId(targetId);
    }
  };

  // Local storage state initialization
  const [dayLogs, setDayLogs] = useState<Record<number, { completed: boolean; notes: string }>>(() => {
    try {
      const saved = localStorage.getItem('covey_day_logs');
      return saved ? JSON.parse(saved) : { 1: { completed: true, notes: '完成了第1天思维定式觉察案例练习！' } };
    } catch {
      return { 1: { completed: true, notes: '完成了第1天思维定式觉察案例练习！' } };
    }
  });

  const [streakCount, setStreakCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('covey_streak');
      return saved ? Number(saved) : 1;
    } catch {
      return 1;
    }
  });

  const [toolsState, setToolsState] = useState<{ missionCreated?: boolean; winWinCreated?: boolean; q2PlannerUsed?: boolean }>(() => {
    try {
      const saved = localStorage.getItem('covey_tools');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [quizScore, setQuizScore] = useState<number | undefined>(() => {
    try {
      const saved = localStorage.getItem('covey_quiz');
      return saved ? Number(saved) : undefined;
    } catch {
      return undefined;
    }
  });

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('covey_day_logs', JSON.stringify(dayLogs));
  }, [dayLogs]);

  useEffect(() => {
    localStorage.setItem('covey_streak', String(streakCount));
  }, [streakCount]);

  useEffect(() => {
    localStorage.setItem('covey_tools', JSON.stringify(toolsState));
  }, [toolsState]);

  useEffect(() => {
    if (quizScore !== undefined) {
      localStorage.setItem('covey_quiz', String(quizScore));
    }
  }, [quizScore]);

  // Handle Day Checkin save
  const handleSaveDayLog = (day: number, notes: string, extraData?: Record<string, any>) => {
    const wasAlreadyCompleted = dayLogs[day]?.completed;
    const updated = {
      ...dayLogs,
      [day]: {
        ...dayLogs[day],
        completed: true,
        notes,
        ...(extraData || {})
      }
    };
    setDayLogs(updated);

    if (!wasAlreadyCompleted) {
      const newStreak = streakCount + 1;
      setStreakCount(newStreak);
    }
  };

  const handleToolUsed = (toolKey: string) => {
    const nextTools = { ...toolsState, [toolKey]: true };
    setToolsState(nextTools);
  };

  const handleQuizCompleted = (score: number) => {
    setQuizScore(score);
  };

  return (
    <div className="min-h-screen bg-[#0c0c0e] text-[#e0e0e0] flex flex-col font-sans">
      {/* Top Navbar */}
      <Navbar
        currentView={currentView}
        onSelectView={setCurrentView}
      />

      {/* Main Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'home' && (
          <HomeDashboard
            habits={HABITS_DATA}
            streakCount={streakCount}
            dayLogs={dayLogs}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'interpretation' && <BookInterpretation initialModuleId={selectedModuleId} />}

        {currentView === 'models' && <CoreModelsHub initialModelId={selectedModelId} />}

        {currentView === 'knowledge' && (
          <KnowledgeExplorer onQuizCompleted={handleQuizCompleted} />
        )}

        {currentView === 'tools' && (
          <ToolsHub
            onToolUsed={handleToolUsed}
            dayLogs={dayLogs}
            streakCount={streakCount}
          />
        )}

        {currentView === 'practice' && (
          <DailyPractice30
            dayLogs={dayLogs}
            streakCount={streakCount}
            onSaveDayLog={handleSaveDayLog}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1a1a1e] py-6 text-center text-xs text-gray-500">
        <p>《高效能人士的七个习惯》互动学习与打卡系统</p>
        <p className="text-[11px] text-gray-600 mt-1">由内而外 · 独立意志 · 操之在我</p>
      </footer>
    </div>
  );
};

export default App;
