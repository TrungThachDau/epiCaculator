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

  // Chi-square (with Yates correction or standard)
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
    <div className="space-y-6">
      {/* Preset Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-emerald-50/70 p-3.5 rounded-2xl border border-emerald-200">
        <div className="flex items-center gap-2">
          <span className="text-xs font-black uppercase text-emerald-800">Chọn tình huống mẫu:</span>
          <button
            onClick={() => loadPreset('smoking')}
            className="px-3 py-1.5 bg-white border border-emerald-300 rounded-xl text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer"
          >
            🚬 Hút thuốc & Bệnh tim (RR {'>'} 1)
          </button>
          <button
            onClick={() => loadPreset('vaccine')}
            className="px-3 py-1.5 bg-white border border-emerald-300 rounded-xl text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer"
          >
            💉 Vắc-xin phòng cúm (RR {'<'} 1)
          </button>
        </div>
        <button
          onClick={() => { setA('70'); setB('30'); setC('20'); setD('80'); }}
          className="text-xs font-bold text-gray-500 hover:text-emerald-700 flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Mặc định
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* 2x2 Matrix Input */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-sm space-y-4">
          <h3 className="text-lg font-black text-gray-800 flex items-center gap-2">
            <Table className="w-5 h-5 text-emerald-600" />
            Bảng 2x2 Tương Tác Dịch Tễ
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-center border-collapse text-sm">
              <thead>
                <tr>
                  <th className="p-2 border-b-2 border-gray-200"></th>
                  <th className="p-2 border-b-2 border-gray-200 bg-rose-50 text-rose-700 font-extrabold rounded-t-xl">
                    Bệnh (+) [Diseased]
                  </th>
                  <th className="p-2 border-b-2 border-gray-200 bg-emerald-50 text-emerald-700 font-extrabold rounded-t-xl">
                    Không Bệnh (-) [Healthy]
                  </th>
                  <th className="p-2 border-b-2 border-gray-200 text-gray-500 font-bold">
                    Tổng hàng
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-2 font-extrabold text-gray-700 bg-amber-50 text-left rounded-l-xl">
                    Phơi nhiễm (+) [Exposed]
                  </td>
                  <td className="p-2 bg-rose-50/50">
                    <input
                      type="number"
                      value={a}
                      onChange={(e) => setA(e.target.value)}
                      className="w-20 sm:w-24 text-center py-2 border-2 border-rose-300 focus:border-rose-500 rounded-xl font-black text-lg bg-white text-rose-700 focus:outline-none"
                      title="Ô a: Phơi nhiễm + Mắc bệnh"
                    />
                    <div className="text-[10px] text-gray-400 font-bold mt-0.5">ô (a)</div>
                  </td>
                  <td className="p-2 bg-emerald-50/50">
                    <input
                      type="number"
                      value={b}
                      onChange={(e) => setB(e.target.value)}
                      className="w-20 sm:w-24 text-center py-2 border-2 border-emerald-300 focus:border-emerald-500 rounded-xl font-black text-lg bg-white text-emerald-700 focus:outline-none"
                      title="Ô b: Phơi nhiễm + Không bệnh"
                    />
                    <div className="text-[10px] text-gray-400 font-bold mt-0.5">ô (b)</div>
                  </td>
                  <td className="p-2 font-black text-gray-700 bg-gray-50 rounded-r-xl">
                    {totalExposed}
                    <div className="text-[10px] text-gray-400 font-normal">a + b</div>
                  </td>
                </tr>

                <tr>
                  <td className="p-2 font-extrabold text-gray-700 bg-slate-50 text-left rounded-l-xl">
                    Không Phơi nhiễm (-) [Unexposed]
                  </td>
                  <td className="p-2 bg-rose-50/50">
                    <input
                      type="number"
                      value={c}
                      onChange={(e) => setC(e.target.value)}
                      className="w-20 sm:w-24 text-center py-2 border-2 border-rose-300 focus:border-rose-500 rounded-xl font-black text-lg bg-white text-rose-700 focus:outline-none"
                      title="Ô c: Không phơi nhiễm + Mắc bệnh"
                    />
                    <div className="text-[10px] text-gray-400 font-bold mt-0.5">ô (c)</div>
                  </td>
                  <td className="p-2 bg-emerald-50/50">
                    <input
                      type="number"
                      value={d}
                      onChange={(e) => setD(e.target.value)}
                      className="w-20 sm:w-24 text-center py-2 border-2 border-emerald-300 focus:border-emerald-500 rounded-xl font-black text-lg bg-white text-emerald-700 focus:outline-none"
                      title="Ô d: Không phơi nhiễm + Không bệnh"
                    />
                    <div className="text-[10px] text-gray-400 font-bold mt-0.5">ô (d)</div>
                  </td>
                  <td className="p-2 font-black text-gray-700 bg-gray-50 rounded-r-xl">
                    {totalUnexposed}
                    <div className="text-[10px] text-gray-400 font-normal">c + d</div>
                  </td>
                </tr>

                <tr className="border-t-2 border-gray-300">
                  <td className="p-2 font-bold text-gray-500 text-left">
                    Tổng cột
                  </td>
                  <td className="p-2 font-black text-rose-700 bg-rose-50 rounded-b-xl">
                    {totalDiseased}
                    <div className="text-[10px] text-gray-400 font-normal">a + c</div>
                  </td>
                  <td className="p-2 font-black text-emerald-700 bg-emerald-50 rounded-b-xl">
                    {totalNonDiseased}
                    <div className="text-[10px] text-gray-400 font-normal">b + d</div>
                  </td>
                  <td className="p-2 font-black text-sky-700 bg-sky-100 rounded-b-xl">
                    {totalN}
                    <div className="text-[10px] text-sky-600 font-normal">Tổng N</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <button
            onClick={handleCalculateSound}
            className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-2xl border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <Sparkles className="w-5 h-5" />
            Phân Tích & Tính Toán Chỉ Số
          </button>
        </div>

        {/* Results Overview */}
        <div className="lg:col-span-6 space-y-4">
          {/* Main indicators cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {/* Relative Risk */}
            <div className="bg-white border-2 border-sky-200 rounded-3xl p-5 shadow-sm">
              <span className="text-xs font-black uppercase text-sky-600 bg-sky-50 px-2.5 py-1 rounded-lg">
                Nghiên cứu Thuần tập (Cohort)
              </span>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-xs font-extrabold text-gray-500">RR =</span>
                <span className="text-3xl font-black text-sky-600">
                  {rr.toFixed(2)}
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-1 font-mono">
                95% CI: [{rrLower.toFixed(2)} - {rrUpper.toFixed(2)}]
              </p>
              <div className="mt-2 text-xs text-gray-500 leading-snug">
                {rr > 1 ? '🔥 Tăng nguy cơ mắc bệnh' : rr < 1 ? '🛡️ Yếu tố bảo vệ' : '⚖️ Không có mối liên quan'}
              </div>
            </div>

            {/* Odds Ratio */}
            <div className="bg-white border-2 border-purple-200 rounded-3xl p-5 shadow-sm">
              <span className="text-xs font-black uppercase text-purple-600 bg-purple-50 px-2.5 py-1 rounded-lg">
                Nghiên cứu Bệnh - Chứng
              </span>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-xs font-extrabold text-gray-500">OR =</span>
                <span className="text-3xl font-black text-purple-600">
                  {or.toFixed(2)}
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-1 font-mono">
                95% CI: [{orLower.toFixed(2)} - {orUpper.toFixed(2)}]
              </p>
              <div className="mt-2 text-xs text-gray-500 leading-snug">
                {or > 1 ? '📈 Chênh phơi nhiễm cao hơn ở ca bệnh' : or < 1 ? '📉 Chênh phơi nhiễm thấp hơn' : '⚖️ Chênh bằng nhau'}
              </div>
            </div>
          </div>

          {/* Secondary indicators (AR, AR%, NNT, Chi-square) */}
          <div className="bg-white border-2 border-gray-200 rounded-3xl p-5 space-y-3">
            <h4 className="text-xs font-extrabold uppercase text-gray-500">
              Các chỉ số dịch tễ bổ sung & Thống kê
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-2.5 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="text-[11px] text-gray-500 font-bold">Nguy cơ quy trách (AR)</div>
                <div className="text-base font-black text-gray-800 mt-0.5">{(ar * 100).toFixed(1)}%</div>
              </div>
              <div className="p-2.5 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="text-[11px] text-gray-500 font-bold">Quy trách % (AR%)</div>
                <div className="text-base font-black text-gray-800 mt-0.5">{arPercent.toFixed(1)}%</div>
              </div>
              <div className="p-2.5 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="text-[11px] text-gray-500 font-bold">Số NNT / NNH</div>
                <div className="text-base font-black text-gray-800 mt-0.5">{nnt > 0 ? nnt : '—'}</div>
              </div>
              <div className="p-2.5 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="text-[11px] text-gray-500 font-bold">Kiểm định χ²</div>
                <div className={`text-base font-black mt-0.5 ${isSignificant ? 'text-emerald-600' : 'text-gray-600'}`}>
                  {chiSquare.toFixed(2)}
                </div>
              </div>
            </div>

            {/* Chi-square verdict */}
            <div className={`flex items-center gap-2 p-3 rounded-2xl text-xs font-bold ${
              isSignificant ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
            }`}>
              {isSignificant ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>χ² = {chiSquare.toFixed(2)} {'>'} 3.84: Mối liên quan có ý nghĩa thống kê (p {'<'} 0.05).</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>χ² = {chiSquare.toFixed(2)} {'≤'} 3.84: Chưa đủ bằng chứng kết luận có liên quan (p ≥ 0.05).</span>
                </>
              )}
            </div>
          </div>

          {/* Full Epidemiological Interpretation */}
          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-3xl p-5 space-y-2.5 text-sm">
            <h4 className="font-black text-emerald-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              Lời Giải & Diễn Giải Chi Tiết Cho Luận Văn / Bài Thi
            </h4>
            <div className="space-y-1.5 text-xs sm:text-sm text-gray-800 leading-relaxed">
              <p>
                • <strong>Nguy cơ nhóm phơi nhiễm (Iₑ):</strong> {numA}/{totalExposed} = <strong>{(riskExposed * 100).toFixed(1)}%</strong>
              </p>
              <p>
                • <strong>Nguy cơ nhóm không phơi nhiễm (I₀):</strong> {numC}/{totalUnexposed} = <strong>{(riskUnexposed * 100).toFixed(1)}%</strong>
              </p>
              <p>
                • <strong>Diễn giải RR:</strong> Nhóm có phơi nhiễm có nguy cơ mắc bệnh gấp <strong>{rr.toFixed(2)}</strong> lần so với nhóm không phơi nhiễm.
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
