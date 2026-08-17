// Role Management & System Audit Log Tab Component

import { KPI_GROUPS } from '../utils/kpiCalculator.js';

export function renderRoleManagement({ roles, currentRoleId, onSelectRole, auditLogs }) {
  return `
    <div class="space-y-6">
      
      <!-- Top Title Banner -->
      <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <h2 class="text-lg font-bold text-slate-100 flex items-center gap-2">
          <svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
          Phân quyền Người dùng & Lịch sử Thay đổi (Audit Logs)
        </h2>
        <p class="text-xs text-slate-400 mt-0.5">Quản lý vai trò truy cập theo mảng chuyên môn và minh bạch lịch sử cập nhật số liệu Cảng Sài Gòn</p>
      </div>

      <!-- Role Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        ${roles.map(r => {
          const isActive = r.id === currentRoleId;
          const grp = r.categoryAccess !== 'ALL' ? KPI_GROUPS[r.categoryAccess] : null;

          return `
            <div 
              data-role-switch="${r.id}"
              class="role-card bg-slate-900/90 border ${isActive ? 'border-cyan-500 ring-2 ring-cyan-500/30' : 'border-slate-800'} rounded-2xl p-4 cursor-pointer hover:border-slate-700 transition flex flex-col justify-between"
            >
              <div>
                <div class="flex items-center justify-between">
                  <span class="text-2xl">${r.avatar}</span>
                  <span class="px-2 py-0.5 text-[10px] font-bold rounded ${isActive ? 'bg-cyan-500 text-white' : 'bg-slate-800 text-slate-400'}">
                    ${r.badge}
                  </span>
                </div>
                <h3 class="text-sm font-bold text-slate-100 mt-3">${r.name}</h3>
                <p class="text-xs text-slate-400 mt-1">
                  ${grp ? `Phụ trách: ${grp.name}` : 'Toàn quyền Quản trị Phòng IT'}
                </p>
              </div>

              <div class="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                <span class="${r.canEdit ? 'text-emerald-400 font-semibold' : 'text-slate-500'}">
                  ${r.canEdit ? '✏️ Có quyền sửa' : '👁️ Chỉ xem'}
                </span>
                <button class="text-cyan-400 font-bold hover:underline">
                  ${isActive ? 'Đang chọn' : 'Kích hoạt'}
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <!-- Permission Matrix Table -->
      <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <h3 class="text-base font-bold text-slate-100 mb-4 flex items-center gap-2">
          <svg class="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
          Bảng Phân quyền Chức năng (Role Access Matrix)
        </h3>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="bg-slate-800/90 text-slate-300 font-semibold border-b border-slate-700">
                <th class="p-3">Chức năng Hệ thống</th>
                <th class="p-3 text-center">Trưởng phòng IT (Admin)</th>
                <th class="p-3 text-center">Lead Mạng / Infra</th>
                <th class="p-3 text-center">Lead TOS / Software</th>
                <th class="p-3 text-center">Chuyên viên Security</th>
                <th class="p-3 text-center">Tổ trưởng Helpdesk</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800 text-slate-200">
              <tr class="hover:bg-slate-800/40">
                <td class="p-3 font-semibold text-slate-100">Xem Dashboard & Báo cáo tổng hợp</td>
                <td class="p-3 text-center text-emerald-400 font-bold">✅ Tất cả</td>
                <td class="p-3 text-center text-emerald-400 font-bold">✅ Tất cả</td>
                <td class="p-3 text-center text-emerald-400 font-bold">✅ Tất cả</td>
                <td class="p-3 text-center text-emerald-400 font-bold">✅ Tất cả</td>
                <td class="p-3 text-center text-emerald-400 font-bold">✅ Tất cả</td>
              </tr>
              <tr class="hover:bg-slate-800/40">
                <td class="p-3 font-semibold text-slate-100">Cập nhật số liệu KPI Chuyên môn</td>
                <td class="p-3 text-center text-emerald-400 font-bold">✅ Toàn quyền</td>
                <td class="p-3 text-center text-cyan-300 font-bold">🔹 Mảng Infra</td>
                <td class="p-3 text-center text-indigo-300 font-bold">🔹 Mảng Software</td>
                <td class="p-3 text-center text-emerald-300 font-bold">🔹 Mảng Security</td>
                <td class="p-3 text-center text-amber-300 font-bold">🔹 Mảng Helpdesk</td>
              </tr>
              <tr class="hover:bg-slate-800/40">
                <td class="p-3 font-semibold text-slate-100">Thêm / Xóa Chỉ tiêu KPI</td>
                <td class="p-3 text-center text-emerald-400 font-bold">✅ Toàn quyền</td>
                <td class="p-3 text-center text-slate-500">❌ Không</td>
                <td class="p-3 text-center text-slate-500">❌ Không</td>
                <td class="p-3 text-center text-slate-500">❌ Không</td>
                <td class="p-3 text-center text-slate-500">❌ Không</td>
              </tr>
              <tr class="hover:bg-slate-800/40">
                <td class="p-3 font-semibold text-slate-100">Khóa Dữ liệu Kỳ đánh giá chính thức</td>
                <td class="p-3 text-center text-emerald-400 font-bold">✅ Phê duyệt</td>
                <td class="p-3 text-center text-slate-500">❌ Không</td>
                <td class="p-3 text-center text-slate-500">❌ Không</td>
                <td class="p-3 text-center text-slate-500">❌ Không</td>
                <td class="p-3 text-center text-slate-500">❌ Không</td>
              </tr>
              <tr class="hover:bg-slate-800/40">
                <td class="p-3 font-semibold text-slate-100">Xem & Truy xuất Audit Log</td>
                <td class="p-3 text-center text-emerald-400 font-bold">✅ Toàn quyền</td>
                <td class="p-3 text-center text-emerald-400 font-bold">✅ Xem được</td>
                <td class="p-3 text-center text-emerald-400 font-bold">✅ Xem được</td>
                <td class="p-3 text-center text-emerald-400 font-bold">✅ Xem được</td>
                <td class="p-3 text-center text-emerald-400 font-bold">✅ Xem được</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Embedded Audit Log Timeline -->
      <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <h3 class="text-base font-bold text-slate-100 mb-4 flex items-center gap-2">
          <svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          Nhật ký Thay đổi & Lịch sử Hệ thống (Audit Log Timeline)
        </h3>

        <div class="space-y-3">
          ${auditLogs.map(log => `
            <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-start space-x-3">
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
          `).join('')}
        </div>
      </div>

    </div>
  `;
}
