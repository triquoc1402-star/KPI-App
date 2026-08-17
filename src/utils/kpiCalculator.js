// Business rules & calculator engine for Saigon Port IT Department KPI

export const KPI_GROUPS = {
  INFRA: {
    key: 'INFRA',
    name: 'Hạ tầng & Hệ thống Mạng',
    code: 'INFRA',
    color: '#0284C7', // Sky blue
    bgColor: '#E0F2FE',
    borderColor: '#7DD3FC',
    iconName: 'Server',
    description: 'Uptime mạng cảng, hạ tầng máy chủ, camera bãi/cầu tàu, đầu cuối'
  },
  SOFTWARE: {
    key: 'SOFTWARE',
    name: 'Phần mềm & Vận hành Cảng',
    code: 'SOFT',
    color: '#6366F1', // Indigo
    bgColor: '#EEF2FF',
    borderColor: '#A5B4FC',
    iconName: 'Cpu',
    description: 'TOS Cảng, ERP, Hải quan 1 cửa, Hóa đơn điện tử & Release API nội bộ'
  },
  SECURITY: {
    key: 'SECURITY',
    name: 'An toàn Thông tin & Sao lưu',
    code: 'SEC',
    color: '#10B981', // Emerald
    bgColor: '#D1FAE5',
    borderColor: '#6EE7B7',
    iconName: 'ShieldCheck',
    description: 'Diễn tập Sao lưu dữ liệu (100%), Sự cố vi phạm ATTT & MTTR'
  },
  HELPDESK: {
    key: 'HELPDESK',
    name: 'Hỗ trợ Kỹ thuật & Đào tạo',
    code: 'HELP',
    color: '#F59E0B', // Amber
    bgColor: '#FEF3C7',
    borderColor: '#FCD34D',
    iconName: 'Headphones',
    description: 'SLA ticket hỗ trợ các phòng ban & tỷ lệ đào tạo chuyển đổi số'
  }
};

/**
 * Tính Tỷ lệ Hoàn thành (%) dựa trên Chiều (Direct vs Inverse)
 */
export function calculateCompletionRate(target, actual, direction = 'DIRECT') {
  const numTarget = Number(target) || 0;
  const numActual = Number(actual) || 0;

  if (direction === 'INVERSE') {
    // Chỉ tiêu chiều nghịch: Càng thấp càng tốt (Sự cố, MTTR thời gian khắc phục)
    if (numActual === 0 && numTarget === 0) return 100;
    if (numActual === 0 && numTarget > 0) return 115; // Hoàn thành vượt mức (0 sự cố)
    
    const rate = (numTarget / numActual) * 100;
    // Cap ở mức tối đa 120% để không làm méo mó điểm tổng thể
    return Math.min(Math.round(rate * 10) / 10, 120);
  } else {
    // Chỉ tiêu chiều thuận: Càng cao càng tốt (Uptime, SLA, % hoàn thành)
    if (numTarget === 0) return numActual > 0 ? 100 : 0;
    const rate = (numActual / numTarget) * 100;
    // Cap ở mức 130% max
    return Math.min(Math.round(rate * 10) / 10, 130);
  }
}

/**
 * Tính Điểm quy đổi (Weighted Score)
 */
export function calculateWeightedScore(completionRate, weight) {
  const rate = Number(completionRate) || 0;
  const w = Number(weight) || 0;
  const score = (rate * w) / 100;
  return Math.round(score * 100) / 100;
}

/**
 * Xếp loại Trạng thái KPI theo Quy tắc Doanh nghiệp Cảng Sài Gòn
 */
export function getKPIStatus(completionRate) {
  const rate = Number(completionRate) || 0;
  if (rate >= 105) return 'EXCELLENT';
  if (rate >= 90) return 'GOOD';
  if (rate >= 70) return 'NEEDS_IMPROVEMENT';
  return 'CRITICAL_RISK';
}

/**
 * Lấy UI Style & Nhãn trạng thái
 */
export function getStatusBadgeInfo(status) {
  switch (status) {
    case 'EXCELLENT':
      return {
        label: 'Xuất sắc',
        shortLabel: 'Xuất sắc (>=105%)',
        color: '#10B981',
        textColor: 'text-emerald-700 dark:text-emerald-300',
        bgColor: 'bg-emerald-50 dark:bg-emerald-950/50',
        borderColor: 'border-emerald-200 dark:border-emerald-800',
        badgeBg: 'bg-emerald-500',
        icon: 'Sparkles',
        rankOrder: 1
      };
    case 'GOOD':
      return {
        label: 'Đạt / Tốt',
        shortLabel: 'Đạt (90-104%)',
        color: '#0284C7',
        textColor: 'text-sky-700 dark:text-sky-300',
        bgColor: 'bg-sky-50 dark:bg-sky-950/50',
        borderColor: 'border-sky-200 dark:border-sky-800',
        badgeBg: 'bg-sky-500',
        icon: 'CheckCircle2',
        rankOrder: 2
      };
    case 'NEEDS_IMPROVEMENT':
      return {
        label: 'Cần cải thiện',
        shortLabel: 'Cảnh báo (70-89%)',
        color: '#F59E0B',
        textColor: 'text-amber-700 dark:text-amber-300',
        bgColor: 'bg-amber-50 dark:bg-amber-950/50',
        borderColor: 'border-amber-200 dark:border-amber-800',
        badgeBg: 'bg-amber-500',
        icon: 'AlertTriangle',
        rankOrder: 3
      };
    case 'CRITICAL_RISK':
    default:
      return {
        label: 'Rủi ro / Không đạt',
        shortLabel: 'Rủi ro (<70%)',
        color: '#EF4444',
        textColor: 'text-rose-700 dark:text-rose-300',
        bgColor: 'bg-rose-50 dark:bg-rose-950/50',
        borderColor: 'border-rose-200 dark:border-rose-800',
        badgeBg: 'bg-rose-500',
        icon: 'AlertOctagon',
        rankOrder: 4
      };
  }
}

/**
 * Tổng hợp thông số Kỳ đánh giá
 */
export function calculatePeriodSummary(records = [], previousPeriodSummary = null) {
  let totalScore = 0;
  let totalWeight = 0;
  
  const statusBreakdown = {
    EXCELLENT: 0,
    GOOD: 0,
    NEEDS_IMPROVEMENT: 0,
    CRITICAL_RISK: 0
  };

  const groupScores = {
    INFRA: { totalWeight: 0, weightedScore: 0, completionRates: [], kpiCount: 0 },
    SOFTWARE: { totalWeight: 0, weightedScore: 0, completionRates: [], kpiCount: 0 },
    SECURITY: { totalWeight: 0, weightedScore: 0, completionRates: [], kpiCount: 0 },
    HELPDESK: { totalWeight: 0, weightedScore: 0, completionRates: [], kpiCount: 0 }
  };

  records.forEach(rec => {
    const rate = calculateCompletionRate(rec.target, rec.actual, rec.direction);
    const score = calculateWeightedScore(rate, rec.weight);
    const status = getKPIStatus(rate);

    totalScore += score;
    totalWeight += Number(rec.weight) || 0;
    statusBreakdown[status] = (statusBreakdown[status] || 0) + 1;

    if (groupScores[rec.category]) {
      groupScores[rec.category].totalWeight += Number(rec.weight) || 0;
      groupScores[rec.category].weightedScore += score;
      groupScores[rec.category].completionRates.push(rate);
      groupScores[rec.category].kpiCount += 1;
    }
  });

  // Calculate average completion rate per group
  Object.keys(groupScores).forEach(groupKey => {
    const grp = groupScores[groupKey];
    const rates = grp.completionRates;
    grp.avgCompletionRate = rates.length > 0 
      ? Math.round((rates.reduce((a, b) => a + b, 0) / rates.length) * 10) / 10 
      : 0;
    grp.weightedScore = Math.round(grp.weightedScore * 100) / 100;
  });

  totalScore = Math.round(totalScore * 100) / 100;

  let delta = null;
  if (previousPeriodSummary && typeof previousPeriodSummary.totalScore === 'number') {
    delta = Math.round((totalScore - previousPeriodSummary.totalScore) * 100) / 100;
  }

  return {
    totalScore,
    totalWeight,
    delta,
    statusBreakdown,
    groupScores
  };
}
