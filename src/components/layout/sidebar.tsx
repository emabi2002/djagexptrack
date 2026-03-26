'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import {
  LayoutDashboard,
  FileText,
  FileCheck,
  ClipboardList,
  Wallet,
  Calendar,
  Building2,
  Users,
  BarChart3,
  Settings,
  Shield,
  HelpCircle,
  ChevronRight,
  CircleDollarSign,
  BookOpen,
  PieChart,
  Banknote,
  History,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuthStore, hasPermission } from '@/lib/store/auth-store'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { useState } from 'react'

interface NavItem {
  title: string
  href?: string
  icon: React.ComponentType<{ className?: string }>
  permission?: string
  children?: NavItem[]
}

const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'FF3 Requisitions',
    icon: FileText,
    children: [
      { title: 'All Requisitions', href: '/ff3', icon: ClipboardList },
      { title: 'Create New FF3', href: '/ff3/new', icon: FileText, permission: 'ff3:create' },
      { title: 'Pending Approvals', href: '/ff3/approvals', icon: FileCheck },
      { title: 'My Requisitions', href: '/ff3/my', icon: FileText },
    ],
  },
  {
    title: 'FF4 Payments',
    icon: Banknote,
    children: [
      { title: 'All Payments', href: '/ff4', icon: ClipboardList },
      { title: 'Create New FF4', href: '/ff4/new', icon: Banknote, permission: 'ff4:create' },
      { title: 'Pending Verification', href: '/ff4/verify', icon: FileCheck },
      { title: 'Reconciliation', href: '/ff4/reconcile', icon: History },
    ],
  },
  {
    title: 'Commitments',
    href: '/commitments',
    icon: CircleDollarSign,
  },
  {
    title: 'Budget Management',
    icon: Wallet,
    permission: 'budget:view',
    children: [
      { title: 'Budget Allocations', href: '/budget/allocations', icon: Wallet },
      { title: 'Quarterly Releases', href: '/budget/releases', icon: Calendar },
      { title: 'Supplemental Budget', href: '/budget/supplemental', icon: Wallet },
    ],
  },
  {
    title: 'Annual Planning',
    icon: BookOpen,
    children: [
      { title: 'Activity Plans', href: '/planning/annual', icon: BookOpen },
      { title: 'Plan Approval', href: '/planning/approval', icon: FileCheck },
    ],
  },
  {
    title: 'Reports',
    icon: BarChart3,
    children: [
      { title: 'Budget Reports', href: '/reports/budget', icon: PieChart },
      { title: 'Expenditure Reports', href: '/reports/expenditure', icon: BarChart3 },
      { title: 'Commitment Reports', href: '/reports/commitments', icon: CircleDollarSign },
      { title: 'Audit Trail', href: '/reports/audit', icon: Shield },
    ],
  },
]

const adminItems: NavItem[] = [
  {
    title: 'Administration',
    icon: Settings,
    permission: 'all',
    children: [
      { title: 'Departments', href: '/admin/departments', icon: Building2 },
      { title: 'Users', href: '/admin/users', icon: Users },
      { title: 'Chart of Accounts', href: '/admin/accounts', icon: BookOpen },
      { title: 'Workflow Settings', href: '/admin/workflows', icon: Settings },
    ],
  },
]

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname()
  const { user } = useAuthStore()
  const [openSections, setOpenSections] = useState<string[]>(['FF3 Requisitions', 'FF4 Payments'])

  const toggleSection = (title: string) => {
    setOpenSections(prev =>
      prev.includes(title)
        ? prev.filter(t => t !== title)
        : [...prev, title]
    )
  }

  const canAccess = (item: NavItem): boolean => {
    if (!item.permission) return true
    if (!user) return false
    return hasPermission(user.role, item.permission)
  }

  const renderNavItem = (item: NavItem, depth = 0) => {
    if (!canAccess(item)) return null

    const isActive = item.href === pathname
    const hasChildren = item.children && item.children.length > 0
    const isOpen = openSections.includes(item.title)
    const Icon = item.icon

    if (hasChildren) {
      return (
        <Collapsible
          key={item.title}
          open={isOpen}
          onOpenChange={() => toggleSection(item.title)}
        >
          <CollapsibleTrigger className="w-full">
            <div
              className={cn(
                'nav-item justify-between',
                isOpen && 'bg-slate-100'
              )}
            >
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5" />
                <span>{item.title}</span>
              </div>
              <ChevronRight
                className={cn(
                  'h-4 w-4 transition-transform',
                  isOpen && 'rotate-90'
                )}
              />
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="ml-4 border-l border-slate-200 pl-2 mt-1">
              {item.children?.map(child => renderNavItem(child, depth + 1))}
            </div>
          </CollapsibleContent>
        </Collapsible>
      )
    }

    return (
      <Link
        key={item.href}
        href={item.href || '#'}
        onClick={onClose}
        className={cn(
          'nav-item',
          isActive && 'nav-item-active',
          depth > 0 && 'py-2 text-sm'
        )}
      >
        <Icon className={cn('h-5 w-5', depth > 0 && 'h-4 w-4')} />
        <span>{item.title}</span>
      </Link>
    )
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:sticky top-16 left-0 h-[calc(100vh-4rem)] w-64 gov-sidebar z-40 transform transition-transform duration-200 ease-in-out',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <ScrollArea className="h-full py-4">
          <nav className="px-3 space-y-1">
            {navItems.map(item => renderNavItem(item))}
          </nav>

          <Separator className="my-4 mx-3" />

          <nav className="px-3 space-y-1">
            {adminItems.map(item => renderNavItem(item))}
          </nav>

          <div className="px-3 mt-6">
            <Link
              href="/help"
              className="nav-item"
              onClick={onClose}
            >
              <HelpCircle className="h-5 w-5" />
              <span>Help & Support</span>
            </Link>
          </div>

          {/* Financial Year Indicator */}
          <div className="px-4 py-4 mt-4 mx-3 bg-primary/5 rounded-lg border border-primary/10">
            <p className="text-xs font-medium text-primary uppercase tracking-wide">Financial Year</p>
            <p className="text-lg font-bold text-slate-800">2026</p>
            <p className="text-xs text-slate-500">Quarter 1 (Jan - Mar)</p>
          </div>
        </ScrollArea>
      </aside>
    </>
  )
}
