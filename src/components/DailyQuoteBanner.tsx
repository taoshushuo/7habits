import React, { useState } from 'react';
import { QuoteItem, GOLDEN_QUOTES, getTodayQuote } from '../data/quotesData';
import { QuoteShareModal } from './QuoteShareModal';
import { 
  Quote, 
  RefreshCw, 
  Share2, 
  Copy, 
  Check, 
  Sparkles, 
  ArrowRight,
  BookOpen
} from 'lucide-react';
import { ViewMode } from '../types';

interface DailyQuoteBannerProps {
  onNavigate?: (view: ViewMode, targetId?: string) => void;
}

export const DailyQuoteBanner: React.FC<DailyQuoteBannerProps> = ({ onNavigate }) => {
  const [currentQuote, setCurrentQuote] = useState<QuoteItem>(() => getTodayQuote());
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isRotating, setIsRotating] = useState(false);

  const handleNextQuote = () => {
    setIsRotating(true);
    setTimeout(() => setIsRotating(false), 500);

    const currentIndex = GOLDEN_QUOTES.findIndex(q => q.id === currentQuote.id);
    let nextIndex = Math.floor(Math.random() * GOLDEN_QUOTES.length);
    if (nextIndex === currentIndex) {
      nextIndex = (currentIndex + 1) % GOLDEN_QUOTES.length;
    }
    setCurrentQuote(GOLDEN_QUOTES[nextIndex]);
  };

  const handleCopy = () => {
    const textToCopy = `“${currentQuote.quote}” —— 《高效能人士的七个习惯》${currentQuote.habit}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div className="bg-gradient-to-r from-[#2a1317] via-[#221013] to-[#1a0c0e] border border-[#4a222a] rounded-2xl p-5 sm:p-7 relative overflow-hidden shadow-2xl group">
        {/* Decorative Background Lighting */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#b91c1c]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/3 w-60 h-60 bg-[#d99b26]/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="relative z-10 space-y-4">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3d2027] pb-3">
            <div className="flex items-center space-x-2.5">
              <div className="p-1.5 rounded-lg bg-[#b91c1c]/25 border border-[#b91c1c]/50 text-[#f87171] shadow-sm">
                <Sparkles className="w-4 h-4 text-[#e5ac38]" />
              </div>
              <span className="text-xs font-serif font-bold text-[#e5ac38] uppercase tracking-wider">
                柯维经典 · 每日金句
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#b91c1c]/20 text-[#f87171] border border-[#b91c1c]/30">
                {currentQuote.habit}
              </span>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center space-x-2">
              <button
                onClick={handleNextQuote}
                className="p-1.5 rounded-lg bg-[#28151a] hover:bg-[#331b21] text-[#c7a49a] hover:text-white border border-[#381e23] text-xs font-medium flex items-center space-x-1 transition-all cursor-pointer"
                title="换一句金句"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-[#e5ac38] ${isRotating ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline text-[11px]">换一句</span>
              </button>

              <button
                onClick={handleCopy}
                className="p-1.5 rounded-lg bg-[#28151a] hover:bg-[#331b21] text-[#c7a49a] hover:text-white border border-[#381e23] text-xs font-medium flex items-center space-x-1 transition-all cursor-pointer"
                title="复制金句文本"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#e5ac38]" />}
                <span className="hidden sm:inline text-[11px]">{copied ? '已复制' : '复制'}</span>
              </button>

              <button
                onClick={() => setIsShareModalOpen(true)}
                className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#b91c1c] to-[#a31818] hover:brightness-110 text-white text-xs font-bold shadow-md shadow-[#b91c1c]/20 border border-[#dc2626] flex items-center space-x-1.5 transition-all cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-[#e5ac38]" />
                <span>生成精美分享图</span>
              </button>
            </div>
          </div>

          {/* Quote Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-9 space-y-2">
              <div className="flex items-start space-x-2">
                <Quote className="w-6 h-6 text-[#e5ac38] shrink-0 mt-1 opacity-80" />
                <div className="space-y-1">
                  <h2 className="text-base sm:text-lg font-serif font-bold text-white leading-relaxed">
                    “{currentQuote.quote}”
                  </h2>
                  {currentQuote.englishQuote && (
                    <p className="text-xs text-[#c7a49a] font-serif italic opacity-85 leading-relaxed">
                      {currentQuote.englishQuote}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Insight & Explore Button */}
            <div className="lg:col-span-3 lg:border-l lg:border-[#3d2027] lg:pl-4 space-y-2 flex flex-col justify-between h-full">
              <div className="text-xs text-[#d8c3bc] leading-relaxed bg-[#221317]/60 p-2.5 rounded-xl border border-[#381e23]">
                <span className="text-[#e5ac38] font-bold block text-[11px] mb-0.5">核心意涵：</span>
                <p className="line-clamp-2 text-[11px]">{currentQuote.explanation}</p>
              </div>

              {onNavigate && (
                <button
                  onClick={() => onNavigate('interpretation')}
                  className="text-xs text-[#e5ac38] hover:underline font-medium flex items-center justify-end space-x-1 transition-all pt-1 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#e5ac38]" />
                  <span>研读相应章节模块</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Share Modal Dialog */}
      {isShareModalOpen && (
        <QuoteShareModal
          quote={currentQuote}
          onClose={() => setIsShareModalOpen(false)}
        />
      )}
    </>
  );
};
