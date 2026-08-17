// System Audit Log Modal Component for Saigon Port IT

export function renderAuditLogModal({ logs = [], isOpen = false, onClose }) {
  if (!isOpen) return '';

  return `
    <div id="audit-modal-backdrop" class="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div class="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden">
        
        <!-- Modal Header -->
        <div class="px-6 py-4 bg-slate-800/90 border-b border-slate-700 flex items-center justify-between">
          <div class="flex items-center space-x-2">
            <div class="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
              📜
            </div>
            <div>
              <h3 class="text-base font-bold text-white">Nhật ký Hệ thống & Lịch sử Thay đổi (Audit Log)</h3>
              <p class="text-xs text-slate-400">Theo dõi toàn bộ lịch sử chỉnh sửa chỉ tiêu KPI Cảng Sài Gòn</p>
            </div>
          </div>

          <button id="audit-modal-close-btn" class="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-700 transition">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <!-- Log List -->
        <div class="p-6 max-h-[500px] overflow-y-auto space-y-4">
          ${logs.length > 0 ? logs.map(log => `
            <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-start space-x-3 hover:border-slate-700 transition">
              <div class="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                ${log.action === 'UPDATE' ? '✏️' : (log.action === 'LOCK' ? '🔒' : '➕')}
              </div>
              <div class="flex-1 text-xs">
                <div class="flex items-center justify-between">
                  <span class="font-bold text-slate-100">${log.kpiName || 'Thao tác hệ thống'}</span>
                  <span class="text-[11px] text-slate-400">${log.timestamp}</span>
                </div>
                <div class="text-slate-300 mt-1 font-medium">${log.details}</div>
                <div class="mt-2 flex items-center space-x-2 text-[10px] text-slate-400">
                  <span class="px-2 py-0.5 rounded bg-slate-800 text-cyan-300 font-semibold">${log.userName}</span>
                  <span>Role: ${log.userRole}</span>
                </div>
              </div>
            </div>
          `).join('') : `
            <div class="p-8 text-center text-slate-400 text-xs">
              Chưa có nhật ký ghi nhận nào.
            </div>
          `}
        </div>

        <!-- Footer -->
        <div class="px-6 py-3 bg-slate-800/80 border-t border-slate-700 flex justify-end">
          <button id="audit-modal-close-btn-footer" class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition">
            Đóng
          </button>
        </div>

      </div>
    </div>
  `;
}
