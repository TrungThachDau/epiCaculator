'use client';

import React, { useState } from 'react';
import { Users, Sparkles, BookOpen, RotateCcw, HelpCircle } from 'lucide-react';
import { sound } from '@/utils/sound';
import { triggerConfetti } from '@/utils/confetti';

export const SampleSizeCalc: React.FC<{ soundEnabled: boolean }> = ({ soundEnabled }) => {
  const [calcType, setCalcType] = useState<'single_prop' | 'two_props'>('single_prop');

  // Single Proportion inputs
  const [pVal, setPVal] = useState<string>('0.20'); // Expected prevalence / proportion (20%)
  const [dVal, setDVal] = useState<string>('0.05'); // Absolute precision (5%)
  const [confidenceLevel, setConfidenceLevel] = useState<number>(1.96); // 95% -> 1.96, 99% -> 2.58, 90% -> 1.645
  const [popFinite, setPopFinite] = useState<string>(''); // Finite population size (optional)
  const [dropOutRate, setDropOutRate] = useState<number>(10); // 10% dropout buffer

  // Two Proportions inputs
  const [p1Val, setP1Val] = useState<string>('0.30'); // Proportion in group 1
  const [p2Val, setP2Val] = useState<string>('0.15'); // Proportion in group 2
  const [power, setPower] = useState<number>(0.84); // Power 80% (Z_beta = 0.84), 90% (Z_beta = 1.28)

  const handleCalculateSound = () => {
    if (soundEnabled) sound.playCalculate();
    triggerConfetti();
  };

  // Calculation for Single Proportion
  const p = parseFloat(pVal) || 0.01;
  const d = parseFloat(dVal) || 0.01;
  const Z = confidenceLevel;
  const rawSampleSize = Math.ceil((Math.pow(Z, 2) * p * (1 - p)) / Math.pow(d, 2));

  const finiteN = parseFloat(popFinite);
  let adjustedSampleSize = rawSampleSize;
  if (finiteN && finiteN > 0) {
    adjustedSampleSize = Math.ceil(rawSampleSize / (1 + (rawSampleSize - 1) / finiteN));
  }
  const finalSampleWithDropout = Math.ceil(adjustedSampleSize / (1 - dropOutRate / 100));

  // Calculation for Two Proportions
  const p1 = parseFloat(p1Val) || 0.01;
  const p2 = parseFloat(p2Val) || 0.01;
  const pBar = (p1 + p2) / 2;
  const Z_alpha = confidenceLevel;
  const Z_beta = power;

  const numeratorTwoProps = Math.pow(
    Z_alpha * Math.sqrt(2 * pBar * (1 - pBar)) +
    Z_beta * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2)),
    2
  );
  const diffP = Math.abs(p1 - p2);
  const sampleSizePerGroup = diffP > 0 ? Math.ceil(numeratorTwoProps / Math.pow(diffP, 2)) : 0;
  const totalTwoGroupSample = sampleSizePerGroup * 2;
  const finalTwoGroupWithDropout = Math.ceil(totalTwoGroupSample / (1 - dropOutRate / 100));

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Tab select */}
      <div className="flex gap-1.5 p-1 bg-gray-200/80 rounded-2xl overflow-x-auto">
        <button
          onClick={() => { setCalcType('single_prop'); if (soundEnabled) sound.playClick(); }}
          className={`flex-1 min-w-[120px] py-2 px-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap text-center ${
            calcType === 'single_prop'
              ? 'bg-amber-500 text-white shadow-[0_2px_0_#d97706]'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          📊 Ước Tính 1 Tỷ Lệ
        </button>
        <button
          onClick={() => { setCalcType('two_props'); if (soundEnabled) sound.playClick(); }}
          className={`flex-1 min-w-[120px] py-2 px-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap text-center ${
            calcType === 'two_props'
              ? 'bg-purple-500 text-white shadow-[0_2px_0_#7e22ce]'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          👥 So Sánh 2 Tỷ Lệ
        </button>
      </div>

      {calcType === 'single_prop' ? (
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          <div className="bg-white rounded-3xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm space-y-3.5 sm:space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-black text-amber-600 flex items-center gap-2">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>Nghiên Cứu Mô Tả 1 Tỷ Lệ</span>
              </h3>
              <button
                onClick={() => { setPVal('0.20'); setDVal('0.05'); setConfidenceLevel(1.96); setPopFinite(''); }}
                className="text-[11px] sm:text-xs text-gray-500 hover:text-amber-600 font-bold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Mặc định
              </button>
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-extrabold text-gray-600 uppercase mb-1">
                Tỷ lệ ước tính từ y văn trước (p)
              </label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                max="0.99"
                value={pVal}
                onChange={(e) => setPVal(e.target.value)}
                className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 border-2 border-gray-200 rounded-2xl font-bold text-base sm:text-lg focus:outline-none focus:border-amber-500"
              />
              <span className="text-[10px] text-gray-400 mt-0.5 block">
                *(Nếu chưa rõ trong y văn, thường chọn p = 0.5)
              </span>
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-extrabold text-gray-600 uppercase mb-1">
                Sai số tuyệt đối mong muốn (d)
              </label>
              <input
                type="number"
                step="0.01"
                min="0.005"
                max="0.2"
                value={dVal}
                onChange={(e) => setDVal(e.target.value)}
                className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 border-2 border-gray-200 rounded-2xl font-bold text-base sm:text-lg focus:outline-none focus:border-amber-500"
              />
              <span className="text-[10px] text-gray-400 mt-0.5 block">
                *(Thường lấy d = 0.05 tức ±5%, hoặc d = 0.03 tức ±3%)
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              <div>
                <label className="block text-[10px] sm:text-xs font-extrabold text-gray-600 uppercase mb-1">
                  Độ tin cậy (1 - α)
                </label>
                <select
                  value={confidenceLevel}
                  onChange={(e) => setConfidenceLevel(parseFloat(e.target.value))}
                  className="w-full px-2.5 py-2 sm:px-3 sm:py-2.5 border-2 border-gray-200 rounded-xl font-bold text-xs sm:text-sm bg-white focus:outline-none focus:border-amber-500"
                >
                  <option value={1.96}>95% (Z = 1.96)</option>
                  <option value={2.58}>99% (Z = 2.58)</option>
                  <option value={1.645}>90% (Z = 1.645)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] sm:text-xs font-extrabold text-gray-600 uppercase mb-1">
                  Dự phòng mất mẫu
                </label>
                <select
                  value={dropOutRate}
                  onChange={(e) => setDropOutRate(parseInt(e.target.value))}
                  className="w-full px-2.5 py-2 sm:px-3 sm:py-2.5 border-2 border-gray-200 rounded-xl font-bold text-xs sm:text-sm bg-white focus:outline-none focus:border-amber-500"
                >
                  <option value={0}>0%</option>
                  <option value={5}>5%</option>
                  <option value={10}>10% (Chuẩn)</option>
                  <option value={15}>15%</option>
                  <option value={20}>20%</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-extrabold text-gray-600 uppercase mb-1">
                Quy mô quần thể N (Hữu hạn)
              </label>
              <input
                type="number"
                value={popFinite}
                onChange={(e) => setPopFinite(e.target.value)}
                placeholder="Để trống nếu quần thể vô hạn (> 10.000)"
                className="w-full px-3.5 py-2 sm:px-4 sm:py-2.5 border-2 border-gray-200 rounded-xl font-bold text-xs sm:text-sm focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              onClick={handleCalculateSound}
              className="w-full py-3 sm:py-3.5 bg-amber-500 hover:bg-amber-600 text-white font-black rounded-2xl border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer text-xs sm:text-sm"
            >
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
              Tính Cỡ Mẫu Nghiên Cứu
            </button>
          </div>

          {/* Result Output */}
          <div className="bg-amber-50 border-2 border-amber-200 rounded-3xl p-4 sm:p-6 flex flex-col justify-between space-y-3.5 sm:space-y-4">
            <div>
              <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full">
                Cỡ Mẫu Tối Thiểu
              </span>

              <div className="mt-3 sm:mt-4 flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-black text-amber-600">
                  {finalSampleWithDropout}
                </span>
                <span className="text-sm sm:text-base font-bold text-amber-900">
                  đối tượng
                </span>
              </div>

              <div className="mt-1 text-[11px] sm:text-xs text-amber-700">
                (Lý thuyết: <strong>{adjustedSampleSize}</strong> + dự phòng {dropOutRate}%: <strong>+{finalSampleWithDropout - adjustedSampleSize}</strong> mẫu)
              </div>

              <div className="mt-3 sm:mt-4 p-3.5 sm:p-4 bg-white rounded-2xl border border-amber-200 text-xs sm:text-sm space-y-1.5">
                <p className="font-bold text-amber-950 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-amber-600 shrink-0" />
                  Công thức áp dụng:
                </p>
                <p className="font-mono text-[11px] sm:text-xs bg-gray-50 p-2 rounded-lg text-gray-700">
                  n = Z²(1-α/2) × [p(1-p)] / d² = ({Z}² × {p} × {(1-p).toFixed(2)}) / {d}²
                </p>
                <p className="text-gray-700 text-[11px] sm:text-xs leading-relaxed">
                  👉 <strong>Kết luận:</strong> Bạn cần thu thập tối thiểu <strong>{finalSampleWithDropout}</strong> đối tượng nghiên cứu.
                </p>
              </div>
            </div>

            <div className="text-[11px] sm:text-xs text-amber-900 font-medium bg-amber-100/80 p-2.5 sm:p-3 rounded-xl flex items-start gap-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
              <span>
                Trích dẫn công thức này vào mục <em>&ldquo;Đối tượng và Phương pháp chọn mẫu&rdquo;</em> trong đề cương luận văn!
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          <div className="bg-white rounded-3xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm space-y-3.5 sm:space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-black text-purple-600 flex items-center gap-2">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>So Sánh 2 Tỷ Lệ (2 Nhóm)</span>
              </h3>
              <button
                onClick={() => { setP1Val('0.30'); setP2Val('0.15'); setPower(0.84); }}
                className="text-[11px] sm:text-xs text-gray-500 hover:text-purple-600 font-bold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Mặc định
              </button>
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-extrabold text-gray-600 uppercase mb-1">
                Tỷ lệ kỳ vọng ở nhóm 1 (p₁)
              </label>
              <input
                type="number"
                step="0.01"
                value={p1Val}
                onChange={(e) => setP1Val(e.target.value)}
                className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 border-2 border-gray-200 rounded-2xl font-bold text-base sm:text-lg focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-extrabold text-gray-600 uppercase mb-1">
                Tỷ lệ kỳ vọng ở nhóm 2 (p₂)
              </label>
              <input
                type="number"
                step="0.01"
                value={p2Val}
                onChange={(e) => setP2Val(e.target.value)}
                className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 border-2 border-gray-200 rounded-2xl font-bold text-base sm:text-lg focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              <div>
                <label className="block text-[10px] sm:text-xs font-extrabold text-gray-600 uppercase mb-1">
                  Độ tin cậy (1 - α)
                </label>
                <select
                  value={confidenceLevel}
                  onChange={(e) => setConfidenceLevel(parseFloat(e.target.value))}
                  className="w-full px-2.5 py-2 sm:px-3 sm:py-2.5 border-2 border-gray-200 rounded-xl font-bold text-xs sm:text-sm bg-white focus:outline-none focus:border-purple-500"
                >
                  <option value={1.96}>95% (α = 0.05)</option>
                  <option value={2.58}>99% (α = 0.01)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] sm:text-xs font-extrabold text-gray-600 uppercase mb-1">
                  Lực mẫu (1 - β)
                </label>
                <select
                  value={power}
                  onChange={(e) => setPower(parseFloat(e.target.value))}
                  className="w-full px-2.5 py-2 sm:px-3 sm:py-2.5 border-2 border-gray-200 rounded-xl font-bold text-xs sm:text-sm bg-white focus:outline-none focus:border-purple-500"
                >
                  <option value={0.84}>80% (Power = 0.80)</option>
                  <option value={1.28}>90% (Power = 0.90)</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleCalculateSound}
              className="w-full py-3 sm:py-3.5 bg-purple-500 hover:bg-purple-600 text-white font-black rounded-2xl border-b-4 border-purple-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer text-xs sm:text-sm"
            >
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
              Tính Cỡ Mẫu Cho 2 Nhóm
            </button>
          </div>

          <div className="bg-purple-50 border-2 border-purple-200 rounded-3xl p-4 sm:p-6 flex flex-col justify-between space-y-3.5 sm:space-y-4">
            <div>
              <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-purple-800 bg-purple-100 px-2.5 py-1 rounded-full">
                Cỡ Mẫu Cần Thiết (2 Nhóm)
              </span>

              <div className="mt-3 sm:mt-4 grid grid-cols-2 gap-2 sm:gap-3">
                <div className="bg-white p-3 sm:p-4 rounded-2xl border border-purple-200">
                  <div className="text-[11px] sm:text-xs text-gray-500 font-bold">Mỗi nhóm (n₁ = n₂)</div>
                  <div className="text-2xl sm:text-3xl font-black text-purple-600 mt-1">{sampleSizePerGroup}</div>
                  <div className="text-[10px] sm:text-[11px] text-gray-400">mẫu / nhóm</div>
                </div>

                <div className="bg-white p-3 sm:p-4 rounded-2xl border border-purple-200">
                  <div className="text-[11px] sm:text-xs text-gray-500 font-bold">Tổng cả 2 nhóm (N)</div>
                  <div className="text-2xl sm:text-3xl font-black text-purple-700 mt-1">{totalTwoGroupSample}</div>
                  <div className="text-[10px] sm:text-[11px] text-gray-400">tổng cộng</div>
                </div>
              </div>

              <div className="mt-3 sm:mt-4 p-3.5 sm:p-4 bg-white rounded-2xl border border-purple-200 text-xs sm:text-sm space-y-1.5">
                <p className="font-bold text-purple-950 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-purple-600 shrink-0" />
                  Diễn giải:
                </p>
                <p className="text-gray-700 text-[11px] sm:text-xs leading-relaxed">
                  👉 Để phát hiện sự khác biệt giữa tỷ lệ <strong>{(p1*100).toFixed(0)}%</strong> và <strong>{(p2*100).toFixed(0)}%</strong> với lực mẫu <strong>{(power === 0.84 ? '80%' : '90%')}</strong>, mỗi nhóm cần tối thiểu <strong>{sampleSizePerGroup}</strong> người (Tổng 2 nhóm: <strong>{totalTwoGroupSample}</strong> người).
                </p>
              </div>
            </div>

            <div className="text-[11px] sm:text-xs text-purple-800 font-medium bg-purple-100/80 p-2.5 sm:p-3 rounded-xl">
              💡 <strong>Thiết kế phù hợp:</strong> Nghiên cứu Bệnh - Chứng hoặc Thử nghiệm Lâm sàng.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
