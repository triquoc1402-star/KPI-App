// Period-over-Period Comparison Component for Saigon Port IT Department

import { KPI_GROUPS, calculateCompletionRate, calculateWeightedScore, getKPIStatus, getStatusBadgeInfo, calculatePeriodSummary } from '../utils/kpiCalculator.js';

export function renderPeriodComparison({
  periods,
  periodAId,
  periodBId,
  onSelectPeriodA,
  onSelectPeriodB,
  recordsA,
  recordsB,
  allPeriodRecordsMap
}) {
  const periodA = periods.find(p => p.id === periodAId) || periods[0];
  const periodB = periods.find(p => p.id === periodBId) || periods[1] || periods[0];

  const summaryA = calculatePeriodSummary(recordsA);
  const summaryB = calculatePeriodSummary(recordsB);

  const scoreDelta = Math.round((summaryA.totalScore - summaryB.totalScore) * 100) / 100;

  // Build template map for side-by-side table matching
  const mapA = new Map(recordsA.map(r => [r.templateId || r.code, r]));
  const mapB = new Map(recordsB.map(r => [r.templateId || r.code, r]));

  // Combined unique KPI keys
  const allKeys = Array.from(new Set([...mapA.keys(), ...mapB.keys()]));

  return `
    <div class="space-y-6">
      
      <!-- Top Period Selectors Banner -->
      <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 class="text-lg font-bold text-slate-100 flex items-center gap-2">
              <svg class="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg>
              So sánh & Phân tích Đa Kỳ (Period-over-Period)
            </h2>
            <p class="text-xs text-slate-400 mt-0.5">Chọn trực tiếp 2 kỳ đánh giá để xem biến động chênh lệch Delta và xu hướng tăng/giảm</p>
          </div>

          <!-- Selectors -->
          <div class="flex flex-wrap items-center gap-3">
            
            <!-- Period A (Baseline / Current) -->
            <div class="bg-slate-800/80 border border-cyan-500/40 rounded-xl px-3 py-2 flex items-center space-x-2">
              <span class="text-xs font-bold text-cyan-400 uppercase">Kỳ 1 (Gốc):</span>
              <select id="compare-period-a" class="bg-transparent text-sm font-semibold text-white focus:outline-none cursor-pointer">
                ${periods.map(p => `
                  <option value="${p.id}" ${p.id === periodAId ? 'selected' : ''} class="bg-slate-900 text-white">
                    ${p.name}
                  </option>
                `).join('')}
              </select>
            </div>

            <span class="text-slate-400 font-bold text-sm">VS</span>

            <!-- Period B (Comparison Target) -->
            <div class="bg-slate-800/80 border border-indigo-500/40 rounded-xl px-3 py-2 flex items-center space-x-2">
              <span class="text-xs font-bold text-indigo-400 uppercase">Kỳ 2 (So sánh):</span>
              <select id="compare-period-b" class="bg-transparent text-sm font-semibold text-white focus:outline-none cursor-pointer">
                ${periods.map(p => `
                  <option value="${p.id}" ${p.id === periodBId ? 'selected' : ''} class="bg-slate-900 text-white">
                    ${p.name}
                  </option>
                `).join('')}
              </select>
            </div>

          </div>
        </div>
      </div>

      <!-- Delta Highlight Metrics Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        <!-- Score Delta -->
        <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl flex items-center justify-between">
          <div>
            <span class="text-xs font-semibold text-slate-400 uppercase">Biến động Điểm Tổng hợp</span>
            <div class="mt-2 flex items-baseline space-x-2">
              <span class="text-3xl font-extrabold text-white">${summaryA.totalScore}</span>
              <span class="text-sm text-slate-400">vs ${summaryB.totalScore}</span>
            </div>
            <div class="mt-1 text-xs font-bold ${scoreDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'} flex items-center gap-1">
              ${scoreDelta >= 0 ? `▲ Tăng +${scoreDelta.toFixed(1)} điểm` : `▼ Giảm ${scoreDelta.toFixed(1)} điểm`}
            </div>
          </div>
          <div class="w-12 h-12 rounded-xl ${scoreDelta >= 0 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'} flex items-center justify-center font-bold text-xl">
            ${scoreDelta >= 0 ? '+' : ''}${scoreDelta.toFixed(1)}
          </div>
        </div>

        <!-- Period A Status Breakdown -->
        <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <span class="text-xs font-semibold text-cyan-400 uppercase tracking-wider">${periodA.name}</span>
          <div class="mt-2 text-2xl font-bold text-white flex items-center gap-2">
            <span>${summaryA.totalScore} điểm</span>
            <span class="text-xs px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30">Kỳ Gốc</span>
          </div>
          <div class="mt-2 text-xs text-slate-400 flex items-center space-x-3">
            <span class="text-emerald-400">✨ ${summaryA.statusBreakdown.EXCELLENT} Xuất sắc</span>
            <span class="text-sky-400">✅ ${summaryA.statusBreakdown.GOOD} Đạt</span>
            <span class="text-amber-400">⚠️ ${summaryA.statusBreakdown.NEEDS_IMPROVEMENT + summaryA.statusBreakdown.CRITICAL_RISK} Cảnh báo</span>
          </div>
        </div>

        <!-- Period B Status Breakdown -->
        <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <span class="text-xs font-semibold text-indigo-400 uppercase tracking-wider">${periodB.name}</span>
          <div class="mt-2 text-2xl font-bold text-white flex items-center gap-2">
            <span>${summaryB.totalScore} điểm</span>
            <span class="text-xs px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30">Kỳ So sánh</span>
          </div>
          <div class="mt-2 text-xs text-slate-400 flex items-center space-x-3">
            <span class="text-emerald-400">✨ ${summaryB.statusBreakdown.EXCELLENT} Xuất sắc</span>
            <span class="text-sky-400">✅ ${summaryB.statusBreakdown.GOOD} Đạt</span>
            <span class="text-amber-400">⚠️ ${summaryB.statusBreakdown.NEEDS_IMPROVEMENT + summaryB.statusBreakdown.CRITICAL_RISK} Cảnh báo</span>
          </div>
        </div>

      </div>

      <!-- Trendline Chart Across Evaluation Periods -->
      <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h3 class="text-base font-bold text-slate-100 flex items-center gap-2">
              <svg class="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
              Xu hướng Diễn biến Qua các Kỳ Đánh giá (Trendline)
            </h3>
            <p class="text-xs text-slate-400">Đánh giá tính ổn định chỉ số hiệu quả công việc Phòng IT Cảng Sài Gòn</p>
          </div>
        </div>

        <div class="relative w-full h-[280px]">
          <canvas id="periodTrendlineCanvas"></canvas>
        </div>
      </div>

      <!-- Side-by-Side Detailed KPI Delta Comparison Table -->
      <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl overflow-hidden">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-base font-bold text-slate-100 flex items-center gap-2">
            <svg class="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
            Bảng Chênh lệch Chi tiết Chỉ tiêu (${periodA.code} vs ${periodB.code})
          </h3>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="bg-slate-800/90 text-slate-300 font-semibold border-b border-slate-700">
                <th class="p-3">Mã & Tên Chỉ tiêu KPI</th>
                <th class="p-3">Nhóm IT</th>
                <th class="p-3 text-center bg-cyan-950/40 border-l border-cyan-800/40">${periodA.name}</th>
                <th class="p-3 text-center bg-indigo-950/40 border-l border-indigo-800/40">${periodB.name}</th>
                <th class="p-3 text-center border-l border-slate-700">Chênh lệch Delta %</th>
                <th class="p-3 text-center">Xu hướng</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800 text-slate-200 font-medium">
              ${allKeys.map(key => {
                const itemA = mapA.get(key);
                const itemB = mapB.get(key);

                if (!itemA && !itemB) return '';

                const code = itemA ? itemA.code : itemB.code;
                const name = itemA ? itemA.name : itemB.name;
                const category = itemA ? itemA.category : itemB.category;
                const grpInfo = KPI_GROUPS[category] || {};

                const rateA = itemA ? calculateCompletionRate(itemA.target, itemA.actual, itemA.direction) : 0;
                const rateB = itemB ? calculateCompletionRate(itemB.target, itemB.actual, itemB.direction) : 0;

                const deltaRate = Math.round((rateA - rateB) * 10) / 10;
                
                let trendBadge = '';
                if (deltaRate > 0.5) {
                  trendBadge = `<span class="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 font-bold rounded flex items-center justify-center gap-1">▲ Tăng +${deltaRate}%</span>`;
                } else if (deltaRate < -0.5) {
                  trendBadge = `<span class="px-2 py-0.5 bg-rose-500/20 text-rose-400 font-bold rounded flex items-center justify-center gap-1">▼ Giảm ${deltaRate}%</span>`;
                } else {
                  trendBadge = `<span class="px-2 py-0.5 bg-slate-800 text-slate-400 font-bold rounded flex items-center justify-center gap-1">▶ Thả nổi (0%)</span>`;
                }

                const statusA = itemA ? getKPIStatus(rateA) : 'GOOD';
                const badgeA = getStatusBadgeInfo(statusA);

                const statusB = itemB ? getKPIStatus(rateB) : 'GOOD';
                const badgeB = getStatusBadgeInfo(statusB);

                return `
                  <tr class="hover:bg-slate-800/40 transition">
                    <td class="p-3">
                      <div class="font-bold text-slate-100">${code}</div>
                      <div class="text-slate-400 text-[11px]">${name}</div>
                    </td>
                    <td class="p-3">
                      <span class="px-2 py-0.5 rounded font-semibold text-[10px]" style="background-color: ${grpInfo.bgColor}; color: ${grpInfo.color}">
                        ${grpInfo.name}
                      </span>
                    </td>
                    
                    <!-- Period A -->
                    <td class="p-3 text-center bg-cyan-950/20 border-l border-cyan-800/30">
                      ${itemA ? `
                        <div class="font-bold text-cyan-300">${itemA.actual} / ${itemA.target} ${itemA.unitLabel}</div>
                        <div class="text-[10px] ${badgeA.textColor}">${rateA}% (${badgeA.label})</div>
                      ` : '<span class="text-slate-500">Chưa có số liệu</span>'}
                    </td>

                    <!-- Period B -->
                    <td class="p-3 text-center bg-indigo-950/20 border-l border-indigo-800/30">
                      ${itemB ? `
                        <div class="font-bold text-indigo-300">${itemB.actual} / ${itemB.target} ${itemB.unitLabel}</div>
                        <div class="text-[10px] ${badgeB.textColor}">${rateB}% (${badgeB.label})</div>
                      ` : '<span class="text-slate-500">Chưa có số liệu</span>'}
                    </td>

                    <!-- Delta % -->
                    <td class="p-3 text-center font-bold text-sm border-l border-slate-700 ${deltaRate >= 0 ? 'text-emerald-400' : 'text-rose-400'}">
                      ${deltaRate >= 0 ? '+' : ''}${deltaRate}%
                    </td>

                    <!-- Trend Badge -->
                    <td class="p-3 text-center">
                      ${trendBadge}
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  `;
}
