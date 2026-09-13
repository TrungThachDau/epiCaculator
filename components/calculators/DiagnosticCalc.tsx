'use client';

import React, { useState } from 'react';
import { Activity, Sparkles, BookOpen, RotateCcw, ShieldCheck, Target } from 'lucide-react';
import { sound } from '@/utils/sound';
import { triggerConfetti } from '@/utils/confetti';

export const DiagnosticCalc: React.FC<{ soundEnabled: boolean }> = ({ soundEnabled }) => {
  // Diagnostic matrix:
  //                    Thực sự CÓ BỆNH (D+)     Thực sự KHÔNG BỆNH (D-)
  // Test Dương tính (T+)       TP (a)                   FP (b)
  // Test Âm tính (T-)          FN (c)                   TN (d)

  const [tp, setTp] = useState<string>('90'); // True Positive
  const [fp, setFp] = useState<string>('15'); // False Positive
  const [fn, setFn] = useState<string>('10'); // False Negative
  const [tn, setTn] = useState<string>('185'); // True Negative

  const numTP = parseFloat(tp) || 0;
  const numFP = parseFloat(fp) || 0;
  const numFN = parseFloat(fn) || 0;
  const numTN = parseFloat(tn) || 0;

  const totalDiseased = numTP + numFN;
  const totalHealthy = numFP + numTN;
  const totalTestPositive = numTP + numFP;
  const totalTestNegative = numFN + numTN;
  const totalN = totalDiseased + totalHealthy;

  // Sensitivity & Specificity
  const sensitivity = totalDiseased > 0 ? (numTP / totalDiseased) * 100 : 0;
  const specificity = totalHealthy > 0 ? (numTN / totalHealthy) * 100 : 0;

  // PPV & NPV
  const ppv = totalTestPositive > 0 ? (numTP / totalTestPositive) * 100 : 0;
  const npv = totalTestNegative > 0 ? (numTN / totalTestNegative) * 100 : 0;

  // Likelihood ratios
  const lrPlus = (specificity < 100 && (100 - specificity) > 0)
    ? (sensitivity / (100 - specificity))
    : 0;
  const lrMinus = (specificity > 0)
    ? ((100 - sensitivity) / specificity)
    : 0;

  // Overall Accuracy
  const accuracy = totalN > 0 ? ((numTP + numTN) / totalN) * 100 : 0;

  const handleCalculateSound = () => {
    if (soundEnabled) sound.playCalculate();
    triggerConfetti();
  };

  const loadPreset = (type: 'rapid' | 'pcr') => {
    if (type === 'rapid') {
      setTp('85');
      setFp('20');
      setFn('15');
      setTn('280');
    } else {
      setTp('98');
      setFp('2');
      setFn('2');
      setTn('298');
    }
    if (soundEnabled) sound.playClick();
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Preset Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 bg-sky-50/80 p-3 sm:p-3.5 rounded-2xl border border-sky-200">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
          <span className="text-[10px] sm:text-xs font-black uppercase text-sky-800 shrink-0">Ví dụ thực tế:</span>
          <button
            onClick={() => loadPreset('rapid')}
            className="px-2.5 py-1 bg-white border border-sky-300 rounded-lg text-[11px] sm:text-xs font-bold text-sky-700 hover:bg-sky-100 transition-colors cursor-pointer"
          >
            🧪 Test nhanh (Sàng lọc)
          </button>
          <button
            onClick={() => loadPreset('pcr')}
            className="px-2.5 py-1 bg-white border border-sky-300 rounded-lg text-[11px] sm:text-xs font-bold text-sky-700 hover:bg-sky-100 transition-colors cursor-pointer"
          >
            🔬 RT-PCR (Chuẩn Vàng)
          </button>
        </div>
        <button
          onClick={() => { setTp('90'); setFp('15'); setFn('10'); setTn('185'); }}
          className="text-[11px] sm:text-xs font-bold text-gray-500 hover:text-sky-700 flex items-center gap-1 self-end sm:self-auto cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" /> Đặt lại
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-4 sm:gap-6">
        {/* Diagnostic Input Matrix */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm space-y-3.5 sm:space-y-4">
          <h3 className="text-base sm:text-lg font-black text-gray-800 flex items-center gap-2">
            <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-sky-600 shrink-0" />
            <span>Ma Trận Kiểm Định Chẩn Đoán</span>
          </h3>

          <div className="overflow-x-auto -mx-1 sm:mx-0">
            <table className="w-full text-center border-collapse text-xs sm:text-sm">
              <thead>
                <tr>
                  <th className="p-1 sm:p-2 border-b-2 border-gray-200"></th>
                  <th className="p-1 sm:p-2 border-b-2 border-gray-200 bg-rose-50 text-rose-700 font-extrabold rounded-t-xl text-[11px] sm:text-xs leading-tight">
                    Chuẩn vàng (D+)
                    <span className="block text-[9px] sm:text-[10px] font-normal text-rose-500">Có Bệnh</span>
                  </th>
                  <th className="p-1 sm:p-2 border-b-2 border-gray-200 bg-emerald-50 text-emerald-700 font-extrabold rounded-t-xl text-[11px] sm:text-xs leading-tight">
                    Chuẩn vàng (D-)
                    <span className="block text-[9px] sm:text-[10px] font-normal text-emerald-500">Khỏe Mạnh</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-1 sm:p-2 font-extrabold text-gray-700 bg-amber-50 text-left rounded-l-xl text-[11px] sm:text-xs">
                    Test (+) Dương
                  </td>
                  <td className="p-1 sm:p-2 bg-emerald-100/50">
                    <input
                      type="number"
                      value={tp}
                      onChange={(e) => setTp(e.target.value)}
                      className="w-14 sm:w-20 text-center py-1.5 sm:py-2 border-2 border-emerald-400 focus:border-emerald-600 rounded-xl font-black text-base sm:text-lg bg-white text-emerald-800 focus:outline-none"
                    />
                    <div className="text-[9px] sm:text-[10px] text-emerald-700 font-bold mt-0.5">TP (Dương thật)</div>
                  </td>
                  <td className="p-1 sm:p-2 bg-rose-100/50">
                    <input
                      type="number"
                      value={fp}
                      onChange={(e) => setFp(e.target.value)}
                      className="w-14 sm:w-20 text-center py-1.5 sm:py-2 border-2 border-rose-300 focus:border-rose-500 rounded-xl font-black text-base sm:text-lg bg-white text-rose-700 focus:outline-none"
                    />
                    <div className="text-[9px] sm:text-[10px] text-rose-700 font-bold mt-0.5">FP (Dương giả)</div>
                  </td>
                </tr>

                <tr>
                  <td className="p-1 sm:p-2 font-extrabold text-gray-700 bg-slate-50 text-left rounded-l-xl text-[11px] sm:text-xs">
                    Test (-) Âm
                  </td>
                  <td className="p-1 sm:p-2 bg-rose-100/50">
                    <input
                      type="number"
                      value={fn}
                      onChange={(e) => setFn(e.target.value)}
                      className="w-14 sm:w-20 text-center py-1.5 sm:py-2 border-2 border-rose-300 focus:border-rose-500 rounded-xl font-black text-base sm:text-lg bg-white text-rose-700 focus:outline-none"
                    />
                    <div className="text-[9px] sm:text-[10px] text-rose-700 font-bold mt-0.5">FN (Âm giả)</div>
                  </td>
                  <td className="p-1 sm:p-2 bg-emerald-100/50">
                    <input
                      type="number"
                      value={tn}
                      onChange={(e) => setTn(e.target.value)}
                      className="w-14 sm:w-20 text-center py-1.5 sm:py-2 border-2 border-emerald-400 focus:border-emerald-600 rounded-xl font-black text-base sm:text-lg bg-white text-emerald-800 focus:outline-none"
                    />
                    <div className="text-[9px] sm:text-[10px] text-emerald-700 font-bold mt-0.5">TN (Âm thật)</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Quick counts */}
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2 text-center text-[10px] sm:text-xs pt-1">
            <div className="p-1.5 sm:p-2 bg-gray-50 rounded-xl font-bold text-gray-600">
              Ca bệnh: <span className="text-gray-900 font-black">{totalDiseased}</span>
            </div>
            <div className="p-1.5 sm:p-2 bg-gray-50 rounded-xl font-bold text-gray-600">
              Ca khỏe: <span className="text-gray-900 font-black">{totalHealthy}</span>
            </div>
            <div className="p-1.5 sm:p-2 bg-sky-50 rounded-xl font-bold text-sky-700">
              Tổng N: <span className="text-sky-900 font-black">{totalN}</span>
            </div>
          </div>

          <button
            onClick={handleCalculateSound}
            className="w-full py-3 sm:py-3.5 bg-sky-500 hover:bg-sky-600 text-white font-black rounded-2xl border-b-4 border-sky-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer text-xs sm:text-sm"
          >
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            Tính Độ Nhạy & Độ Đặc Hiệu
          </button>
        </div>

        {/* Diagnostic Results Cards */}
        <div className="lg:col-span-6 space-y-3.5 sm:space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {/* Sensitivity */}
            <div className="bg-white border-2 border-emerald-300 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[10px] sm:text-xs font-black uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Se (Độ Nhạy)
                </span>
              </div>
              <div className="mt-2 sm:mt-3 flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-3xl font-black text-emerald-600">
                  {sensitivity.toFixed(1)}%
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-gray-600 mt-1">
                Phát hiện đúng người có bệnh.
              </p>
            </div>

            {/* Specificity */}
            <div className="bg-white border-2 border-sky-300 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[10px] sm:text-xs font-black uppercase text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md flex items-center gap-1">
                  <Target className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Sp (Đặc Hiệu)
                </span>
              </div>
              <div className="mt-2 sm:mt-3 flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-3xl font-black text-sky-600">
                  {specificity.toFixed(1)}%
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-gray-600 mt-1">
                Nhận diện đúng người khỏe mạnh.
              </p>
            </div>

            {/* PPV */}
            <div className="bg-white border-2 border-purple-200 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-sm">
              <span className="text-[10px] sm:text-xs font-black uppercase text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md">
                PPV (GTTĐ Dương)
              </span>
              <div className="mt-2 sm:mt-3 flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-3xl font-black text-purple-600">
                  {ppv.toFixed(1)}%
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-gray-600 mt-1">
                Xác suất có bệnh khi test (+).
              </p>
            </div>

            {/* NPV */}
            <div className="bg-white border-2 border-amber-200 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-sm">
              <span className="text-[10px] sm:text-xs font-black uppercase text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md">
                NPV (GTTĐ Âm)
              </span>
              <div className="mt-2 sm:mt-3 flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-3xl font-black text-amber-600">
                  {npv.toFixed(1)}%
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-gray-600 mt-1">
                Xác suất không bệnh khi test (-).
              </p>
            </div>
          </div>

          {/* Likelihood Ratios & Accuracy */}
          <div className="bg-white border-2 border-gray-200 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 bg-gray-50 rounded-xl border border-gray-100">
                <div className="text-[10px] text-gray-500 font-bold">Khả dĩ dương (LR+)</div>
                <div className="text-sm sm:text-base font-black text-gray-800 mt-0.5">{lrPlus > 0 ? lrPlus.toFixed(2) : '—'}</div>
              </div>
              <div className="p-2 bg-gray-50 rounded-xl border border-gray-100">
                <div className="text-[10px] text-gray-500 font-bold">Khả dĩ âm (LR-)</div>
                <div className="text-sm sm:text-base font-black text-gray-800 mt-0.5">{lrMinus > 0 ? lrMinus.toFixed(2) : '—'}</div>
              </div>
              <div className="p-2 bg-emerald-50 rounded-xl border border-emerald-100">
                <div className="text-[10px] text-emerald-700 font-bold">Độ chính xác</div>
                <div className="text-sm sm:text-base font-black text-emerald-800 mt-0.5">{accuracy.toFixed(1)}%</div>
              </div>
            </div>
          </div>

          {/* Clinical interpretation guide */}
          <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 space-y-1.5 text-xs sm:text-sm text-sky-950">
            <h4 className="font-black flex items-center gap-1.5 text-sky-900 text-xs sm:text-sm">
              <BookOpen className="w-4 h-4 text-sky-600 shrink-0" />
              Quy tắc chọn Test Dịch tễ:
            </h4>
            <p className="text-[11px] sm:text-xs leading-relaxed">
              • <strong>Sàng lọc cộng đồng:</strong> Chọn test có <strong>Độ nhạy (Se) cao</strong> để không bỏ sót ca bệnh (SnOut).
            </p>
            <p className="text-[11px] sm:text-xs leading-relaxed">
              • <strong>Khẳng định chẩn đoán:</strong> Chọn test có <strong>Độ đặc hiệu (Sp) cao</strong> để tránh dương tính giả (SpIn).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
