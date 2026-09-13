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
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-gray-200 px-4 py-3 sm:px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          {/* Logo & Title */}
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center font-black text-xl shadow-[0_3px_0_#059669]">
              🩺
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl text-emerald-600 tracking-tight">Epi</span>
                <span className="font-extrabold text-xl text-sky-500 tracking-tight">Caculator</span>
                <span className="text-[10px] uppercase tracking-wider bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded-full">YHDP</span>
              </div>
              <p className="text-xs text-gray-500 font-medium hidden sm:block">
                Dành cho: <span className="font-bold text-emerald-700">{friendName}</span>
              </p>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3 font-bold text-sm">
            {/* Sound Toggle */}
            <button
              onClick={onToggleSound}
              className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors cursor-pointer"
              title={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            >
              {soundEnabled ? <Volume2 className="w-5 h-5 text-emerald-600" /> : <VolumeX className="w-5 h-5 text-gray-400" />}
            </button>

            {/* User Name Badge Button */}
            <button
              onClick={() => {
                setTempName(friendName);
                setShowProfileModal(true);
              }}
              className="flex items-center gap-2 px-3.5 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl shadow-[0_3px_0_#059669] active:translate-y-0.5 active:shadow-[0_1px_0_#059669] transition-all cursor-pointer text-xs sm:text-sm font-black"
              title="Nhấn để đổi tên"
            >
              <User className="w-4 h-4" />
              <span className="max-w-[120px] sm:max-w-[180px] truncate">{friendName}</span>
              <Edit2 className="w-3 h-3 opacity-80" />
            </button>
          </div>
        </div>
      </header>

      {/* Modal Customize Name */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full border-2 border-gray-200 shadow-2xl relative">
            <h3 className="text-xl font-black text-gray-800 mb-4">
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
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-bold text-gray-800 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 text-base"
                  maxLength={25}
                  required
                  autoFocus
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowProfileModal(false)}
                  className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-2xl border-b-4 border-gray-300 active:border-b-0 active:translate-y-1 transition-all cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-2xl border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Award className="w-4 h-4" />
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
