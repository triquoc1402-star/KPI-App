// Comprehensive KPI Catalog & Data Entry Table Component

import { KPI_GROUPS, calculateCompletionRate, calculateWeightedScore, getKPIStatus, getStatusBadgeInfo } from '../utils/kpiCalculator.js';

export function renderKPITable({
  records,
  currentPeriod,
  currentRole,
  selectedCategoryFilter,
  selectedStatusFilter,
  searchQuery,
  onFilterCategory,
  onFilterStatus,
  onSearch,
  onEditKPI,
  onDeleteKPI,
  onExportCSV,
  onImportSample
}) {
  // Filter logic
  const filteredRecords = records.filter(r => {
    // Role category access check
    if (currentRole.categoryAccess !== 'ALL' && r.category !== currentRole.categoryAccess) {
      return false;
    }

    // Category filter
    if (selectedCategoryFilter !== 'ALL' && r.category !== selectedCategoryFilter) {
      return false;
    }

    // Status filter
    const rate = calculateCompletionRate(r.target, r.actual, r.direction);
    const status = getKPIStatus(rate);
    if (selectedStatusFilter !== 'ALL' && status !== selectedStatusFilter) {
      return false;
    }

    // Search query
    if (searchQuery && searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      const matchCode = r.code.toLowerCase().includes(q);
      const matchName = r.name.toLowerCase().includes(q);
      const matchNotes = (r.notes || '').toLowerCase().includes(q);
      const matchRole = (r.updatedBy || '').toLowerCase().includes(q);
      return matchCode || matchName || matchNotes || matchRole;
    }

    return true;
  });

  return `
    <div class="space-y-6">
      
      <!-- Top Actions & Filter Bar -->
      <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 class="text-lg font-bold text-slate-100 flex items-center gap-2">
              <svg class="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002 2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>
              Quản lý Danh mục & Cập nhật Dữ liệu KPI (${currentPeriod.name})
            </h2>
            <p class="text-xs text-slate-400 mt-0.5">Bảng ghi nhận số liệu giao & thực hiện cho từng nhóm chuyên môn Cảng Sài Gòn</p>
          </div>

          <!-- Tools: Export CSV & Import Sample -->
          <div class="flex items-center space-x-2">
            <button 
              id="btn-export-csv"
              class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 flex items-center space-x-1.5 transition"
            >
              <svg class="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
              <span>Xuất Báo cáo CSV</span>
            </button>

            <button 
              id="btn-import-sample"
              class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 flex items-center space-x-1.5 transition"
            >
              <svg class="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
              <span>Import Dữ liệu Mẫu</span>
            </button>
          </div>
        </div>

        <!-- Filter Controls -->
        <div class="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-3 border-t border-slate-800">
          
          <!-- Search input -->
          <div class="sm:col-span-4 relative">
            <input 
              type="text" 
              id="kpi-search-input"
              value="${searchQuery}"
              placeholder="Tìm theo Mã, Tên chỉ tiêu, Ghi chú..."
              class="w-full bg-slate-800/90 border border-slate-700 text-slate-100 placeholder-slate-400 text-xs rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:border-cyan-500"
            />
            <svg class="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>

          <!-- Category Filter -->
          <div class="sm:col-span-5 flex items-center space-x-1 overflow-x-auto scrollbar-none">
            <button 
              data-cat-filter="ALL"
              class="filter-cat-btn px-2.5 py-1.5 text-xs font-semibold rounded-lg transition ${selectedCategoryFilter === 'ALL' ? 'bg-cyan-500 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}"
            >
              Tất cả (${records.length})
            </button>
            ${Object.keys(KPI_GROUPS).map(key => {
              const grp = KPI_GROUPS[key];
              const count = records.filter(r => r.category === key).length;
              return `
                <button 
                  data-cat-filter="${key}"
                  class="filter-cat-btn px-2.5 py-1.5 text-xs font-semibold rounded-lg transition ${selectedCategoryFilter === key ? 'bg-cyan-500 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}"
                >
                  ${grp.code} (${count})
                </button>
              `;
            }).join('')}
          </div>

          <!-- Status Filter -->
          <div class="sm:col-span-3">
            <select 
              id="kpi-status-filter-select"
              class="w-full bg-slate-800 border border-slate-700 text-slate-100 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-cyan-500"
            >
              <option value="ALL" ${selectedStatusFilter === 'ALL' ? 'selected' : ''}>Tất cả Trạng thái</option>
              <option value="EXCELLENT" ${selectedStatusFilter === 'EXCELLENT' ? 'selected' : ''}>✨ Xuất sắc (>=105%)</option>
              <option value="GOOD" ${selectedStatusFilter === 'GOOD' ? 'selected' : ''}>✅ Đạt / Tốt (90-104%)</option>
              <option value="NEEDS_IMPROVEMENT" ${selectedStatusFilter === 'NEEDS_IMPROVEMENT' ? 'selected' : ''}>⚠️ Cần cải thiện (70-89%)</option>
              <option value="CRITICAL_RISK" ${selectedStatusFilter === 'CRITICAL_RISK' ? 'selected' : ''}>🚨 Rủi ro / Không đạt (&lt;70%)</option>
            </select>
          </div>

        </div>

      </div>

      <!-- Main KPI Data Table -->
      <div class="bg-slate-900/90 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="bg-slate-800/90 text-slate-300 font-semibold border-b border-slate-700">
                <th class="p-3 w-12 text-center">STT</th>
                <th class="p-3">Mã & Chỉ tiêu KPI</th>
                <th class="p-3">Nhóm IT</th>
                <th class="p-3 text-center">Trọng số</th>
                <th class="p-3 text-center">Giao (Target)</th>
                <th class="p-3 text-center">Thực hiện</th>
                <th class="p-3 text-center">Hoàn thành %</th>
                <th class="p-3 text-center">Điểm Quy đổi</th>
                <th class="p-3 text-center">Xếp loại</th>
                <th class="p-3">Người Cập nhật</th>
                <th class="p-3 text-center w-24">Thao tác</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800 text-slate-200">
              ${filteredRecords.length > 0 ? filteredRecords.map((r, idx) => {
                const completionRate = calculateCompletionRate(r.target, r.actual, r.direction);
                const weightedScore = calculateWeightedScore(completionRate, r.weight);
                const status = getKPIStatus(completionRate);
                const badge = getStatusBadgeInfo(status);
                const grp = KPI_GROUPS[r.category] || {};

                return `
                  <tr class="hover:bg-slate-800/50 transition">
                    <td class="p-3 text-center font-semibold text-slate-400">${idx + 1}</td>
                    
                    <td class="p-3 max-w-xs">
                      <div class="flex items-center space-x-2">
                        <span class="font-bold text-cyan-300 uppercase">${r.code}</span>
                        ${r.direction === 'INVERSE' ? `
                          <span class="px-1.5 py-0.5 text-[9px] font-bold bg-amber-500/20 text-amber-300 rounded border border-amber-500/30" title="Chỉ tiêu chiều nghịch (Càng thấp càng tốt)">
                            Chiều nghịch
                          </span>
                        ` : ''}
                      </div>
                      <div class="font-medium text-slate-100 text-xs mt-0.5">${r.name}</div>
                      ${r.notes ? `
                        <div class="text-[11px] text-slate-400 italic mt-1 line-clamp-1">💬 ${r.notes}</div>
                      ` : ''}
                    </td>

                    <td class="p-3">
                      <span class="px-2 py-0.5 rounded font-semibold text-[10px]" style="background-color: ${grp.bgColor}; color: ${grp.color}">
                        ${grp.name}
                      </span>
                    </td>

                    <td class="p-3 text-center font-bold text-slate-300">${r.weight}%</td>
                    
                    <td class="p-3 text-center font-semibold text-slate-300">
                      ${r.target} ${r.unitLabel}
                    </td>

                    <td class="p-3 text-center font-bold text-white bg-slate-800/40 rounded">
                      ${r.actual} ${r.unitLabel}
                    </td>

                    <td class="p-3 text-center font-extrabold ${badge.textColor}">
                      ${completionRate}%
                    </td>

                    <td class="p-3 text-center font-extrabold text-cyan-300 text-sm">
                      ${weightedScore}
                    </td>

                    <td class="p-3 text-center">
                      <span class="inline-flex items-center px-2 py-1 rounded-md text-[10px] font-bold ${badge.textColor} ${badge.bgColor} ${badge.borderColor} border">
                        ${badge.label}
                      </span>
                    </td>

                    <td class="p-3 text-xs">
                      <div class="font-semibold text-slate-300">${r.updatedBy || 'Hệ thống'}</div>
                      <div class="text-[10px] text-slate-400">${r.updatedAt || 'Hôm nay'}</div>
                    </td>

                    <td class="p-3 text-center">
                      <div class="flex items-center justify-center space-x-1">
                        ${currentRole.canEdit && !currentPeriod.isLocked ? `
                          <button 
                            data-edit-id="${r.id}"
                            class="btn-edit-kpi p-1.5 bg-cyan-600/20 hover:bg-cyan-600 text-cyan-300 hover:text-white rounded transition"
                            title="Chỉnh sửa số liệu KPI"
                          >
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                          </button>
                          
                          <button 
                            data-delete-id="${r.id}"
                            class="btn-delete-kpi p-1.5 bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white rounded transition"
                            title="Xóa KPI này"
                          >
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                          </button>
                        ` : `
                          <span class="text-[10px] text-slate-500 italic">Chỉ xem</span>
                        `}
                      </div>
                    </td>
                  </tr>
                `;
              }).join('') : `
                <tr>
                  <td colspan="11" class="p-8 text-center text-slate-400">
                    Không tìm thấy chỉ tiêu KPI phù hợp với bộ lọc.
                  </td>
                </tr>
              `}
            </tbody>
          </table>
        </div>

        <!-- Footer Bar -->
        <div class="bg-slate-800/80 px-5 py-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Hiển thị ${filteredRecords.length} / ${records.length} chỉ tiêu KPI</span>
          <span>Phòng Công nghệ Thông tin - Cảng Sài Gòn</span>
        </div>

      </div>

    </div>
  `;
}
