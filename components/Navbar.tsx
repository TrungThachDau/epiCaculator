'use client';

import React, { useState } from 'react';
import { Volume2, VolumeX, User, Award, Edit2 } from 'lucide-react';
import { sound } from '@/utils/sound';

interface NavbarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  friendName: string;
  onUpdateFriendName: (name: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  soundEnabled,
  onToggleSound,
  friendName,
  onUpdateFriendName,
}) => {
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [tempName, setTempName] = useState(friendName);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempName.trim()) {
      onUpdateFriendName(tempName.trim());
      setShowProfileModal(false);
      sound.playSuccess?.();
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-gray-200 px-3 py-2.5 sm:px-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-2">
          {/* Logo & Title */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-emerald-500 text-white flex items-center justify-center font-black text-base sm:text-xl shadow-[0_2px_0_#059669] sm:shadow-[0_3px_0_#059669]">
              🩺
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-extrabold text-base sm:text-xl text-emerald-600 tracking-tight">Epi</span>
                <span className="font-extrabold text-base sm:text-xl text-sky-500 tracking-tight">Caculator</span>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-wider bg-emerald-100 text-emerald-800 font-bold px-1 sm:px-1.5 py-0.2 rounded-full">YHDP</span>
              </div>
              <p className="text-[11px] sm:text-xs text-gray-500 font-medium hidden xs:block">
                Dành cho: <span className="font-bold text-emerald-700">{friendName}</span>
              </p>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 font-bold text-sm shrink-0">
            {/* Sound Toggle */}
            <button
              onClick={onToggleSound}
              className="p-2 sm:p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors cursor-pointer"
              title={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" /> : <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />}
            </button>

            {/* User Name Badge Button */}
            <button
              onClick={() => {
                setTempName(friendName);
                setShowProfileModal(true);
              }}
              className="flex items-center gap-1 sm:gap-1.5 px-2.5 py-1.5 sm:px-3.5 sm:py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl shadow-[0_2px_0_#059669] sm:shadow-[0_3px_0_#059669] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer text-xs sm:text-sm font-black"
              title="Nhấn để đổi tên"
            >
              <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="max-w-[75px] sm:max-w-[150px] truncate">{friendName}</span>
              <Edit2 className="w-3 h-3 opacity-75 hidden sm:inline" />
            </button>
          </div>
        </div>
      </header>

      {/* Modal Customize Name */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-5 sm:p-7 max-w-sm w-full border-2 border-gray-200 shadow-2xl relative">
            <h3 className="text-lg sm:text-xl font-black text-gray-800 mb-3">
              Đổi Tên Người Dùng
            </h3>

            <form onSubmit={handleSaveName} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase mb-1.5">
                  Tên của bạn
                </label>
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  placeholder="Nhập tên của bạn..."
                  className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 border-2 border-gray-200 rounded-xl font-bold text-gray-800 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 text-sm sm:text-base"
                  maxLength={25}
                  required
                  autoFocus
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowProfileModal(false)}
                  className="flex-1 py-2.5 sm:py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl border-b-2 border-gray-300 active:border-b-0 active:translate-y-0.5 transition-all cursor-pointer text-xs sm:text-sm"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 sm:py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-xl border-b-2 border-emerald-700 active:border-b-0 active:translate-y-0.5 transition-all flex items-center justify-center gap-1 cursor-pointer text-xs sm:text-sm"
                >
                  <Award className="w-3.5 h-3.5" />
                  Lưu
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
