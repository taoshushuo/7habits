import React, { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import { X, Download, Sparkles, Copy, Check, ShieldCheck, Image as ImageIcon, Compass } from 'lucide-react';

interface MissionExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  values: string;
  roles: string;
  goals: string;
  missionText: string;
}

type CardStyle = 'classic_gold' | 'crimson_luxury' | 'slate_minimal';
type AspectRatio = 'wallpaper' | 'desktop' | 'square';

export const MissionExportModal: React.FC<MissionExportModalProps> = ({
  isOpen,
  onClose,
  values,
  roles,
  goals,
  missionText
}) => {
  const [cardStyle, setCardStyle] = useState<CardStyle>('classic_gold');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('wallpaper');
  const [isExporting, setIsExporting] = useState(false);
  const [copiedText, setCopiedText] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handleExportPNG = async () => {
    if (!cardRef.current) return;
    try {
      setIsExporting(true);
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#0d0d0f'
      });
      const link = document.createElement('a');
      link.download = `Personal_Mission_Statement_${cardStyle}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Export PNG failed:', err);
      // Fallback
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyMission = () => {
    navigator.clipboard.writeText(missionText);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  // Dimensions based on aspect ratio
  const getContainerDimensions = () => {
    switch (aspectRatio) {
      case 'wallpaper':
        return 'w-[320px] sm:w-[360px] min-h-[580px] sm:min-h-[640px]'; // 9:16 approx
      case 'desktop':
        return 'w-[520px] sm:w-[600px] min-h-[340px] sm:min-h-[380px]'; // 16:9 approx
      case 'square':
      default:
        return 'w-[360px] sm:w-[420px] min-h-[420px] sm:min-h-[480px]'; // 1:1
    }
  };

  // Style variations
  const getStyleClasses = () => {
    switch (cardStyle) {
      case 'crimson_luxury':
        return 'bg-gradient-to-b from-[#3d0d12] via-[#24080a] to-[#120405] text-[#fce8e6] border-2 border-[#d99b26]/60 shadow-2xl shadow-[#3d0d12]/50';
      case 'slate_minimal':
        return 'bg-gradient-to-br from-[#1c1d22] via-[#141518] to-[#0c0d0f] text-gray-200 border border-gray-700 shadow-2xl';
      case 'classic_gold':
      default:
        return 'bg-gradient-to-b from-[#18181c] via-[#121215] to-[#0a0a0c] text-[#f0e6d2] border-2 border-[#c9a86a]/70 shadow-2xl shadow-[#c9a86a]/10';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="bg-[#141417] border border-[#2a2a32] rounded-3xl max-w-4xl w-full p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-white rounded-full bg-[#1e1e24] border border-[#2e2e38] transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#c9a86a]/10 border border-[#c9a86a]/30 text-[#c9a86a] text-xs font-semibold">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Habit 2: 以终为始 · 个人宪章卡片导出</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">
            一键导出高颜值个人使命宣言卡片
          </h2>
          <p className="text-xs text-gray-400">
            精美排版，支持定制风格与尺寸。导出为高分辨率图片设为桌面或手机壁纸，随时提醒初衷与人生宪条。
          </p>
        </div>

        {/* Controls Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#1a1a20] p-4 rounded-2xl border border-[#282830]">
          {/* Card Style Selector */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-2">视觉视觉排版主题：</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setCardStyle('classic_gold')}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  cardStyle === 'classic_gold'
                    ? 'bg-[#c9a86a] text-black font-bold shadow-md'
                    : 'bg-[#222228] text-gray-400 border border-[#30303a]'
                }`}
              >
                经典黑金
              </button>
              <button
                onClick={() => setCardStyle('crimson_luxury')}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  cardStyle === 'crimson_luxury'
                    ? 'bg-[#b91c1c] text-white font-bold shadow-md'
                    : 'bg-[#222228] text-gray-400 border border-[#30303a]'
                }`}
              >
                深红典藏
              </button>
              <button
                onClick={() => setCardStyle('slate_minimal')}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  cardStyle === 'slate_minimal'
                    ? 'bg-slate-200 text-black font-bold shadow-md'
                    : 'bg-[#222228] text-gray-400 border border-[#30303a]'
                }`}
              >
                极简岩黑
              </button>
            </div>
          </div>

          {/* Aspect Ratio Selector */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-2">图片比例与应用场景：</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setAspectRatio('wallpaper')}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  aspectRatio === 'wallpaper'
                    ? 'bg-[#c9a86a] text-black font-bold shadow-md'
                    : 'bg-[#222228] text-gray-400 border border-[#30303a]'
                }`}
              >
                手机壁纸 (9:16)
              </button>
              <button
                onClick={() => setAspectRatio('desktop')}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  aspectRatio === 'desktop'
                    ? 'bg-[#c9a86a] text-black font-bold shadow-md'
                    : 'bg-[#222228] text-gray-400 border border-[#30303a]'
                }`}
              >
                桌面壁纸 (16:9)
              </button>
              <button
                onClick={() => setAspectRatio('square')}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  aspectRatio === 'square'
                    ? 'bg-[#c9a86a] text-black font-bold shadow-md'
                    : 'bg-[#222228] text-gray-400 border border-[#30303a]'
                }`}
              >
                方形卡片 (1:1)
              </button>
            </div>
          </div>
        </div>

        {/* Card Preview Container */}
        <div className="flex justify-center p-4 bg-[#0a0a0c] rounded-2xl border border-[#22222a] overflow-x-auto">
          <div
            ref={cardRef}
            className={`p-6 sm:p-8 rounded-2xl flex flex-col justify-between relative transition-all duration-300 ${getContainerDimensions()} ${getStyleClasses()}`}
          >
            {/* Top Ornamental Seal Header */}
            <div className="border-b border-current/20 pb-4 mb-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Compass className="w-5 h-5 text-[#c9a86a]" />
                <span className="font-serif font-bold text-sm tracking-widest uppercase">
                  Personal Mission Statement
                </span>
              </div>
              <span className="text-[10px] font-mono opacity-60 border border-current/30 px-2 py-0.5 rounded-full">
                Habit 2 · 终生宪法
              </span>
            </div>

            {/* Main Content */}
            <div className="space-y-4 my-auto">
              <h3 className="font-serif text-lg sm:text-xl font-bold tracking-wide text-center text-[#c9a86a]">
                【 个人使命宣言与宪章 】
              </h3>

              {values && (
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-wider opacity-70 text-[#c9a86a]">
                    Core Values & Principles
                  </span>
                  <p className="text-xs sm:text-sm font-serif leading-relaxed italic bg-black/20 p-3 rounded-xl border border-current/10">
                    “{values}”
                  </p>
                </div>
              )}

              {roles && (
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-wider opacity-70 text-[#c9a86a]">
                    Life Roles & Commitments
                  </span>
                  <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap bg-black/20 p-3 rounded-xl border border-current/10">
                    {roles}
                  </p>
                </div>
              )}

              {goals && (
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-wider opacity-70 text-[#c9a86a]">
                    Ultimate Vision & Contribution
                  </span>
                  <p className="text-xs sm:text-sm leading-relaxed bg-black/20 p-3 rounded-xl border border-current/10">
                    {goals}
                  </p>
                </div>
              )}

              {/* Pledge */}
              <div className="pt-2 text-center border-t border-current/10">
                <p className="text-[11px] italic opacity-80 leading-relaxed font-serif">
                  “在生活的动荡与抉择中，我将坚守上述核心准则。以由内而外的品德为基石，聚焦影响圈，要事第一，不断更新。”
                </p>
              </div>
            </div>

            {/* Bottom Signature / Footer */}
            <div className="mt-6 pt-4 border-t border-current/20 flex items-center justify-between text-[10px] opacity-70 font-mono">
              <div className="flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#c9a86a]" />
                <span>由内而外 · 操之在我</span>
              </div>
              <span>{new Date().toLocaleDateString('zh-CN')} 立宪签署</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <button
            onClick={handleCopyMission}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#1e1e24] border border-[#2e2e38] text-xs text-gray-300 hover:text-white flex items-center justify-center space-x-2 transition-all"
          >
            {copiedText ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copiedText ? '已复制文本版宣言' : '复制文本形式'}</span>
          </button>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#222228] text-gray-400 hover:text-white text-xs font-medium"
            >
              关闭
            </button>
            <button
              onClick={handleExportPNG}
              disabled={isExporting}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#c9a86a] to-[#a88648] text-black font-bold text-xs hover:brightness-110 shadow-lg shadow-[#c9a86a]/20 flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {isExporting ? (
                <Sparkles className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>{isExporting ? '正在生成图片...' : '一键下载高清图卡 (PNG)'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
