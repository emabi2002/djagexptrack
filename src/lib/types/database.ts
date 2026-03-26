// ========================================
// DJAG FREMS Database Types
// ========================================

// Organization and Users
export interface Department {
  id: string
  code: string
  name: string
  description?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Section {
  id: string
  department_id: string
  code: string
  name: string
  description?: string
  is_active: boolean
  created_at: string
  updated_at: string
  department?: Department
}

export interface Province {
  id: string
  code: string
  name: string
  region?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface ProjectPortfolio {
  id: string
  code: string
  name: string
  description?: string
  department_id?: string
  start_date?: string
  end_date?: string
  is_active: boolean
  created_at: string
  updated_at: string
  department?: Department
}

export interface FundingSource {
  id: string
  code: string
  name: string
  description?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export type UserRole =
  | 'staff'
  | 'supervisor'
  | 'section_head'
  | 'manager'
  | 'finance_officer'
  | 'budget_officer'
  | 'director'
  | 'internal_auditor'
  | 'system_admin'

export interface User {
  id: string
  email: string
  full_name: string
  employee_id?: string
  phone?: string
  department_id?: string
  section_id?: string
  role: UserRole
  is_active: boolean
  last_login?: string
  created_at: string
  updated_at: string
  department?: Department
  section?: Section
}

export interface Delegation {
  id: string
  delegator_id: string
  delegate_id: string
  start_date: string
  end_date: string
  is_active: boolean
  created_at: string
  delegator?: User
  delegate?: User
}

// Chart of Accounts
export interface ChartOfAccount {
  id: string
  code: string
  name: string
  description?: string
  account_type: 'expense' | 'income' | 'asset' | 'liability'
  parent_id?: string
  is_open_head: boolean
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface ExpenseCategory {
  id: string
  code: string
  name: string
  description?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

// Planning and Budget
export type PlanStatus = 'draft' | 'submitted' | 'reviewed' | 'approved' | 'rejected'

export interface AnnualPlanHeader {
  id: string
  financial_year: string
  department_id: string
  section_id?: string
  title: string
  description?: string
  status: PlanStatus
  submitted_by?: string
  submitted_at?: string
  reviewed_by?: string
  reviewed_at?: string
  approved_by?: string
  approved_at?: string
  total_planned_amount: number
  created_at: string
  updated_at: string
  department?: Department
  section?: Section
  submitted_by_user?: User
  reviewed_by_user?: User
  approved_by_user?: User
}

export interface AnnualPlanLine {
  id: string
  plan_header_id: string
  activity_code: string
  activity_description: string
  account_id: string
  expense_category_id?: string
  project_id?: string
  province_id?: string
  funding_source_id?: string
  q1_amount: number
  q2_amount: number
  q3_amount: number
  q4_amount: number
  total_amount: number
  is_open_head: boolean
  remarks?: string
  created_at: string
  updated_at: string
  plan_header?: AnnualPlanHeader
  account?: ChartOfAccount
  expense_category?: ExpenseCategory
  project?: ProjectPortfolio
  province?: Province
  funding_source?: FundingSource
}

export interface BudgetAllocation {
  id: string
  financial_year: string
  department_id: string
  section_id?: string
  account_id: string
  project_id?: string
  province_id?: string
  funding_source_id?: string
  annual_plan_line_id?: string
  original_budget: number
  supplemental_budget: number
  revised_budget: number
  status: 'active' | 'closed' | 'suspended'
  remarks?: string
  created_at: string
  updated_at: string
  department?: Department
  section?: Section
  account?: ChartOfAccount
  project?: ProjectPortfolio
  province?: Province
  funding_source?: FundingSource
  annual_plan_line?: AnnualPlanLine
}

export interface QuarterlyRelease {
  id: string
  budget_allocation_id: string
  quarter: 1 | 2 | 3 | 4
  release_amount: number
  release_reference?: string
  release_date: string
  remarks?: string
  created_by: string
  created_at: string
  updated_at: string
  budget_allocation?: BudgetAllocation
  created_by_user?: User
}

// FF3 Requisition
export type FF3Status =
  | 'draft'
  | 'submitted'
  | 'supervisor_endorsed'
  | 'section_head_endorsed'
  | 'manager_approved'
  | 'finance_verified'
  | 'approved'
  | 'rejected'
  | 'returned'
  | 'expired'
  | 'cancelled'

export type ProcurementMethod =
  | 'quotation'
  | 'tender'
  | 'direct_purchase'
  | 'framework_agreement'

export type UrgencyLevel = 'normal' | 'urgent' | 'critical'

export interface FF3Header {
  id: string
  ff3_number: string
  financial_year: string
  request_date: string
  requesting_officer_id: string
  department_id: string
  section_id?: string
  project_id?: string
  province_id?: string
  funding_source_id?: string
  purpose: string
  justification?: string
  required_by_date?: string
  urgency_level: UrgencyLevel
  procurement_method: ProcurementMethod
  is_planned: boolean
  is_open_head: boolean
  annual_plan_line_id?: string
  total_estimated_amount: number
  selected_supplier_id?: string
  supplier_selection_justification?: string
  status: FF3Status
  remarks?: string
  submitted_at?: string
  expires_at?: string
  created_at: string
  updated_at: string
  requesting_officer?: User
  department?: Department
  section?: Section
  project?: ProjectPortfolio
  province?: Province
  funding_source?: FundingSource
  annual_plan_line?: AnnualPlanLine
}

export interface FF3Item {
  id: string
  ff3_header_id: string
  item_number: number
  description: string
  specifications?: string
  quantity: number
  unit_of_measure: string
  estimated_unit_price: number
  total_estimated_amount: number
  account_id: string
  annual_plan_line_id?: string
  remarks?: string
  created_at: string
  updated_at: string
  ff3_header?: FF3Header
  account?: ChartOfAccount
  annual_plan_line?: AnnualPlanLine
}

export interface FF3Quotation {
  id: string
  ff3_header_id: string
  supplier_name: string
  supplier_contact?: string
  quotation_number?: string
  quotation_date: string
  quotation_amount: number
  currency: string
  validity_days?: number
  is_selected: boolean
  attachment_url?: string
  remarks?: string
  created_at: string
  updated_at: string
  ff3_header?: FF3Header
}

export interface FF3Attachment {
  id: string
  ff3_header_id: string
  file_name: string
  file_type: string
  file_size: number
  file_url: string
  document_type: 'quotation' | 'memo' | 'specification' | 'proforma_invoice' | 'other'
  description?: string
  uploaded_by: string
  created_at: string
  ff3_header?: FF3Header
  uploaded_by_user?: User
}

export interface FF3BudgetCheck {
  id: string
  ff3_header_id: string
  budget_allocation_id: string
  revised_budget: number
  quarterly_released: number
  committed_amount: number
  actual_expenditure: number
  available_balance: number
  requested_amount: number
  is_within_budget: boolean
  is_in_annual_plan: boolean
  is_open_head_allowed: boolean
  check_result: 'passed' | 'failed' | 'warning'
  check_message?: string
  checked_at: string
  checked_by: string
  ff3_header?: FF3Header
  budget_allocation?: BudgetAllocation
  checked_by_user?: User
}

export interface FF3Approval {
  id: string
  ff3_header_id: string
  approval_level: number
  approval_role: UserRole
  approver_id: string
  action: 'pending' | 'endorsed' | 'approved' | 'rejected' | 'returned'
  comments?: string
  action_at?: string
  created_at: string
  ff3_header?: FF3Header
  approver?: User
}

// Commitment
export type CommitmentStatus = 'active' | 'partially_paid' | 'fully_paid' | 'cancelled' | 'reversed'

export interface FF3Commitment {
  id: string
  commitment_number: string
  ff3_header_id: string
  budget_allocation_id: string
  commitment_date: string
  commitment_amount: number
  utilized_amount: number
  remaining_balance: number
  status: CommitmentStatus
  remarks?: string
  created_by: string
  created_at: string
  updated_at: string
  ff3_header?: FF3Header
  budget_allocation?: BudgetAllocation
  created_by_user?: User
}

// FF4 Expense/Payment
export type FF4Status =
  | 'draft'
  | 'submitted'
  | 'verified'
  | 'approved'
  | 'processed'
  | 'paid'
  | 'reconciled'
  | 'cancelled'

export type PayeeType = 'supplier' | 'employee' | 'government_agency' | 'other'
export type PaymentMethod = 'cheque' | 'eft' | 'cash' | 'bank_transfer'

export interface FF4Header {
  id: string
  ff4_number: string
  ff3_header_id: string
  commitment_id: string
  financial_year: string
  payment_request_date: string
  payee_type: PayeeType
  payee_name: string
  supplier_code?: string
  invoice_number?: string
  invoice_date?: string
  claim_reference?: string
  bank_name?: string
  bank_account_number?: string
  bank_branch?: string
  payment_description: string
  gross_amount: number
  tax_amount: number
  deductions: number
  net_amount: number
  payment_method?: PaymentMethod
  external_payment_system?: string
  external_payment_reference?: string
  cheque_number?: string
  eft_reference?: string
  batch_number?: string
  payment_date?: string
  status: FF4Status
  remarks?: string
  submitted_at?: string
  verified_at?: string
  verified_by?: string
  approved_at?: string
  approved_by?: string
  paid_at?: string
  reconciled_at?: string
  reconciled_by?: string
  created_at: string
  updated_at: string
  ff3_header?: FF3Header
  commitment?: FF3Commitment
  verified_by_user?: User
  approved_by_user?: User
  reconciled_by_user?: User
}

export interface FF4Item {
  id: string
  ff4_header_id: string
  item_number: number
  description: string
  quantity: number
  unit_price: number
  total_amount: number
  account_id: string
  project_id?: string
  province_id?: string
  funding_source_id?: string
  cost_centre?: string
  remarks?: string
  created_at: string
  updated_at: string
  ff4_header?: FF4Header
  account?: ChartOfAccount
  project?: ProjectPortfolio
  province?: Province
  funding_source?: FundingSource
}

export interface FF4Attachment {
  id: string
  ff4_header_id: string
  file_name: string
  file_type: string
  file_size: number
  file_url: string
  document_type: 'invoice' | 'receipt' | 'delivery_note' | 'payment_confirmation' | 'other'
  description?: string
  uploaded_by: string
  created_at: string
  ff4_header?: FF4Header
  uploaded_by_user?: User
}

export interface FF4Approval {
  id: string
  ff4_header_id: string
  approval_level: number
  approval_role: UserRole
  approver_id: string
  action: 'pending' | 'verified' | 'approved' | 'rejected' | 'returned'
  comments?: string
  action_at?: string
  created_at: string
  ff4_header?: FF4Header
  approver?: User
}

export interface PaymentTransaction {
  id: string
  ff4_header_id: string
  transaction_type: 'payment' | 'reversal' | 'adjustment'
  amount: number
  payment_method: PaymentMethod
  reference_number?: string
  external_system?: string
  external_reference?: string
  transaction_date: string
  bank_reference?: string
  is_reconciled: boolean
  reconciled_at?: string
  reconciled_by?: string
  remarks?: string
  created_by: string
  created_at: string
  ff4_header?: FF4Header
  reconciled_by_user?: User
  created_by_user?: User
}

// Workflow and Governance
export interface ApprovalWorkflow {
  id: string
  workflow_name: string
  form_type: 'ff3' | 'ff4' | 'annual_plan'
  department_id?: string
  min_amount?: number
  max_amount?: number
  approval_levels: ApprovalLevel[]
  is_active: boolean
  created_at: string
  updated_at: string
  department?: Department
}

export interface ApprovalLevel {
  level: number
  role: UserRole
  action_label: string
  is_required: boolean
  escalation_days?: number
}

export interface Notification {
  id: string
  user_id: string
  title: string
  message: string
  notification_type: 'info' | 'warning' | 'action_required' | 'approval'
  reference_type?: 'ff3' | 'ff4' | 'annual_plan' | 'budget'
  reference_id?: string
  is_read: boolean
  read_at?: string
  created_at: string
  user?: User
}

export interface AuditLog {
  id: string
  user_id: string
  action: string
  module: string
  record_type?: string
  record_id?: string
  old_values?: Record<string, unknown>
  new_values?: Record<string, unknown>
  ip_address?: string
  user_agent?: string
  session_id?: string
  created_at: string
  user?: User
}

// Dashboard and Reporting Types
export interface BudgetSummary {
  total_budget: number
  supplemental_budget: number
  revised_budget: number
  quarterly_released: number
  committed: number
  actual_expenditure: number
  available_balance: number
  unreleased: number
}

export interface FF3Summary {
  total_count: number
  draft_count: number
  pending_approval_count: number
  approved_count: number
  rejected_count: number
  total_amount: number
}

export interface FF4Summary {
  total_count: number
  pending_count: number
  paid_count: number
  reconciled_count: number
  total_paid_amount: number
}
