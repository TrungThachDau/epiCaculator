'use client';

import React, { useState } from 'react';
import { FLASHCARDS, Flashcard } from '@/data/flashcards';
import { RotateCw, Check, X, Search, Sparkles, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { sound } from '@/utils/sound';
import { triggerConfetti } from '@/utils/confetti';

interface FlashcardDeckProps {
  soundEnabled: boolean;
  onAddXP: (amount: number) => void;
}

export const FlashcardDeck: React.FC<FlashcardDeckProps> = ({ soundEnabled, onAddXP }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCards = FLASHCARDS.filter(
    (c) =>
      c.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.enTerm.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.definition.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentCard: Flashcard = filteredCards[currentIndex] || filteredCards[0];
  const isMastered = currentCard && masteredIds.includes(currentCard.id);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    if (soundEnabled) sound.playClick();
  };

  const handleMaster = () => {
    if (!currentCard) return;
    if (!masteredIds.includes(currentCard.id)) {
      setMasteredIds([...masteredIds, currentCard.id]);
      onAddXP(10);
      if (soundEnabled) sound.playCorrect();
      triggerConfetti();
    }
    handleNext();
  };

  const handleReviewLater = () => {
    if (!currentCard) return;
    setMasteredIds(masteredIds.filter((id) => id !== currentCard.id));
    if (soundEnabled) sound.playClick();
    handleNext();
  };

  const handleNext = () => {
    setIsFlipped(false);
    if (currentIndex + 1 < filteredCards.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handlePrev = () => {
    setIsFlipped(false);
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else {
      setCurrentIndex(filteredCards.length - 1);
    }
    if (soundEnabled) sound.playClick();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Tìm thuật ngữ dịch tễ..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-gray-200 rounded-2xl text-sm font-bold focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex items-center gap-2 text-xs font-black">
          <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-200">
            Đã thuộc: {masteredIds.length} / {FLASHCARDS.length}
          </span>
          <span className="px-3 py-1.5 bg-sky-50 text-sky-700 rounded-xl border border-sky-200">
            Thẻ {currentIndex + 1}/{filteredCards.length || 1}
          </span>
        </div>
      </div>

      {/* 3D Flashcard */}
      {filteredCards.length > 0 ? (
        <div className="perspective-1000 w-full min-h-[340px] cursor-pointer select-none" onClick={handleFlip}>
          <div
            className={`relative w-full h-full min-h-[340px] rounded-3xl transition-transform duration-500 transform-style-3d border-4 shadow-md ${
              isFlipped ? 'rotate-y-180 bg-white border-sky-400' : 'bg-white border-emerald-400'
            }`}
          >
            {/* FRONT OF CARD */}
            <div className={`absolute inset-0 p-8 flex flex-col justify-between backface-hidden ${isFlipped ? 'pointer-events-none' : ''}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                  Thuật Ngữ YHDP
                </span>
                <span className="text-xs text-gray-400 font-bold flex items-center gap-1">
                  <RotateCw className="w-3.5 h-3.5" /> Chạm để xem định nghĩa
                </span>
              </div>

              <div className="text-center my-auto space-y-3">
                <h3 className="text-3xl sm:text-4xl font-black text-gray-800 tracking-tight">
                  {currentCard.term}
                </h3>
                <p className="text-lg sm:text-xl font-bold text-emerald-600">
                  {currentCard.enTerm}
                </p>
                {currentCard.formulaOrKey && (
                  <div className="inline-block bg-gray-100 px-3 py-1.5 rounded-xl font-mono text-xs font-bold text-gray-700 border border-gray-200">
                    {currentCard.formulaOrKey}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between text-xs text-gray-400 font-bold">
                <span>Dịch tễ học thực hành</span>
                {isMastered && (
                  <span className="text-emerald-600 font-black flex items-center gap-1">
                    ✓ Đã ghi nhớ
                  </span>
                )}
              </div>
            </div>

            {/* BACK OF CARD */}
            <div className={`absolute inset-0 p-8 flex flex-col justify-between rotate-y-180 backface-hidden ${!isFlipped ? 'pointer-events-none' : ''}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700 bg-sky-100 px-3 py-1 rounded-full">
                  Định Nghĩa & Ứng Dụng
                </span>
                <span className="text-xs text-sky-600 font-bold flex items-center gap-1">
                  <RotateCw className="w-3.5 h-3.5" /> Lật lại
                </span>
              </div>

              <div className="my-auto space-y-3.5 text-left text-sm sm:text-base">
                <p className="font-bold text-gray-800 leading-relaxed">
                  {currentCard.definition}
                </p>

                <div className="bg-sky-50 border border-sky-200 p-3 rounded-2xl text-xs sm:text-sm text-sky-950 font-medium">
                  <strong>Ví dụ thực tế:</strong> {currentCard.example}
                </div>

                <div className="bg-amber-50 border border-amber-200 p-3 rounded-2xl text-xs sm:text-sm text-amber-950 font-semibold">
                  {currentCard.mnemonic}
                </div>
              </div>

              <div className="text-xs text-center text-gray-400 font-medium">
                Được biên soạn chuẩn chương trình Y học Dự phòng
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-12 text-center border-2 border-gray-200 space-y-3">
          <BookOpen className="w-12 h-12 text-gray-300 mx-auto" />
          <p className="font-bold text-gray-600">Không tìm thấy thẻ nào khớp với từ khóa!</p>
        </div>
      )}

      {/* Spaced Repetition Buttons */}
      <div className="flex items-center gap-3">
        <button
          onClick={handlePrev}
          className="p-3.5 bg-white hover:bg-gray-100 text-gray-700 font-black rounded-2xl border-2 border-gray-200 shadow-sm cursor-pointer"
          title="Thẻ trước"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={handleReviewLater}
          className="flex-1 py-3.5 bg-rose-100 hover:bg-rose-200 text-rose-700 font-black text-sm rounded-2xl border-b-4 border-rose-300 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <X className="w-4 h-4" /> Cần Ôn Lại
        </button>

        <button
          onClick={handleMaster}
          className="flex-1 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-sm rounded-2xl border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
        >
          <Check className="w-4 h-4" /> Đã Nhớ (+10 XP)
        </button>

        <button
          onClick={handleNext}
          className="p-3.5 bg-white hover:bg-gray-100 text-gray-700 font-black rounded-2xl border-2 border-gray-200 shadow-sm cursor-pointer"
          title="Thẻ kế tiếp"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
