// Modal Form Component for Adding / Editing KPI Records with Validation

import { KPI_GROUPS, calculateCompletionRate, calculateWeightedScore, getKPIStatus, getStatusBadgeInfo } from '../utils/kpiCalculator.js';

export function renderKPIFormModal({ record = null, isOpen = false, onClose, onSave }) {
  if (!isOpen) return '';

  const isEdit = !!record;
  const initial = record || {
    id: '',
    code: 'KPI-NEW-01',
    name: '',
    category: 'INFRA',
    unit: 'PERCENTAGE',
    unitLabel: '%',
    direction: 'DIRECT',
    weight: 10,
    target: 100,
    actual: 95,
    notes: '',
    assignedRole: 'ROLE_INFRA'
  };

  const initialRate = calculateCompletionRate(initial.target, initial.actual, initial.direction);
  const initialScore = calculateWeightedScore(initialRate, initial.weight);
  const initialStatus = getKPIStatus(initialRate);
  const initialBadge = getStatusBadgeInfo(initialStatus);

  return `
    <div id="kpi-modal-backdrop" class="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div class="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden transform transition-all animate-in fade-in zoom-in-95">
        
        <!-- Modal Header -->
        <div class="px-6 py-4 bg-slate-800/90 border-b border-slate-700 flex items-center justify-between">
          <div class="flex items-center space-x-2">
            <div class="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
              ${isEdit ? '✏️' : '➕'}
            </div>
            <div>
              <h3 class="text-base font-bold text-white">
                ${isEdit ? `Chỉnh sửa Chỉ tiêu ${initial.code}` : 'Thêm mới Chỉ tiêu KPI'}
              </h3>
              <p class="text-xs text-slate-400">Phòng Công nghệ Thông tin - Cảng Sài Gòn</p>
            </div>
          </div>

          <button id="modal-close-btn" class="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-700 transition">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <!-- Form Body -->
        <form id="kpi-record-form" class="p-6 space-y-4 text-xs text-slate-200">
          <input type="hidden" id="form-kpi-id" value="${initial.id}" />

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <!-- Mã KPI -->
            <div>
              <label class="block font-semibold text-slate-300 mb-1">Mã chỉ tiêu <span class="text-rose-400">*</span></label>
              <input 
                type="text" 
                id="form-kpi-code" 
                value="${initial.code}"
                required
                class="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
                placeholder="VD: KPI-INF-04"
              />
            </div>

            <!-- Nhóm IT -->
            <div>
              <label class="block font-semibold text-slate-300 mb-1">Nhóm Nghiệp vụ IT <span class="text-rose-400">*</span></label>
              <select 
                id="form-kpi-category" 
                class="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
              >
                ${Object.keys(KPI_GROUPS).map(key => `
                  <option value="${key}" ${initial.category === key ? 'selected' : ''}>
                    ${KPI_GROUPS[key].name} (${KPI_GROUPS[key].code})
                  </option>
                `).join('')}
              </select>
            </div>

          </div>

          <!-- Tên KPI -->
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Tên chỉ tiêu KPI <span class="text-rose-400">*</span></label>
            <input 
              type="text" 
              id="form-kpi-name" 
              value="${initial.name}"
              required
              class="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
              placeholder="VD: Tỷ lệ Uptime hệ thống mạng Cảng & Máy chủ..."
            />
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <!-- Đơn vị tính -->
            <div>
              <label class="block font-semibold text-slate-300 mb-1">Đơn vị tính</label>
              <select 
                id="form-kpi-unit" 
                class="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="PERCENTAGE" ${initial.unit === 'PERCENTAGE' ? 'selected' : ''}>Phần trăm (%)</option>
                <option value="HOURS" ${initial.unit === 'HOURS' ? 'selected' : ''}>Thời gian (Giờ)</option>
                <option value="COUNT" ${initial.unit === 'COUNT' ? 'selected' : ''}>Số lượng / Sự cố</option>
                <option value="SCORE" ${initial.unit === 'SCORE' ? 'selected' : ''}>Điểm số (Score)</option>
              </select>
            </div>

            <!-- Hướng chỉ tiêu -->
            <div>
              <label class="block font-semibold text-slate-300 mb-1">Chiều chỉ tiêu</label>
              <select 
                id="form-kpi-direction" 
                class="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="DIRECT" ${initial.direction === 'DIRECT' ? 'selected' : ''}>DIRECT (Càng cao càng tốt)</option>
                <option value="INVERSE" ${initial.direction === 'INVERSE' ? 'selected' : ''}>INVERSE (Càng thấp càng tốt)</option>
              </select>
            </div>

            <!-- Trọng số (%) -->
            <div>
              <label class="block font-semibold text-slate-300 mb-1">Trọng số (%) <span class="text-rose-400">*</span></label>
              <input 
                type="number" 
                id="form-kpi-weight" 
                value="${initial.weight}"
                min="1" max="100" step="0.5"
                required
                class="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <!-- Target -->
            <div>
              <label class="block font-semibold text-slate-300 mb-1">Chỉ tiêu giao (Target) <span class="text-rose-400">*</span></label>
              <input 
                type="number" 
                id="form-kpi-target" 
                value="${initial.target}"
                step="0.01"
                required
                class="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <!-- Actual -->
            <div>
              <label class="block font-semibold text-slate-300 mb-1">Thực hiện (Actual) <span class="text-rose-400">*</span></label>
              <input 
                type="number" 
                id="form-kpi-actual" 
                value="${initial.actual}"
                step="0.01"
                required
                class="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

          </div>

          <!-- Real-time Preview Calculation Box -->
          <div id="kpi-form-preview" class="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
            <div>
              <span class="text-[11px] font-semibold text-slate-400 uppercase">Dự tính Tỷ lệ & Điểm:</span>
              <div class="text-sm font-bold text-white mt-0.5">
                Hoàn thành: <span id="preview-rate-text" class="text-cyan-400">${initialRate}%</span> | 
                Điểm quy đổi: <span id="preview-score-text" class="text-emerald-400">${initialScore}</span>
              </div>
            </div>
            <div id="preview-badge-container">
              <span class="px-2.5 py-1 rounded text-xs font-bold ${initialBadge.textColor} ${initialBadge.bgColor} ${initialBadge.borderColor} border">
                ${initialBadge.label}
              </span>
            </div>
          </div>

          <!-- Ghi chú / Nguyên nhân / Giải trình -->
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Ghi chú & Giải trình (nếu có)</label>
            <textarea 
              id="form-kpi-notes"
              rows="2"
              class="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
              placeholder="VD: Đã hoàn thành bảo trì đúng tiến độ, nguyên nhân sự cố hoặc hướng xử lý..."
            >${initial.notes || ''}</textarea>
          </div>

          <!-- Actions -->
          <div class="pt-3 border-t border-slate-700 flex items-center justify-end space-x-3">
            <button 
              type="button" 
              id="btn-form-cancel"
              class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg font-semibold transition"
            >
              Hủy bỏ
            </button>
            
            <button 
              type="submit"
              class="px-5 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold rounded-lg shadow-lg shadow-cyan-500/20 transition"
            >
              ${isEdit ? 'Lưu cập nhật' : 'Thêm mới KPI'}
            </button>
          </div>

        </form>

      </div>
    </div>
  `;
}
