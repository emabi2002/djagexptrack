-- ========================================
-- DJAG FREMS Database Schema
-- Department of Justice and Attorney General
-- Papua New Guinea
-- ========================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ========================================
-- Organization and Users Tables
-- ========================================

-- Departments
CREATE TABLE IF NOT EXISTS departments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Sections
CREATE TABLE IF NOT EXISTS sections (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
  code VARCHAR(20) NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(department_id, code)
);

-- Provinces
CREATE TABLE IF NOT EXISTS provinces (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(10) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  region VARCHAR(50),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Projects/Portfolios
CREATE TABLE IF NOT EXISTS projects_portfolios (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  department_id UUID REFERENCES departments(id),
  start_date DATE,
  end_date DATE,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Funding Sources
CREATE TABLE IF NOT EXISTS funding_sources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- User Roles Enum
CREATE TYPE user_role AS ENUM (
  'staff',
  'supervisor',
  'section_head',
  'manager',
  'finance_officer',
  'budget_officer',
  'director',
  'internal_auditor',
  'system_admin'
);

-- Users (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  employee_id VARCHAR(50),
  phone VARCHAR(50),
  department_id UUID REFERENCES departments(id),
  section_id UUID REFERENCES sections(id),
  role user_role DEFAULT 'staff',
  is_active BOOLEAN DEFAULT true,
  last_login TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Delegations
CREATE TABLE IF NOT EXISTS delegations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  delegator_id UUID REFERENCES users(id) ON DELETE CASCADE,
  delegate_id UUID REFERENCES users(id) ON DELETE CASCADE,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  CHECK (end_date >= start_date)
);

-- ========================================
-- Chart of Accounts and Categories
-- ========================================

-- Account Types Enum
CREATE TYPE account_type AS ENUM ('expense', 'income', 'asset', 'liability');

-- Chart of Accounts
CREATE TABLE IF NOT EXISTS chart_of_accounts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  account_type account_type DEFAULT 'expense',
  parent_id UUID REFERENCES chart_of_accounts(id),
  is_open_head BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Expense Categories
CREATE TABLE IF NOT EXISTS expense_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ========================================
-- Annual Planning Tables
-- ========================================

-- Plan Status Enum
CREATE TYPE plan_status AS ENUM ('draft', 'submitted', 'reviewed', 'approved', 'rejected');

-- Annual Plan Headers
CREATE TABLE IF NOT EXISTS annual_plan_headers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  financial_year VARCHAR(10) NOT NULL,
  department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
  section_id UUID REFERENCES sections(id),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status plan_status DEFAULT 'draft',
  submitted_by UUID REFERENCES users(id),
  submitted_at TIMESTAMPTZ,
  reviewed_by UUID REFERENCES users(id),
  reviewed_at TIMESTAMPTZ,
  approved_by UUID REFERENCES users(id),
  approved_at TIMESTAMPTZ,
  total_planned_amount DECIMAL(18, 2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Annual Plan Lines
CREATE TABLE IF NOT EXISTS annual_plan_lines (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  plan_header_id UUID REFERENCES annual_plan_headers(id) ON DELETE CASCADE,
  activity_code VARCHAR(50) NOT NULL,
  activity_description TEXT NOT NULL,
  account_id UUID REFERENCES chart_of_accounts(id),
  expense_category_id UUID REFERENCES expense_categories(id),
  project_id UUID REFERENCES projects_portfolios(id),
  province_id UUID REFERENCES provinces(id),
  funding_source_id UUID REFERENCES funding_sources(id),
  q1_amount DECIMAL(18, 2) DEFAULT 0,
  q2_amount DECIMAL(18, 2) DEFAULT 0,
  q3_amount DECIMAL(18, 2) DEFAULT 0,
  q4_amount DECIMAL(18, 2) DEFAULT 0,
  total_amount DECIMAL(18, 2) GENERATED ALWAYS AS (q1_amount + q2_amount + q3_amount + q4_amount) STORED,
  is_open_head BOOLEAN DEFAULT false,
  remarks TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ========================================
-- Budget Management Tables
-- ========================================

-- Budget Status Enum
CREATE TYPE budget_status AS ENUM ('active', 'closed', 'suspended');

-- Budget Allocations
CREATE TABLE IF NOT EXISTS budget_allocations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  financial_year VARCHAR(10) NOT NULL,
  department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
  section_id UUID REFERENCES sections(id),
  account_id UUID REFERENCES chart_of_accounts(id),
  project_id UUID REFERENCES projects_portfolios(id),
  province_id UUID REFERENCES provinces(id),
  funding_source_id UUID REFERENCES funding_sources(id),
  annual_plan_line_id UUID REFERENCES annual_plan_lines(id),
  original_budget DECIMAL(18, 2) DEFAULT 0,
  supplemental_budget DECIMAL(18, 2) DEFAULT 0,
  revised_budget DECIMAL(18, 2) GENERATED ALWAYS AS (original_budget + supplemental_budget) STORED,
  status budget_status DEFAULT 'active',
  remarks TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Quarterly Releases
CREATE TABLE IF NOT EXISTS quarterly_releases (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  budget_allocation_id UUID REFERENCES budget_allocations(id) ON DELETE CASCADE,
  quarter SMALLINT NOT NULL CHECK (quarter BETWEEN 1 AND 4),
  release_amount DECIMAL(18, 2) DEFAULT 0,
  release_reference VARCHAR(100),
  release_date DATE NOT NULL,
  remarks TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(budget_allocation_id, quarter)
);

-- ========================================
-- FF3 Requisition Tables
-- ========================================

-- FF3 Status Enum
CREATE TYPE ff3_status AS ENUM (
  'draft',
  'submitted',
  'supervisor_endorsed',
  'section_head_endorsed',
  'manager_approved',
  'finance_verified',
  'approved',
  'rejected',
  'returned',
  'expired',
  'cancelled'
);

-- Procurement Method Enum
CREATE TYPE procurement_method AS ENUM (
  'quotation',
  'tender',
  'direct_purchase',
  'framework_agreement'
);

-- Urgency Level Enum
CREATE TYPE urgency_level AS ENUM ('normal', 'urgent', 'critical');

-- FF3 Headers
CREATE TABLE IF NOT EXISTS ff3_headers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ff3_number VARCHAR(50) UNIQUE NOT NULL,
  financial_year VARCHAR(10) NOT NULL,
  request_date DATE NOT NULL DEFAULT CURRENT_DATE,
  requesting_officer_id UUID REFERENCES users(id),
  department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
  section_id UUID REFERENCES sections(id),
  project_id UUID REFERENCES projects_portfolios(id),
  province_id UUID REFERENCES provinces(id),
  funding_source_id UUID REFERENCES funding_sources(id),
  purpose TEXT NOT NULL,
  justification TEXT,
  required_by_date DATE,
  urgency_level urgency_level DEFAULT 'normal',
  procurement_method procurement_method DEFAULT 'quotation',
  is_planned BOOLEAN DEFAULT true,
  is_open_head BOOLEAN DEFAULT false,
  annual_plan_line_id UUID REFERENCES annual_plan_lines(id),
  total_estimated_amount DECIMAL(18, 2) DEFAULT 0,
  selected_supplier_id UUID,
  supplier_selection_justification TEXT,
  status ff3_status DEFAULT 'draft',
  remarks TEXT,
  submitted_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- FF3 Items
CREATE TABLE IF NOT EXISTS ff3_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ff3_header_id UUID REFERENCES ff3_headers(id) ON DELETE CASCADE,
  item_number SMALLINT NOT NULL,
  description TEXT NOT NULL,
  specifications TEXT,
  quantity DECIMAL(18, 4) NOT NULL,
  unit_of_measure VARCHAR(50) NOT NULL,
  estimated_unit_price DECIMAL(18, 2) NOT NULL,
  total_estimated_amount DECIMAL(18, 2) GENERATED ALWAYS AS (quantity * estimated_unit_price) STORED,
  account_id UUID REFERENCES chart_of_accounts(id),
  annual_plan_line_id UUID REFERENCES annual_plan_lines(id),
  remarks TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- FF3 Quotations
CREATE TABLE IF NOT EXISTS ff3_quotations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ff3_header_id UUID REFERENCES ff3_headers(id) ON DELETE CASCADE,
  supplier_name VARCHAR(255) NOT NULL,
  supplier_contact VARCHAR(255),
  quotation_number VARCHAR(100),
  quotation_date DATE NOT NULL,
  quotation_amount DECIMAL(18, 2) NOT NULL,
  currency VARCHAR(10) DEFAULT 'PGK',
  validity_days INT,
  is_selected BOOLEAN DEFAULT false,
  attachment_url TEXT,
  remarks TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- FF3 Attachments
CREATE TABLE IF NOT EXISTS ff3_attachments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ff3_header_id UUID REFERENCES ff3_headers(id) ON DELETE CASCADE,
  file_name VARCHAR(255) NOT NULL,
  file_type VARCHAR(100),
  file_size INT,
  file_url TEXT NOT NULL,
  document_type VARCHAR(50) DEFAULT 'other',
  description TEXT,
  uploaded_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- FF3 Budget Checks
CREATE TABLE IF NOT EXISTS ff3_budget_checks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ff3_header_id UUID REFERENCES ff3_headers(id) ON DELETE CASCADE,
  budget_allocation_id UUID REFERENCES budget_allocations(id),
  revised_budget DECIMAL(18, 2) DEFAULT 0,
  quarterly_released DECIMAL(18, 2) DEFAULT 0,
  committed_amount DECIMAL(18, 2) DEFAULT 0,
  actual_expenditure DECIMAL(18, 2) DEFAULT 0,
  available_balance DECIMAL(18, 2) DEFAULT 0,
  requested_amount DECIMAL(18, 2) DEFAULT 0,
  is_within_budget BOOLEAN DEFAULT false,
  is_in_annual_plan BOOLEAN DEFAULT false,
  is_open_head_allowed BOOLEAN DEFAULT false,
  check_result VARCHAR(20) DEFAULT 'pending',
  check_message TEXT,
  checked_at TIMESTAMPTZ DEFAULT NOW(),
  checked_by UUID REFERENCES users(id)
);

-- FF3 Approvals
CREATE TABLE IF NOT EXISTS ff3_approvals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ff3_header_id UUID REFERENCES ff3_headers(id) ON DELETE CASCADE,
  approval_level SMALLINT NOT NULL,
  approval_role user_role NOT NULL,
  approver_id UUID REFERENCES users(id),
  action VARCHAR(20) DEFAULT 'pending',
  comments TEXT,
  action_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ========================================
-- Commitment Tables
-- ========================================

-- Commitment Status Enum
CREATE TYPE commitment_status AS ENUM (
  'active',
  'partially_paid',
  'fully_paid',
  'cancelled',
  'reversed'
);

-- FF3 Commitments
CREATE TABLE IF NOT EXISTS ff3_commitments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  commitment_number VARCHAR(50) UNIQUE NOT NULL,
  ff3_header_id UUID REFERENCES ff3_headers(id) ON DELETE CASCADE,
  budget_allocation_id UUID REFERENCES budget_allocations(id),
  commitment_date DATE NOT NULL DEFAULT CURRENT_DATE,
  commitment_amount DECIMAL(18, 2) NOT NULL,
  utilized_amount DECIMAL(18, 2) DEFAULT 0,
  remaining_balance DECIMAL(18, 2) GENERATED ALWAYS AS (commitment_amount - utilized_amount) STORED,
  status commitment_status DEFAULT 'active',
  remarks TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ========================================
-- FF4 Expense/Payment Tables
-- ========================================

-- FF4 Status Enum
CREATE TYPE ff4_status AS ENUM (
  'draft',
  'submitted',
  'verified',
  'approved',
  'processed',
  'paid',
  'reconciled',
  'cancelled'
);

-- Payee Type Enum
CREATE TYPE payee_type AS ENUM ('supplier', 'employee', 'government_agency', 'other');

-- Payment Method Enum
CREATE TYPE payment_method AS ENUM ('cheque', 'eft', 'cash', 'bank_transfer');

-- FF4 Headers
CREATE TABLE IF NOT EXISTS ff4_headers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ff4_number VARCHAR(50) UNIQUE NOT NULL,
  ff3_header_id UUID REFERENCES ff3_headers(id),
  commitment_id UUID REFERENCES ff3_commitments(id),
  financial_year VARCHAR(10) NOT NULL,
  payment_request_date DATE NOT NULL DEFAULT CURRENT_DATE,
  payee_type payee_type DEFAULT 'supplier',
  payee_name VARCHAR(255) NOT NULL,
  supplier_code VARCHAR(50),
  invoice_number VARCHAR(100),
  invoice_date DATE,
  claim_reference VARCHAR(100),
  bank_name VARCHAR(255),
  bank_account_number VARCHAR(100),
  bank_branch VARCHAR(255),
  payment_description TEXT NOT NULL,
  gross_amount DECIMAL(18, 2) NOT NULL,
  tax_amount DECIMAL(18, 2) DEFAULT 0,
  deductions DECIMAL(18, 2) DEFAULT 0,
  net_amount DECIMAL(18, 2) GENERATED ALWAYS AS (gross_amount - tax_amount - deductions) STORED,
  payment_method payment_method,
  external_payment_system VARCHAR(100),
  external_payment_reference VARCHAR(100),
  cheque_number VARCHAR(50),
  eft_reference VARCHAR(100),
  batch_number VARCHAR(50),
  payment_date DATE,
  status ff4_status DEFAULT 'draft',
  remarks TEXT,
  submitted_at TIMESTAMPTZ,
  verified_at TIMESTAMPTZ,
  verified_by UUID REFERENCES users(id),
  approved_at TIMESTAMPTZ,
  approved_by UUID REFERENCES users(id),
  paid_at TIMESTAMPTZ,
  reconciled_at TIMESTAMPTZ,
  reconciled_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- FF4 Items
CREATE TABLE IF NOT EXISTS ff4_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ff4_header_id UUID REFERENCES ff4_headers(id) ON DELETE CASCADE,
  item_number SMALLINT NOT NULL,
  description TEXT NOT NULL,
  quantity DECIMAL(18, 4) NOT NULL,
  unit_price DECIMAL(18, 2) NOT NULL,
  total_amount DECIMAL(18, 2) GENERATED ALWAYS AS (quantity * unit_price) STORED,
  account_id UUID REFERENCES chart_of_accounts(id),
  project_id UUID REFERENCES projects_portfolios(id),
  province_id UUID REFERENCES provinces(id),
  funding_source_id UUID REFERENCES funding_sources(id),
  cost_centre VARCHAR(50),
  remarks TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- FF4 Attachments
CREATE TABLE IF NOT EXISTS ff4_attachments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ff4_header_id UUID REFERENCES ff4_headers(id) ON DELETE CASCADE,
  file_name VARCHAR(255) NOT NULL,
  file_type VARCHAR(100),
  file_size INT,
  file_url TEXT NOT NULL,
  document_type VARCHAR(50) DEFAULT 'other',
  description TEXT,
  uploaded_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- FF4 Approvals
CREATE TABLE IF NOT EXISTS ff4_approvals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ff4_header_id UUID REFERENCES ff4_headers(id) ON DELETE CASCADE,
  approval_level SMALLINT NOT NULL,
  approval_role user_role NOT NULL,
  approver_id UUID REFERENCES users(id),
  action VARCHAR(20) DEFAULT 'pending',
  comments TEXT,
  action_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Payment Transactions
CREATE TABLE IF NOT EXISTS payment_transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ff4_header_id UUID REFERENCES ff4_headers(id) ON DELETE CASCADE,
  transaction_type VARCHAR(20) DEFAULT 'payment',
  amount DECIMAL(18, 2) NOT NULL,
  payment_method payment_method,
  reference_number VARCHAR(100),
  external_system VARCHAR(100),
  external_reference VARCHAR(100),
  transaction_date DATE NOT NULL,
  bank_reference VARCHAR(100),
  is_reconciled BOOLEAN DEFAULT false,
  reconciled_at TIMESTAMPTZ,
  reconciled_by UUID REFERENCES users(id),
  remarks TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ========================================
-- Workflow and Governance Tables
-- ========================================

-- Approval Workflows
CREATE TABLE IF NOT EXISTS approval_workflows (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  workflow_name VARCHAR(255) NOT NULL,
  form_type VARCHAR(20) NOT NULL,
  department_id UUID REFERENCES departments(id),
  min_amount DECIMAL(18, 2),
  max_amount DECIMAL(18, 2),
  approval_levels JSONB NOT NULL DEFAULT '[]',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Notifications
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  notification_type VARCHAR(50) DEFAULT 'info',
  reference_type VARCHAR(50),
  reference_id UUID,
  is_read BOOLEAN DEFAULT false,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Audit Logs
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  action VARCHAR(100) NOT NULL,
  module VARCHAR(100) NOT NULL,
  record_type VARCHAR(100),
  record_id UUID,
  old_values JSONB,
  new_values JSONB,
  ip_address VARCHAR(50),
  user_agent TEXT,
  session_id VARCHAR(100),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ========================================
-- Indexes for Performance
-- ========================================

CREATE INDEX idx_sections_department ON sections(department_id);
CREATE INDEX idx_users_department ON users(department_id);
CREATE INDEX idx_users_section ON users(section_id);
CREATE INDEX idx_annual_plan_lines_header ON annual_plan_lines(plan_header_id);
CREATE INDEX idx_budget_allocations_year ON budget_allocations(financial_year);
CREATE INDEX idx_budget_allocations_department ON budget_allocations(department_id);
CREATE INDEX idx_quarterly_releases_budget ON quarterly_releases(budget_allocation_id);
CREATE INDEX idx_ff3_headers_status ON ff3_headers(status);
CREATE INDEX idx_ff3_headers_year ON ff3_headers(financial_year);
CREATE INDEX idx_ff3_headers_department ON ff3_headers(department_id);
CREATE INDEX idx_ff3_items_header ON ff3_items(ff3_header_id);
CREATE INDEX idx_ff3_quotations_header ON ff3_quotations(ff3_header_id);
CREATE INDEX idx_ff3_approvals_header ON ff3_approvals(ff3_header_id);
CREATE INDEX idx_ff3_commitments_ff3 ON ff3_commitments(ff3_header_id);
CREATE INDEX idx_ff4_headers_status ON ff4_headers(status);
CREATE INDEX idx_ff4_headers_ff3 ON ff4_headers(ff3_header_id);
CREATE INDEX idx_ff4_items_header ON ff4_items(ff4_header_id);
CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_created ON audit_logs(created_at);

-- ========================================
-- Row Level Security Policies
-- ========================================

ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE provinces ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects_portfolios ENABLE ROW LEVEL SECURITY;
ALTER TABLE funding_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE chart_of_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE expense_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE annual_plan_headers ENABLE ROW LEVEL SECURITY;
ALTER TABLE annual_plan_lines ENABLE ROW LEVEL SECURITY;
ALTER TABLE budget_allocations ENABLE ROW LEVEL SECURITY;
ALTER TABLE quarterly_releases ENABLE ROW LEVEL SECURITY;
ALTER TABLE ff3_headers ENABLE ROW LEVEL SECURITY;
ALTER TABLE ff3_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE ff3_quotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE ff3_attachments ENABLE ROW LEVEL SECURITY;
ALTER TABLE ff3_budget_checks ENABLE ROW LEVEL SECURITY;
ALTER TABLE ff3_approvals ENABLE ROW LEVEL SECURITY;
ALTER TABLE ff3_commitments ENABLE ROW LEVEL SECURITY;
ALTER TABLE ff4_headers ENABLE ROW LEVEL SECURITY;
ALTER TABLE ff4_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE ff4_attachments ENABLE ROW LEVEL SECURITY;
ALTER TABLE ff4_approvals ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Basic RLS policies (allow authenticated users to read)
CREATE POLICY "Allow authenticated read" ON departments FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON sections FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON provinces FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON projects_portfolios FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON funding_sources FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON users FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON chart_of_accounts FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON expense_categories FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON annual_plan_headers FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON annual_plan_lines FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON budget_allocations FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON quarterly_releases FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON ff3_headers FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON ff3_items FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON ff3_quotations FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON ff3_attachments FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON ff3_budget_checks FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON ff3_approvals FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON ff3_commitments FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON ff4_headers FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON ff4_items FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON ff4_attachments FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON ff4_approvals FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read" ON payment_transactions FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read own notifications" ON notifications FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Allow authenticated read" ON audit_logs FOR SELECT TO authenticated USING (true);

-- Insert policies for authenticated users
CREATE POLICY "Allow authenticated insert" ON ff3_headers FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Allow authenticated insert" ON ff3_items FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Allow authenticated insert" ON ff3_quotations FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Allow authenticated insert" ON ff3_attachments FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Allow authenticated insert" ON ff3_approvals FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Allow authenticated insert" ON ff4_headers FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Allow authenticated insert" ON ff4_items FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Allow authenticated insert" ON ff4_attachments FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Allow authenticated insert" ON audit_logs FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Allow authenticated insert" ON notifications FOR INSERT TO authenticated WITH CHECK (true);

-- Update policies
CREATE POLICY "Allow authenticated update" ON ff3_headers FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Allow authenticated update" ON ff3_items FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Allow authenticated update" ON ff3_quotations FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Allow authenticated update" ON ff3_approvals FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Allow authenticated update" ON ff4_headers FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Allow authenticated update" ON ff4_items FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Allow authenticated update" ON ff4_approvals FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Allow authenticated update own notifications" ON notifications FOR UPDATE TO authenticated USING (user_id = auth.uid());

-- ========================================
-- Functions for Auto-generating Numbers
-- ========================================

-- Function to generate FF3 number
CREATE OR REPLACE FUNCTION generate_ff3_number()
RETURNS TRIGGER AS $$
DECLARE
  year_part VARCHAR(4);
  seq_num INT;
  new_number VARCHAR(50);
BEGIN
  year_part := EXTRACT(YEAR FROM CURRENT_DATE)::VARCHAR;

  SELECT COALESCE(MAX(CAST(SUBSTRING(ff3_number FROM 'FF3-[0-9]{4}-([0-9]+)') AS INT)), 0) + 1
  INTO seq_num
  FROM ff3_headers
  WHERE ff3_number LIKE 'FF3-' || year_part || '-%';

  new_number := 'FF3-' || year_part || '-' || LPAD(seq_num::VARCHAR, 6, '0');
  NEW.ff3_number := new_number;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_ff3_number
  BEFORE INSERT ON ff3_headers
  FOR EACH ROW
  WHEN (NEW.ff3_number IS NULL OR NEW.ff3_number = '')
  EXECUTE FUNCTION generate_ff3_number();

-- Function to generate FF4 number
CREATE OR REPLACE FUNCTION generate_ff4_number()
RETURNS TRIGGER AS $$
DECLARE
  year_part VARCHAR(4);
  seq_num INT;
  new_number VARCHAR(50);
BEGIN
  year_part := EXTRACT(YEAR FROM CURRENT_DATE)::VARCHAR;

  SELECT COALESCE(MAX(CAST(SUBSTRING(ff4_number FROM 'FF4-[0-9]{4}-([0-9]+)') AS INT)), 0) + 1
  INTO seq_num
  FROM ff4_headers
  WHERE ff4_number LIKE 'FF4-' || year_part || '-%';

  new_number := 'FF4-' || year_part || '-' || LPAD(seq_num::VARCHAR, 6, '0');
  NEW.ff4_number := new_number;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_ff4_number
  BEFORE INSERT ON ff4_headers
  FOR EACH ROW
  WHEN (NEW.ff4_number IS NULL OR NEW.ff4_number = '')
  EXECUTE FUNCTION generate_ff4_number();

-- Function to generate commitment number
CREATE OR REPLACE FUNCTION generate_commitment_number()
RETURNS TRIGGER AS $$
DECLARE
  year_part VARCHAR(4);
  seq_num INT;
  new_number VARCHAR(50);
BEGIN
  year_part := EXTRACT(YEAR FROM CURRENT_DATE)::VARCHAR;

  SELECT COALESCE(MAX(CAST(SUBSTRING(commitment_number FROM 'CMT-[0-9]{4}-([0-9]+)') AS INT)), 0) + 1
  INTO seq_num
  FROM ff3_commitments
  WHERE commitment_number LIKE 'CMT-' || year_part || '-%';

  new_number := 'CMT-' || year_part || '-' || LPAD(seq_num::VARCHAR, 6, '0');
  NEW.commitment_number := new_number;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_commitment_number
  BEFORE INSERT ON ff3_commitments
  FOR EACH ROW
  WHEN (NEW.commitment_number IS NULL OR NEW.commitment_number = '')
  EXECUTE FUNCTION generate_commitment_number();

-- ========================================
-- Update Timestamp Triggers
-- ========================================

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_departments_updated_at BEFORE UPDATE ON departments FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_sections_updated_at BEFORE UPDATE ON sections FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_provinces_updated_at BEFORE UPDATE ON provinces FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects_portfolios FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_funding_sources_updated_at BEFORE UPDATE ON funding_sources FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_chart_of_accounts_updated_at BEFORE UPDATE ON chart_of_accounts FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_expense_categories_updated_at BEFORE UPDATE ON expense_categories FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_annual_plan_headers_updated_at BEFORE UPDATE ON annual_plan_headers FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_annual_plan_lines_updated_at BEFORE UPDATE ON annual_plan_lines FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_budget_allocations_updated_at BEFORE UPDATE ON budget_allocations FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_quarterly_releases_updated_at BEFORE UPDATE ON quarterly_releases FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_ff3_headers_updated_at BEFORE UPDATE ON ff3_headers FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_ff3_items_updated_at BEFORE UPDATE ON ff3_items FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_ff3_quotations_updated_at BEFORE UPDATE ON ff3_quotations FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_ff3_commitments_updated_at BEFORE UPDATE ON ff3_commitments FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_ff4_headers_updated_at BEFORE UPDATE ON ff4_headers FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_ff4_items_updated_at BEFORE UPDATE ON ff4_items FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_approval_workflows_updated_at BEFORE UPDATE ON approval_workflows FOR EACH ROW EXECUTE FUNCTION update_updated_at();
