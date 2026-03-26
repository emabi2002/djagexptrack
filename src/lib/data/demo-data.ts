import type {
  Department,
  Section,
  Province,
  ProjectPortfolio,
  FundingSource,
  ChartOfAccount,
  ExpenseCategory,
  AnnualPlanHeader,
  AnnualPlanLine,
  BudgetAllocation,
  QuarterlyRelease,
  FF3Header,
  FF3Item,
  FF3Quotation,
  FF3Commitment,
  FF4Header,
  BudgetSummary,
} from '@/lib/types/database'

// ========================================
// Organization Data
// ========================================

export const DEPARTMENTS: Department[] = [
  {
    id: '00000000-0000-0000-0000-000000000101',
    code: 'DJAG-HQ',
    name: 'DJAG Headquarters',
    description: 'Department of Justice and Attorney General - Main Office',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '00000000-0000-0000-0000-000000000102',
    code: 'LEGAL',
    name: 'Legal Services Division',
    description: 'Provides legal advice and representation',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '00000000-0000-0000-0000-000000000103',
    code: 'COURTS',
    name: 'Courts Administration',
    description: 'Administration of court services',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
]

export const SECTIONS: Section[] = [
  {
    id: '00000000-0000-0000-0000-000000000201',
    department_id: '00000000-0000-0000-0000-000000000101',
    code: 'ADMIN',
    name: 'Administration Section',
    description: 'General administration and support services',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '00000000-0000-0000-0000-000000000202',
    department_id: '00000000-0000-0000-0000-000000000101',
    code: 'FIN',
    name: 'Finance Section',
    description: 'Financial management and accounting',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '00000000-0000-0000-0000-000000000203',
    department_id: '00000000-0000-0000-0000-000000000101',
    code: 'HR',
    name: 'Human Resources Section',
    description: 'Personnel management and HR services',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '00000000-0000-0000-0000-000000000204',
    department_id: '00000000-0000-0000-0000-000000000102',
    code: 'LITIGATION',
    name: 'Litigation Unit',
    description: 'Handles court cases and litigation',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
]

export const PROVINCES: Province[] = [
  { id: '00000000-0000-0000-0000-000000000301', code: 'NCD', name: 'National Capital District', region: 'Southern', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000302', code: 'CEN', name: 'Central Province', region: 'Southern', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000303', code: 'MOR', name: 'Morobe Province', region: 'Momase', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000304', code: 'WHP', name: 'Western Highlands Province', region: 'Highlands', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000305', code: 'ESP', name: 'East Sepik Province', region: 'Momase', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000306', code: 'WNB', name: 'West New Britain Province', region: 'Islands', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000307', code: 'ENB', name: 'East New Britain Province', region: 'Islands', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000308', code: 'MIL', name: 'Milne Bay Province', region: 'Southern', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
]

export const PROJECTS: ProjectPortfolio[] = [
  {
    id: '00000000-0000-0000-0000-000000000401',
    code: 'LEGAL-REFORM',
    name: 'Legal Sector Reform Program',
    description: 'Comprehensive reform of the legal sector',
    department_id: '00000000-0000-0000-0000-000000000101',
    start_date: '2024-01-01',
    end_date: '2027-12-31',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '00000000-0000-0000-0000-000000000402',
    code: 'COURT-INFRA',
    name: 'Court Infrastructure Development',
    description: 'Building and renovating court facilities nationwide',
    department_id: '00000000-0000-0000-0000-000000000103',
    start_date: '2024-01-01',
    end_date: '2026-12-31',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '00000000-0000-0000-0000-000000000403',
    code: 'CAPACITY-BUILD',
    name: 'Capacity Building Program',
    description: 'Staff training and development initiatives',
    department_id: '00000000-0000-0000-0000-000000000101',
    start_date: '2024-01-01',
    end_date: '2025-12-31',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
]

export const FUNDING_SOURCES: FundingSource[] = [
  { id: '00000000-0000-0000-0000-000000000501', code: 'GoPNG', name: 'Government of PNG', description: 'National government appropriation', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000502', code: 'AUS-AID', name: 'Australian Aid', description: 'Australian government development assistance', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000503', code: 'WB', name: 'World Bank', description: 'World Bank funded programs', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000504', code: 'EU', name: 'European Union', description: 'EU development cooperation', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
]

// ========================================
// Chart of Accounts
// ========================================

export const CHART_OF_ACCOUNTS: ChartOfAccount[] = [
  { id: '00000000-0000-0000-0000-000000000601', code: '111', name: 'Personal Emoluments', account_type: 'expense', is_open_head: false, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000602', code: '112', name: 'Staff Benefits', account_type: 'expense', is_open_head: false, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000603', code: '121', name: 'Travel & Subsistence', account_type: 'expense', is_open_head: false, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000604', code: '122', name: 'Office Supplies & Materials', account_type: 'expense', is_open_head: false, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000605', code: '123', name: 'Utilities', account_type: 'expense', is_open_head: false, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000606', code: '124', name: 'Maintenance & Repairs', account_type: 'expense', is_open_head: false, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000607', code: '125', name: 'Professional Services', account_type: 'expense', is_open_head: true, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000608', code: '126', name: 'Communications', account_type: 'expense', is_open_head: false, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000609', code: '131', name: 'Motor Vehicle Operations', account_type: 'expense', is_open_head: false, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000610', code: '141', name: 'Training & Development', account_type: 'expense', is_open_head: false, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000611', code: '151', name: 'Equipment & Furniture', account_type: 'expense', is_open_head: false, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000612', code: '161', name: 'Capital Works', account_type: 'expense', is_open_head: true, is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
]

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  { id: '00000000-0000-0000-0000-000000000701', code: 'GOODS', name: 'Goods & Supplies', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000702', code: 'SERVICES', name: 'Services', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000703', code: 'TRAVEL', name: 'Travel & Transport', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000704', code: 'TRAINING', name: 'Training & Workshops', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000000705', code: 'CAPITAL', name: 'Capital Expenditure', is_active: true, created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' },
]

// ========================================
// Annual Plans
// ========================================

export const ANNUAL_PLAN_HEADERS: AnnualPlanHeader[] = [
  {
    id: '00000000-0000-0000-0000-000000000801',
    financial_year: '2026',
    department_id: '00000000-0000-0000-0000-000000000101',
    section_id: '00000000-0000-0000-0000-000000000201',
    title: 'Administration Section Annual Plan 2026',
    description: 'Annual activity plan for Administration Section',
    status: 'approved',
    submitted_by: '00000000-0000-0000-0000-000000000004',
    submitted_at: '2025-11-15T00:00:00Z',
    approved_by: '00000000-0000-0000-0000-000000000002',
    approved_at: '2025-12-01T00:00:00Z',
    total_planned_amount: 2500000,
    created_at: '2025-10-01T00:00:00Z',
    updated_at: '2025-12-01T00:00:00Z',
  },
]

export const ANNUAL_PLAN_LINES: AnnualPlanLine[] = [
  {
    id: '00000000-0000-0000-0000-000000000901',
    plan_header_id: '00000000-0000-0000-0000-000000000801',
    activity_code: 'ADM-001',
    activity_description: 'Office Supplies and Consumables',
    account_id: '00000000-0000-0000-0000-000000000604',
    expense_category_id: '00000000-0000-0000-0000-000000000701',
    funding_source_id: '00000000-0000-0000-0000-000000000501',
    province_id: '00000000-0000-0000-0000-000000000301',
    q1_amount: 50000,
    q2_amount: 50000,
    q3_amount: 50000,
    q4_amount: 50000,
    total_amount: 200000,
    is_open_head: false,
    created_at: '2025-10-01T00:00:00Z',
    updated_at: '2025-10-01T00:00:00Z',
  },
  {
    id: '00000000-0000-0000-0000-000000000902',
    plan_header_id: '00000000-0000-0000-0000-000000000801',
    activity_code: 'ADM-002',
    activity_description: 'Staff Travel and Subsistence',
    account_id: '00000000-0000-0000-0000-000000000603',
    expense_category_id: '00000000-0000-0000-0000-000000000703',
    funding_source_id: '00000000-0000-0000-0000-000000000501',
    province_id: '00000000-0000-0000-0000-000000000301',
    q1_amount: 100000,
    q2_amount: 150000,
    q3_amount: 100000,
    q4_amount: 150000,
    total_amount: 500000,
    is_open_head: false,
    created_at: '2025-10-01T00:00:00Z',
    updated_at: '2025-10-01T00:00:00Z',
  },
  {
    id: '00000000-0000-0000-0000-000000000903',
    plan_header_id: '00000000-0000-0000-0000-000000000801',
    activity_code: 'ADM-003',
    activity_description: 'Office Equipment and Furniture',
    account_id: '00000000-0000-0000-0000-000000000611',
    expense_category_id: '00000000-0000-0000-0000-000000000705',
    funding_source_id: '00000000-0000-0000-0000-000000000501',
    province_id: '00000000-0000-0000-0000-000000000301',
    q1_amount: 200000,
    q2_amount: 100000,
    q3_amount: 100000,
    q4_amount: 100000,
    total_amount: 500000,
    is_open_head: false,
    created_at: '2025-10-01T00:00:00Z',
    updated_at: '2025-10-01T00:00:00Z',
  },
  {
    id: '00000000-0000-0000-0000-000000000904',
    plan_header_id: '00000000-0000-0000-0000-000000000801',
    activity_code: 'ADM-004',
    activity_description: 'Professional Services (Consultants)',
    account_id: '00000000-0000-0000-0000-000000000607',
    expense_category_id: '00000000-0000-0000-0000-000000000702',
    funding_source_id: '00000000-0000-0000-0000-000000000502',
    project_id: '00000000-0000-0000-0000-000000000401',
    province_id: '00000000-0000-0000-0000-000000000301',
    q1_amount: 250000,
    q2_amount: 250000,
    q3_amount: 250000,
    q4_amount: 250000,
    total_amount: 1000000,
    is_open_head: true,
    created_at: '2025-10-01T00:00:00Z',
    updated_at: '2025-10-01T00:00:00Z',
  },
]

// ========================================
// Budget Allocations
// ========================================

export const BUDGET_ALLOCATIONS: BudgetAllocation[] = [
  {
    id: '00000000-0000-0000-0000-000000001001',
    financial_year: '2026',
    department_id: '00000000-0000-0000-0000-000000000101',
    section_id: '00000000-0000-0000-0000-000000000201',
    account_id: '00000000-0000-0000-0000-000000000604',
    funding_source_id: '00000000-0000-0000-0000-000000000501',
    province_id: '00000000-0000-0000-0000-000000000301',
    annual_plan_line_id: '00000000-0000-0000-0000-000000000901',
    original_budget: 200000,
    supplemental_budget: 0,
    revised_budget: 200000,
    status: 'active',
    created_at: '2025-12-15T00:00:00Z',
    updated_at: '2025-12-15T00:00:00Z',
  },
  {
    id: '00000000-0000-0000-0000-000000001002',
    financial_year: '2026',
    department_id: '00000000-0000-0000-0000-000000000101',
    section_id: '00000000-0000-0000-0000-000000000201',
    account_id: '00000000-0000-0000-0000-000000000603',
    funding_source_id: '00000000-0000-0000-0000-000000000501',
    province_id: '00000000-0000-0000-0000-000000000301',
    annual_plan_line_id: '00000000-0000-0000-0000-000000000902',
    original_budget: 500000,
    supplemental_budget: 50000,
    revised_budget: 550000,
    status: 'active',
    created_at: '2025-12-15T00:00:00Z',
    updated_at: '2026-02-01T00:00:00Z',
  },
  {
    id: '00000000-0000-0000-0000-000000001003',
    financial_year: '2026',
    department_id: '00000000-0000-0000-0000-000000000101',
    section_id: '00000000-0000-0000-0000-000000000201',
    account_id: '00000000-0000-0000-0000-000000000611',
    funding_source_id: '00000000-0000-0000-0000-000000000501',
    province_id: '00000000-0000-0000-0000-000000000301',
    annual_plan_line_id: '00000000-0000-0000-0000-000000000903',
    original_budget: 500000,
    supplemental_budget: 0,
    revised_budget: 500000,
    status: 'active',
    created_at: '2025-12-15T00:00:00Z',
    updated_at: '2025-12-15T00:00:00Z',
  },
  {
    id: '00000000-0000-0000-0000-000000001004',
    financial_year: '2026',
    department_id: '00000000-0000-0000-0000-000000000101',
    section_id: '00000000-0000-0000-0000-000000000201',
    account_id: '00000000-0000-0000-0000-000000000607',
    funding_source_id: '00000000-0000-0000-0000-000000000502',
    project_id: '00000000-0000-0000-0000-000000000401',
    province_id: '00000000-0000-0000-0000-000000000301',
    annual_plan_line_id: '00000000-0000-0000-0000-000000000904',
    original_budget: 1000000,
    supplemental_budget: 0,
    revised_budget: 1000000,
    status: 'active',
    created_at: '2025-12-15T00:00:00Z',
    updated_at: '2025-12-15T00:00:00Z',
  },
]

// ========================================
// Quarterly Releases
// ========================================

export const QUARTERLY_RELEASES: QuarterlyRelease[] = [
  // Q1 releases for all budget lines
  { id: '00000000-0000-0000-0000-000000001101', budget_allocation_id: '00000000-0000-0000-0000-000000001001', quarter: 1, release_amount: 50000, release_reference: 'QR-2026-Q1-001', release_date: '2026-01-15', created_by: '00000000-0000-0000-0000-000000000003', created_at: '2026-01-15T00:00:00Z', updated_at: '2026-01-15T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000001102', budget_allocation_id: '00000000-0000-0000-0000-000000001002', quarter: 1, release_amount: 100000, release_reference: 'QR-2026-Q1-002', release_date: '2026-01-15', created_by: '00000000-0000-0000-0000-000000000003', created_at: '2026-01-15T00:00:00Z', updated_at: '2026-01-15T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000001103', budget_allocation_id: '00000000-0000-0000-0000-000000001003', quarter: 1, release_amount: 200000, release_reference: 'QR-2026-Q1-003', release_date: '2026-01-15', created_by: '00000000-0000-0000-0000-000000000003', created_at: '2026-01-15T00:00:00Z', updated_at: '2026-01-15T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000001104', budget_allocation_id: '00000000-0000-0000-0000-000000001004', quarter: 1, release_amount: 250000, release_reference: 'QR-2026-Q1-004', release_date: '2026-01-15', created_by: '00000000-0000-0000-0000-000000000003', created_at: '2026-01-15T00:00:00Z', updated_at: '2026-01-15T00:00:00Z' },
]

// ========================================
// FF3 Requisitions
// ========================================

export const FF3_HEADERS: FF3Header[] = [
  {
    id: '00000000-0000-0000-0000-000000001201',
    ff3_number: 'FF3-2026-000001',
    financial_year: '2026',
    request_date: '2026-01-20',
    requesting_officer_id: '00000000-0000-0000-0000-000000000004',
    department_id: '00000000-0000-0000-0000-000000000101',
    section_id: '00000000-0000-0000-0000-000000000201',
    funding_source_id: '00000000-0000-0000-0000-000000000501',
    province_id: '00000000-0000-0000-0000-000000000301',
    purpose: 'Purchase of office stationery and supplies for Q1 2026',
    justification: 'Required for daily office operations. Current stock running low.',
    required_by_date: '2026-02-15',
    urgency_level: 'normal',
    procurement_method: 'quotation',
    is_planned: true,
    is_open_head: false,
    annual_plan_line_id: '00000000-0000-0000-0000-000000000901',
    total_estimated_amount: 35000,
    selected_supplier_id: '00000000-0000-0000-0000-000000001301',
    supplier_selection_justification: 'Lowest price with acceptable quality and delivery terms.',
    status: 'approved',
    submitted_at: '2026-01-20T10:00:00Z',
    created_at: '2026-01-20T09:00:00Z',
    updated_at: '2026-01-25T15:00:00Z',
  },
  {
    id: '00000000-0000-0000-0000-000000001202',
    ff3_number: 'FF3-2026-000002',
    financial_year: '2026',
    request_date: '2026-02-01',
    requesting_officer_id: '00000000-0000-0000-0000-000000000004',
    department_id: '00000000-0000-0000-0000-000000000101',
    section_id: '00000000-0000-0000-0000-000000000201',
    funding_source_id: '00000000-0000-0000-0000-000000000501',
    province_id: '00000000-0000-0000-0000-000000000303',
    purpose: 'Travel to Morobe Province for court circuit',
    justification: 'Legal officers required to attend Lae District Court sessions.',
    required_by_date: '2026-02-20',
    urgency_level: 'urgent',
    procurement_method: 'direct_purchase',
    is_planned: true,
    is_open_head: false,
    annual_plan_line_id: '00000000-0000-0000-0000-000000000902',
    total_estimated_amount: 45000,
    status: 'supervisor_endorsed',
    submitted_at: '2026-02-01T14:00:00Z',
    created_at: '2026-02-01T10:00:00Z',
    updated_at: '2026-02-03T09:00:00Z',
  },
  {
    id: '00000000-0000-0000-0000-000000001203',
    ff3_number: 'FF3-2026-000003',
    financial_year: '2026',
    request_date: '2026-02-10',
    requesting_officer_id: '00000000-0000-0000-0000-000000000004',
    department_id: '00000000-0000-0000-0000-000000000101',
    section_id: '00000000-0000-0000-0000-000000000201',
    funding_source_id: '00000000-0000-0000-0000-000000000501',
    province_id: '00000000-0000-0000-0000-000000000301',
    purpose: 'Purchase of office furniture (desks and chairs)',
    justification: 'Replacement of damaged furniture in main office.',
    required_by_date: '2026-03-15',
    urgency_level: 'normal',
    procurement_method: 'quotation',
    is_planned: true,
    is_open_head: false,
    annual_plan_line_id: '00000000-0000-0000-0000-000000000903',
    total_estimated_amount: 85000,
    status: 'draft',
    created_at: '2026-02-10T11:00:00Z',
    updated_at: '2026-02-10T11:00:00Z',
  },
  {
    id: '00000000-0000-0000-0000-000000001204',
    ff3_number: 'FF3-2026-000004',
    financial_year: '2026',
    request_date: '2026-01-25',
    requesting_officer_id: '00000000-0000-0000-0000-000000000004',
    department_id: '00000000-0000-0000-0000-000000000101',
    section_id: '00000000-0000-0000-0000-000000000201',
    funding_source_id: '00000000-0000-0000-0000-000000000501',
    province_id: '00000000-0000-0000-0000-000000000301',
    purpose: 'Emergency vehicle repairs - Pool Car',
    justification: 'Vehicle required for urgent court matters.',
    required_by_date: '2026-01-30',
    urgency_level: 'critical',
    procurement_method: 'direct_purchase',
    is_planned: false,
    is_open_head: false,
    total_estimated_amount: 15000,
    status: 'rejected',
    remarks: 'No budget allocation for unplanned vehicle repairs. Please submit supplemental budget request first.',
    submitted_at: '2026-01-25T16:00:00Z',
    created_at: '2026-01-25T15:00:00Z',
    updated_at: '2026-01-26T10:00:00Z',
  },
]

export const FF3_ITEMS: FF3Item[] = [
  // Items for FF3-2026-000001
  { id: '00000000-0000-0000-0000-000000001401', ff3_header_id: '00000000-0000-0000-0000-000000001201', item_number: 1, description: 'A4 Printing Paper (Box of 5 reams)', specifications: '80gsm, white', quantity: 20, unit_of_measure: 'boxes', estimated_unit_price: 120, total_estimated_amount: 2400, account_id: '00000000-0000-0000-0000-000000000604', annual_plan_line_id: '00000000-0000-0000-0000-000000000901', created_at: '2026-01-20T09:10:00Z', updated_at: '2026-01-20T09:10:00Z' },
  { id: '00000000-0000-0000-0000-000000001402', ff3_header_id: '00000000-0000-0000-0000-000000001201', item_number: 2, description: 'Ballpoint Pens (Box of 50)', specifications: 'Blue ink, medium point', quantity: 10, unit_of_measure: 'boxes', estimated_unit_price: 85, total_estimated_amount: 850, account_id: '00000000-0000-0000-0000-000000000604', annual_plan_line_id: '00000000-0000-0000-0000-000000000901', created_at: '2026-01-20T09:10:00Z', updated_at: '2026-01-20T09:10:00Z' },
  { id: '00000000-0000-0000-0000-000000001403', ff3_header_id: '00000000-0000-0000-0000-000000001201', item_number: 3, description: 'Printer Toner Cartridge', specifications: 'HP LaserJet Compatible', quantity: 5, unit_of_measure: 'units', estimated_unit_price: 450, total_estimated_amount: 2250, account_id: '00000000-0000-0000-0000-000000000604', annual_plan_line_id: '00000000-0000-0000-0000-000000000901', created_at: '2026-01-20T09:10:00Z', updated_at: '2026-01-20T09:10:00Z' },
  { id: '00000000-0000-0000-0000-000000001404', ff3_header_id: '00000000-0000-0000-0000-000000001201', item_number: 4, description: 'Manila Folders', specifications: 'Legal size, assorted colors', quantity: 500, unit_of_measure: 'pieces', estimated_unit_price: 2.5, total_estimated_amount: 1250, account_id: '00000000-0000-0000-0000-000000000604', annual_plan_line_id: '00000000-0000-0000-0000-000000000901', created_at: '2026-01-20T09:10:00Z', updated_at: '2026-01-20T09:10:00Z' },
  // Items for FF3-2026-000002
  { id: '00000000-0000-0000-0000-000000001405', ff3_header_id: '00000000-0000-0000-0000-000000001202', item_number: 1, description: 'Return Airfare - POM to LAE', specifications: 'Economy class, flexible dates', quantity: 4, unit_of_measure: 'tickets', estimated_unit_price: 2500, total_estimated_amount: 10000, account_id: '00000000-0000-0000-0000-000000000603', annual_plan_line_id: '00000000-0000-0000-0000-000000000902', created_at: '2026-02-01T10:10:00Z', updated_at: '2026-02-01T10:10:00Z' },
  { id: '00000000-0000-0000-0000-000000001406', ff3_header_id: '00000000-0000-0000-0000-000000001202', item_number: 2, description: 'Hotel Accommodation', specifications: '5 nights x 4 persons, standard room', quantity: 20, unit_of_measure: 'room nights', estimated_unit_price: 450, total_estimated_amount: 9000, account_id: '00000000-0000-0000-0000-000000000603', annual_plan_line_id: '00000000-0000-0000-0000-000000000902', created_at: '2026-02-01T10:10:00Z', updated_at: '2026-02-01T10:10:00Z' },
  { id: '00000000-0000-0000-0000-000000001407', ff3_header_id: '00000000-0000-0000-0000-000000001202', item_number: 3, description: 'Daily Subsistence Allowance', specifications: 'As per government rates', quantity: 20, unit_of_measure: 'person-days', estimated_unit_price: 350, total_estimated_amount: 7000, account_id: '00000000-0000-0000-0000-000000000603', annual_plan_line_id: '00000000-0000-0000-0000-000000000902', created_at: '2026-02-01T10:10:00Z', updated_at: '2026-02-01T10:10:00Z' },
]

export const FF3_QUOTATIONS: FF3Quotation[] = [
  // Quotations for FF3-2026-000001
  { id: '00000000-0000-0000-0000-000000001301', ff3_header_id: '00000000-0000-0000-0000-000000001201', supplier_name: 'PNG Office Supplies Ltd', supplier_contact: 'sales@pngofficee.com.pg', quotation_number: 'QT-2026-0045', quotation_date: '2026-01-18', quotation_amount: 35000, currency: 'PGK', validity_days: 30, is_selected: true, created_at: '2026-01-18T00:00:00Z', updated_at: '2026-01-20T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000001302', ff3_header_id: '00000000-0000-0000-0000-000000001201', supplier_name: 'Boroko Stationery House', supplier_contact: 'info@borokostationery.com.pg', quotation_number: 'BSH-1234', quotation_date: '2026-01-17', quotation_amount: 38500, currency: 'PGK', validity_days: 14, is_selected: false, created_at: '2026-01-17T00:00:00Z', updated_at: '2026-01-17T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000001303', ff3_header_id: '00000000-0000-0000-0000-000000001201', supplier_name: 'Pacific Business Supplies', supplier_contact: 'orders@pacificbiz.com.pg', quotation_number: 'PBS-2026-089', quotation_date: '2026-01-19', quotation_amount: 42000, currency: 'PGK', validity_days: 30, is_selected: false, created_at: '2026-01-19T00:00:00Z', updated_at: '2026-01-19T00:00:00Z' },
  // Quotations for FF3-2026-000002
  { id: '00000000-0000-0000-0000-000000001304', ff3_header_id: '00000000-0000-0000-0000-000000001202', supplier_name: 'Air Niugini', supplier_contact: 'corporate@airniugini.com.pg', quotation_number: 'AN-CORP-2026-112', quotation_date: '2026-01-30', quotation_amount: 10000, currency: 'PGK', validity_days: 7, is_selected: true, created_at: '2026-01-30T00:00:00Z', updated_at: '2026-02-01T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000001305', ff3_header_id: '00000000-0000-0000-0000-000000001202', supplier_name: 'PNG Air', supplier_contact: 'bookings@pngair.com.pg', quotation_number: 'PA-GOV-445', quotation_date: '2026-01-30', quotation_amount: 11200, currency: 'PGK', validity_days: 7, is_selected: false, created_at: '2026-01-30T00:00:00Z', updated_at: '2026-01-30T00:00:00Z' },
  { id: '00000000-0000-0000-0000-000000001306', ff3_header_id: '00000000-0000-0000-0000-000000001202', supplier_name: 'Travel Air', supplier_contact: 'sales@travelair.com.pg', quotation_number: 'TA-2026-087', quotation_date: '2026-01-31', quotation_amount: 10500, currency: 'PGK', validity_days: 5, is_selected: false, created_at: '2026-01-31T00:00:00Z', updated_at: '2026-01-31T00:00:00Z' },
]

// ========================================
// Commitments
// ========================================

export const FF3_COMMITMENTS: FF3Commitment[] = [
  {
    id: '00000000-0000-0000-0000-000000001501',
    commitment_number: 'CMT-2026-000001',
    ff3_header_id: '00000000-0000-0000-0000-000000001201',
    budget_allocation_id: '00000000-0000-0000-0000-000000001001',
    commitment_date: '2026-01-25',
    commitment_amount: 35000,
    utilized_amount: 33250,
    remaining_balance: 1750,
    status: 'partially_paid',
    created_by: '00000000-0000-0000-0000-000000000003',
    created_at: '2026-01-25T15:00:00Z',
    updated_at: '2026-02-15T00:00:00Z',
  },
]

// ========================================
// FF4 Expense Headers
// ========================================

export const FF4_HEADERS: FF4Header[] = [
  {
    id: '00000000-0000-0000-0000-000000001601',
    ff4_number: 'FF4-2026-000001',
    ff3_header_id: '00000000-0000-0000-0000-000000001201',
    commitment_id: '00000000-0000-0000-0000-000000001501',
    financial_year: '2026',
    payment_request_date: '2026-02-01',
    payee_type: 'supplier',
    payee_name: 'PNG Office Supplies Ltd',
    supplier_code: 'SUP-001',
    invoice_number: 'INV-2026-0567',
    invoice_date: '2026-01-28',
    bank_name: 'Bank South Pacific',
    bank_account_number: '1001234567',
    bank_branch: 'Waigani Branch',
    payment_description: 'Payment for office stationery as per FF3-2026-000001',
    gross_amount: 33250,
    tax_amount: 3325,
    deductions: 0,
    net_amount: 29925,
    payment_method: 'eft',
    external_payment_reference: 'EFT-2026-00234',
    eft_reference: 'BSP-EFT-789456',
    batch_number: 'BATCH-2026-015',
    payment_date: '2026-02-10',
    status: 'paid',
    submitted_at: '2026-02-01T10:00:00Z',
    verified_at: '2026-02-05T14:00:00Z',
    verified_by: '00000000-0000-0000-0000-000000000003',
    approved_at: '2026-02-06T09:00:00Z',
    approved_by: '00000000-0000-0000-0000-000000000002',
    paid_at: '2026-02-10T00:00:00Z',
    created_at: '2026-02-01T09:00:00Z',
    updated_at: '2026-02-10T00:00:00Z',
  },
]

// ========================================
// Budget Summary (Calculated)
// ========================================

export function getBudgetSummary(): BudgetSummary {
  const totalBudget = BUDGET_ALLOCATIONS.reduce((sum, b) => sum + b.original_budget, 0)
  const supplementalBudget = BUDGET_ALLOCATIONS.reduce((sum, b) => sum + b.supplemental_budget, 0)
  const revisedBudget = totalBudget + supplementalBudget
  const quarterlyReleased = QUARTERLY_RELEASES.reduce((sum, r) => sum + r.release_amount, 0)
  const committed = FF3_COMMITMENTS.reduce((sum, c) => sum + c.commitment_amount, 0)
  const actualExpenditure = FF4_HEADERS.filter(f => f.status === 'paid' || f.status === 'reconciled')
    .reduce((sum, f) => sum + f.net_amount, 0)
  const availableBalance = quarterlyReleased - committed
  const unreleased = revisedBudget - quarterlyReleased

  return {
    total_budget: totalBudget,
    supplemental_budget: supplementalBudget,
    revised_budget: revisedBudget,
    quarterly_released: quarterlyReleased,
    committed,
    actual_expenditure: actualExpenditure,
    available_balance: availableBalance,
    unreleased,
  }
}

// Helper to format currency
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-PG', {
    style: 'currency',
    currency: 'PGK',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

// Helper to get status color class
export function getStatusColorClass(status: string): string {
  const statusColors: Record<string, string> = {
    draft: 'status-draft',
    submitted: 'status-submitted',
    supervisor_endorsed: 'status-pending',
    section_head_endorsed: 'status-pending',
    manager_approved: 'status-approved',
    finance_verified: 'status-approved',
    approved: 'status-approved',
    rejected: 'status-rejected',
    returned: 'status-rejected',
    expired: 'status-rejected',
    cancelled: 'status-rejected',
    pending: 'status-pending',
    verified: 'status-approved',
    processed: 'status-approved',
    paid: 'status-paid',
    reconciled: 'status-reconciled',
  }
  return statusColors[status] || 'status-draft'
}

// Helper to get status label
export function getStatusLabel(status: string): string {
  const statusLabels: Record<string, string> = {
    draft: 'Draft',
    submitted: 'Submitted',
    supervisor_endorsed: 'Supervisor Endorsed',
    section_head_endorsed: 'Section Head Endorsed',
    manager_approved: 'Manager Approved',
    finance_verified: 'Finance Verified',
    approved: 'Approved',
    rejected: 'Rejected',
    returned: 'Returned',
    expired: 'Expired',
    cancelled: 'Cancelled',
    pending: 'Pending',
    verified: 'Verified',
    processed: 'Processed',
    paid: 'Paid',
    reconciled: 'Reconciled',
  }
  return statusLabels[status] || status
}
