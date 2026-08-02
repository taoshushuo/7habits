import React, { useState } from 'react';
import { ViewMode } from '../types';
import { 
  Brain, 
  UserCheck, 
  Compass, 
  Clock, 
  HeartHandshake, 
  Users, 
  Zap, 
  RefreshCw, 
  Sparkles, 
  BookOpen, 
  ArrowRight, 
  Layers,
  Search,
  Maximize2,
  Minimize2,
  CheckCircle2,
  Info
} from 'lucide-react';

interface HabitsMindMapProps {
  onNavigate: (view: ViewMode, targetId?: string) => void;
}

export interface MindNode {
  id: string; // 'module-0' to 'module-8'
  moduleNumber: string;
  title: string;
  shortTitle: string;
  englishTitle: string;
  category: '基础与思维转维' | '个人领域的成功' | '公众领域的成功' | '自我提升与复盘';
  categoryKey: 'foundation' | 'private' | 'public' | 'renewal';
  corePrinciple: string;
  iconName: string;
  x: number; // SVG center relative x (0-1000)
  y: number; // SVG center relative y (0-600)
  branchX: number; // Pillar connection point
  branchY: number;
}

export const MIND_MAP_NODES: MindNode[] = [
  {
    id: 'module-0',
    moduleNumber: '模块一',
    title: '由内而外：思维定式与品格基石',
    shortTitle: '由内而外 · 品格基石',
    englishTitle: 'Inside-Out & Character Ethic',
    category: '基础与思维转维',
    categoryKey: 'foundation',
    corePrinciple: '品格伦理、思维转维(Paradigm Shift)与P/PC效能平衡',
    iconName: 'Brain',
    x: 100,
    y: 440,
    branchX: 270,
    branchY: 440
  },
  {
    id: 'module-1',
    moduleNumber: '模块二',
    title: '习惯一：积极主动 —— 操之在我',
    shortTitle: '习惯一：积极主动',
    englishTitle: 'Habit 1: Be Proactive',
    category: '个人领域的成功',
    categoryKey: 'private',
    corePrinciple: '刺激与回应之间的选择自由，专注影响圈',
    iconName: 'UserCheck',
    x: 100,
    y: 90,
    branchX: 270,
    branchY: 170
  },
  {
    id: 'module-2',
    moduleNumber: '模块三',
    title: '习惯二：以终为始 —— 愿景领导',
    shortTitle: '习惯二：以终为始',
    englishTitle: 'Habit 2: Begin with End in Mind',
    category: '个人领域的成功',
    categoryKey: 'private',
    corePrinciple: '第一次智力创造，撰写个人宪章与愿景',
    iconName: 'Compass',
    x: 100,
    y: 170,
    branchX: 270,
    branchY: 170
  },
  {
    id: 'module-3',
    moduleNumber: '模块四',
    title: '习惯三：要事第一 —— 时间管理',
    shortTitle: '习惯三：要事第一',
    englishTitle: 'Habit 3: Put First Things First',
    category: '个人领域的成功',
    categoryKey: 'private',
    corePrinciple: '第二次体力创造，专注 Q2 重要不紧急事务',
    iconName: 'Clock',
    x: 100,
    y: 250,
    branchX: 270,
    branchY: 170
  },
  {
    id: 'module-4',
    moduleNumber: '模块五',
    title: '习惯四：双赢思维 —— 互利共赢',
    shortTitle: '习惯四：双赢思维',
    englishTitle: 'Habit 4: Think Win-Win',
    category: '公众领域的成功',
    categoryKey: 'public',
    corePrinciple: '丰盛心态，寻求双方满意的第三条道路',
    iconName: 'HeartHandshake',
    x: 900,
    y: 90,
    branchX: 730,
    branchY: 170
  },
  {
    id: 'module-5',
    moduleNumber: '模块六',
    title: '习惯五：知彼解己 —— 移情沟通',
    shortTitle: '习惯五：知彼解己',
    englishTitle: 'Habit 5: Seek First to Understand',
    category: '公众领域的成功',
    categoryKey: 'public',
    corePrinciple: '首先去理解对方，而后争取被对方理解',
    iconName: 'Users',
    x: 900,
    y: 170,
    branchX: 730,
    branchY: 170
  },
  {
    id: 'module-6',
    moduleNumber: '模块七',
    title: '习惯六：统合综效 —— 创造合作',
    shortTitle: '习惯六：统合综效',
    englishTitle: 'Habit 6: Synergize',
    category: '公众领域的成功',
    categoryKey: 'public',
    corePrinciple: '尊重差异，实现 1+1 > 2 的创造性合作',
    iconName: 'Zap',
    x: 900,
    y: 250,
    branchX: 730,
    branchY: 170
  },
  {
    id: 'module-7',
    moduleNumber: '模块八',
    title: '习惯七：不断更新 —— 持续磨刀',
    shortTitle: '习惯七：不断更新',
    englishTitle: 'Habit 7: Sharpen the Saw',
    category: '自我提升与复盘',
    categoryKey: 'renewal',
    corePrinciple: '身体、精神、智力与社会情感四大维度平衡更新',
    iconName: 'RefreshCw',
    x: 900,
    y: 400,
    branchX: 730,
    branchY: 440
  },
  {
    id: 'module-8',
    moduleNumber: '模块九',
    title: '第八个习惯：找到内在声音',
    shortTitle: '第八个习惯：找到声音',
    englishTitle: 'The 8th Habit: Find Your Voice',
    category: '自我提升与复盘',
    categoryKey: 'renewal',
    corePrinciple: '从效能走向伟大，寻找独特天赋并激励他人',
    iconName: 'Sparkles',
    x: 900,
    y: 480,
    branchX: 730,
    branchY: 440
  }
];

export const HabitsMindMap: React.FC<HabitsMindMapProps> = ({ onNavigate }) => {
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [viewStyle, setViewStyle] = useState<'svg' | 'grid'>('svg');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Brain': return <Brain className="w-4 h-4" />;
      case 'UserCheck': return <UserCheck className="w-4 h-4" />;
      case 'Compass': return <Compass className="w-4 h-4" />;
      case 'Clock': return <Clock className="w-4 h-4" />;
      case 'HeartHandshake': return <HeartHandshake className="w-4 h-4" />;
      case 'Users': return <Users className="w-4 h-4" />;
      case 'Zap': return <Zap className="w-4 h-4" />;
      case 'RefreshCw': return <RefreshCw className="w-4 h-4" />;
      case 'Sparkles': return <Sparkles className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (key: string) => {
    switch (key) {
      case 'foundation': return { bg: 'bg-purple-950/40', border: 'border-purple-500/50', text: 'text-purple-300', stroke: '#a855f7' };
      case 'private': return { bg: 'bg-red-950/40', border: 'border-red-500/50', text: 'text-red-300', stroke: '#ef4444' };
      case 'public': return { bg: 'bg-amber-950/40', border: 'border-amber-500/50', text: 'text-amber-300', stroke: '#f59e0b' };
      case 'renewal': return { bg: 'bg-emerald-950/40', border: 'border-emerald-500/50', text: 'text-emerald-300', stroke: '#10b981' };
      default: return { bg: 'bg-gray-900', border: 'border-gray-700', text: 'text-gray-200', stroke: '#9ca3af' };
    }
  };

  const filteredNodes = MIND_MAP_NODES.filter(node => {
    const matchCategory = selectedCategory === 'ALL' || node.categoryKey === selectedCategory;
    const matchSearch = !searchTerm.trim() || 
      node.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      node.corePrinciple.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  const activeNode = MIND_MAP_NODES.find(n => n.id === hoveredNodeId);

  return (
    <div className="bg-[#181013] border border-[#3f1f26] rounded-3xl p-5 sm:p-7 space-y-6 shadow-2xl relative overflow-hidden">
      {/* Background Subtle Ambient Light */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#b91c1c]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#d99b26]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Mind Map Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#30181e] pb-5 relative z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-br from-[#b91c1c]/30 to-[#d99b26]/30 border border-[#b91c1c]/50 text-[#e5ac38] shadow-md">
              <Layers className="w-5 h-5 text-[#e5ac38]" />
            </div>
            <h2 className="text-lg sm:text-xl font-serif font-bold text-white tracking-wide flex items-center gap-2">
              <span>七个习惯全景思维导图</span>
              <span className="text-xs font-sans px-2.5 py-0.5 rounded-full bg-[#b91c1c]/20 text-[#f87171] border border-[#b91c1c]/30 font-medium">
                可交互精读导航
              </span>
            </h2>
          </div>
          <p className="text-xs text-[#c7a49a] pl-0.5">
            点击图中任意节点，可直接跳转至该模块进行深度研读、核心概念剖析与实战迁移 SOP
          </p>
        </div>

        {/* Filter Tabs & View Toggle */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Category Filter Pills */}
          <div className="flex items-center bg-[#221317] border border-[#381e23] p-1 rounded-xl text-xs">
            <button
              onClick={() => setSelectedCategory('ALL')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                selectedCategory === 'ALL' ? 'bg-[#b91c1c] text-white font-bold' : 'text-[#c7a49a] hover:text-white'
              }`}
            >
              全部 (9)
            </button>
            <button
              onClick={() => setSelectedCategory('foundation')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                selectedCategory === 'foundation' ? 'bg-purple-900 text-purple-200 font-bold' : 'text-[#c7a49a] hover:text-white'
              }`}
            >
              思维转维
            </button>
            <button
              onClick={() => setSelectedCategory('private')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                selectedCategory === 'private' ? 'bg-red-900 text-red-200 font-bold' : 'text-[#c7a49a] hover:text-white'
              }`}
            >
              个人领域成功
            </button>
            <button
              onClick={() => setSelectedCategory('public')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                selectedCategory === 'public' ? 'bg-amber-900 text-amber-200 font-bold' : 'text-[#c7a49a] hover:text-white'
              }`}
            >
              公众领域成功
            </button>
            <button
              onClick={() => setSelectedCategory('renewal')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                selectedCategory === 'renewal' ? 'bg-emerald-900 text-emerald-200 font-bold' : 'text-[#c7a49a] hover:text-white'
              }`}
            >
              不断更新
            </button>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center bg-[#221317] border border-[#381e23] p-1 rounded-xl text-xs">
            <button
              onClick={() => setViewStyle('svg')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer flex items-center space-x-1 ${
                viewStyle === 'svg' ? 'bg-[#381e23] text-[#e5ac38] font-bold' : 'text-[#c7a49a]'
              }`}
            >
              <span>SVG 导图</span>
            </button>
            <button
              onClick={() => setViewStyle('grid')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer flex items-center space-x-1 ${
                viewStyle === 'grid' ? 'bg-[#381e23] text-[#e5ac38] font-bold' : 'text-[#c7a49a]'
              }`}
            >
              <span>结构卡片</span>
            </button>
          </div>
        </div>
      </div>

      {/* SVG Mind Map View */}
      {viewStyle === 'svg' ? (
        <div className="relative w-full overflow-hidden bg-[#120a0d] border border-[#33181f] rounded-2xl p-2 sm:p-4 shadow-inner">
          {/* Active Node Floating Hover Insight Box */}
          {activeNode && (
            <div className="absolute top-4 right-4 z-20 max-w-xs bg-[#241217]/95 border border-[#e5ac38]/40 p-3.5 rounded-2xl shadow-2xl backdrop-blur-md animate-fade-in text-xs space-y-1.5 pointer-events-none">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[#e5ac38] font-bold">{activeNode.moduleNumber}</span>
                <span className="text-[10px] text-[#c7a49a]">{activeNode.category}</span>
              </div>
              <p className="font-serif font-bold text-white text-sm">{activeNode.title}</p>
              <p className="text-[#d8c3bc] text-[11px] leading-relaxed">{activeNode.corePrinciple}</p>
              <div className="text-[10px] text-[#e5ac38] flex items-center pt-1 font-bold">
                <span>点击立即跳转精读</span>
                <ArrowRight className="w-3 h-3 ml-1" />
              </div>
            </div>
          )}

          <div className="w-full overflow-x-auto custom-scrollbar">
            <svg
              viewBox="0 0 1000 560"
              className="w-full min-w-[760px] h-auto text-white select-none"
              style={{ maxHeight: '620px' }}
            >
              <defs>
                {/* SVG Glow Filters */}
                <filter id="glow-center" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="glow-red" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="glow-gold" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>

                {/* Linear Gradients for Paths */}
                <linearGradient id="grad-center-left" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#b91c1c" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity="0.5" />
                </linearGradient>

                <linearGradient id="grad-center-right" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#b91c1c" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.5" />
                </linearGradient>

                <linearGradient id="grad-center-purple" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#b91c1c" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0.5" />
                </linearGradient>

                <linearGradient id="grad-center-green" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#b91c1c" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.5" />
                </linearGradient>
              </defs>

              {/* CENTER ROOT NODE CONNECTIONS */}
              {/* Path to Left Top Branch (Private Victory) */}
              <path
                d="M 500 280 C 400 280, 350 170, 270 170"
                fill="none"
                stroke="url(#grad-center-left)"
                strokeWidth="3.5"
                strokeDasharray="0"
              />
              {/* Path to Left Bottom Branch (Foundation) */}
              <path
                d="M 500 280 C 400 280, 350 440, 270 440"
                fill="none"
                stroke="url(#grad-center-purple)"
                strokeWidth="3.5"
              />
              {/* Path to Right Top Branch (Public Victory) */}
              <path
                d="M 500 280 C 600 280, 650 170, 730 170"
                fill="none"
                stroke="url(#grad-center-right)"
                strokeWidth="3.5"
              />
              {/* Path to Right Bottom Branch (Renewal) */}
              <path
                d="M 500 280 C 600 280, 650 440, 730 440"
                fill="none"
                stroke="url(#grad-center-green)"
                strokeWidth="3.5"
              />

              {/* BRANCH TO LEAF NODE PATHS */}
              {MIND_MAP_NODES.map((node) => {
                const isHovered = hoveredNodeId === node.id;
                const isMatch = filteredNodes.some(n => n.id === node.id);
                const colors = getCategoryColor(node.categoryKey);

                // Bezier Curve from Branch to Node
                const startX = node.branchX;
                const startY = node.branchY;
                const endX = node.x > 500 ? node.x - 70 : node.x + 70;
                const endY = node.y;
                const controlX = (startX + endX) / 2;

                return (
                  <g key={`path-${node.id}`}>
                    <path
                      d={`M ${startX} ${startY} C ${controlX} ${startY}, ${controlX} ${endY}, ${endX} ${endY}`}
                      fill="none"
                      stroke={isHovered ? '#e5ac38' : colors.stroke}
                      strokeWidth={isHovered ? '3' : isMatch ? '1.8' : '0.6'}
                      strokeOpacity={isHovered ? '1' : isMatch ? '0.6' : '0.15'}
                      className="transition-all duration-300"
                    />
                  </g>
                );
              })}

              {/* PILLAR BRANCH HEADERS */}
              {/* Pillar 1: 个人领域的成功 */}
              <g transform="translate(270, 170)" className="cursor-pointer">
                <rect x="-80" y="-18" width="160" height="36" rx="18" fill="#2a1215" stroke="#ef4444" strokeWidth="1.5" />
                <text x="0" y="4" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="bold" fontFamily="serif">
                  个人领域的成功 (独立)
                </text>
              </g>

              {/* Pillar 2: 思维转维与基础 */}
              <g transform="translate(270, 440)" className="cursor-pointer">
                <rect x="-80" y="-18" width="160" height="36" rx="18" fill="#1f1129" stroke="#a855f7" strokeWidth="1.5" />
                <text x="0" y="4" textAnchor="middle" fill="#e9d5ff" fontSize="12" fontWeight="bold" fontFamily="serif">
                  基础范式 (由内而外)
                </text>
              </g>

              {/* Pillar 3: 公众领域的成功 */}
              <g transform="translate(730, 170)" className="cursor-pointer">
                <rect x="-80" y="-18" width="160" height="36" rx="18" fill="#281a0c" stroke="#f59e0b" strokeWidth="1.5" />
                <text x="0" y="4" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="bold" fontFamily="serif">
                  公众领域的成功 (互赖)
                </text>
              </g>

              {/* Pillar 4: 持续更新与卓越 */}
              <g transform="translate(730, 440)" className="cursor-pointer">
                <rect x="-80" y="-18" width="160" height="36" rx="18" fill="#0d241c" stroke="#10b981" strokeWidth="1.5" />
                <text x="0" y="4" textAnchor="middle" fill="#a7f3d0" fontSize="12" fontWeight="bold" fontFamily="serif">
                  自我提升与卓越
                </text>
              </g>

              {/* LEAF MODULE NODES */}
              {MIND_MAP_NODES.map((node) => {
                const isHovered = hoveredNodeId === node.id;
                const isFilteredOut = !filteredNodes.some(n => n.id === node.id);
                const colors = getCategoryColor(node.categoryKey);
                const isLeft = node.x < 500;

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => onNavigate('interpretation', node.id)}
                    onMouseEnter={() => setHoveredNodeId(node.id)}
                    onMouseLeave={() => setHoveredNodeId(null)}
                    className={`cursor-pointer transition-all duration-300 ${
                      isFilteredOut ? 'opacity-20' : 'opacity-100'
                    }`}
                  >
                    {/* Outer Glow on Hover */}
                    {isHovered && (
                      <rect
                        x={isLeft ? -85 : -85}
                        y="-22"
                        width="170"
                        height="44"
                        rx="14"
                        fill="none"
                        stroke="#e5ac38"
                        strokeWidth="2.5"
                        filter="url(#glow-gold)"
                      />
                    )}

                    {/* Main Node Card Rect */}
                    <rect
                      x={isLeft ? -80 : -80}
                      y="-18"
                      width="160"
                      height="36"
                      rx="12"
                      fill={isHovered ? '#3b1820' : node.categoryKey === 'foundation' ? '#20122e' : node.categoryKey === 'private' ? '#2c1216' : node.categoryKey === 'public' ? '#261b0d' : '#0c221a'}
                      stroke={isHovered ? '#e5ac38' : colors.stroke}
                      strokeWidth={isHovered ? '2' : '1.2'}
                      className="transition-all duration-200"
                    />

                    {/* Icon Badge Circle */}
                    <circle
                      cx={isLeft ? -62 : 62}
                      cy="0"
                      r="12"
                      fill={colors.stroke}
                      fillOpacity={isHovered ? '1' : '0.8'}
                    />

                    {/* Node Text Label */}
                    <text
                      x={isLeft ? 5 : -5}
                      y="-2"
                      textAnchor="middle"
                      fill={isHovered ? '#ffffff' : '#f3f4f6'}
                      fontSize="11"
                      fontWeight="bold"
                      fontFamily="sans-serif"
                    >
                      {node.shortTitle}
                    </text>

                    {/* Subtitle / Module Number */}
                    <text
                      x={isLeft ? 5 : -5}
                      y="11"
                      textAnchor="middle"
                      fill={isHovered ? '#e5ac38' : '#c7a49a'}
                      fontSize="8.5"
                      fontFamily="monospace"
                    >
                      {node.moduleNumber} · 点击精读
                    </text>
                  </g>
                );
              })}

              {/* CENTER ROOT NODE */}
              <g
                transform="translate(500, 280)"
                onClick={() => onNavigate('interpretation', 'module-0')}
                onMouseEnter={() => setHoveredNodeId('module-0')}
                onMouseLeave={() => setHoveredNodeId(null)}
                className="cursor-pointer group"
              >
                {/* Outer Pulsing Halo */}
                <circle cx="0" cy="0" r="54" fill="#b91c1c" fillOpacity="0.15" filter="url(#glow-center)" className="animate-pulse" />
                <circle cx="0" cy="0" r="44" fill="url(#grad-center-left)" stroke="#e5ac38" strokeWidth="2.5" />
                <circle cx="0" cy="0" r="38" fill="#1c0a0e" stroke="#b91c1c" strokeWidth="1.5" />

                <text x="0" y="-8" textAnchor="middle" fill="#e5ac38" fontSize="12" fontWeight="bold" fontFamily="serif">
                  七个习惯
                </text>
                <text x="0" y="7" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
                  效能操作系统
                </text>
                <text x="0" y="20" textAnchor="middle" fill="#f87171" fontSize="8" fontFamily="monospace">
                  柯维经典 · 全景图
                </text>
              </g>
            </svg>
          </div>

          <div className="flex items-center justify-between px-3 pt-2 text-[11px] text-[#c7a49a]">
            <div className="flex items-center space-x-2">
              <Info className="w-3.5 h-3.5 text-[#e5ac38]" />
              <span>悬停查看模块核心原则，点击任意习惯节点直接跳转全景精读。</span>
            </div>
            <span className="font-mono text-[10px] text-[#8f6e66]">Interactive SVG Diagram</span>
          </div>
        </div>
      ) : (
        /* Structural Cards Grid View (Fallback / Detailed List) */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredNodes.map((node) => {
            const colors = getCategoryColor(node.categoryKey);
            return (
              <div
                key={node.id}
                onClick={() => onNavigate('interpretation', node.id)}
                className={`p-5 rounded-2xl border ${colors.bg} ${colors.border} hover:border-[#e5ac38] transition-all duration-200 cursor-pointer group shadow-lg flex flex-col justify-between space-y-3 relative overflow-hidden`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${colors.text} bg-black/30 border border-current/20`}>
                      {node.moduleNumber}
                    </span>
                    <span className="text-[10px] text-[#c7a49a] font-mono">{node.category}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <div className={`p-1.5 rounded-lg ${colors.bg} border border-current/30 ${colors.text}`}>
                      {getIcon(node.iconName)}
                    </div>
                    <h3 className="text-sm font-serif font-bold text-white group-hover:text-[#e5ac38] transition-colors">
                      {node.title}
                    </h3>
                  </div>

                  <p className="text-xs text-[#c7a49a] leading-relaxed line-clamp-2 pt-1">
                    {node.corePrinciple}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs text-[#e5ac38] font-medium">
                  <span className="text-[11px] text-[#8f6e66] font-mono">{node.englishTitle}</span>
                  <div className="flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                    <span>阅读深度解读</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
