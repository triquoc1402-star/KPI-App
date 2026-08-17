-- =============================================================================
-- HE THONG QUAN LY KPI PHONG CONG NGHE THONG TIN - CANG SAI GON
-- Database Schema Script (PostgreSQL / SQLite Compatible SQL)
-- =============================================================================

-- 1. BANG KY DANH GIA
CREATE TABLE IF NOT EXISTS evaluation_periods (
    id VARCHAR(36) PRIMARY KEY,
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    period_type VARCHAR(20) NOT NULL, -- MONTH, QUARTER, YEAR
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    is_locked BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. BANG DANH MUC CHI TIEU CORE (KPI TEMPLATES)
CREATE TABLE IF NOT EXISTS kpi_templates (
    id VARCHAR(36) PRIMARY KEY,
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL, -- INFRA, SOFTWARE, SECURITY, HELPDESK
    unit VARCHAR(20) NOT NULL DEFAULT 'PERCENTAGE', -- PERCENTAGE, HOURS, COUNT, SCORE
    direction VARCHAR(20) NOT NULL DEFAULT 'DIRECT', -- DIRECT, INVERSE
    default_weight REAL NOT NULL,
    default_target REAL NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. BANG DU LIEU THUC HIEN KPI THEO KY (KPI RECORDS)
CREATE TABLE IF NOT EXISTS kpi_records (
    id VARCHAR(36) PRIMARY KEY,
    period_id VARCHAR(36) NOT NULL REFERENCES evaluation_periods(id) ON DELETE CASCADE,
    template_id VARCHAR(36) NOT NULL REFERENCES kpi_templates(id) ON DELETE CASCADE,
    category VARCHAR(50) NOT NULL,
    weight REAL NOT NULL,
    target REAL NOT NULL,
    actual REAL NOT NULL,
    completion_rate REAL NOT NULL,
    weighted_score REAL NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'GOOD', -- EXCELLENT, GOOD, NEEDS_IMPROVEMENT, CRITICAL_RISK
    notes TEXT,
    assigned_role VARCHAR(50),
    updated_by VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_period_template UNIQUE (period_id, template_id)
);

-- 4. BANG NHAT KY THAY DOI (AUDIT LOGS)
CREATE TABLE IF NOT EXISTS audit_logs (
    id VARCHAR(36) PRIMARY KEY,
    kpi_record_id VARCHAR(36) REFERENCES kpi_records(id) ON DELETE SET NULL,
    action VARCHAR(50) NOT NULL,
    user_name VARCHAR(100) NOT NULL,
    user_role VARCHAR(50) NOT NULL,
    details TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- INDEXES CHO TOI UU TRUY VAN
CREATE INDEX IF NOT EXISTS idx_kpi_records_period ON kpi_records(period_id);
CREATE INDEX IF NOT EXISTS idx_kpi_records_category ON kpi_records(category);
CREATE INDEX IF NOT EXISTS idx_kpi_records_status ON kpi_records(status);
