import React, { useRef, useState } from 'react';
import { QuoteItem } from '../data/quotesData';
import { 
  X, 
  Download, 
  Copy, 
  Check, 
  Sparkles, 
  BookOpen, 
  Share2, 
  Palette,
  CheckCircle2
} from 'lucide-react';
import { toPng } from 'html-to-image';

interface QuoteShareModalProps {
  quote: QuoteItem;
  onClose: () => void;
}

type CardTheme = 'crimson' | 'imperial' | 'ink' | 'bamboo';

interface ThemeOption {
  id: CardTheme;
  name: string;
  bgClass: string;
  borderClass: string;
  quoteColor: string;
  subColor: string;
  tagBg: string;
  tagText: string;
  accentColor: string;
}

const THEMES: ThemeOption[] = [
  {
    id: 'crimson',
    name: '朱红高贵',
    bgClass: 'bg-gradient-to-br from-[#2c1317] via-[#1c0c0e] to-[#12080a]',
    borderClass: 'border-[#5a242d]',
    quoteColor: 'text-[#fff5f5]',
    subColor: 'text-[#d8c3bc]',
    tagBg: 'bg-[#b91c1c]/25 border-[#b91c1c]/50',
    tagText: 'text-[#f87171]',
    accentColor: 'text-[#e5ac38]'
  },
  {
    id: 'imperial',
    name: '暗夜金尊',
    bgClass: 'bg-gradient-to-br from-[#1c1917] via-[#12100e] to-[#0a0908]',
    borderClass: 'border-[#3f311c]',
    quoteColor: 'text-[#fef3c7]',
    subColor: 'text-[#d4d4d8]',
    tagBg: 'bg-[#d99b26]/20 border-[#d99b26]/40',
    tagText: 'text-[#f59e0b]',
    accentColor: 'text-[#f59e0b]'
  },
  {
    id: 'ink',
    name: '水墨书香',
    bgClass: 'bg-gradient-to-br from-[#fbf9f5] via-[#f4efe6] to-[#eae2d5]',
    borderClass: 'border-[#d4c3b3]',
    quoteColor: 'text-[#27272a]',
    subColor: 'text-[#52525b]',
    tagBg: 'bg-[#991b1b]/10 border-[#991b1b]/30',
    tagText: 'text-[#991b1b]',
    accentColor: 'text-[#b91c1c]'
  },
  {
    id: 'bamboo',
    name: '竹青静心',
    bgClass: 'bg-gradient-to-br from-[#12231b] via-[#0c1812] to-[#060c09]',
    borderClass: 'border-[#1b4332]',
    quoteColor: 'text-[#ecfdf5]',
    subColor: 'text-[#a7f3d0]',
    tagBg: 'bg-[#059669]/20 border-[#059669]/40',
    tagText: 'text-[#34d399]',
    accentColor: 'text-[#34d399]'
  }
];

export const QuoteShareModal: React.FC<QuoteShareModalProps> = ({ quote, onClose }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [selectedTheme, setSelectedTheme] = useState<CardTheme>('crimson');
  const [copied, setCopied] = useState(false);
  const [generating, setGenerating] = useState(false);

  const theme = THEMES.find(t => t.id === selectedTheme) || THEMES[0];

  const handleDownload = async () => {
    if (!cardRef.current) return;
    try {
      setGenerating(true);
      let dataUrl = '';
      try {
        dataUrl = await toPng(cardRef.current, {
          cacheBust: false,
          pixelRatio: 2,
          fontEmbedCSS: '',
          skipFonts: true,
        });
      } catch (firstErr) {
        console.warn('First PNG attempt failed, trying fallback mode', firstErr);
        dataUrl = await toPng(cardRef.current, {
          cacheBust: false,
          pixelRatio: 1,
          fontEmbedCSS: '',
          skipFonts: true,
          includeQueryParams: false,
        });
      }
      if (dataUrl) {
        const link = document.createElement('a');
        link.download = `7Habits-Quote-${quote.id}.png`;
        link.href = dataUrl;
        link.click();
      }
    } catch (err) {
      console.error('Failed to generate image', err);
      alert('卡片生成失败，为您自动复制金句文本');
      handleCopyText();
    } finally {
      setGenerating(false);
    }
  };

  const handleCopyText = () => {
    const textToCopy = `《高效能人士的七个习惯》每日金句：\n\n“${quote.quote}”\n\n—— ${quote.habit} (${quote.category})\n💡 ${quote.explanation}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="bg-[#181214] border border-[#3d2027] rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative my-8">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#30181e] pb-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-[#b91c1c]/20 border border-[#b91c1c]/40 text-[#f87171]">
              <Share2 className="w-5 h-5 text-[#e5ac38]" />
            </div>
            <div>
              <h2 className="text-lg font-serif font-bold text-white">生成金句卡片</h2>
              <p className="text-xs text-[#c7a49a]">选择主题样式并导出为高清图片发送朋友圈或存作壁纸</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#c7a49a] hover:text-white hover:bg-[#28151a] transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Theme Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-[#c7a49a] flex items-center space-x-1.5">
            <Palette className="w-3.5 h-3.5 text-[#e5ac38]" />
            <span>卡片风格主题：</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedTheme(t.id)}
                className={`py-2 px-3 rounded-xl border text-xs font-medium flex items-center justify-between transition-all cursor-pointer ${
                  selectedTheme === t.id
                    ? 'bg-[#b91c1c]/30 border-[#b91c1c] text-white shadow-sm'
                    : 'bg-[#221317] border-[#381e23] text-[#c7a49a] hover:text-white'
                }`}
              >
                <span>{t.name}</span>
                {selectedTheme === t.id && <Check className="w-3.5 h-3.5 text-[#e5ac38]" />}
              </button>
            ))}
          </div>
        </div>

        {/* Card Preview Container */}
        <div className="flex justify-center my-2">
          <div
            ref={cardRef}
            className={`w-full max-w-md p-7 rounded-3xl border ${theme.bgClass} ${theme.borderClass} shadow-2xl relative overflow-hidden flex flex-col justify-between space-y-6`}
            style={{ minHeight: '460px' }}
          >
            {/* Background Aesthetic Watermark Ornaments */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-black/10 rounded-full blur-xl pointer-events-none"></div>

            {/* Top Bar: Habit Tag */}
            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center space-x-2">
                <span className={`text-[11px] font-bold px-3 py-1 rounded-full border ${theme.tagBg} ${theme.tagText} shadow-sm`}>
                  {quote.habit}
                </span>
                <span className={`text-[10px] font-mono opacity-80 ${theme.subColor}`}>
                  {quote.category}
                </span>
              </div>
              <Sparkles className={`w-4 h-4 ${theme.accentColor}`} />
            </div>

            {/* Main Quote Content */}
            <div className="space-y-4 my-auto relative z-10">
              {/* Quote Mark Icon */}
              <div className={`text-4xl font-serif font-bold leading-none ${theme.accentColor} opacity-70`}>
                “
              </div>

              <h3 className={`text-lg sm:text-xl font-serif font-bold leading-relaxed tracking-wide ${theme.quoteColor}`}>
                {quote.quote}
              </h3>

              {quote.englishQuote && (
                <p className={`text-xs font-serif italic opacity-75 leading-relaxed ${theme.subColor}`}>
                  {quote.englishQuote}
                </p>
              )}

              {/* Explanation Quote Insight Box */}
              <div className={`p-3.5 rounded-2xl bg-black/15 border border-current/10 text-xs leading-relaxed ${theme.subColor}`}>
                <span className={`font-bold block mb-0.5 ${theme.accentColor}`}>💡 践行感悟：</span>
                {quote.explanation}
              </div>
            </div>

            {/* Card Footer: Brand Watermark */}
            <div className={`pt-4 border-t border-current/15 flex items-center justify-between relative z-10 text-[11px]`}>
              <div className="flex items-center space-x-2">
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-serif font-bold text-xs bg-current/10 ${theme.accentColor}`}>
                  7
                </div>
                <div>
                  <p className={`font-serif font-bold ${theme.quoteColor}`}>《高效能人士的七个习惯》</p>
                  <p className={`text-[9px] opacity-70 font-mono ${theme.subColor}`}>30周年践行指南 · 每日金句</p>
                </div>
              </div>

              <div className={`text-right text-[10px] opacity-75 ${theme.subColor}`}>
                <span>史蒂芬·柯维 著</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
          <button
            onClick={handleCopyText}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#28151a] hover:bg-[#331b21] text-[#c7a49a] hover:text-white border border-[#381e23] font-medium text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer"
          >
            {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-[#e5ac38]" />}
            <span>{copied ? '金句文本已复制' : '复制文本'}</span>
          </button>

          <button
            onClick={handleDownload}
            disabled={generating}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#b91c1c] via-[#a31818] to-[#801313] hover:brightness-110 text-white font-bold text-xs shadow-lg shadow-[#b91c1c]/30 border border-[#dc2626] flex items-center justify-center space-x-2 transition-all cursor-pointer disabled:opacity-50"
          >
            <Download className="w-4 h-4 text-[#e5ac38]" />
            <span>{generating ? '卡片生成中...' : '下载高清图片 (PNG)'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
