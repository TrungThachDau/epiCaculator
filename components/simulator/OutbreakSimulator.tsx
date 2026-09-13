'use client';

import React, { useState, useMemo } from 'react';
import { Activity, ShieldAlert, Sparkles, RefreshCw, Info, CheckCircle2 } from 'lucide-react';
import { sound } from '@/utils/sound';

export const OutbreakSimulator: React.FC<{ soundEnabled: boolean }> = ({ soundEnabled }) => {
  const [population, setPopulation] = useState<number>(10000);
  const [r0, setR0] = useState<number>(2.5);
  const [recoveryDays, setRecoveryDays] = useState<number>(10);
  const [vaxCoverage, setVaxCoverage] = useState<number>(30); // 30% vaccinated
  const [intervention, setIntervention] = useState<boolean>(false); // Giãn cách xã hội / can thiệp YHDP

  const days = 80;

  // Run discrete SIR model simulation
  const simulationData = useMemo(() => {
    const gamma = 1 / recoveryDays;
    const effectiveR0 = intervention ? r0 * 0.55 : r0;
    const beta = (effectiveR0 * gamma) / population;

    // Initial conditions
    const initialVax = (population * vaxCoverage) / 100;
    let S = population - initialVax - 5; // 5 initial infected
    let I = 5;
    let R = initialVax;

    const data: { day: number; S: number; I: number; R: number }[] = [];
    let maxInfected = 0;
    let peakDay = 0;

    for (let d = 0; d <= days; d++) {
      data.push({ day: d, S: Math.round(S), I: Math.round(I), R: Math.round(R) });

      if (I > maxInfected) {
        maxInfected = I;
        peakDay = d;
      }

      // Discrete step SIR
      const newInfections = Math.min(S, beta * S * I);
      const newRecoveries = Math.min(I, gamma * I);

      S = Math.max(0, S - newInfections);
      I = Math.max(0, I + newInfections - newRecoveries);
      R = Math.min(population, R + newRecoveries);
    }

    const herdImmunityThreshold = Math.max(0, Math.round((1 - 1 / r0) * 100));

    return {
      data,
      maxInfected: Math.round(maxInfected),
      peakDay,
      totalInfected: Math.round(population - S - initialVax),
      herdImmunityThreshold,
    };
  }, [population, r0, recoveryDays, vaxCoverage, intervention]);

  const maxChartVal = population;
  const chartHeight = 220;
  const chartWidth = 500;

  // SVG points
  const pointsI = simulationData.data
    .map((pt, idx) => {
      const x = (idx / days) * chartWidth;
      const y = chartHeight - (pt.I / maxChartVal) * chartHeight;
      return `${x},${y}`;
    })
    .join(' ');

  const pointsS = simulationData.data
    .map((pt, idx) => {
      const x = (idx / days) * chartWidth;
      const y = chartHeight - (pt.S / maxChartVal) * chartHeight;
      return `${x},${y}`;
    })
    .join(' ');

  const pointsR = simulationData.data
    .map((pt, idx) => {
      const x = (idx / days) * chartWidth;
      const y = chartHeight - (pt.R / maxChartVal) * chartHeight;
      return `${x},${y}`;
    })
    .join(' ');

  // Healthcare capacity threshold (e.g. 15% of population)
  const healthCapacityY = chartHeight - (0.15 * population / maxChartVal) * chartHeight;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-black text-gray-800 flex items-center gap-2">
              <Activity className="w-6 h-6 text-rose-500" />
              Mô Phỏng Ổ Dịch SIR (Susceptible - Infected - Recovered)
            </h3>
            <p className="text-xs text-gray-500 font-medium mt-1">
              Trực quan hóa đường cong dịch tễ học và tác động của can thiệp Y học Dự phòng
            </p>
          </div>

          <button
            onClick={() => {
              setPopulation(10000);
              setR0(2.5);
              setRecoveryDays(10);
              setVaxCoverage(30);
              setIntervention(false);
              if (soundEnabled) sound.playClick();
            }}
            className="text-xs font-bold text-gray-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Mặc định
          </button>
        </div>

        {/* Epidemic Curve Canvas / SVG */}
        <div className="bg-slate-900 rounded-2xl p-4 sm:p-6 text-white relative overflow-hidden">
          <div className="flex items-center justify-between text-xs font-bold mb-3 border-b border-slate-800 pb-2">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-rose-400">
                <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" /> Nhiễm Bệnh (I)
              </span>
              <span className="flex items-center gap-1.5 text-sky-400">
                <span className="w-3 h-3 rounded-full bg-sky-500 inline-block" /> Nhạy Cảm (S)
              </span>
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" /> Khỏi / Miễn Dịch (R)
              </span>
            </div>
            <span className="text-slate-400">80 Ngày Giám Sát</span>
          </div>

          <div className="relative w-full h-[220px]">
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              className="w-full h-full overflow-visible"
              preserveAspectRatio="none"
            >
              {/* Healthcare threshold line */}
              <line
                x1="0"
                y1={healthCapacityY}
                x2={chartWidth}
                y2={healthCapacityY}
                stroke="#f59e0b"
                strokeDasharray="4,4"
                strokeWidth="2"
              />
              <text x="10" y={healthCapacityY - 6} fill="#f59e0b" fontSize="10" fontWeight="bold">
                Ngưỡng quá tải y tế (15% dân số)
              </text>

              {/* S curve */}
              <polyline
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.5"
                points={pointsS}
                opacity="0.7"
              />

              {/* R curve */}
              <polyline
                fill="none"
                stroke="#34d399"
                strokeWidth="2.5"
                points={pointsR}
                opacity="0.8"
              />

              {/* I curve */}
              <polyline
                fill="none"
                stroke="#f43f5e"
                strokeWidth="3.5"
                points={pointsI}
              />
            </svg>
          </div>
        </div>

        {/* Real-time stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl">
            <div className="text-[11px] text-rose-700 font-bold">Đỉnh dịch (Số ca nặng nhất)</div>
            <div className="text-2xl font-black text-rose-600 mt-1">{simulationData.maxInfected.toLocaleString('vi-VN')}</div>
            <div className="text-[10px] text-rose-500">vào ngày thứ {simulationData.peakDay}</div>
          </div>

          <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl">
            <div className="text-[11px] text-amber-700 font-bold">Ngưỡng Miễn Dịch CĐ</div>
            <div className="text-2xl font-black text-amber-600 mt-1">{simulationData.herdImmunityThreshold}%</div>
            <div className="text-[10px] text-amber-600">HIT = 1 - 1/R₀</div>
          </div>

          <div className="p-3 bg-sky-50 border border-sky-200 rounded-2xl">
            <div className="text-[11px] text-sky-700 font-bold">Tổng số ca mắc qua đợt</div>
            <div className="text-2xl font-black text-sky-600 mt-1">{simulationData.totalInfected.toLocaleString('vi-VN')}</div>
            <div className="text-[10px] text-sky-500">cá thể</div>
          </div>

          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl">
            <div className="text-[11px] text-emerald-700 font-bold">Trạng thái quá tải y tế</div>
            <div className={`text-base font-black mt-2 ${simulationData.maxInfected > population * 0.15 ? 'text-rose-600' : 'text-emerald-600'}`}>
              {simulationData.maxInfected > population * 0.15 ? '⚠️ Vỡ trận y tế' : '✅ Kiểm soát an toàn'}
            </div>
          </div>
        </div>

        {/* Sliders for epidemiological controls */}
        <div className="grid md:grid-cols-2 gap-6 pt-2">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-black text-gray-700 mb-1">
                <span>Hệ số lây truyền cơ bản (R₀):</span>
                <span className="text-rose-600 font-extrabold">{r0.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="1.1"
                max="6.0"
                step="0.1"
                value={r0}
                onChange={(e) => setR0(parseFloat(e.target.value))}
                className="w-full accent-rose-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400">
                <span>Cúm mùa (1.3)</span>
                <span>COVID-19 (3.0)</span>
                <span>Sởi ({'>'} 5.0)</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-black text-gray-700 mb-1">
                <span>Bao phủ tiêm chủng (Vắc-xin):</span>
                <span className="text-emerald-600 font-extrabold">{vaxCoverage}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="90"
                step="5"
                value={vaxCoverage}
                onChange={(e) => setVaxCoverage(parseInt(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-black text-gray-700 mb-1">
                <span>Thời gian khỏi bệnh / hết lây (Ngày):</span>
                <span className="text-sky-600 font-extrabold">{recoveryDays} ngày</span>
              </div>
              <input
                type="range"
                min="3"
                max="21"
                step="1"
                value={recoveryDays}
                onChange={(e) => setRecoveryDays(parseInt(e.target.value))}
                className="w-full accent-sky-500 cursor-pointer"
              />
            </div>

            {/* Social Distancing Intervention Toggle */}
            <div className="p-3 bg-purple-50 border-2 border-purple-200 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-xs font-black text-purple-900 block">
                  🛡️ Biện pháp can thiệp YHDP
                </span>
                <span className="text-[11px] text-purple-700">
                  (Đeo khẩu trang, giãn cách, khử khuẩn)
                </span>
              </div>
              <button
                onClick={() => {
                  setIntervention(!intervention);
                  if (soundEnabled) sound.playClick();
                }}
                className={`py-2 px-4 rounded-xl font-black text-xs transition-all cursor-pointer ${
                  intervention
                    ? 'bg-purple-600 text-white shadow-[0_2px_0_#581c87]'
                    : 'bg-white text-gray-600 border border-gray-300'
                }`}
              >
                {intervention ? 'Đang kích hoạt (-45% lây)' : 'Chưa áp dụng'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
