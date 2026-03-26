import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { User, UserRole } from '@/lib/types/database'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  _hasHydrated: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  setUser: (user: User | null) => void
  setHasHydrated: (state: boolean) => void
}

// Demo users for different roles
const DEMO_USERS: Record<string, User> = {
  'admin@djag.gov.pg': {
    id: '00000000-0000-0000-0000-000000000001',
    email: 'admin@djag.gov.pg',
    full_name: 'System Administrator',
    employee_id: 'DJAG-001',
    phone: '+675 321 1234',
    role: 'system_admin' as UserRole,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  'manager@djag.gov.pg': {
    id: '00000000-0000-0000-0000-000000000002',
    email: 'manager@djag.gov.pg',
    full_name: 'John Kaupa',
    employee_id: 'DJAG-002',
    phone: '+675 321 1235',
    department_id: '00000000-0000-0000-0000-000000000101',
    section_id: '00000000-0000-0000-0000-000000000201',
    role: 'manager' as UserRole,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  'finance@djag.gov.pg': {
    id: '00000000-0000-0000-0000-000000000003',
    email: 'finance@djag.gov.pg',
    full_name: 'Mary Kila',
    employee_id: 'DJAG-003',
    phone: '+675 321 1236',
    department_id: '00000000-0000-0000-0000-000000000101',
    section_id: '00000000-0000-0000-0000-000000000202',
    role: 'finance_officer' as UserRole,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  'staff@djag.gov.pg': {
    id: '00000000-0000-0000-0000-000000000004',
    email: 'staff@djag.gov.pg',
    full_name: 'Peter Waim',
    employee_id: 'DJAG-004',
    phone: '+675 321 1237',
    department_id: '00000000-0000-0000-0000-000000000101',
    section_id: '00000000-0000-0000-0000-000000000201',
    role: 'staff' as UserRole,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  'director@djag.gov.pg': {
    id: '00000000-0000-0000-0000-000000000005',
    email: 'director@djag.gov.pg',
    full_name: 'Dr. Eric Kwa',
    employee_id: 'DJAG-005',
    phone: '+675 321 1238',
    department_id: '00000000-0000-0000-0000-000000000101',
    role: 'director' as UserRole,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      _hasHydrated: false,

      setHasHydrated: (state: boolean) => {
        set({ _hasHydrated: state })
      },

      login: async (email: string, _password: string) => {
        set({ isLoading: true })

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500))

        const user = DEMO_USERS[email.toLowerCase()]

        if (user) {
          set({ user, isAuthenticated: true, isLoading: false })
          return true
        }

        set({ isLoading: false })
        return false
      },

      logout: () => {
        set({ user: null, isAuthenticated: false })
      },

      setUser: (user) => {
        set({ user, isAuthenticated: !!user })
      },
    }),
    {
      name: 'djag-auth-storage',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true)
      },
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)

// Hook to wait for hydration
export const useHasHydrated = () => {
  return useAuthStore((state) => state._hasHydrated)
}

// Role-based permissions
export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  staff: [
    'ff3:create',
    'ff3:view:own',
    'ff3:edit:own:draft',
    'quotation:upload',
  ],
  supervisor: [
    'ff3:create',
    'ff3:view:section',
    'ff3:edit:own:draft',
    'ff3:endorse',
    'quotation:upload',
  ],
  section_head: [
    'ff3:create',
    'ff3:view:section',
    'ff3:edit:own:draft',
    'ff3:endorse',
    'annual_plan:submit',
    'quotation:upload',
  ],
  manager: [
    'ff3:view:department',
    'ff3:approve',
    'ff4:view:department',
    'ff4:approve',
    'annual_plan:approve',
    'budget:view',
  ],
  finance_officer: [
    'ff3:view:all',
    'ff3:verify',
    'ff4:create',
    'ff4:view:all',
    'ff4:verify',
    'budget:view',
    'budget:manage',
    'quarterly_release:manage',
    'commitment:view',
    'payment:record',
  ],
  budget_officer: [
    'budget:view',
    'budget:manage',
    'quarterly_release:manage',
    'annual_plan:view',
    'commitment:view',
    'reports:budget',
  ],
  director: [
    'ff3:view:all',
    'ff3:approve',
    'ff4:view:all',
    'ff4:approve',
    'annual_plan:approve',
    'budget:view',
    'reports:all',
  ],
  internal_auditor: [
    'ff3:view:all',
    'ff4:view:all',
    'budget:view',
    'commitment:view',
    'audit:full',
    'reports:all',
  ],
  system_admin: [
    'all',
  ],
}

export function hasPermission(role: UserRole, permission: string): boolean {
  const permissions = ROLE_PERMISSIONS[role]
  return permissions.includes('all') || permissions.includes(permission)
}

export function getRoleLabel(role: UserRole): string {
  const labels: Record<UserRole, string> = {
    staff: 'Staff / Requisition Officer',
    supervisor: 'Supervisor',
    section_head: 'Head of Section',
    manager: 'Manager',
    finance_officer: 'Finance Officer',
    budget_officer: 'Budget Officer',
    director: 'Director / Executive',
    internal_auditor: 'Internal Auditor',
    system_admin: 'System Administrator',
  }
  return labels[role]
}
