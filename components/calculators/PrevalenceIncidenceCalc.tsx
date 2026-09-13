'use client';

import React, { useState } from 'react';
import { Calculator, Sparkles, BookOpen, RotateCcw } from 'lucide-react';
import { sound } from '@/utils/sound';
import { triggerConfetti } from '@/utils/confetti';

export const PrevalenceIncidenceCalc: React.FC<{ soundEnabled: boolean }> = ({ soundEnabled }) => {
  // Mode: 'prevalence' | 'incidence_cum' | 'incidence_rate'
  const [mode, setMode] = useState<'prevalence' | 'incidence_cum' | 'incidence_rate'>('prevalence');

  // Prevalence inputs
  const [prevCases, setPrevCases] = useState<string>('45');
  const [prevPopulation, setPrevPopulation] = useState<string>('1500');
  const [multiplier, setMultiplier] = useState<number>(100);

  // Cumulative Incidence inputs
  const [incCases, setIncCases] = useState<string>('28');
  const [incPopulationAtRisk, setIncPopulationAtRisk] = useState<string>('800');
  const [timePeriod, setTimePeriod] = useState<string>('1 năm');

  // Incidence Rate (Person-time) inputs
  const [rateCases, setRateCases] = useState<string>('15');
  const [personTime, setPersonTime] = useState<string>('3000'); // người-năm

  const handleCalculateSound = () => {
    if (soundEnabled) sound.playCalculate();
    triggerConfetti();
  };

  // Calculations
  const pCases = parseFloat(prevCases) || 0;
  const pPop = parseFloat(prevPopulation) || 0;
  const prevalenceValue = pPop > 0 ? (pCases / pPop) * multiplier : 0;

  const iCases = parseFloat(incCases) || 0;
  const iPop = parseFloat(incPopulationAtRisk) || 0;
  const cumIncValue = iPop > 0 ? (iCases / iPop) * multiplier : 0;

  const rCases = parseFloat(rateCases) || 0;
  const rPersonTime = parseFloat(personTime) || 0;
  const incRateValue = rPersonTime > 0 ? (rCases / rPersonTime) * 1000 : 0;

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Sub-tab selection */}
      <div className="flex gap-1.5 p-1 bg-gray-200/80 rounded-2xl overflow-x-auto">
        <button
          onClick={() => { setMode('prevalence'); if (soundEnabled) sound.playClick(); }}
          className={`flex-1 min-w-[100px] py-2 px-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap text-center ${
            mode === 'prevalence'
              ? 'bg-emerald-500 text-white shadow-[0_2px_0_#059669]'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          📸 Hiện Mắc (P)
        </button>
        <button
          onClick={() => { setMode('incidence_cum'); if (soundEnabled) sound.playClick(); }}
          className={`flex-1 min-w-[100px] py-2 px-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap text-center ${
            mode === 'incidence_cum'
              ? 'bg-sky-500 text-white shadow-[0_2px_0_#0284c7]'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          🎥 Mới Mắc (CI)
        </button>
        <button
          onClick={() => { setMode('incidence_rate'); if (soundEnabled) sound.playClick(); }}
          className={`flex-1 min-w-[100px] py-2 px-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap text-center ${
            mode === 'incidence_rate'
              ? 'bg-purple-500 text-white shadow-[0_2px_0_#7e22ce]'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          ⏱️ Tỷ Suất (IR)
        </button>
      </div>

      {/* Mode 1: Prevalence */}
      {mode === 'prevalence' && (
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          <div className="bg-white rounded-3xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm space-y-3.5 sm:space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-black text-emerald-600 flex items-center gap-2">
                <Calculator className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>Thông Số Đầu Vào</span>
              </h3>
              <button
                onClick={() => { setPrevCases('45'); setPrevPopulation('1500'); }}
                className="text-[11px] sm:text-xs text-gray-500 hover:text-emerald-600 font-bold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Ví dụ
              </button>
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-extrabold text-gray-600 uppercase mb-1">
                Số ca bệnh hiện có (Cũ + Mới)
              </label>
              <input
                type="number"
                value={prevCases}
                onChange={(e) => setPrevCases(e.target.value)}
                className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 border-2 border-gray-200 rounded-2xl font-bold text-base sm:text-lg focus:outline-none focus:border-emerald-500"
                min="0"
              />
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-extrabold text-gray-600 uppercase mb-1">
                Tổng số dân số khảo sát
              </label>
              <input
                type="number"
                value={prevPopulation}
                onChange={(e) => setPrevPopulation(e.target.value)}
                className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 border-2 border-gray-200 rounded-2xl font-bold text-base sm:text-lg focus:outline-none focus:border-emerald-500"
                min="1"
              />
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-extrabold text-gray-600 uppercase mb-1">
                Hệ số quy chuẩn (K)
              </label>
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                {[
                  { label: 'Phần trăm (%)', val: 100 },
                  { label: '1.000 dân', val: 1000 },
                  { label: '100.000 dân', val: 100000 },
                ].map((item) => (
                  <button
                    key={item.val}
                    type="button"
                    onClick={() => setMultiplier(item.val)}
                    className={`py-2 px-1 text-[11px] sm:text-xs font-bold rounded-xl border-2 transition-all cursor-pointer ${
                      multiplier === item.val
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleCalculateSound}
              className="w-full py-3 sm:py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-2xl border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer text-xs sm:text-sm"
            >
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
              Tính Toán Tỷ Lệ Hiện Mắc
            </button>
          </div>

          {/* Results & Interpretation */}
          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-3xl p-4 sm:p-6 flex flex-col justify-between space-y-3.5 sm:space-y-4">
            <div>
              <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                Tỷ Lệ Hiện Mắc (P)
              </span>

              <div className="mt-3 sm:mt-4 flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-black text-emerald-600">
                  {prevalenceValue.toLocaleString('vi-VN', { maximumFractionDigits: 2 })}
                </span>
                <span className="text-base sm:text-lg font-bold text-emerald-800">
                  {multiplier === 100 ? '%' : `/ ${multiplier.toLocaleString('vi-VN')} dân`}
                </span>
              </div>

              <div className="mt-3 sm:mt-4 p-3.5 sm:p-4 bg-white rounded-2xl border border-emerald-200 text-xs sm:text-sm space-y-1.5">
                <p className="font-bold text-emerald-950 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-emerald-600 shrink-0" />
                  Công thức áp dụng:
                </p>
                <p className="font-mono text-[11px] sm:text-xs bg-gray-50 p-2 rounded-lg text-gray-700">
                  P = (Số ca mắc / Tổng dân số) × {multiplier} = ({pCases} / {pPop}) × {multiplier}
                </p>
                <p className="text-gray-700 text-[11px] sm:text-xs leading-relaxed">
                  👉 <strong>Ý nghĩa:</strong> Cứ mỗi {multiplier === 100 ? '100' : multiplier.toLocaleString('vi-VN')} người thì có trung bình <strong>{prevalenceValue.toFixed(2)}</strong> người đang mắc bệnh.
                </p>
              </div>
            </div>

            <div className="text-[11px] sm:text-xs text-emerald-800 font-medium bg-emerald-100/80 p-2.5 sm:p-3 rounded-xl">
              💡 <strong>Ứng dụng:</strong> Đánh giá gánh nặng bệnh tật và phân bổ nguồn lực y tế.
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Cumulative Incidence */}
      {mode === 'incidence_cum' && (
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          <div className="bg-white rounded-3xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm space-y-3.5 sm:space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-black text-sky-600 flex items-center gap-2">
                <Calculator className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>Mới Mắc Tích Lũy (CI)</span>
              </h3>
              <button
                onClick={() => { setIncCases('28'); setIncPopulationAtRisk('800'); setTimePeriod('1 năm'); }}
                className="text-[11px] sm:text-xs text-gray-500 hover:text-sky-600 font-bold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Ví dụ
              </button>
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-extrabold text-gray-600 uppercase mb-1">
                Số ca bệnh MỚI phát sinh trong kỳ
              </label>
              <input
                type="number"
                value={incCases}
                onChange={(e) => setIncCases(e.target.value)}
                className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 border-2 border-gray-200 rounded-2xl font-bold text-base sm:text-lg focus:outline-none focus:border-sky-500"
                min="0"
              />
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-extrabold text-gray-600 uppercase mb-1">
                Quần thể có nguy cơ ở đầu kỳ
              </label>
              <input
                type="number"
                value={incPopulationAtRisk}
                onChange={(e) => setIncPopulationAtRisk(e.target.value)}
                className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 border-2 border-gray-200 rounded-2xl font-bold text-base sm:text-lg focus:outline-none focus:border-sky-500"
                min="1"
              />
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-extrabold text-gray-600 uppercase mb-1">
                Khoảng thời gian theo dõi
              </label>
              <input
                type="text"
                value={timePeriod}
                onChange={(e) => setTimePeriod(e.target.value)}
                placeholder="VD: 1 năm, 6 tháng..."
                className="w-full px-3.5 py-2 sm:px-4 sm:py-2.5 border-2 border-gray-200 rounded-2xl font-bold text-sm focus:outline-none focus:border-sky-500"
              />
            </div>

            <button
              onClick={handleCalculateSound}
              className="w-full py-3 sm:py-3.5 bg-sky-500 hover:bg-sky-600 text-white font-black rounded-2xl border-b-4 border-sky-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer text-xs sm:text-sm"
            >
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
              Tính Mới Mắc Tích Lũy
            </button>
          </div>

          <div className="bg-sky-50 border-2 border-sky-200 rounded-3xl p-4 sm:p-6 flex flex-col justify-between space-y-3.5 sm:space-y-4">
            <div>
              <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-sky-700 bg-sky-100 px-2.5 py-1 rounded-full">
                Mới Mắc Tích Lũy (CI / Risk)
              </span>

              <div className="mt-3 sm:mt-4 flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-black text-sky-600">
                  {cumIncValue.toLocaleString('vi-VN', { maximumFractionDigits: 2 })}%
                </span>
                <span className="text-xs sm:text-sm font-bold text-sky-800">
                  / trong {timePeriod || 'kỳ'}
                </span>
              </div>

              <div className="mt-3 sm:mt-4 p-3.5 sm:p-4 bg-white rounded-2xl border border-sky-200 text-xs sm:text-sm space-y-1.5">
                <p className="font-bold text-sky-950 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-sky-600 shrink-0" />
                  Công thức:
                </p>
                <p className="font-mono text-[11px] sm:text-xs bg-gray-50 p-2 rounded-lg text-gray-700">
                  CI = ({iCases} / {iPop}) × 100%
                </p>
                <p className="text-gray-700 text-[11px] sm:text-xs leading-relaxed">
                  👉 <strong>Ý nghĩa:</strong> Nguy cơ một người khỏe mạnh mắc bệnh trong thời gian {timePeriod || 'theo dõi'} là <strong>{cumIncValue.toFixed(2)}%</strong>.
                </p>
              </div>
            </div>

            <div className="text-[11px] sm:text-xs text-sky-800 font-medium bg-sky-100/80 p-2.5 sm:p-3 rounded-xl">
              💡 <strong>Đặc điểm:</strong> Đo lường trực tiếp xác suất mắc bệnh trong một quần thể đóng.
            </div>
          </div>
        </div>
      )}

      {/* Mode 3: Incidence Rate */}
      {mode === 'incidence_rate' && (
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          <div className="bg-white rounded-3xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm space-y-3.5 sm:space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-black text-purple-600 flex items-center gap-2">
                <Calculator className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>Tỷ Suất Mới Mắc (IR)</span>
              </h3>
              <button
                onClick={() => { setRateCases('15'); setPersonTime('3000'); }}
                className="text-[11px] sm:text-xs text-gray-500 hover:text-purple-600 font-bold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Ví dụ
              </button>
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-extrabold text-gray-600 uppercase mb-1">
                Số ca bệnh MỚI phát sinh
              </label>
              <input
                type="number"
                value={rateCases}
                onChange={(e) => setRateCases(e.target.value)}
                className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 border-2 border-gray-200 rounded-2xl font-bold text-base sm:text-lg focus:outline-none focus:border-purple-500"
                min="0"
              />
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-extrabold text-gray-600 uppercase mb-1">
                Tổng Người - Thời gian quan sát (Person-time)
              </label>
              <input
                type="number"
                value={personTime}
                onChange={(e) => setPersonTime(e.target.value)}
                placeholder="VD: 3000 người-năm"
                className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 border-2 border-gray-200 rounded-2xl font-bold text-base sm:text-lg focus:outline-none focus:border-purple-500"
                min="1"
              />
              <span className="text-[10px] text-gray-500 mt-1 block">
                *(Ví dụ: 1.000 người theo dõi 3 năm = 3.000 người-năm)
              </span>
            </div>

            <button
              onClick={handleCalculateSound}
              className="w-full py-3 sm:py-3.5 bg-purple-500 hover:bg-purple-600 text-white font-black rounded-2xl border-b-4 border-purple-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer text-xs sm:text-sm"
            >
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
              Tính Tỷ Suất Mới Mắc
            </button>
          </div>

          <div className="bg-purple-50 border-2 border-purple-200 rounded-3xl p-4 sm:p-6 flex flex-col justify-between space-y-3.5 sm:space-y-4">
            <div>
              <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100 px-2.5 py-1 rounded-full">
                Tỷ Suất Mới Mắc (IR)
              </span>

              <div className="mt-3 sm:mt-4 flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-black text-purple-600">
                  {incRateValue.toLocaleString('vi-VN', { maximumFractionDigits: 2 })}
                </span>
                <span className="text-xs sm:text-sm font-bold text-purple-800">
                  ca / 1.000 người-năm
                </span>
              </div>

              <div className="mt-3 sm:mt-4 p-3.5 sm:p-4 bg-white rounded-2xl border border-purple-200 text-xs sm:text-sm space-y-1.5">
                <p className="font-bold text-purple-950 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-purple-600 shrink-0" />
                  Công thức:
                </p>
                <p className="font-mono text-[11px] sm:text-xs bg-gray-50 p-2 rounded-lg text-gray-700">
                  IR = ({rCases} / {rPersonTime}) × 1.000
                </p>
                <p className="text-gray-700 text-[11px] sm:text-xs leading-relaxed">
                  👉 <strong>Ý nghĩa:</strong> Tốc độ phát sinh là <strong>{incRateValue.toFixed(2)}</strong> ca mới trên mỗi 1.000 người-năm theo dõi.
                </p>
              </div>
            </div>

            <div className="text-[11px] sm:text-xs text-purple-800 font-medium bg-purple-100/80 p-2.5 sm:p-3 rounded-xl">
              💡 <strong>Ứng dụng:</strong> Dùng cho quần thể động có người ra vào ở các thời điểm khác nhau.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
