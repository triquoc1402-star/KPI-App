// Data models & types for Saigon Port IT Department KPI System

export type KPIGroupCategory = 'INFRA' | 'SOFTWARE' | 'SECURITY' | 'HELPDESK';
export type KPIUnit = 'PERCENTAGE' | 'HOURS' | 'COUNT' | 'SCORE';
export type KPIDirection = 'DIRECT' | 'INVERSE';
export type KPIStatus = 'EXCELLENT' | 'GOOD' | 'NEEDS_IMPROVEMENT' | 'CRITICAL_RISK';

export interface KPIGroupMetadata {
  key: KPIGroupCategory;
  name: string;
  code: string;
  iconName: string;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
}

export interface EvaluationPeriod {
  id: string;
  code: string;
  name: string;
  periodType: 'MONTH' | 'QUARTER' | 'YEAR';
  startDate: string;
  endDate: string;
  isLocked: boolean;
}

export interface KPITemplate {
  id: string;
  code: string;
  name: string;
  category: KPIGroupCategory;
  unit: KPIUnit;
  unitLabel: string;
  direction: KPIDirection;
  defaultWeight: number; // percentage, sum per period = 100%
  defaultTarget: number;
  description: string;
}

export interface KPIRecord {
  id: string;
  periodId: string;
  templateId: string;
  code: string;
  name: string;
  category: KPIGroupCategory;
  unit: KPIUnit;
  unitLabel: string;
  direction: KPIDirection;
  weight: number; // % weight
  target: number;
  actual: number;
  completionRate: number; // calculated %
  weightedScore: number; // calculated weighted score
  status: KPIStatus;
  notes?: string;
  assignedRole: string;
  updatedBy: string;
  updatedAt: string;
}

export interface PeriodSummary {
  periodId: string;
  periodName: string;
  totalScore: number; // sum of weighted scores (out of 100)
  previousPeriodScore?: number;
  scoreChangeDelta?: number;
  statusBreakdown: {
    EXCELLENT: number;
    GOOD: number;
    NEEDS_IMPROVEMENT: number;
    CRITICAL_RISK: number;
  };
  groupScores: Record<KPIGroupCategory, {
    totalWeight: number;
    weightedScore: number;
    avgCompletionRate: number;
    kpiCount: number;
  }>;
}

export interface AuditLogItem {
  id: string;
  kpiRecordId?: string;
  kpiName?: string;
  action: 'CREATE' | 'UPDATE' | 'LOCK' | 'IMPORT';
  userName: string;
  userRole: string;
  timestamp: string;
  details: string;
}

export interface UserRoleInfo {
  id: string;
  name: string;
  categoryAccess: KPIGroupCategory | 'ALL';
  canEdit: boolean;
  canLockPeriod: boolean;
  avatar: string;
  badge: string;
}
