import React, { useState } from 'react';
import { COVEY_ASSESSMENT_QUIZ, QuizQuestion } from '../data/quizData';
import { BookOpen, CheckCircle2, XCircle, RotateCcw, Award, ArrowRight } from 'lucide-react';

interface AssessmentQuizProps {
  onQuizCompleted: (score: number) => void;
}

export const AssessmentQuiz: React.FC<AssessmentQuizProps> = ({ onQuizCompleted }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentQ = COVEY_ASSESSMENT_QUIZ[currentIdx];

  const handleSelectOption = (key: string) => {
    if (isSubmitted) return;
    setSelectedAnswers(prev => ({ ...prev, [currentQ.id]: key }));
  };

  const calculateScore = () => {
    let correctCount = 0;
    COVEY_ASSESSMENT_QUIZ.forEach(q => {
      const selected = selectedAnswers[q.id];
      const correctOpt = q.options.find(o => o.isCorrect);
      if (selected && correctOpt && selected === correctOpt.key) {
        correctCount++;
      }
    });
    return Math.round((correctCount / COVEY_ASSESSMENT_QUIZ.length) * 100);
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    const score = calculateScore();
    onQuizCompleted(score);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
    setCurrentIdx(0);
  };

  const score = isSubmitted ? calculateScore() : 0;

  return (
    <div className="bg-[#141417] border border-[#26262a] rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between border-b border-[#26262a] pb-4">
        <div className="flex items-center space-x-2 text-[#c9a86a]">
          <BookOpen className="w-5 h-5" />
          <h2 className="font-serif font-bold text-white text-lg">7 习惯原理综合诊断评估</h2>
        </div>
        <span className="text-xs font-mono text-gray-400">
          题目 {currentIdx + 1} / {COVEY_ASSESSMENT_QUIZ.length}
        </span>
      </div>

      {!isSubmitted ? (
        <div className="space-y-6">
          {/* Question Title */}
          <div>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#c9a86a]/15 text-[#c9a86a] font-semibold mb-2 inline-block">
              {currentQ.habitName}
            </span>
            <h3 className="font-serif font-bold text-white text-lg leading-snug">
              {currentQ.question}
            </h3>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {currentQ.options.map((opt) => {
              const isSelected = selectedAnswers[currentQ.id] === opt.key;
              return (
                <button
                  key={opt.key}
                  onClick={() => handleSelectOption(opt.key)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-start space-x-3 ${
                    isSelected
                      ? 'bg-[#c9a86a]/15 border-[#c9a86a] text-white shadow-md'
                      : 'bg-[#1a1a1e] border-[#26262c] text-gray-300 hover:bg-[#202026]'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-[#c9a86a] text-black' : 'bg-[#26262c] text-gray-400'
                  }`}>
                    {opt.key}
                  </span>
                  <span className="text-sm pt-0.5 leading-relaxed">{opt.text}</span>
                </button>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-[#222226]">
            <button
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
              className="px-4 py-2 rounded-lg bg-[#222226] text-xs font-medium text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#28282e]"
            >
              上一题
            </button>

            {currentIdx < COVEY_ASSESSMENT_QUIZ.length - 1 ? (
              <button
                onClick={() => setCurrentIdx(prev => prev + 1)}
                className="px-5 py-2 rounded-lg bg-[#c9a86a] text-black font-bold text-xs hover:brightness-110 flex items-center space-x-1"
              >
                <span>下一题</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={Object.keys(selectedAnswers).length < COVEY_ASSESSMENT_QUIZ.length}
                className="px-6 py-2 rounded-lg bg-gradient-to-r from-[#c9a86a] to-[#a88648] text-black font-bold text-xs disabled:opacity-40 hover:brightness-110 shadow-md shadow-[#c9a86a]/20"
              >
                提交评估并查看成绩
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Quiz Result Display */
        <div className="text-center space-y-6 py-4">
          <div className="inline-flex p-4 rounded-full bg-[#c9a86a]/10 border border-[#c9a86a]/30 text-[#c9a86a]">
            <Award className="w-12 h-12" />
          </div>

          <div>
            <p className="text-xs text-gray-400 mb-1">你的测试得分</p>
            <p className="text-5xl font-serif font-bold text-[#c9a86a] font-mono">{score} <span className="text-lg text-gray-400">分</span></p>
          </div>

          <p className="text-sm text-gray-300 max-w-md mx-auto">
            {score >= 80 ? (
              <span className="text-emerald-400 font-semibold">
                🎉 恭喜！你对《七个习惯》核心原理理解透彻，已成功解锁「七习惯原理集大成者」勋章！
              </span>
            ) : (
              <span>
                距离 80 分解锁勋章还差一点点。建议重新复习核心模型与知识卡片后再次尝试！
              </span>
            )}
          </p>

          <button
            onClick={handleReset}
            className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-[#222226] text-gray-200 font-semibold text-xs hover:bg-[#2a2a30]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>重新评估答题</span>
          </button>
        </div>
      )}
    </div>
  );
};
