'use client';

import React, { useState } from 'react';
import { CheckCircle2, XCircle, Zap, RotateCcw, Award, Lightbulb, Sparkles, Heart } from 'lucide-react';
import { QUIZ_QUESTIONS, QuizQuestion } from '@/data/questions';
import { Mascot } from '@/components/Mascot';
import { sound } from '@/utils/sound';
import { triggerCelebration } from '@/utils/confetti';

interface QuizRunnerProps {
  soundEnabled: boolean;
  onAddXP: (amount: number) => void;
  hearts: number;
  onUseHeart: () => void;
  onRefillHearts: () => void;
  friendName: string;
}

export const QuizRunner: React.FC<QuizRunnerProps> = ({
  soundEnabled,
  onAddXP,
  hearts,
  onUseHeart,
  onRefillHearts,
  friendName,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isChecked, setIsChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const filteredQuestions = filterCategory === 'all'
    ? QUIZ_QUESTIONS
    : QUIZ_QUESTIONS.filter(q => q.category === filterCategory);

  const currentQuestion: QuizQuestion = filteredQuestions[currentIndex] || filteredQuestions[0];
  const progressPercent = ((currentIndex) / (filteredQuestions.length || 1)) * 100;

  const handleSelect = (idx: number) => {
    if (isChecked) return;
    setSelectedOption(idx);
    if (soundEnabled) sound.playClick();
  };

  const handleCheck = () => {
    if (selectedOption === null || isChecked) return;

    setIsChecked(true);
    const isCorrect = selectedOption === currentQuestion.correctIndex;

    if (isCorrect) {
      setScore((prev) => prev + 1);
      onAddXP(15);
      if (soundEnabled) sound.playCorrect();
    } else {
      onUseHeart();
      if (soundEnabled) sound.playWrong();
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < filteredQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsChecked(false);
      if (soundEnabled) sound.playClick();
    } else {
      setIsCompleted(true);
      if (soundEnabled) sound.playFanfare();
      triggerCelebration();
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsChecked(false);
    setScore(0);
    setIsCompleted(false);
    if (soundEnabled) sound.playClick();
  };

  if (isCompleted) {
    const accuracy = Math.round((score / filteredQuestions.length) * 100);
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-3xl border-4 border-emerald-400 p-8 text-center space-y-6 shadow-xl animate-fade-in">
        <div className="flex justify-center">
          <Mascot mood="celebrate" size="lg" />
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-black text-gray-800">
            Chúc Mừng {friendName}! 🎉
          </h2>
          <p className="text-gray-600 font-medium">
            Bạn đã hoàn thành xuất sắc vòng ôn luyện trắc nghiệm Dịch tễ & Y học Dự phòng!
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-emerald-50 border-2 border-emerald-200 p-4 rounded-2xl">
            <div className="text-xs font-black uppercase text-emerald-700">Điểm số</div>
            <div className="text-3xl font-black text-emerald-600 mt-1">{score} / {filteredQuestions.length}</div>
          </div>

          <div className="bg-sky-50 border-2 border-sky-200 p-4 rounded-2xl">
            <div className="text-xs font-black uppercase text-sky-700">Độ chính xác</div>
            <div className="text-3xl font-black text-sky-600 mt-1">{accuracy}%</div>
          </div>

          <div className="bg-amber-50 border-2 border-amber-200 p-4 rounded-2xl">
            <div className="text-xs font-black uppercase text-amber-700">XP Nhận được</div>
            <div className="text-3xl font-black text-amber-600 mt-1">+{score * 15} XP</div>
          </div>
        </div>

        <div className="bg-emerald-100/70 p-4 rounded-2xl text-emerald-900 font-medium text-sm flex items-center gap-2 text-left">
          <Award className="w-6 h-6 text-emerald-600 shrink-0" />
          <span>
            <strong>Danh hiệu mở khóa:</strong> &ldquo;Bậc Thầy Nghiên Cứu Dịch Tễ Trẻ&rdquo; 🩺🌟 — Hãy tiếp tục duy trì phong độ cho kỳ thi sắp tới nhé!
          </span>
        </div>

        <button
          onClick={handleRestart}
          className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-lg rounded-2xl border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" /> Luyện Lại Lần Nữa
        </button>
      </div>
    );
  }

  const isCorrect = selectedOption === currentQuestion?.correctIndex;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Category selector */}
      <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1 text-xs font-bold">
        {[
          { id: 'all', label: '🌟 Tất cả câu hỏi' },
          { id: 'epidemiology', label: '📊 Dịch tễ học cơ bản' },
          { id: 'study_design', label: '🔬 Thiết kế nghiên cứu' },
          { id: 'biostat', label: '📈 Thống kê & Chẩn đoán' },
          { id: 'public_health', label: '🛡️ Sức khỏe cộng đồng' },
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setFilterCategory(cat.id);
              setCurrentIndex(0);
              setSelectedOption(null);
              setIsChecked(false);
              if (soundEnabled) sound.playClick();
            }}
            className={`py-2 px-3 rounded-xl whitespace-nowrap border-2 transition-all cursor-pointer ${
              filterCategory === cat.id
                ? 'bg-emerald-500 text-white border-emerald-600 shadow-[0_2px_0_#059669]'
                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Progress Bar & Header */}
      <div className="flex items-center gap-4">
        <div className="flex-1 bg-gray-200 h-4 rounded-full overflow-hidden p-0.5 border border-gray-300">
          <div
            className="bg-emerald-500 h-full rounded-full transition-all duration-300 ease-out"
            style={{ width: `${Math.max(progressPercent, 5)}%` }}
          />
        </div>
        <span className="text-xs font-black text-gray-500 whitespace-nowrap">
          Câu {currentIndex + 1} / {filteredQuestions.length}
        </span>
      </div>

      {/* Out of hearts warning */}
      {hearts <= 0 && (
        <div className="bg-rose-100 border-2 border-rose-300 p-4 rounded-2xl flex items-center justify-between text-rose-900">
          <div className="flex items-center gap-2 font-bold text-sm">
            <Heart className="w-5 h-5 text-rose-600 fill-rose-600 animate-bounce" />
            <span>Bạn đã hết tim rồi! Nạp lại tim để tiếp tục luyện thi nhé.</span>
          </div>
          <button
            onClick={() => {
              onRefillHearts();
              if (soundEnabled) sound.playCorrect();
            }}
            className="px-3 py-1.5 bg-rose-500 hover:bg-rose-600 text-white font-black text-xs rounded-xl shadow-[0_2px_0_#b91c1c] active:translate-y-0.5"
          >
            +5 Tim ❤️
          </button>
        </div>
      )}

      {/* Question Card */}
      <div className="bg-white rounded-3xl border-2 border-gray-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-start gap-4">
          <div className="shrink-0 hidden sm:block">
            <Mascot mood={isChecked ? (isCorrect ? 'happy' : 'thinking') : 'doctor'} size="sm" interactive={false} />
          </div>
          <div className="space-y-1">
            <span className="text-xs font-extrabold uppercase text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">
              {currentQuestion.categoryName}
            </span>
            <h3 className="text-lg sm:text-xl font-black text-gray-800 leading-snug pt-1">
              {currentQuestion.question}
            </h3>
          </div>
        </div>

        {/* Options List */}
        <div className="grid gap-3">
          {currentQuestion.options.map((option, idx) => {
            const letter = String.fromCharCode(65 + idx); // A, B, C, D
            const isSelected = selectedOption === idx;

            let buttonStyle = 'bg-white border-2 border-gray-200 text-gray-800 shadow-[0_3px_0_#e5e7eb] hover:bg-gray-50';

            if (isSelected && !isChecked) {
              buttonStyle = 'bg-sky-50 border-2 border-sky-400 text-sky-700 shadow-[0_3px_0_#0284c7]';
            } else if (isChecked) {
              if (idx === currentQuestion.correctIndex) {
                buttonStyle = 'bg-emerald-50 border-2 border-emerald-500 text-emerald-800 shadow-[0_3px_0_#059669] ring-2 ring-emerald-300';
              } else if (isSelected && !isCorrect) {
                buttonStyle = 'bg-rose-50 border-2 border-rose-500 text-rose-800 shadow-[0_3px_0_#dc2626]';
              } else {
                buttonStyle = 'bg-gray-50 border-2 border-gray-200 text-gray-400 opacity-60';
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={isChecked}
                className={`w-full p-4 rounded-2xl text-left font-bold text-sm sm:text-base flex items-center gap-3.5 transition-all cursor-pointer ${buttonStyle}`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-sm shrink-0 border ${
                    isSelected
                      ? isChecked
                        ? idx === currentQuestion.correctIndex
                          ? 'bg-emerald-500 text-white border-emerald-600'
                          : 'bg-rose-500 text-white border-rose-600'
                        : 'bg-sky-500 text-white border-sky-600'
                      : 'bg-gray-100 text-gray-700 border-gray-300'
                  }`}
                >
                  {letter}
                </div>
                <span className="flex-1">{option}</span>
                {isChecked && idx === currentQuestion.correctIndex && (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                )}
                {isChecked && isSelected && !isCorrect && (
                  <XCircle className="w-6 h-6 text-rose-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Check Answer Button when not checked yet */}
        {!isChecked && (
          <div className="pt-2">
            <button
              onClick={handleCheck}
              disabled={selectedOption === null}
              className={`w-full py-4 font-black text-lg rounded-2xl transition-all cursor-pointer ${
                selectedOption !== null
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 shadow-md'
                  : 'bg-gray-200 text-gray-400 border-b-4 border-gray-300 cursor-not-allowed'
              }`}
            >
              Kiểm Tra Đáp Án
            </button>
          </div>
        )}
      </div>

      {/* Duolingo Sticky Feedback Banner when checked */}
      {isChecked && (
        <div
          className={`rounded-3xl p-6 border-4 shadow-lg animate-fade-in space-y-4 ${
            isCorrect
              ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
              : 'bg-rose-50 border-rose-400 text-rose-950'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isCorrect ? (
                <div className="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-sm">
                  ✓
                </div>
              ) : (
                <div className="w-12 h-12 bg-rose-500 text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-sm">
                  ✗
                </div>
              )}
              <div>
                <h4 className="text-xl font-black">
                  {isCorrect ? 'Tuyệt Vời! Chính Xác! 🎉' : 'Chưa Đúng Rồi, Cố Lên Nhé! ❤️'}
                </h4>
                {isCorrect && (
                  <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600" /> +15 Điểm Kinh Nghiệm Dịch Tễ
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={handleNext}
              className={`py-3 px-8 font-black text-base rounded-2xl border-b-4 active:border-b-0 active:translate-y-1 transition-all cursor-pointer ${
                isCorrect
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-700'
                  : 'bg-rose-500 hover:bg-rose-600 text-white border-rose-700'
              }`}
            >
              Tiếp Tục →
            </button>
          </div>

          {/* Explanation & Tip */}
          <div className="bg-white/90 p-4 rounded-2xl border border-gray-200 text-xs sm:text-sm space-y-2">
            <p className="font-bold text-gray-800">
              📖 <strong>Giải thích:</strong> {currentQuestion.explanation}
            </p>
            {currentQuestion.tip && (
              <p className="font-semibold text-sky-800 flex items-center gap-1.5 bg-sky-50 p-2.5 rounded-xl border border-sky-200">
                <Lightbulb className="w-4 h-4 text-sky-600 shrink-0" />
                {currentQuestion.tip}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
