'use client';

import React, { useState } from 'react';
import { Table, Sparkles, BookOpen, RotateCcw, AlertCircle, CheckCircle2 } from 'lucide-react';
import { sound } from '@/utils/sound';
import { triggerConfetti } from '@/utils/confetti';

export const TwoByTwoCalc: React.FC<{ soundEnabled: boolean }> = ({ soundEnabled }) => {
  // 2x2 table values:
  //               Bệnh (+)      Bệnh (-)     Tổng
  // Phơi nhiễm (+)    a             b         a + b
  // Phơi nhiễm (-)    c             d         c + d
  // Tổng            a + c         b + d         N

  const [a, setA] = useState<string>('70'); // Exposed + Diseased
  const [b, setB] = useState<string>('30'); // Exposed + Non-diseased
  const [c, setC] = useState<string>('20'); // Unexposed + Diseased
  const [d, setD] = useState<string>('80'); // Unexposed + Non-diseased

  const numA = parseFloat(a) || 0;
  const numB = parseFloat(b) || 0;
  const numC = parseFloat(c) || 0;
  const numD = parseFloat(d) || 0;

  const totalExposed = numA + numB;
  const totalUnexposed = numC + numD;
  const totalDiseased = numA + numC;
  const totalNonDiseased = numB + numD;
  const totalN = totalExposed + totalUnexposed;

  // Rates in exposed and unexposed
  const riskExposed = totalExposed > 0 ? numA / totalExposed : 0;
  const riskUnexposed = totalUnexposed > 0 ? numC / totalUnexposed : 0;

  // Relative Risk (RR)
  const rr = riskUnexposed > 0 ? riskExposed / riskUnexposed : 0;
  const seLnRR = (numA > 0 && numC > 0 && totalExposed > 0 && totalUnexposed > 0)
    ? Math.sqrt((1 / numA - 1 / totalExposed) + (1 / numC - 1 / totalUnexposed))
    : 0;
  const rrLower = rr > 0 ? Math.exp(Math.log(rr) - 1.96 * seLnRR) : 0;
  const rrUpper = rr > 0 ? Math.exp(Math.log(rr) + 1.96 * seLnRR) : 0;

  // Odds Ratio (OR)
  const or = (numB * numC > 0) ? (numA * numD) / (numB * numC) : 0;
  const seLnOR = (numA > 0 && numB > 0 && numC > 0 && numD > 0)
    ? Math.sqrt(1 / numA + 1 / numB + 1 / numC + 1 / numD)
    : 0;
  const orLower = or > 0 ? Math.exp(Math.log(or) - 1.96 * seLnOR) : 0;
  const orUpper = or > 0 ? Math.exp(Math.log(or) + 1.96 * seLnOR) : 0;

  // Attributable Risk (AR / Risk Difference)
  const ar = riskExposed - riskUnexposed;
  const arPercent = rr > 1 ? ((rr - 1) / rr) * 100 : 0;

  // NNT / NNH
  const nnt = Math.abs(ar) > 0 ? Math.round(1 / Math.abs(ar)) : 0;

  // Chi-square (with standard formula)
  const chiNumerator = Math.pow(Math.abs(numA * numD - numB * numC), 2) * totalN;
  const chiDenominator = totalExposed * totalUnexposed * totalDiseased * totalNonDiseased;
  const chiSquare = chiDenominator > 0 ? chiNumerator / chiDenominator : 0;
  const isSignificant = chiSquare > 3.841; // p < 0.05 for df = 1

  const handleCalculateSound = () => {
    if (soundEnabled) sound.playCalculate();
    triggerConfetti();
  };

  const loadPreset = (type: 'smoking' | 'vaccine') => {
    if (type === 'smoking') {
      setA('84');
      setB('116');
      setC('14');
      setD('186');
    } else {
      setA('5');
      setB('195');
      setC('40');
      setD('160');
    }
    if (soundEnabled) sound.playClick();
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Preset Buttons */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 bg-emerald-50/80 p-3 sm:p-3.5 rounded-2xl border border-emerald-200">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
          <span className="text-[10px] sm:text-xs font-black uppercase text-emerald-800 shrink-0">Ví dụ mẫu:</span>
          <button
            onClick={() => loadPreset('smoking')}
            className="px-2.5 py-1 bg-white border border-emerald-300 rounded-lg text-[11px] sm:text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer"
          >
            🚬 Hút thuốc (RR {'>'} 1)
          </button>
          <button
            onClick={() => loadPreset('vaccine')}
            className="px-2.5 py-1 bg-white border border-emerald-300 rounded-lg text-[11px] sm:text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer"
          >
            💉 Vắc-xin (RR {'<'} 1)
          </button>
        </div>
        <button
          onClick={() => { setA('70'); setB('30'); setC('20'); setD('80'); }}
          className="text-[11px] sm:text-xs font-bold text-gray-500 hover:text-emerald-700 flex items-center gap-1 self-end sm:self-auto cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" /> Đặt lại
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-4 sm:gap-6">
        {/* 2x2 Matrix Input */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm space-y-3.5 sm:space-y-4">
          <h3 className="text-base sm:text-lg font-black text-gray-800 flex items-center gap-2">
            <Table className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 shrink-0" />
            <span>Bảng 2x2 Dịch Tễ Học</span>
          </h3>

          <div className="overflow-x-auto -mx-1 sm:mx-0">
            <table className="w-full text-center border-collapse text-xs sm:text-sm">
              <thead>
                <tr>
                  <th className="p-1 sm:p-2 border-b-2 border-gray-200"></th>
                  <th className="p-1 sm:p-2 border-b-2 border-gray-200 bg-rose-50 text-rose-700 font-extrabold rounded-t-xl text-[11px] sm:text-xs leading-tight">
                    Bệnh (+)
                    <span className="block text-[9px] sm:text-[10px] font-normal text-rose-500">Diseased</span>
                  </th>
                  <th className="p-1 sm:p-2 border-b-2 border-gray-200 bg-emerald-50 text-emerald-700 font-extrabold rounded-t-xl text-[11px] sm:text-xs leading-tight">
                    Không Bệnh (-)
                    <span className="block text-[9px] sm:text-[10px] font-normal text-emerald-500">Healthy</span>
                  </th>
                  <th className="p-1 sm:p-2 border-b-2 border-gray-200 text-gray-500 font-bold text-[11px] sm:text-xs">
                    Tổng
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-1 sm:p-2 font-extrabold text-gray-700 bg-amber-50 text-left rounded-l-xl text-[11px] sm:text-xs leading-tight">
                    Phơi nhiễm (+)
                    <span className="block text-[9px] sm:text-[10px] font-normal text-amber-600">Exposed</span>
                  </td>
                  <td className="p-1 sm:p-2 bg-rose-50/50">
                    <input
                      type="number"
                      value={a}
                      onChange={(e) => setA(e.target.value)}
                      className="w-14 sm:w-20 text-center py-1.5 sm:py-2 border-2 border-rose-300 focus:border-rose-500 rounded-xl font-black text-base sm:text-lg bg-white text-rose-700 focus:outline-none"
                    />
                    <div className="text-[9px] sm:text-[10px] text-gray-400 font-bold mt-0.5">ô (a)</div>
                  </td>
                  <td className="p-1 sm:p-2 bg-emerald-50/50">
                    <input
                      type="number"
                      value={b}
                      onChange={(e) => setB(e.target.value)}
                      className="w-14 sm:w-20 text-center py-1.5 sm:py-2 border-2 border-emerald-300 focus:border-emerald-500 rounded-xl font-black text-base sm:text-lg bg-white text-emerald-700 focus:outline-none"
                    />
                    <div className="text-[9px] sm:text-[10px] text-gray-400 font-bold mt-0.5">ô (b)</div>
                  </td>
                  <td className="p-1 sm:p-2 font-black text-gray-700 bg-gray-50 rounded-r-xl text-xs sm:text-sm">
                    {totalExposed}
                    <div className="text-[9px] sm:text-[10px] text-gray-400 font-normal">a+b</div>
                  </td>
                </tr>

                <tr>
                  <td className="p-1 sm:p-2 font-extrabold text-gray-700 bg-slate-50 text-left rounded-l-xl text-[11px] sm:text-xs leading-tight">
                    Ko Phơi nhiễm (-)
                    <span className="block text-[9px] sm:text-[10px] font-normal text-slate-500">Unexposed</span>
                  </td>
                  <td className="p-1 sm:p-2 bg-rose-50/50">
                    <input
                      type="number"
                      value={c}
                      onChange={(e) => setC(e.target.value)}
                      className="w-14 sm:w-20 text-center py-1.5 sm:py-2 border-2 border-rose-300 focus:border-rose-500 rounded-xl font-black text-base sm:text-lg bg-white text-rose-700 focus:outline-none"
                    />
                    <div className="text-[9px] sm:text-[10px] text-gray-400 font-bold mt-0.5">ô (c)</div>
                  </td>
                  <td className="p-1 sm:p-2 bg-emerald-50/50">
                    <input
                      type="number"
                      value={d}
                      onChange={(e) => setD(e.target.value)}
                      className="w-14 sm:w-20 text-center py-1.5 sm:py-2 border-2 border-emerald-300 focus:border-emerald-500 rounded-xl font-black text-base sm:text-lg bg-white text-emerald-700 focus:outline-none"
                    />
                    <div className="text-[9px] sm:text-[10px] text-gray-400 font-bold mt-0.5">ô (d)</div>
                  </td>
                  <td className="p-1 sm:p-2 font-black text-gray-700 bg-gray-50 rounded-r-xl text-xs sm:text-sm">
                    {totalUnexposed}
                    <div className="text-[9px] sm:text-[10px] text-gray-400 font-normal">c+d</div>
                  </td>
                </tr>

                <tr className="border-t-2 border-gray-300">
                  <td className="p-1 sm:p-2 font-bold text-gray-500 text-left text-[11px] sm:text-xs">
                    Tổng cột
                  </td>
                  <td className="p-1 sm:p-2 font-black text-rose-700 bg-rose-50 rounded-b-xl text-xs sm:text-sm">
                    {totalDiseased}
                    <div className="text-[9px] sm:text-[10px] text-gray-400 font-normal">a+c</div>
                  </td>
                  <td className="p-1 sm:p-2 font-black text-emerald-700 bg-emerald-50 rounded-b-xl text-xs sm:text-sm">
                    {totalNonDiseased}
                    <div className="text-[9px] sm:text-[10px] text-gray-400 font-normal">b+d</div>
                  </td>
                  <td className="p-1 sm:p-2 font-black text-sky-700 bg-sky-100 rounded-b-xl text-xs sm:text-sm">
                    {totalN}
                    <div className="text-[9px] sm:text-[10px] text-sky-600 font-normal">N</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <button
            onClick={handleCalculateSound}
            className="w-full py-3 sm:py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-2xl border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer text-xs sm:text-sm"
          >
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            Tính Toán Chỉ Số Ngay
          </button>
        </div>

        {/* Results Overview */}
        <div className="lg:col-span-6 space-y-3.5 sm:space-y-4">
          {/* Main indicators cards */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {/* Relative Risk */}
            <div className="bg-white border-2 border-sky-200 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-sm">
              <span className="text-[10px] sm:text-xs font-black uppercase text-sky-600 bg-sky-50 px-2 py-0.5 rounded-md">
                Thuần tập (Cohort)
              </span>
              <div className="mt-2 sm:mt-3 flex items-baseline gap-1.5">
                <span className="text-xs font-extrabold text-gray-500">RR =</span>
                <span className="text-2xl sm:text-3xl font-black text-sky-600">
                  {rr.toFixed(2)}
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-gray-600 mt-1 font-mono">
                95% CI: [{rrLower.toFixed(2)} - {rrUpper.toFixed(2)}]
              </p>
              <div className="mt-1.5 text-[11px] sm:text-xs text-gray-500 font-medium">
                {rr > 1 ? '🔥 Tăng nguy cơ' : rr < 1 ? '🛡️ Yếu tố bảo vệ' : '⚖️ Không liên quan'}
              </div>
            </div>

            {/* Odds Ratio */}
            <div className="bg-white border-2 border-purple-200 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-sm">
              <span className="text-[10px] sm:text-xs font-black uppercase text-purple-600 bg-purple-50 px-2 py-0.5 rounded-md">
                Bệnh - Chứng
              </span>
              <div className="mt-2 sm:mt-3 flex items-baseline gap-1.5">
                <span className="text-xs font-extrabold text-gray-500">OR =</span>
                <span className="text-2xl sm:text-3xl font-black text-purple-600">
                  {or.toFixed(2)}
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-gray-600 mt-1 font-mono">
                95% CI: [{orLower.toFixed(2)} - {orUpper.toFixed(2)}]
              </p>
              <div className="mt-1.5 text-[11px] sm:text-xs text-gray-500 font-medium">
                {or > 1 ? '📈 Chênh cao hơn' : or < 1 ? '📉 Chênh thấp hơn' : '⚖️ Chênh bằng nhau'}
              </div>
            </div>
          </div>

          {/* Secondary indicators (AR, AR%, NNT, Chi-square) */}
          <div className="bg-white border-2 border-gray-200 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 space-y-3">
            <h4 className="text-[10px] sm:text-xs font-extrabold uppercase text-gray-500">
              Chỉ số bổ sung & Thống kê
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              <div className="p-2 bg-gray-50 rounded-xl border border-gray-100">
                <div className="text-[10px] text-gray-500 font-bold">Nguy cơ quy trách (AR)</div>
                <div className="text-sm sm:text-base font-black text-gray-800 mt-0.5">{(ar * 100).toFixed(1)}%</div>
              </div>
              <div className="p-2 bg-gray-50 rounded-xl border border-gray-100">
                <div className="text-[10px] text-gray-500 font-bold">Quy trách % (AR%)</div>
                <div className="text-sm sm:text-base font-black text-gray-800 mt-0.5">{arPercent.toFixed(1)}%</div>
              </div>
              <div className="p-2 bg-gray-50 rounded-xl border border-gray-100">
                <div className="text-[10px] text-gray-500 font-bold">Số NNT / NNH</div>
                <div className="text-sm sm:text-base font-black text-gray-800 mt-0.5">{nnt > 0 ? nnt : '—'}</div>
              </div>
              <div className="p-2 bg-gray-50 rounded-xl border border-gray-100">
                <div className="text-[10px] text-gray-500 font-bold">Kiểm định χ²</div>
                <div className={`text-sm sm:text-base font-black mt-0.5 ${isSignificant ? 'text-emerald-600' : 'text-gray-600'}`}>
                  {chiSquare.toFixed(2)}
                </div>
              </div>
            </div>

            {/* Chi-square verdict */}
            <div className={`flex items-start sm:items-center gap-2 p-2.5 sm:p-3 rounded-xl text-[11px] sm:text-xs font-bold ${
              isSignificant ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
            }`}>
              {isSignificant ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 sm:mt-0" />
                  <span>χ² = {chiSquare.toFixed(2)} {'>'} 3.84: Có ý nghĩa thống kê (p {'<'} 0.05).</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
                  <span>χ² = {chiSquare.toFixed(2)} {'≤'} 3.84: Chưa có ý nghĩa thống kê (p ≥ 0.05).</span>
                </>
              )}
            </div>
          </div>

          {/* Full Epidemiological Interpretation */}
          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl sm:rounded-3xl p-4 sm:p-5 space-y-2 text-xs sm:text-sm">
            <h4 className="font-black text-emerald-900 flex items-center gap-1.5 text-xs sm:text-sm">
              <BookOpen className="w-4 h-4 text-emerald-600 shrink-0" />
              Diễn Giải Dịch Tễ Học:
            </h4>
            <div className="space-y-1 text-[11px] sm:text-xs text-gray-800 leading-relaxed">
              <p>
                • <strong>Nguy cơ nhóm phơi nhiễm (Iₑ):</strong> {numA}/{totalExposed} = <strong>{(riskExposed * 100).toFixed(1)}%</strong>
              </p>
              <p>
                • <strong>Nguy cơ nhóm không phơi nhiễm (I₀):</strong> {numC}/{totalUnexposed} = <strong>{(riskUnexposed * 100).toFixed(1)}%</strong>
              </p>
              <p>
                • <strong>Diễn giải RR:</strong> Nhóm phơi nhiễm có nguy cơ mắc bệnh gấp <strong>{rr.toFixed(2)}</strong> lần so với nhóm không phơi nhiễm.
              </p>
              <p>
                • <strong>Diễn giải OR:</strong> Tỷ số chênh mắc bệnh ở nhóm phơi nhiễm so với nhóm không phơi nhiễm là <strong>{or.toFixed(2)}</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
