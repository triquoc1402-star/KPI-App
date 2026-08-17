// Header Component: Navigation bar, Period Switcher & Role Simulator for Saigon Port IT

export function renderHeader({
  periods,
  currentPeriodId,
  onSelectPeriod,
  roles,
  currentRoleId,
  onSelectRole,
  activeTab,
  onSelectTab,
  onOpenNewModal,
  onOpenAuditLog,
  riskAlertCount
}) {
  const currentRole = roles.find(r => r.id === currentRoleId) || roles[0];
  const currentPeriod = periods.find(p => p.id === currentPeriodId) || periods[0];

  return `
    <header class="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 shadow-xl backdrop-blur-md bg-opacity-95">
      <!-- Top Accent Bar (Saigon Port Maritime Colors) -->
      <div class="h-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 w-full"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          
          <!-- Logo & Brand Title -->
          <div class="flex items-center space-x-4">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 ring-2 ring-blue-400/30">
              <svg class="w-7 h-7 text-cyan-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
              </svg>
            </div>
            <div>
              <div class="flex items-center space-x-2">
                <span class="px-2 py-0.5 text-xs font-semibold uppercase tracking-wider bg-blue-500/20 text-cyan-300 rounded border border-blue-400/30">
                  Cảng Sài Gòn
                </span>
                <span class="text-xs text-slate-400">Phòng CNTT</span>
              </div>
              <h1 class="text-lg font-bold text-slate-100 tracking-tight flex items-center gap-2">
                Hệ thống Quản lý & Đánh giá KPI
              </h1>
            </div>
          </div>

          <!-- Controls: Period Selector & User Role Simulator -->
          <div class="flex items-center space-x-3">
            
            <!-- Period Selector -->
            <div class="relative">
              <label class="block text-[10px] uppercase font-semibold text-slate-400 mb-0.5 ml-1">Kỳ đánh giá</label>
              <div class="flex items-center bg-slate-800/90 border border-slate-700 rounded-lg px-3 py-1.5 focus-within:ring-2 focus-within:ring-cyan-500">
                <svg class="w-4 h-4 text-cyan-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <select 
                  id="header-period-select"
                  class="bg-transparent text-sm font-medium text-slate-100 focus:outline-none cursor-pointer pr-2"
                >
                  ${periods.map(p => `
                    <option value="${p.id}" ${p.id === currentPeriodId ? 'selected' : ''} class="bg-slate-900 text-slate-200">
                      ${p.name} ${p.isLocked ? '🔒' : '✏️'}
                    </option>
                  `).join('')}
                </select>
              </div>
            </div>

            <!-- Role Simulator -->
            <div class="relative">
              <label class="block text-[10px] uppercase font-semibold text-slate-400 mb-0.5 ml-1">Giả lập Vai trò</label>
              <div class="flex items-center bg-slate-800/90 border border-slate-700 rounded-lg px-3 py-1.5 focus-within:ring-2 focus-within:ring-indigo-500">
                <span class="mr-2 text-base">${currentRole.avatar}</span>
                <select 
                  id="header-role-select"
                  class="bg-transparent text-sm font-medium text-slate-100 focus:outline-none cursor-pointer pr-2"
                >
                  ${roles.map(r => `
                    <option value="${r.id}" ${r.id === currentRoleId ? 'selected' : ''} class="bg-slate-900 text-slate-200">
                      ${r.name}
                    </option>
                  `).join('')}
                </select>
              </div>
            </div>

            <!-- Audit Log Trigger -->
            <button 
              id="btn-open-audit-log"
              class="mt-4 p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg border border-slate-700 transition flex items-center justify-center"
              title="Nhật ký hệ thống & Audit Log"
            >
              <svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>

            <!-- Quick Add KPI Button -->
            ${currentRole.canEdit ? `
              <button 
                id="btn-quick-add-kpi"
                class="mt-4 px-3.5 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-medium text-sm rounded-lg shadow-lg shadow-cyan-500/20 flex items-center space-x-1.5 transition transform active:scale-95"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                </svg>
                <span>Thêm KPI</span>
              </button>
            ` : ''}

          </div>
        </div>

        <!-- Navigation Tabs -->
        <div class="flex space-x-1 border-t border-slate-800/80 pt-2 pb-1 overflow-x-auto scrollbar-none">
          <button 
            data-tab="dashboard"
            class="tab-btn px-4 py-2 text-sm font-medium rounded-lg flex items-center space-x-2 transition ${activeTab === 'dashboard' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'}"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            <span>Dashboard Tổng quan</span>
            ${riskAlertCount > 0 ? `
              <span class="ml-1.5 px-2 py-0.5 text-xs font-bold bg-rose-500 text-white rounded-full animate-pulse">
                ${riskAlertCount}
              </span>
            ` : ''}
          </button>

          <button 
            data-tab="comparison"
            class="tab-btn px-4 py-2 text-sm font-medium rounded-lg flex items-center space-x-2 transition ${activeTab === 'comparison' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'}"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <span>So sánh & Phân tích Kỳ</span>
          </button>

          <button 
            data-tab="kpis"
            class="tab-btn px-4 py-2 text-sm font-medium rounded-lg flex items-center space-x-2 transition ${activeTab === 'kpis' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'}"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002 2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
            <span>Danh mục KPI & Cập nhật</span>
          </button>

          <button 
            data-tab="roles"
            class="tab-btn px-4 py-2 text-sm font-medium rounded-lg flex items-center space-x-2 transition ${activeTab === 'roles' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'}"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span>Phân quyền & Nhật ký</span>
          </button>
        </div>

      </div>
    </header>
  `;
}
