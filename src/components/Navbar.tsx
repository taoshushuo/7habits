import React from 'react';
import { ViewMode } from '../types';
import { 
  LayoutDashboard, 
  BookOpenCheck,
  Layers, 
  BookOpen, 
  Wrench, 
  CalendarCheck
} from 'lucide-react';

interface NavbarProps {
  currentView: ViewMode;
  onSelectView: (view: ViewMode) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onSelectView
}) => {
  const navItems: { id: ViewMode; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: '主页总览', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'interpretation', label: '内容解读', icon: <BookOpenCheck className="w-4 h-4" /> },
    { id: 'models', label: '核心模型', icon: <Layers className="w-4 h-4" /> },
    { id: 'knowledge', label: '知识与测试', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'tools', label: '实践工具箱', icon: <Wrench className="w-4 h-4" /> },
    { id: 'practice', label: '30天打卡', icon: <CalendarCheck className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#180d10]/95 backdrop-blur-md border-b border-[#381e23]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            onClick={() => onSelectView('home')} 
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#b91c1c] via-[#a31818] to-[#7f1313] border border-[#d99b26]/50 flex items-center justify-center text-white font-serif font-bold text-xl shadow-md shadow-[#b91c1c]/30 group-hover:scale-105 transition-transform relative">
              7
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d99b26] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#d99b26]"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-serif font-bold text-white tracking-wide text-base">高效能七个习惯</span>
                <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-[#b91c1c] text-white border border-[#dc2626] shadow-sm">
                  30周年纪念版
                </span>
              </div>
              <p className="text-[11px] text-[#c7a49a] hidden sm:block">由内而外 · 实践打卡与认知工具</p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => {
              const active = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectView(item.id)}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-[#b91c1c] to-[#991b1b] text-white border border-[#dc2626] shadow-md shadow-[#b91c1c]/25 font-bold'
                      : 'text-[#d1b8b0] hover:text-white hover:bg-[#28151a]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Mobile Navigation Dropdown/Scroll */}
          <div className="flex md:hidden items-center space-x-1 overflow-x-auto py-1">
            {navItems.map((item) => {
              const active = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectView(item.id)}
                  className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-md text-xs font-medium shrink-0 ${
                    active
                      ? 'bg-[#b91c1c] text-white border border-[#dc2626] font-bold'
                      : 'text-[#d1b8b0] hover:text-white'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};
