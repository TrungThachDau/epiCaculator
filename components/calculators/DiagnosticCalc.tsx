'use client';

import React, { useState } from 'react';
import { Activity, Sparkles, BookOpen, RotateCcw, Check, X, ShieldCheck, Target } from 'lucide-react';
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
    <div className="space-y-6">
      {/* Preset Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-sky-50/70 p-3.5 rounded-2xl border border-sky-200">
        <div className="flex items-center gap-2">
          <span className="text-xs font-black uppercase text-sky-800">Ví dụ thực tế:</span>
          <button
            onClick={() => loadPreset('rapid')}
            className="px-3 py-1.5 bg-white border border-sky-300 rounded-xl text-xs font-bold text-sky-700 hover:bg-sky-100 transition-colors cursor-pointer"
          >
            🧪 Test nhanh kháng nguyên (Sàng lọc)
          </button>
          <button
            onClick={() => loadPreset('pcr')}
            className="px-3 py-1.5 bg-white border border-sky-300 rounded-xl text-xs font-bold text-sky-700 hover:bg-sky-100 transition-colors cursor-pointer"
          >
            🔬 RT-PCR Tiêu Chuẩn Vàng (Chẩn đoán)
          </button>
        </div>
        <button
          onClick={() => { setTp('90'); setFp('15'); setFn('10'); setTn('185'); }}
          className="text-xs font-bold text-gray-500 hover:text-sky-700 flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Mặc định
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Diagnostic Input Matrix */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-sm space-y-4">
          <h3 className="text-lg font-black text-gray-800 flex items-center gap-2">
            <Activity className="w-5 h-5 text-sky-600" />
            Ma Trận Kiểm Định Chẩn Đoán (Gold Standard)
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-center border-collapse text-sm">
              <thead>
                <tr>
                  <th className="p-2 border-b-2 border-gray-200"></th>
                  <th className="p-2 border-b-2 border-gray-200 bg-rose-50 text-rose-700 font-extrabold rounded-t-xl">
                    Tiêu chuẩn vàng: CÓ BỆNH (D+)
                  </th>
                  <th className="p-2 border-b-2 border-gray-200 bg-emerald-50 text-emerald-700 font-extrabold rounded-t-xl">
                    Tiêu chuẩn vàng: KHÔNG BỆNH (D-)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-2 font-extrabold text-gray-700 bg-amber-50 text-left rounded-l-xl">
                    Test (+) Dương tính
                  </td>
                  <td className="p-2 bg-emerald-100/50">
                    <input
                      type="number"
                      value={tp}
                      onChange={(e) => setTp(e.target.value)}
                      className="w-20 sm:w-24 text-center py-2 border-2 border-emerald-400 focus:border-emerald-600 rounded-xl font-black text-lg bg-white text-emerald-800 focus:outline-none"
                    />
                    <div className="text-[11px] text-emerald-700 font-bold mt-0.5">TP (Dương thật)</div>
                  </td>
                  <td className="p-2 bg-rose-100/50">
                    <input
                      type="number"
                      value={fp}
                      onChange={(e) => setFp(e.target.value)}
                      className="w-20 sm:w-24 text-center py-2 border-2 border-rose-300 focus:border-rose-500 rounded-xl font-black text-lg bg-white text-rose-700 focus:outline-none"
                    />
                    <div className="text-[11px] text-rose-700 font-bold mt-0.5">FP (Dương giả)</div>
                  </td>
                </tr>

                <tr>
                  <td className="p-2 font-extrabold text-gray-700 bg-slate-50 text-left rounded-l-xl">
                    Test (-) Âm tính
                  </td>
                  <td className="p-2 bg-rose-100/50">
                    <input
                      type="number"
                      value={fn}
                      onChange={(e) => setFn(e.target.value)}
                      className="w-20 sm:w-24 text-center py-2 border-2 border-rose-300 focus:border-rose-500 rounded-xl font-black text-lg bg-white text-rose-700 focus:outline-none"
                    />
                    <div className="text-[11px] text-rose-700 font-bold mt-0.5">FN (Âm giả)</div>
                  </td>
                  <td className="p-2 bg-emerald-100/50">
                    <input
                      type="number"
                      value={tn}
                      onChange={(e) => setTn(e.target.value)}
                      className="w-20 sm:w-24 text-center py-2 border-2 border-emerald-400 focus:border-emerald-600 rounded-xl font-black text-lg bg-white text-emerald-800 focus:outline-none"
                    />
                    <div className="text-[11px] text-emerald-700 font-bold mt-0.5">TN (Âm thật)</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Quick counts */}
          <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1">
            <div className="p-2 bg-gray-50 rounded-xl font-bold text-gray-600">
              Tổng ca bệnh: <span className="text-gray-900 font-black">{totalDiseased}</span>
            </div>
            <div className="p-2 bg-gray-50 rounded-xl font-bold text-gray-600">
              Tổng ca khỏe: <span className="text-gray-900 font-black">{totalHealthy}</span>
            </div>
            <div className="p-2 bg-sky-50 rounded-xl font-bold text-sky-700">
              Tổng số mẫu N: <span className="text-sky-900 font-black">{totalN}</span>
            </div>
          </div>

          <button
            onClick={handleCalculateSound}
            className="w-full py-3.5 bg-sky-500 hover:bg-sky-600 text-white font-black rounded-2xl border-b-4 border-sky-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <Sparkles className="w-5 h-5" />
            Tính Độ Nhạy & Độ Đặc Hiệu
          </button>
        </div>

        {/* Diagnostic Results Cards */}
        <div className="lg:col-span-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            {/* Sensitivity */}
            <div className="bg-white border-2 border-emerald-300 rounded-3xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Độ Nhạy (Se)
                </span>
                <span className="text-[11px] font-bold text-gray-400">TP / (TP + FN)</span>
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-black text-emerald-600">
                  {sensitivity.toFixed(1)}%
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Khả năng phát hiện đúng người có bệnh.
              </p>
            </div>

            {/* Specificity */}
            <div className="bg-white border-2 border-sky-300 rounded-3xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-sky-700 bg-sky-50 px-2.5 py-1 rounded-lg flex items-center gap-1">
                  <Target className="w-3.5 h-3.5" /> Độ Đặc Hiệu (Sp)
                </span>
                <span className="text-[11px] font-bold text-gray-400">TN / (TN + FP)</span>
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-black text-sky-600">
                  {specificity.toFixed(1)}%
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Khả năng nhận diện đúng người khỏe mạnh.
              </p>
            </div>

            {/* PPV */}
            <div className="bg-white border-2 border-purple-200 rounded-3xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-purple-700 bg-purple-50 px-2.5 py-1 rounded-lg">
                  GTTĐ Dương (PPV)
                </span>
                <span className="text-[11px] font-bold text-gray-400">TP / (TP + FP)</span>
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-black text-purple-600">
                  {ppv.toFixed(1)}%
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Xác suất có bệnh khi test cho kết quả (+).
              </p>
            </div>

            {/* NPV */}
            <div className="bg-white border-2 border-amber-200 rounded-3xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg">
                  GTTĐ Âm (NPV)
                </span>
                <span className="text-[11px] font-bold text-gray-400">TN / (TN + FN)</span>
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-black text-amber-600">
                  {npv.toFixed(1)}%
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Xác suất không bệnh khi test cho kết quả (-).
              </p>
            </div>
          </div>

          {/* Likelihood Ratios & Accuracy */}
          <div className="bg-white border-2 border-gray-200 rounded-3xl p-5">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-2.5 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="text-[11px] text-gray-500 font-bold">Tỷ số khả dĩ dương (LR+)</div>
                <div className="text-base font-black text-gray-800 mt-0.5">{lrPlus > 0 ? lrPlus.toFixed(2) : '—'}</div>
              </div>
              <div className="p-2.5 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="text-[11px] text-gray-500 font-bold">Tỷ số khả dĩ âm (LR-)</div>
                <div className="text-base font-black text-gray-800 mt-0.5">{lrMinus > 0 ? lrMinus.toFixed(2) : '—'}</div>
              </div>
              <div className="p-2.5 bg-emerald-50 rounded-2xl border border-emerald-100">
                <div className="text-[11px] text-emerald-700 font-bold">Độ chính xác chung</div>
                <div className="text-base font-black text-emerald-800 mt-0.5">{accuracy.toFixed(1)}%</div>
              </div>
            </div>
          </div>

          {/* Clinical interpretation guide */}
          <div className="bg-sky-50 border-2 border-sky-200 rounded-3xl p-5 space-y-2 text-xs sm:text-sm text-sky-950">
            <h4 className="font-black flex items-center gap-1.5 text-sky-900">
              <BookOpen className="w-4 h-4 text-sky-600" />
              Quy luật chọn Test trong Y học Dự phòng:
            </h4>
            <p>
              • <strong>Sàng lọc cộng đồng (Screening):</strong> Cần chọn test có <strong>Độ nhạy (Se) rất cao</strong> để không bỏ sót bất kỳ ca bệnh nào (SpIn & SnOut rule).
            </p>
            <p>
              • <strong>Khẳng định chẩn đoán (Confirmation):</strong> Cần test có <strong>Độ đặc hiệu (Sp) rất cao</strong> để tránh chẩn đoán nhầm (dương tính giả).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
