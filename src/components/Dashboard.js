// Executive Overview Dashboard Component for Saigon Port IT Department

import { KPI_GROUPS, getStatusBadgeInfo, calculatePeriodSummary } from '../utils/kpiCalculator.js';

export function renderDashboard({ currentPeriod, records, previousPeriodRecords }) {
  const summary = calculatePeriodSummary(records, previousPeriodRecords ? calculatePeriodSummary(previousPeriodRecords) : null);
  const totalScore = summary.totalScore;
  const delta = summary.delta;
  const counts = summary.statusBreakdown;

  // Identify Critical Risk or Warned KPIs
  const criticalKPIs = records.filter(r => {
    const rate = (r.direction === 'INVERSE') 
      ? (r.actual === 0 ? 100 : (r.target / r.actual) * 100)
      : (r.actual / r.target) * 100;
    return rate < 90; // Warning or Critical
  });

  const overallStatus = totalScore >= 105 ? 'EXCELLENT' : (totalScore >= 90 ? 'GOOD' : (totalScore >= 70 ? 'NEEDS_IMPROVEMENT' : 'CRITICAL_RISK'));
  const overallBadge = getStatusBadgeInfo(overallStatus);

  return `
    <div class="space-y-6">
      
      <!-- Top Overview Banner & Summary Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <!-- Card 1: Overall KPI Score -->
        <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden group hover:border-cyan-500/50 transition">
          <div class="absolute -right-4 -bottom-4 w-24 h-24 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition"></div>
          
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Điểm Tổng hợp Kỳ</span>
            <span class="px-2.5 py-1 text-xs font-semibold rounded-full border ${overallBadge.textColor} ${overallBadge.bgColor} ${overallBadge.borderColor}">
              ${overallBadge.label}
            </span>
          </div>

          <div class="mt-3 flex items-baseline justify-between">
            <div class="text-4xl font-extrabold text-white tracking-tight">
              ${totalScore.toFixed(1)} <span class="text-lg font-medium text-slate-400">/ 100</span>
            </div>
            
            ${delta !== null ? `
              <div class="flex items-center text-sm font-semibold ${delta >= 0 ? 'text-emerald-400' : 'text-rose-400'}">
                ${delta >= 0 ? `
                  <svg class="w-4 h-4 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
                  +${delta.toFixed(1)} điểm
                ` : `
                  <svg class="w-4 h-4 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6"/></svg>
                  ${delta.toFixed(1)} điểm
                `}
              </div>
            ` : ''}
          </div>

          <div class="mt-3 w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div class="h-2 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" style="width: ${Math.min(totalScore, 100)}%"></div>
          </div>
          
          <p class="mt-2 text-xs text-slate-400 flex justify-between">
            <span>Kỳ: ${currentPeriod.name}</span>
            <span>Tổng trọng số: ${summary.totalWeight}%</span>
          </p>
        </div>

        <!-- Card 2: Targets Exceeded / Good -->
        <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden group hover:border-emerald-500/50 transition">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Chỉ tiêu Đạt & Vượt</span>
            <div class="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </div>
          </div>

          <div class="mt-3 flex items-baseline space-x-2">
            <span class="text-4xl font-extrabold text-emerald-400">${counts.EXCELLENT + counts.GOOD}</span>
            <span class="text-sm text-slate-400">/ ${records.length} KPI</span>
          </div>

          <div class="mt-3 flex items-center space-x-2 text-xs">
            <span class="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-medium">✨ ${counts.EXCELLENT} Xuất sắc</span>
            <span class="px-2 py-0.5 rounded bg-sky-500/10 text-sky-300 font-medium">✅ ${counts.GOOD} Đạt</span>
          </div>
        </div>

        <!-- Card 3: Warning & Critical Risk Alerts -->
        <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden group hover:border-rose-500/50 transition">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Cảnh báo & Rủi ro</span>
            <div class="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
            </div>
          </div>

          <div class="mt-3 flex items-baseline space-x-2">
            <span class="text-4xl font-extrabold ${counts.NEEDS_IMPROVEMENT + counts.CRITICAL_RISK > 0 ? 'text-amber-400' : 'text-slate-400'}">
              ${counts.NEEDS_IMPROVEMENT + counts.CRITICAL_RISK}
            </span>
            <span class="text-sm text-slate-400">chỉ tiêu cần chú ý</span>
          </div>

          <div class="mt-3 flex items-center space-x-2 text-xs">
            <span class="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 font-medium">⚠️ ${counts.NEEDS_IMPROVEMENT} Cần cải thiện</span>
            <span class="px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 font-medium">🚨 ${counts.CRITICAL_RISK} Rủi ro</span>
          </div>
        </div>

        <!-- Card 4: Key Maritime IT Metrics -->
        <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Hệ thống TOS & Uptime</span>
            <div class="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
            </div>
          </div>

          <div class="mt-2 space-y-2">
            <div class="flex justify-between items-center text-xs">
              <span class="text-slate-300 font-medium">TOS Operating System</span>
              <span class="font-bold text-cyan-300">99.85%</span>
            </div>
            <div class="flex justify-between items-center text-xs">
              <span class="text-slate-300 font-medium">Network Uptime</span>
              <span class="font-bold text-emerald-400">99.92%</span>
            </div>
            <div class="flex justify-between items-center text-xs">
              <span class="text-slate-300 font-medium">Backup Drills</span>
              <span class="font-bold text-emerald-400">100.0%</span>
            </div>
          </div>
        </div>

      </div>

      <!-- Critical Risk Warning Alert Section (If any) -->
      ${criticalKPIs.length > 0 ? `
        <div class="bg-gradient-to-r from-rose-950/80 via-slate-900 to-amber-950/80 border border-rose-800/60 rounded-2xl p-5 shadow-2xl relative">
          <div class="flex items-start space-x-3">
            <div class="p-2 bg-rose-500/20 text-rose-400 rounded-xl mt-0.5 animate-pulse">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
            </div>
            <div class="flex-1">
              <h3 class="text-sm font-bold text-rose-200 flex items-center gap-2 uppercase tracking-wide">
                <span>Cảnh báo Rủi ro Vận hành (${criticalKPIs.length} chỉ tiêu)</span>
              </h3>
              <p class="text-xs text-rose-300/80 mt-1">
                Các chỉ tiêu dưới đây đang ở mức nguy cơ trễ hạn hoặc tỷ lệ hoàn thành &lt; 90%. Cần tập trung nguồn lực xử lý ngay cho Cảng Sài Gòn.
              </p>
              
              <div class="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                ${criticalKPIs.map(k => `
                  <div class="bg-slate-900/90 border border-rose-800/40 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <div class="text-xs font-semibold text-slate-200">${k.code} - ${k.name}</div>
                      <div class="text-[11px] text-slate-400 mt-0.5">Target: ${k.target} ${k.unitLabel} | Thực tế: <span class="font-bold text-rose-400">${k.actual} ${k.unitLabel}</span></div>
                    </div>
                    <span class="px-2 py-1 text-[10px] font-bold uppercase rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      ${k.notes ? 'Có cảnh báo' : 'Cần xử lý'}
                    </span>
                  </div>
                `).map(item => item).join('')}
              </div>
            </div>
          </div>
        </div>
      ` : ''}

      <!-- Visual Charts Section: Radar Chart & Group Comparison -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        <!-- Radar Chart: 4 IT Group Capabilities -->
        <div class="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-2">
              <h3 class="text-base font-bold text-slate-100 flex items-center gap-2">
                <svg class="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"/></svg>
                Phân bổ Năng lực 4 Nhóm IT (Radar)
              </h3>
              <span class="text-xs text-slate-400">Tỷ lệ %</span>
            </div>
            <p class="text-xs text-slate-400 mb-4">Đánh giá độ sẵn sàng và hiệu quả theo 4 phễu công tác chuyên môn</p>
          </div>

          <!-- Canvas Container for Radar Chart -->
          <div class="relative w-full aspect-square max-h-[320px] mx-auto flex items-center justify-center">
            <canvas id="radarChartCanvas"></canvas>
          </div>

          <div class="mt-4 grid grid-cols-2 gap-2 pt-3 border-t border-slate-800">
            ${Object.keys(KPI_GROUPS).map(key => {
              const grp = KPI_GROUPS[key];
              const grpData = summary.groupScores[key] || { avgCompletionRate: 0, weightedScore: 0 };
              return `
                <div class="flex items-center space-x-2 text-xs p-1.5 rounded-lg bg-slate-800/40">
                  <div class="w-2.5 h-2.5 rounded-full" style="background-color: ${grp.color}"></div>
                  <div class="truncate flex-1">
                    <span class="text-slate-300 font-medium block truncate">${grp.name}</span>
                    <span class="text-[11px] text-slate-400">${grpData.avgCompletionRate}% complete</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Bar/Line Chart: Actual vs Target by IT Domain -->
        <div class="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-2">
              <h3 class="text-base font-bold text-slate-100 flex items-center gap-2">
                <svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
                Điểm Quy đổi & Tiến độ theo Nhóm Nghiệp vụ
              </h3>
              <span class="text-xs text-slate-400">Trọng số vs Thực hiện</span>
            </div>
            <p class="text-xs text-slate-400 mb-4">So sánh điểm đóng góp thực tế so với tổng trọng số giao cho từng mảng</p>
          </div>

          <!-- Canvas Container for Bar Chart -->
          <div class="relative w-full h-[300px]">
            <canvas id="groupBarChartCanvas"></canvas>
          </div>

          <!-- Domain Progress Bars -->
          <div class="mt-4 space-y-3 pt-3 border-t border-slate-800">
            ${Object.keys(KPI_GROUPS).map(key => {
              const grp = KPI_GROUPS[key];
              const grpData = summary.groupScores[key] || { weightedScore: 0, totalWeight: 0 };
              const percent = grpData.totalWeight > 0 ? (grpData.weightedScore / grpData.totalWeight) * 100 : 0;
              return `
                <div>
                  <div class="flex justify-between text-xs font-semibold mb-1">
                    <span class="text-slate-200 flex items-center gap-1.5">
                      <span class="w-2 h-2 rounded-full" style="background-color: ${grp.color}"></span>
                      ${grp.name}
                    </span>
                    <span class="text-slate-300 font-bold">${grpData.weightedScore} / ${grpData.totalWeight} điểm</span>
                  </div>
                  <div class="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div class="h-2 rounded-full transition-all duration-500" style="width: ${Math.min(percent, 100)}%; background-color: ${grp.color}"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

      </div>

    </div>
  `;
}
