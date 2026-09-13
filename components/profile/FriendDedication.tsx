'use client';

import React from 'react';
import { Award, Flame, Heart, Zap, Sparkles, BookCheck, Shield, Star, Stethoscope } from 'lucide-react';
import { Mascot } from '@/components/Mascot';
import { triggerCelebration } from '@/utils/confetti';
import { sound } from '@/utils/sound';

interface FriendDedicationProps {
  friendName: string;
  streak: number;
  xp: number;
  soundEnabled: boolean;
}

export const FriendDedication: React.FC<FriendDedicationProps> = ({
  friendName,
  streak,
  xp,
  soundEnabled,
}) => {
  const handleCelebrate = () => {
    if (soundEnabled) sound.playFanfare();
    triggerCelebration();
  };

  const badges = [
    {
      title: 'Bậc Thầy Bảng 2x2',
      desc: 'Thành thạo tính RR, OR và nguy cơ quy trách',
      icon: '🧮',
      achieved: true,
      color: 'bg-emerald-50 border-emerald-300 text-emerald-800',
    },
    {
      title: 'Thám Tử Dịch Tễ Học',
      desc: 'Giải mã chính xác độ nhạy & độ đặc hiệu',
      icon: '🔍',
      achieved: xp >= 30,
      color: 'bg-sky-50 border-sky-300 text-sky-800',
    },
    {
      title: 'Chiến Binh Dự Phòng',
      desc: 'Nắm vững ngưỡng miễn dịch cộng đồng & R0',
      icon: '🛡️',
      achieved: xp >= 60,
      color: 'bg-purple-50 border-purple-300 text-purple-800',
    },
    {
      title: 'Bác Sĩ YHDP Tương Lai',
      desc: 'Hoàn thành mọi thử thách & duy trì chuỗi học',
      icon: '🩺',
      achieved: streak >= 3 || xp >= 100,
      color: 'bg-amber-50 border-amber-300 text-amber-800',
    },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Personalized Medical Student ID / Certificate Card */}
      <div className="bg-gradient-to-br from-emerald-500 via-teal-600 to-sky-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border-4 border-emerald-300">
        {/* Decorative background watermarks */}
        <div className="absolute -right-8 -bottom-8 opacity-10 text-9xl select-none pointer-events-none">
          🩺
        </div>

        <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="shrink-0 bg-white/20 backdrop-blur-md p-3 rounded-3xl border-2 border-white/40 shadow-inner">
            <Mascot mood="doctor" size="md" interactive={false} />
          </div>

          <div className="space-y-3 text-center sm:text-left flex-1">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              Bác Sĩ Y Học Dự Phòng Tương Lai
            </div>

            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              {friendName}
            </h2>

            <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed max-w-xl">
              &ldquo;Phòng bệnh hơn chữa bệnh — Bạn đang gánh vác sứ mệnh cao quý bảo vệ sức khỏe cho hàng triệu người trong cộng đồng. Chúc bạn luôn tràn đầy nhiệt huyết trên con đường Y khoa!&rdquo;
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs font-black">
              <div className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-orange-300 fill-orange-300" />
                Chuỗi ngày học: {streak} ngày
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                Tổng tích lũy: {xp} XP
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-emerald-100 font-medium text-center sm:text-left">
            🎁 Món quà công cụ độc quyền được xây dựng riêng cho {friendName}
          </span>
          <button
            onClick={handleCelebrate}
            className="py-2.5 px-5 bg-yellow-400 hover:bg-yellow-300 text-yellow-950 font-black text-xs sm:text-sm rounded-xl border-b-4 border-yellow-600 active:border-b-0 active:translate-y-1 transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
          >
            <Sparkles className="w-4 h-4" /> Bắn Pháo Hoa Chúc Mừng 🎉
          </button>
        </div>
      </div>

      {/* Badges / Achievements List */}
      <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-sm space-y-4">
        <h3 className="text-lg font-black text-gray-800 flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-500" />
          Huy Hiệu & Thành Tựu YHDP
        </h3>

        <div className="grid sm:grid-cols-2 gap-3">
          {badges.map((badge, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border-2 flex items-start gap-3.5 transition-all ${
                badge.achieved ? badge.color : 'bg-gray-50 border-gray-200 text-gray-400 opacity-60'
              }`}
            >
              <div className="text-3xl shrink-0 p-2 bg-white rounded-xl shadow-sm border border-gray-100">
                {badge.icon}
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-extrabold text-sm">{badge.title}</h4>
                  {badge.achieved && <span className="text-[10px] bg-emerald-600 text-white font-bold px-1.5 py-0.2 rounded-md">Đã đạt</span>}
                </div>
                <p className="text-xs opacity-90">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Summary Cheat Sheet */}
      <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-sm space-y-3">
        <h3 className="text-base font-black text-gray-800 flex items-center gap-2">
          <BookCheck className="w-5 h-5 text-emerald-600" />
          Cẩm Nang Công Thức Vàng Bỏ Túi
        </h3>

        <div className="grid sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-gray-50 rounded-2xl border border-gray-200 space-y-1">
            <span className="font-black text-emerald-700">1. Nguy cơ tương đối (RR):</span>
            <p className="font-mono text-gray-700">RR = [a/(a+b)] / [c/(c+d)]</p>
            <p className="text-gray-500 text-[11px]">Dùng cho nghiên cứu Thuần tập (Cohort).</p>
          </div>

          <div className="p-3 bg-gray-50 rounded-2xl border border-gray-200 space-y-1">
            <span className="font-black text-purple-700">2. Tỷ số chênh (OR):</span>
            <p className="font-mono text-gray-700">OR = (a × d) / (b × c)</p>
            <p className="text-gray-500 text-[11px]">Dùng cho nghiên cứu Bệnh - Chứng (Case-Control).</p>
          </div>

          <div className="p-3 bg-gray-50 rounded-2xl border border-gray-200 space-y-1">
            <span className="font-black text-sky-700">3. Độ nhạy (Se) & Độ đặc hiệu (Sp):</span>
            <p className="font-mono text-gray-700">Se = a/(a+c) | Sp = d/(b+d)</p>
            <p className="text-gray-500 text-[11px]">Đánh giá giá trị trắc nghiệm chẩn đoán.</p>
          </div>

          <div className="p-3 bg-gray-50 rounded-2xl border border-gray-200 space-y-1">
            <span className="font-black text-amber-700">4. Miễn dịch cộng đồng:</span>
            <p className="font-mono text-gray-700">HIT = 1 - 1/R₀</p>
            <p className="text-gray-500 text-[11px]">Tỷ lệ tiêm chủng tối thiểu cần đạt.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
