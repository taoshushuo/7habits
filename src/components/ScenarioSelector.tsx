import React, { useState } from 'react';
import { PRESET_SCENARIOS, ScenarioItem, HabitGuidance } from '../data/scenariosData';
import { 
  Compass, 
  Sparkles, 
  CheckCircle2, 
  Send, 
  Bot, 
  ChevronRight, 
  RotateCcw, 
  ShieldAlert, 
  Target, 
  Clock, 
  Users, 
  Ear, 
  Layers, 
  RefreshCw,
  Lightbulb,
  ArrowUpRight
} from 'lucide-react';

interface ScenarioSelectorProps {
  onOpenCoachWithScenario?: (scenarioText: string) => void;
  onToolUsed?: (toolId: string) => void;
}

export const ScenarioSelector: React.FC<ScenarioSelectorProps> = ({ 
  onOpenCoachWithScenario,
  onToolUsed
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedScenario, setSelectedScenario] = useState<ScenarioItem | null>(PRESET_SCENARIOS[0]);
  
  // Custom Scenario Input State
  const [customInput, setCustomInput] = useState<string>('');
  const [isGeneratingCustom, setIsGeneratingCustom] = useState<boolean>(false);
  const [customGuidance, setCustomGuidance] = useState<{ title: string; advice: HabitGuidance; steps: string[] } | null>(null);

  // Completed Action Steps State
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  const filteredScenarios = PRESET_SCENARIOS.filter(s => {
    if (selectedCategory === 'all') return true;
    return s.category === selectedCategory;
  });

  const handleSelectPreset = (item: ScenarioItem) => {
    setSelectedScenario(item);
    setCustomGuidance(null);
    setCompletedSteps({});
    if (onToolUsed) onToolUsed('scenarioSelectorUsed');
  };

  const handleGenerateCustom = async () => {
    if (!customInput.trim()) return;
    setIsGeneratingCustom(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            {
              role: 'user',
              text: `【习惯情境诊断请求】：我面临如下实际困境：“${customInput}”。请结合《高效能人士的七个习惯》原理，按习惯一（积极主动）、习惯二（以终为始）、习惯三（要事第一）、习惯四（双赢思维）、习惯五（知彼解己）、习惯六（统合综效）、习惯七（不断更新）七个维度分别给出简明精准的破解指导，并给出3条24小时内可执行的具体行动清单。格式请保持条理清晰。`
            }
          ]
        })
      });

      const data = await res.json();
      const aiReply = data.reply || '';

      // Parse AI reply into structured cards if possible, or fallback
      setSelectedScenario(null);
      setCustomGuidance({
        title: customInput,
        advice: {
          h1: extractSection(aiReply, '习惯一') || '【积极主动】：聚焦影响圈，按下刺激与回应之间的暂停键，选择主动正面回应。',
          h2: extractSection(aiReply, '习惯二') || '【以终为始】：以长远目标与终极使命为导向，不因短期情绪偏离轨道。',
          h3: extractSection(aiReply, '习惯三') || '【要事第一】：锁定关键Q2行动，防止被紧急喧嚣牵着走。',
          h4: extractSection(aiReply, '习惯四') || '【双赢思维】：秉持富足心态，寻找能照顾双方核心利益的方案。',
          h5: extractSection(aiReply, '习惯五') || '【知彼解己】：先倾听听懂对方的担忧与诉求，再清晰表达自己。',
          h6: extractSection(aiReply, '习惯六') || '【统合综效】：尊重并融汇差异，创造1+1>2的第3条道路。',
          h7: extractSection(aiReply, '习惯七') || '【不断更新】：重视产能（PC）维护，在身体、精神、智力与社会情感四个维度做自我修复与升级。'
        },
        steps: [
          '首先按暂停键，梳理当前困境中属于影响圈的事项',
          '主动进行一次同理倾听，确认对方或局势背后的核心诉求',
          '制定并执行第1个Q2关键行动步骤'
        ]
      });

      if (onToolUsed) onToolUsed('scenarioSelectorUsed');
    } catch (e) {
      // Fallback offline generator
      setSelectedScenario(null);
      setCustomGuidance({
        title: customInput,
        advice: {
          h1: '【积极主动】：在面对“' + customInput + '”时，首先问自己：“在这个局势中，什么是完全由我掌握的影响圈？”停止责怪环境，主动采取第1步行动。',
          h2: '【以终为始】：想象此问题得到完美解决后的终极场景。以你希望建立的高质量关系与长远交付成果为指南针。',
          h3: '【要事第一】：将解决此困境的核心攻坚动作设为本周Q2最高优先级，推掉不必要的低价值干扰。',
          h4: '【双赢思维】：换位思考：对方或相关利益方的核心诉求是什么？建立满足双方利益的合作契约。',
          h5: '【知彼解己】：在下一次沟通中，前80%的时间只做同理倾听，改述对方感受，让对方感到被理解。',
          h6: '【统合综效】：结合双方优势，打破非黑即白的死局，探索全新的第3条解决途径。',
          h7: '【不断更新】：保持情绪定力，事后及时复盘总结，在实践中磨砺习惯品格。'
        },
        steps: [
          '按暂停键，写下影响圈内你可以控制的3个具体行动',
          '与相关方进行一次基于同理倾听的诚恳对齐',
          '锁定1件Q2重要不紧急攻坚任务并立即执行'
        ]
      });
      if (onToolUsed) onToolUsed('scenarioSelectorUsed');
    } finally {
      setIsGeneratingCustom(false);
    }
  };

  const toggleStep = (stepIdx: number) => {
    setCompletedSteps(prev => ({
      ...prev,
      [stepIdx]: !prev[stepIdx]
    }));
  };

  const currentAdvice: HabitGuidance | null = selectedScenario ? selectedScenario.habitsAdvice : (customGuidance ? customGuidance.advice : null);
  const currentTitle: string = selectedScenario ? selectedScenario.title : (customGuidance ? customGuidance.title : '');
  const currentDesc: string = selectedScenario ? selectedScenario.description : '根据你提交的自定义困境，柯维AI导师已为你生成专属习惯对策：';
  const currentSteps: string[] = selectedScenario ? selectedScenario.actionSteps : (customGuidance ? customGuidance.steps : []);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#18181c] via-[#1f1d24] to-[#18181c] border border-[#2a2a30] rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#c9a86a]/20 border border-[#c9a86a]/40 text-[#c9a86a] flex items-center justify-center shrink-0">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-serif font-bold text-white flex items-center gap-2">
              习惯情境选择器 (Habit Dilemma Advisor)
            </h2>
            <p className="text-xs text-gray-400">选择或输入你面临的实际职场与生活困境，七个习惯维度即时破解指南。</p>
          </div>
        </div>

        {onOpenCoachWithScenario && (
          <button
            onClick={() => onOpenCoachWithScenario(`针对“${currentTitle}”这个困境，我想做更深入的咨询…`)}
            className="px-4 py-2 rounded-xl bg-[#c9a86a]/10 border border-[#c9a86a]/40 text-[#c9a86a] hover:bg-[#c9a86a]/20 text-xs font-semibold flex items-center space-x-1.5 shrink-0 transition-all"
          >
            <Bot className="w-4 h-4" />
            <span>与AI导师深入对话此困境</span>
          </button>
        )}
      </div>

      {/* Preset Selector Tabs & Search Box */}
      <div className="bg-[#141417] border border-[#26262a] rounded-2xl p-5 space-y-4">
        {/* Category filters */}
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'all', label: '全部常见困境' },
            { key: 'work', label: '💼 职场与团队协作' },
            { key: 'personal', label: '🌱 个人效能与精力' },
            { key: 'relationship', label: '🤝 人际沟通与关系' },
            { key: 'leadership', label: '👑 领导力与管理' }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setSelectedCategory(tab.key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                selectedCategory === tab.key
                  ? 'bg-[#c9a86a] text-black font-bold shadow-sm'
                  : 'bg-[#1c1c20] text-gray-400 hover:text-white border border-[#2a2a30]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Preset scenario grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredScenarios.map((item) => {
            const isSelected = selectedScenario?.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => handleSelectPreset(item)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#1e1c18] border-[#c9a86a] text-white shadow-md shadow-[#c9a86a]/10'
                    : 'bg-[#1c1c20] border-[#26262c] text-gray-300 hover:border-[#3a3a42] hover:bg-[#222228]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#c9a86a]/15 text-[#c9a86a] border border-[#c9a86a]/30">
                      {item.tag}
                    </span>
                    <span className="text-[10px] text-gray-500">{item.categoryLabel}</span>
                  </div>
                  <h3 className="text-xs font-serif font-bold line-clamp-2 leading-snug mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-gray-400 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-[#2a2a32] flex items-center justify-between text-[10px] text-[#c9a86a] font-medium">
                  <span>查看七习惯应对阵法</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Input Box */}
        <div className="pt-4 border-t border-[#222228]">
          <label className="block text-xs font-semibold text-gray-300 mb-1.5 flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#c9a86a]" />
            <span>或者输入你面临的特定具体困境（AI 即时定制破解方案）：</span>
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGenerateCustom()}
              placeholder="例：项目上线临近，产品经理临时大幅改需求，团队内部怨声载道..."
              className="flex-1 bg-[#1c1c20] border border-[#2a2a30] rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a86a]"
            />
            <button
              onClick={handleGenerateCustom}
              disabled={isGeneratingCustom || !customInput.trim()}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#c9a86a] to-[#a88648] text-black font-bold text-xs hover:brightness-110 disabled:opacity-40 shrink-0 flex items-center space-x-1"
            >
              {isGeneratingCustom ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>诊断中...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>AI 习惯诊断</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 7-Habits Matrix Display */}
      {currentAdvice && (
        <div className="bg-[#141417] border border-[#2a2a30] rounded-2xl p-6 space-y-6">
          {/* Header */}
          <div className="border-b border-[#26262a] pb-4">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#c9a86a]/10 border border-[#c9a86a]/30 text-[#c9a86a] text-xs font-semibold mb-2">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>情境应对策略矩阵</span>
            </div>
            <h2 className="text-xl font-serif font-bold text-white mb-1">
              {currentTitle}
            </h2>
            <p className="text-xs text-gray-400 leading-relaxed">
              {currentDesc}
            </p>
          </div>

          {/* 7 Habits Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Habit 1 */}
            <div className="p-4 rounded-xl bg-[#1c1c20] border border-[#2a2a32] hover:border-[#c9a86a]/40 transition-all">
              <div className="flex items-center space-x-2 text-[#c9a86a] font-serif font-bold text-xs mb-2">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>习惯一：积极主动 (Be Proactive)</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                {currentAdvice.h1}
              </p>
            </div>

            {/* Habit 2 */}
            <div className="p-4 rounded-xl bg-[#1c1c20] border border-[#2a2a32] hover:border-[#c9a86a]/40 transition-all">
              <div className="flex items-center space-x-2 text-[#c9a86a] font-serif font-bold text-xs mb-2">
                <Target className="w-4 h-4 shrink-0" />
                <span>习惯二：以终为始 (Begin with the End in Mind)</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                {currentAdvice.h2}
              </p>
            </div>

            {/* Habit 3 */}
            <div className="p-4 rounded-xl bg-[#1c1c20] border border-[#2a2a32] hover:border-[#c9a86a]/40 transition-all">
              <div className="flex items-center space-x-2 text-[#c9a86a] font-serif font-bold text-xs mb-2">
                <Clock className="w-4 h-4 shrink-0" />
                <span>习惯三：要事第一 (Put First Things First)</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                {currentAdvice.h3}
              </p>
            </div>

            {/* Habit 4 */}
            <div className="p-4 rounded-xl bg-[#1c1c20] border border-[#2a2a32] hover:border-[#c9a86a]/40 transition-all">
              <div className="flex items-center space-x-2 text-[#c9a86a] font-serif font-bold text-xs mb-2">
                <Users className="w-4 h-4 shrink-0" />
                <span>习惯四：双赢思维 (Think Win-Win)</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                {currentAdvice.h4}
              </p>
            </div>

            {/* Habit 5 */}
            <div className="p-4 rounded-xl bg-[#1c1c20] border border-[#2a2a32] hover:border-[#c9a86a]/40 transition-all">
              <div className="flex items-center space-x-2 text-[#c9a86a] font-serif font-bold text-xs mb-2">
                <Ear className="w-4 h-4 shrink-0" />
                <span>习惯五：知彼解己 (Seek First to Understand)</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                {currentAdvice.h5}
              </p>
            </div>

            {/* Habit 6 */}
            <div className="p-4 rounded-xl bg-[#1c1c20] border border-[#2a2a32] hover:border-[#c9a86a]/40 transition-all">
              <div className="flex items-center space-x-2 text-[#c9a86a] font-serif font-bold text-xs mb-2">
                <Layers className="w-4 h-4 shrink-0" />
                <span>习惯六：统合综效 (Synergize)</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                {currentAdvice.h6}
              </p>
            </div>
          </div>

          {/* Habit 7 Banner */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-[#1c1c22] via-[#22222a] to-[#1c1c22] border border-[#c9a86a]/30">
            <div className="flex items-center space-x-2 text-[#c9a86a] font-serif font-bold text-xs mb-1.5">
              <RefreshCw className="w-4 h-4 shrink-0" />
              <span>习惯七：不断更新 (Sharpen the Saw) - 心态与能量复原</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              {currentAdvice.h7}
            </p>
          </div>

          {/* 24-Hour Immediate Action Checkbox List */}
          {currentSteps && currentSteps.length > 0 && (
            <div className="pt-4 border-t border-[#26262a] space-y-3">
              <h3 className="text-xs font-serif font-bold text-[#c9a86a] flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>24小时落地行动指引（点击勾选即时实践）：</span>
              </h3>
              <div className="space-y-2">
                {currentSteps.map((step, idx) => {
                  const isChecked = !!completedSteps[idx];
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleStep(idx)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start space-x-3 ${
                        isChecked
                          ? 'bg-[#18281f] border-emerald-500/50 text-emerald-200'
                          : 'bg-[#1c1c20] border-[#2a2a30] text-gray-200 hover:border-gray-600'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 border transition-all ${
                        isChecked ? 'bg-emerald-500 border-emerald-500 text-black' : 'border-gray-500'
                      }`}>
                        {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                      <span className={`text-xs leading-relaxed ${isChecked ? 'line-through text-emerald-300/80' : ''}`}>
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

function extractSection(text: string, keyword: string): string | null {
  if (!text) return null;
  const lines = text.split('\n');
  const matched = lines.find(l => l.includes(keyword));
  return matched ? matched.trim() : null;
}
