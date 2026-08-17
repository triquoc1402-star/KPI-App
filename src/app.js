// Main Saigon Port IT KPI Web Application Controller & State Engine

import { INITIAL_ROLES, INITIAL_PERIODS, INITIAL_RECORDS, INITIAL_AUDIT_LOGS, INITIAL_KPI_TEMPLATES } from './data/mockData.js';
import { KPI_GROUPS, calculateCompletionRate, calculateWeightedScore, getKPIStatus, calculatePeriodSummary } from './utils/kpiCalculator.js';
import { renderHeader } from './components/Header.js';
import { renderDashboard } from './components/Dashboard.js';
import { renderPeriodComparison } from './components/PeriodComparison.js';
import { renderKPITable } from './components/KPITable.js';
import { renderKPIFormModal } from './components/KPIFormModal.js';
import { renderAuditLogModal } from './components/AuditLogModal.js';
import { renderRoleManagement } from './components/RoleManagement.js';

class KPIApp {
  constructor() {
    this.storageKey = 'SAIGON_PORT_KPI_APP_STATE_V1';
    
    // Application State
    this.roles = INITIAL_ROLES;
    this.periods = INITIAL_PERIODS;
    this.templates = INITIAL_KPI_TEMPLATES;
    this.records = INITIAL_RECORDS;
    this.auditLogs = INITIAL_AUDIT_LOGS;

    this.currentPeriodId = 'P-2026-M08';
    this.currentRoleId = 'ROLE_ADMIN';
    this.activeTab = 'dashboard';

    // Period Comparison State
    this.comparePeriodAId = 'P-2026-M08';
    this.comparePeriodBId = 'P-2026-M07';

    // Filter & Search State
    this.selectedCategoryFilter = 'ALL';
    this.selectedStatusFilter = 'ALL';
    this.searchQuery = '';

    // Modal State
    this.isFormModalOpen = false;
    this.editingRecord = null;
    this.isAuditLogModalOpen = false;

    // Active Chart instances
    this.radarChartInstance = null;
    this.barChartInstance = null;
    this.trendChartInstance = null;

    this.init();
  }

  init() {
    this.loadStateFromStorage();
    this.render();
    this.attachEventListeners();
  }

  loadStateFromStorage() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.records) this.records = parsed.records;
        if (parsed.auditLogs) this.auditLogs = parsed.auditLogs;
        if (parsed.currentPeriodId) this.currentPeriodId = parsed.currentPeriodId;
        if (parsed.currentRoleId) this.currentRoleId = parsed.currentRoleId;
      }
    } catch (e) {
      console.warn('Unable to load state from localStorage:', e);
    }
  }

  saveStateToStorage() {
    try {
      const stateToSave = {
        records: this.records,
        auditLogs: this.auditLogs,
        currentPeriodId: this.currentPeriodId,
        currentRoleId: this.currentRoleId
      };
      localStorage.setItem(this.storageKey, JSON.stringify(stateToSave));
    } catch (e) {
      console.warn('Unable to save state to localStorage:', e);
    }
  }

  getCurrentPeriodRecords() {
    return this.records[this.currentPeriodId] || [];
  }

  getPreviousPeriodRecords() {
    const sorted = [...this.periods];
    const currentIndex = sorted.findIndex(p => p.id === this.currentPeriodId);
    if (currentIndex >= 0 && currentIndex + 1 < sorted.length) {
      return this.records[sorted[currentIndex + 1].id] || [];
    }
    return null;
  }

  render() {
    const currentPeriod = this.periods.find(p => p.id === this.currentPeriodId) || this.periods[0];
    const currentRole = this.roles.find(r => r.id === this.currentRoleId) || this.roles[0];
    const currentRecords = this.getCurrentPeriodRecords();
    const previousRecords = this.getPreviousPeriodRecords();

    const summary = calculatePeriodSummary(currentRecords);
    const riskAlertCount = summary.statusBreakdown.NEEDS_IMPROVEMENT + summary.statusBreakdown.CRITICAL_RISK;

    // 1. Render Header
    const headerEl = document.getElementById('app-header');
    if (headerEl) {
      headerEl.innerHTML = renderHeader({
        periods: this.periods,
        currentPeriodId: this.currentPeriodId,
        onSelectPeriod: id => this.setPeriod(id),
        roles: this.roles,
        currentRoleId: this.currentRoleId,
        onSelectRole: id => this.setRole(id),
        activeTab: this.activeTab,
        onSelectTab: tab => this.setTab(tab),
        onOpenNewModal: () => this.openFormModal(null),
        onOpenAuditLog: () => this.openAuditLogModal(),
        riskAlertCount
      });
    }

    // 2. Render Active Tab Content
    const mainEl = document.getElementById('app-main-content');
    if (mainEl) {
      if (this.activeTab === 'dashboard') {
        mainEl.innerHTML = renderDashboard({
          currentPeriod,
          records: currentRecords,
          previousPeriodRecords: previousRecords
        });
        setTimeout(() => this.renderDashboardCharts(), 50);
      } else if (this.activeTab === 'comparison') {
        mainEl.innerHTML = renderPeriodComparison({
          periods: this.periods,
          periodAId: this.comparePeriodAId,
          periodBId: this.comparePeriodBId,
          recordsA: this.records[this.comparePeriodAId] || [],
          recordsB: this.records[this.comparePeriodBId] || [],
          allPeriodRecordsMap: this.records
        });
        setTimeout(() => this.renderTrendlineChart(), 50);
      } else if (this.activeTab === 'kpis') {
        mainEl.innerHTML = renderKPITable({
          records: currentRecords,
          currentPeriod,
          currentRole,
          selectedCategoryFilter: this.selectedCategoryFilter,
          selectedStatusFilter: this.selectedStatusFilter,
          searchQuery: this.searchQuery,
          onFilterCategory: cat => this.setCategoryFilter(cat),
          onFilterStatus: st => this.setStatusFilter(st),
          onSearch: q => this.setSearchQuery(q),
          onEditKPI: rec => this.openFormModal(rec),
          onDeleteKPI: id => this.deleteKPI(id),
          onExportCSV: () => this.exportToCSV(),
          onImportSample: () => this.importSampleData()
        });
      } else if (this.activeTab === 'roles') {
        mainEl.innerHTML = renderRoleManagement({
          roles: this.roles,
          currentRoleId: this.currentRoleId,
          onSelectRole: id => this.setRole(id),
          auditLogs: this.auditLogs
        });
      }
    }

    // 3. Render Modals Container
    const modalEl = document.getElementById('app-modals');
    if (modalEl) {
      modalEl.innerHTML = `
        ${renderKPIFormModal({
          record: this.editingRecord,
          isOpen: this.isFormModalOpen,
          onClose: () => this.closeFormModal(),
          onSave: data => this.saveKPIRecord(data)
        })}
        ${renderAuditLogModal({
          logs: this.auditLogs,
          isOpen: this.isAuditLogModalOpen,
          onClose: () => this.closeAuditLogModal()
        })}
      `;
    }
  }

  attachEventListeners() {
    document.addEventListener('change', e => {
      if (e.target.id === 'header-period-select') {
        this.setPeriod(e.target.value);
      } else if (e.target.id === 'header-role-select') {
        this.setRole(e.target.value);
      } else if (e.target.id === 'compare-period-a') {
        this.comparePeriodAId = e.target.value;
        this.render();
      } else if (e.target.id === 'compare-period-b') {
        this.comparePeriodBId = e.target.value;
        this.render();
      } else if (e.target.id === 'kpi-status-filter-select') {
        this.selectedStatusFilter = e.target.value;
        this.render();
      }
    });

    document.addEventListener('input', e => {
      if (e.target.id === 'kpi-search-input') {
        this.searchQuery = e.target.value;
        this.render();
      } else if (['form-kpi-target', 'form-kpi-actual', 'form-kpi-weight', 'form-kpi-direction'].includes(e.target.id)) {
        this.updateFormPreview();
      }
    });

    document.addEventListener('click', e => {
      // Tab Navigation
      const tabBtn = e.target.closest('.tab-btn');
      if (tabBtn && tabBtn.dataset.tab) {
        this.setTab(tabBtn.dataset.tab);
        return;
      }

      // Open Audit Log
      if (e.target.closest('#btn-open-audit-log')) {
        this.openAuditLogModal();
        return;
      }

      // Quick Add KPI
      if (e.target.closest('#btn-quick-add-kpi')) {
        this.openFormModal(null);
        return;
      }

      // Category Filter Buttons
      const catBtn = e.target.closest('.filter-cat-btn');
      if (catBtn && catBtn.dataset.catFilter) {
        this.selectedCategoryFilter = catBtn.dataset.catFilter;
        this.render();
        return;
      }

      // Edit KPI Button
      const editBtn = e.target.closest('.btn-edit-kpi');
      if (editBtn && editBtn.dataset.editId) {
        const id = editBtn.dataset.editId;
        const currentRecs = this.getCurrentPeriodRecords();
        const found = currentRecs.find(r => r.id === id);
        if (found) this.openFormModal(found);
        return;
      }

      // Delete KPI Button
      const deleteBtn = e.target.closest('.btn-delete-kpi');
      if (deleteBtn && deleteBtn.dataset.deleteId) {
        const id = deleteBtn.dataset.deleteId;
        this.deleteKPI(id);
        return;
      }

      // Role Switch Card
      const roleCard = e.target.closest('.role-card');
      if (roleCard && roleCard.dataset.roleSwitch) {
        this.setRole(roleCard.dataset.roleSwitch);
        return;
      }

      // Export CSV
      if (e.target.closest('#btn-export-csv')) {
        this.exportToCSV();
        return;
      }

      // Import Sample
      if (e.target.closest('#btn-import-sample')) {
        this.importSampleData();
        return;
      }

      // Close Modals
      if (e.target.closest('#modal-close-btn') || e.target.closest('#btn-form-cancel') || e.target.id === 'kpi-modal-backdrop') {
        this.closeFormModal();
        return;
      }

      if (e.target.closest('#audit-modal-close-btn') || e.target.closest('#audit-modal-close-btn-footer') || e.target.id === 'audit-modal-backdrop') {
        this.closeAuditLogModal();
        return;
      }
    });

    // Form Submit Handler
    document.addEventListener('submit', e => {
      if (e.target.id === 'kpi-record-form') {
        e.preventDefault();
        this.handleFormSubmit();
      }
    });
  }

  setPeriod(periodId) {
    this.currentPeriodId = periodId;
    this.saveStateToStorage();
    this.render();
  }

  setRole(roleId) {
    this.currentRoleId = roleId;
    this.saveStateToStorage();
    this.render();
  }

  setTab(tab) {
    this.activeTab = tab;
    this.render();
  }

  openFormModal(record = null) {
    this.editingRecord = record;
    this.isFormModalOpen = true;
    this.render();
  }

  closeFormModal() {
    this.isFormModalOpen = false;
    this.editingRecord = null;
    this.render();
  }

  openAuditLogModal() {
    this.isAuditLogModalOpen = true;
    this.render();
  }

  closeAuditLogModal() {
    this.isAuditLogModalOpen = false;
    this.render();
  }

  updateFormPreview() {
    const target = Number(document.getElementById('form-kpi-target')?.value) || 0;
    const actual = Number(document.getElementById('form-kpi-actual')?.value) || 0;
    const weight = Number(document.getElementById('form-kpi-weight')?.value) || 0;
    const direction = document.getElementById('form-kpi-direction')?.value || 'DIRECT';

    const rate = calculateCompletionRate(target, actual, direction);
    const score = calculateWeightedScore(rate, weight);
    const status = getKPIStatus(rate);

    const rateEl = document.getElementById('preview-rate-text');
    const scoreEl = document.getElementById('preview-score-text');
    if (rateEl) rateEl.textContent = `${rate}%`;
    if (scoreEl) scoreEl.textContent = score;
  }

  handleFormSubmit() {
    const id = document.getElementById('form-kpi-id')?.value;
    const code = document.getElementById('form-kpi-code')?.value || 'KPI-NEW';
    const name = document.getElementById('form-kpi-name')?.value || '';
    const category = document.getElementById('form-kpi-category')?.value || 'INFRA';
    const unit = document.getElementById('form-kpi-unit')?.value || 'PERCENTAGE';
    const direction = document.getElementById('form-kpi-direction')?.value || 'DIRECT';
    const weight = Number(document.getElementById('form-kpi-weight')?.value) || 10;
    const target = Number(document.getElementById('form-kpi-target')?.value) || 0;
    const actual = Number(document.getElementById('form-kpi-actual')?.value) || 0;
    const notes = document.getElementById('form-kpi-notes')?.value || '';

    const unitLabels = { PERCENTAGE: '%', HOURS: 'Giờ', COUNT: 'Sự cố', SCORE: 'Điểm' };

    const currentRole = this.roles.find(r => r.id === this.currentRoleId) || this.roles[0];
    const periodList = this.records[this.currentPeriodId] || [];

    if (id) {
      // Update existing
      const idx = periodList.findIndex(r => r.id === id);
      if (idx >= 0) {
        const oldRec = periodList[idx];
        const updatedRec = {
          ...oldRec,
          code, name, category, unit, unitLabel: unitLabels[unit] || '%', direction, weight, target, actual, notes,
          updatedBy: currentRole.name,
          updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
        };
        periodList[idx] = updatedRec;

        // Log audit
        this.auditLogs.unshift({
          id: `LOG-${Date.now()}`,
          kpiRecordId: id,
          kpiName: `${code} - ${name}`,
          action: 'UPDATE',
          userName: currentRole.name,
          userRole: currentRole.badge,
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
          details: `Cập nhật số liệu Thực hiện: ${oldRec.actual} -> ${actual} ${unitLabels[unit]}. Ghi chú: ${notes || 'Không'}`
        });
      }
    } else {
      // Create new
      const newRec = {
        id: `REC-NEW-${Date.now()}`,
        periodId: this.currentPeriodId,
        templateId: `T-NEW-${Date.now()}`,
        code, name, category, unit, unitLabel: unitLabels[unit] || '%', direction, weight, target, actual, notes,
        assignedRole: currentRole.id,
        updatedBy: currentRole.name,
        updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
      };
      periodList.push(newRec);

      // Log audit
      this.auditLogs.unshift({
        id: `LOG-${Date.now()}`,
        kpiRecordId: newRec.id,
        kpiName: `${code} - ${name}`,
        action: 'CREATE',
        userName: currentRole.name,
        userRole: currentRole.badge,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        details: `Tạo mới chỉ tiêu KPI trong kỳ ${this.currentPeriodId} với trọng số ${weight}% và target ${target}.`
      });
    }

    this.records[this.currentPeriodId] = periodList;
    this.saveStateToStorage();
    this.closeFormModal();
  }

  deleteKPI(id) {
    if (!confirm('Bạn có chắc chắn muốn xóa chỉ tiêu KPI này khỏi kỳ đánh giá?')) return;

    const periodList = this.records[this.currentPeriodId] || [];
    const found = periodList.find(r => r.id === id);
    if (found) {
      this.records[this.currentPeriodId] = periodList.filter(r => r.id !== id);
      
      const currentRole = this.roles.find(r => r.id === this.currentRoleId) || this.roles[0];
      this.auditLogs.unshift({
        id: `LOG-${Date.now()}`,
        kpiRecordId: id,
        kpiName: `${found.code} - ${found.name}`,
        action: 'UPDATE',
        userName: currentRole.name,
        userRole: currentRole.badge,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        details: `Đã xóa chỉ tiêu KPI khỏi hệ thống.`
      });

      this.saveStateToStorage();
      this.render();
    }
  }

  exportToCSV() {
    const currentRecords = this.getCurrentPeriodRecords();
    if (currentRecords.length === 0) return alert('Không có dữ liệu KPI để xuất Báo cáo!');

    let csvContent = '\uFEFF'; // UTF-8 BOM for Excel compatibility
    csvContent += 'STT,Mã KPI,Tên Chỉ Tiêu,Nhóm IT,Trọng Số (%),Target,Thực Tế,Hoàn Thành (%),Điểm Quy Đổi,Xếp Loại,Người Cập Nhật,Ghi Chú\n';

    currentRecords.forEach((r, i) => {
      const rate = calculateCompletionRate(r.target, r.actual, r.direction);
      const score = calculateWeightedScore(rate, r.weight);
      const status = getKPIStatus(rate);

      csvContent += `"${i + 1}","${r.code}","${r.name.replace(/"/g, '""')}","${r.category}","${r.weight}","${r.target} ${r.unitLabel}","${r.actual} ${r.unitLabel}","${rate}%","${score}","${status}","${r.updatedBy || ''}","${(r.notes || '').replace(/"/g, '""')}"\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Bao_Cao_KPI_Phong_IT_Cang_Sai_Gon_${this.currentPeriodId}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  importSampleData() {
    if (confirm('Khôi phục dữ liệu KPI mặc định cho các kỳ Cảng Sài Gòn?')) {
      this.records = JSON.parse(JSON.stringify(INITIAL_RECORDS));
      this.auditLogs = JSON.parse(JSON.stringify(INITIAL_AUDIT_LOGS));
      this.saveStateToStorage();
      this.render();
      alert('Đã khôi phục dữ liệu mẫu thành công!');
    }
  }

  renderDashboardCharts() {
    if (typeof window.Chart === 'undefined') return;

    const currentRecords = this.getCurrentPeriodRecords();
    const previousRecords = this.getPreviousPeriodRecords();
    const summary = calculatePeriodSummary(currentRecords);

    // 1. Radar Chart: 4 IT Group Capabilities
    const radarCtx = document.getElementById('radarChartCanvas');
    if (radarCtx) {
      if (this.radarChartInstance) this.radarChartInstance.destroy();

      const groupKeys = Object.keys(KPI_GROUPS);
      const labels = groupKeys.map(k => KPI_GROUPS[k].name);
      const currentData = groupKeys.map(k => summary.groupScores[k]?.avgCompletionRate || 0);

      const prevSummary = previousRecords ? calculatePeriodSummary(previousRecords) : null;
      const prevData = groupKeys.map(k => prevSummary ? (prevSummary.groupScores[k]?.avgCompletionRate || 0) : 0);

      this.radarChartInstance = new window.Chart(radarCtx, {
        type: 'radar',
        data: {
          labels,
          datasets: [
            {
              label: 'Kỳ hiện tại',
              data: currentData,
              backgroundColor: 'rgba(6, 182, 212, 0.25)',
              borderColor: '#06B6D4',
              pointBackgroundColor: '#06B6D4',
              pointBorderColor: '#fff',
              borderWidth: 2
            },
            {
              label: 'Kỳ trước',
              data: prevData,
              backgroundColor: 'rgba(99, 102, 241, 0.15)',
              borderColor: '#6366F1',
              pointBackgroundColor: '#6366F1',
              borderDash: [4, 4],
              borderWidth: 1.5
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            r: {
              angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
              grid: { color: 'rgba(255, 255, 255, 0.1)' },
              pointLabels: { color: '#CBD5E1', font: { size: 10, weight: 'bold' } },
              ticks: { color: '#94A3B8', backdropColor: 'transparent' },
              suggestedMin: 60,
              suggestedMax: 110
            }
          },
          plugins: {
            legend: { labels: { color: '#E2E8F0', font: { size: 11 } } }
          }
        }
      });
    }

    // 2. Bar Chart: Weighted Score vs Target Weight per IT Group
    const barCtx = document.getElementById('groupBarChartCanvas');
    if (barCtx) {
      if (this.barChartInstance) this.barChartInstance.destroy();

      const groupKeys = Object.keys(KPI_GROUPS);
      const labels = groupKeys.map(k => KPI_GROUPS[k].name);
      const targetWeights = groupKeys.map(k => summary.groupScores[k]?.totalWeight || 0);
      const actualScores = groupKeys.map(k => summary.groupScores[k]?.weightedScore || 0);

      this.barChartInstance = new window.Chart(barCtx, {
        type: 'bar',
        data: {
          labels,
          datasets: [
            {
              label: 'Tổng Trọng số Giao (%)',
              data: targetWeights,
              backgroundColor: 'rgba(51, 65, 85, 0.8)',
              borderColor: '#475569',
              borderWidth: 1,
              borderRadius: 6
            },
            {
              label: 'Điểm Quy đổi Thực hiện',
              data: actualScores,
              backgroundColor: 'rgba(14, 165, 233, 0.9)',
              borderColor: '#38BDF8',
              borderWidth: 1,
              borderRadius: 6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: {
              grid: { display: false },
              ticks: { color: '#CBD5E1', font: { size: 10, weight: 'bold' } }
            },
            y: {
              grid: { color: 'rgba(255, 255, 255, 0.08)' },
              ticks: { color: '#94A3B8' },
              beginAtZero: true
            }
          },
          plugins: {
            legend: { labels: { color: '#E2E8F0', font: { size: 11 } } }
          }
        }
      });
    }
  }

  renderTrendlineChart() {
    if (typeof window.Chart === 'undefined') return;

    const trendCtx = document.getElementById('periodTrendlineCanvas');
    if (trendCtx) {
      if (this.trendChartInstance) this.trendChartInstance.destroy();

      const labels = this.periods.map(p => p.name).reverse();
      const periodScores = this.periods.map(p => {
        const recs = this.records[p.id] || [];
        const s = calculatePeriodSummary(recs);
        return s.totalScore;
      }).reverse();

      this.trendChartInstance = new window.Chart(trendCtx, {
        type: 'line',
        data: {
          labels,
          datasets: [{
            label: 'Điểm Tổng hợp KPI Phòng IT',
            data: periodScores,
            borderColor: '#10B981',
            backgroundColor: 'rgba(16, 185, 129, 0.15)',
            fill: true,
            tension: 0.3,
            borderWidth: 3,
            pointBackgroundColor: '#10B981',
            pointRadius: 6,
            pointHoverRadius: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: {
              grid: { color: 'rgba(255, 255, 255, 0.05)' },
              ticks: { color: '#CBD5E1', font: { size: 11, weight: 'bold' } }
            },
            y: {
              grid: { color: 'rgba(255, 255, 255, 0.08)' },
              ticks: { color: '#94A3B8' },
              suggestedMin: 80,
              suggestedMax: 105
            }
          },
          plugins: {
            legend: { labels: { color: '#E2E8F0', font: { size: 11 } } }
          }
        }
      });
    }
  }
}

// Initialize Application when DOM ready
document.addEventListener('DOMContentLoaded', () => {
  window.kpiApp = new KPIApp();
});
