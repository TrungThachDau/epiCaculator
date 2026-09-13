'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { PrevalenceIncidenceCalc } from '@/components/calculators/PrevalenceIncidenceCalc';
import { TwoByTwoCalc } from '@/components/calculators/TwoByTwoCalc';
import { DiagnosticCalc } from '@/components/calculators/DiagnosticCalc';
import { SampleSizeCalc } from '@/components/calculators/SampleSizeCalc';
import { sound } from '@/utils/sound';
import { triggerCelebration } from '@/utils/confetti';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  // 4 simple core tabs
  const [activeTab, setActiveTab] = useState<'prev_inc' | 'twobytwo' | 'diagnostic' | 'samplesize'>('twobytwo');

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [friendName, setFriendName] = useState('');
  const [showFirstTimeModal, setShowFirstTimeModal] = useState(false);
  const [inputName, setInputName] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedName = localStorage.getItem('duo_friend_name');
      if (savedName && savedName.trim()) {
        setFriendName(savedName);
        setShowFirstTimeModal(false);
      } else {
        // Chưa có tên trong localStorage -> hiện popup bắt nhập tên
        setShowFirstTimeModal(true);
      }
    } catch {
      setShowFirstTimeModal(true);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const handleFirstTimeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = inputName.trim() || 'Người Dùng';
    setFriendName(finalName);
    setShowFirstTimeModal(false);
    try {
      localStorage.setItem('duo_friend_name', finalName);
    } catch {
      // Ignore
    }
    if (soundEnabled) sound.playSuccess();
    triggerCelebration();
  };

  const handleUpdateFriendName = (name: string) => {
    setFriendName(name);
    try {
      localStorage.setItem('duo_friend_name', name);
    } catch {
      // Ignore
    }
  };

  const handleTabChange = (tab: typeof activeTab) => {
    setActiveTab(tab);
    if (soundEnabled) sound.playClick();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9fa] text-gray-800 font-sans pb-10">
      {/* Clean Header */}
      <Navbar
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
        friendName={friendName || 'Người Dùng'}
        onUpdateFriendName={handleUpdateFriendName}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 sm:px-6 space-y-6">
        {/* 4 Main Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {/* Tab 1 */}
          <button
            onClick={() => handleTabChange('prev_inc')}
            className={`py-3.5 px-3 rounded-2xl font-black text-xs sm:text-sm flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'prev_inc'
                ? 'bg-sky-500 text-white border-b-4 border-sky-700 shadow-sm'
                : 'bg-white text-gray-600 border-2 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <span className="text-base">📸</span>
            <span>Hiện Mắc & Mới Mắc</span>
          </button>

          {/* Tab 2 */}
          <button
            onClick={() => handleTabChange('twobytwo')}
            className={`py-3.5 px-3 rounded-2xl font-black text-xs sm:text-sm flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'twobytwo'
                ? 'bg-emerald-500 text-white border-b-4 border-emerald-700 shadow-sm'
                : 'bg-white text-gray-600 border-2 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <span className="text-base">📊</span>
            <span>Bảng 2x2 (RR / OR)</span>
          </button>

          {/* Tab 3 */}
          <button
            onClick={() => handleTabChange('diagnostic')}
            className={`py-3.5 px-3 rounded-2xl font-black text-xs sm:text-sm flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'diagnostic'
                ? 'bg-purple-500 text-white border-b-4 border-purple-700 shadow-sm'
                : 'bg-white text-gray-600 border-2 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <span className="text-base">🔬</span>
            <span>Độ Nhạy (Se / Sp)</span>
          </button>

          {/* Tab 4 */}
          <button
            onClick={() => handleTabChange('samplesize')}
            className={`py-3.5 px-3 rounded-2xl font-black text-xs sm:text-sm flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'samplesize'
                ? 'bg-amber-500 text-white border-b-4 border-amber-700 shadow-sm'
                : 'bg-white text-gray-600 border-2 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <span className="text-base">👥</span>
            <span>Cỡ Mẫu Nghiên Cứu</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="animate-fade-in">
          {activeTab === 'prev_inc' && (
            <PrevalenceIncidenceCalc soundEnabled={soundEnabled} />
          )}

          {activeTab === 'twobytwo' && (
            <TwoByTwoCalc soundEnabled={soundEnabled} />
          )}

          {activeTab === 'diagnostic' && (
            <DiagnosticCalc soundEnabled={soundEnabled} />
          )}

          {activeTab === 'samplesize' && (
            <SampleSizeCalc soundEnabled={soundEnabled} />
          )}
        </div>
      </main>

      {/* First-Time Welcome Modal (Bắt nhập tên lần đầu, lưu localStorage) */}
      {isLoaded && showFirstTimeModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full border-2 border-gray-200 shadow-2xl text-center space-y-4 animate-fade-in">
            <div className="w-14 h-14 mx-auto bg-emerald-100 rounded-2xl flex items-center justify-center text-3xl shadow-inner border border-emerald-200">
              🩺
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl font-black text-gray-800">
                EpiCaculator
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                Nhập tên của bạn để bắt đầu sử dụng công cụ
              </p>
            </div>

            <form onSubmit={handleFirstTimeSubmit} className="space-y-4 text-left">
              <div>
                <input
                  type="text"
                  value={inputName}
                  onChange={(e) => setInputName(e.target.value)}
                  placeholder="Nhập tên của bạn (VD: Thu Hà, Linh...)"
                  className="w-full px-4 py-3.5 border-2 border-emerald-300 rounded-2xl font-bold text-base text-gray-800 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                  autoFocus
                  required
                />
              </div>

              <button
                type="submit"
                disabled={!inputName.trim()}
                className={`w-full py-3.5 font-black text-base rounded-2xl border-b-4 flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  inputName.trim()
                    ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-700 active:border-b-0 active:translate-y-1 shadow-md'
                    : 'bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed'
                }`}
              >
                <span>Bắt Đầu</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
