'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useAuthStore, useHasHydrated, getRoleLabel } from '@/lib/store/auth-store'
import {
  Wallet,
  CircleDollarSign,
  FileText,
  Banknote,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Clock,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Calendar,
  Building2,
  Plus,
} from 'lucide-react'
import {
  getBudgetSummary,
  formatCurrency,
  FF3_HEADERS,
  FF4_HEADERS,
  FF3_COMMITMENTS,
  getStatusLabel,
  getStatusColorClass,
} from '@/lib/data/demo-data'

export default function DashboardPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const hasHydrated = useHasHydrated()

  useEffect(() => {
    if (hasHydrated && !isAuthenticated) {
      router.push('/login')
    }
  }, [hasHydrated, isAuthenticated, router])

  // Show loading while hydrating
  if (!hasHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-slate-500">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated || !user) {
    return null
  }

  const budgetSummary = getBudgetSummary()
  const utilizationRate = budgetSummary.quarterly_released > 0
    ? (budgetSummary.committed / budgetSummary.quarterly_released) * 100
    : 0

  const pendingFF3 = FF3_HEADERS.filter(f =>
    ['submitted', 'supervisor_endorsed', 'section_head_endorsed'].includes(f.status)
  )

  const recentFF3 = FF3_HEADERS.slice(0, 5)
  const recentFF4 = FF4_HEADERS.slice(0, 3)

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Welcome back, {user.full_name.split(' ')[0]}
            </h1>
            <p className="text-slate-500">
              {getRoleLabel(user.role)} | Financial Year 2026 - Quarter 1
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" asChild>
              <Link href="/reports/budget">
                <TrendingUp className="mr-2 h-4 w-4" />
                View Reports
              </Link>
            </Button>
            <Button asChild>
              <Link href="/ff3/new">
                <Plus className="mr-2 h-4 w-4" />
                New FF3 Requisition
              </Link>
            </Button>
          </div>
        </div>

        {/* Budget Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                    Revised Budget
                  </p>
                  <p className="text-2xl font-bold text-slate-800 mt-1">
                    {formatCurrency(budgetSummary.revised_budget)}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Original: {formatCurrency(budgetSummary.total_budget)}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Wallet className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                    Quarterly Released
                  </p>
                  <p className="text-2xl font-bold text-slate-800 mt-1">
                    {formatCurrency(budgetSummary.quarterly_released)}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3 text-emerald-600" />
                    <span className="text-xs text-emerald-600">
                      Q1 Release Complete
                    </span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-lg bg-emerald-50 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                    Total Committed
                  </p>
                  <p className="text-2xl font-bold text-slate-800 mt-1">
                    {formatCurrency(budgetSummary.committed)}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {FF3_COMMITMENTS.length} active commitments
                  </p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-amber-50 flex items-center justify-center">
                  <CircleDollarSign className="h-6 w-6 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                    Available Balance
                  </p>
                  <p className="text-2xl font-bold text-slate-800 mt-1">
                    {formatCurrency(budgetSummary.available_balance)}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-xs text-slate-500">
                      From Q1 allocation
                    </span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-lg bg-purple-50 flex items-center justify-center">
                  <Banknote className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Budget Utilization Progress */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">Q1 Budget Utilization</CardTitle>
                <CardDescription>
                  Commitment rate against quarterly release
                </CardDescription>
              </div>
              <Badge variant={utilizationRate > 80 ? 'destructive' : utilizationRate > 50 ? 'secondary' : 'default'}>
                {utilizationRate.toFixed(1)}% Committed
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <Progress value={utilizationRate} className="h-3" />
            <div className="flex justify-between mt-2 text-xs text-slate-500">
              <span>Committed: {formatCurrency(budgetSummary.committed)}</span>
              <span>Available: {formatCurrency(budgetSummary.available_balance)}</span>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Pending Approvals */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Clock className="h-4 w-4 text-amber-500" />
                    Pending Approvals
                  </CardTitle>
                  <CardDescription>{pendingFF3.length} items require action</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px]">
                {pendingFF3.length > 0 ? (
                  <div className="space-y-3">
                    {pendingFF3.map(ff3 => (
                      <div
                        key={ff3.id}
                        className="p-3 rounded-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span className="font-medium text-sm text-slate-800">
                            {ff3.ff3_number}
                          </span>
                          <Badge className={getStatusColorClass(ff3.status)} variant="outline">
                            {getStatusLabel(ff3.status)}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-600 line-clamp-2 mb-2">
                          {ff3.purpose}
                        </p>
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span>{formatCurrency(ff3.total_estimated_amount)}</span>
                          <span className="flex items-center gap-1">
                            <AlertCircle className="h-3 w-3 text-amber-500" />
                            Awaiting review
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center text-slate-500">
                    <CheckCircle2 className="h-12 w-12 text-emerald-500 mb-3" />
                    <p className="font-medium">All caught up!</p>
                    <p className="text-sm">No pending approvals</p>
                  </div>
                )}
              </ScrollArea>
              {pendingFF3.length > 0 && (
                <Button variant="outline" className="w-full mt-4" asChild>
                  <Link href="/ff3/approvals">
                    View All Pending
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Recent FF3 Requisitions */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base flex items-center gap-2">
                    <FileText className="h-4 w-4 text-primary" />
                    Recent FF3 Requisitions
                  </CardTitle>
                  <CardDescription>Latest requisition activities</CardDescription>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/ff3">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="gov-table">
                  <thead>
                    <tr>
                      <th>FF3 Number</th>
                      <th>Purpose</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentFF3.map(ff3 => (
                      <tr key={ff3.id} className="cursor-pointer hover:bg-slate-50">
                        <td className="font-medium text-primary">{ff3.ff3_number}</td>
                        <td className="max-w-[200px] truncate">{ff3.purpose}</td>
                        <td>{formatCurrency(ff3.total_estimated_amount)}</td>
                        <td>
                          <Badge className={getStatusColorClass(ff3.status)} variant="outline">
                            {getStatusLabel(ff3.status)}
                          </Badge>
                        </td>
                        <td className="text-slate-500">{ff3.request_date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Payments and Quick Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent FF4 Payments */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Banknote className="h-4 w-4 text-emerald-600" />
                    Recent FF4 Payments
                  </CardTitle>
                  <CardDescription>Latest payment transactions</CardDescription>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/ff4">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {recentFF4.length > 0 ? (
                <div className="space-y-3">
                  {recentFF4.map(ff4 => (
                    <div
                      key={ff4.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
                          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">{ff4.ff4_number}</p>
                          <p className="text-sm text-slate-500">{ff4.payee_name}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-slate-800">{formatCurrency(ff4.net_amount)}</p>
                        <Badge className={getStatusColorClass(ff4.status)} variant="outline">
                          {getStatusLabel(ff4.status)}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-slate-500">
                  <Banknote className="h-12 w-12 mx-auto mb-3 text-slate-300" />
                  <p>No recent payments</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Statistics</CardTitle>
              <CardDescription>Year to date summary</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-blue-50 flex items-center justify-center">
                    <FileText className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="text-sm text-slate-600">Total FF3 Raised</span>
                </div>
                <span className="font-bold text-slate-800">{FF3_HEADERS.length}</span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-emerald-50 flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  </div>
                  <span className="text-sm text-slate-600">Approved FF3</span>
                </div>
                <span className="font-bold text-slate-800">
                  {FF3_HEADERS.filter(f => f.status === 'approved').length}
                </span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-red-50 flex items-center justify-center">
                    <XCircle className="h-4 w-4 text-red-600" />
                  </div>
                  <span className="text-sm text-slate-600">Rejected FF3</span>
                </div>
                <span className="font-bold text-slate-800">
                  {FF3_HEADERS.filter(f => f.status === 'rejected').length}
                </span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-purple-50 flex items-center justify-center">
                    <Banknote className="h-4 w-4 text-purple-600" />
                  </div>
                  <span className="text-sm text-slate-600">Payments Made</span>
                </div>
                <span className="font-bold text-slate-800">
                  {FF4_HEADERS.filter(f => f.status === 'paid' || f.status === 'reconciled').length}
                </span>
              </div>

              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-amber-50 flex items-center justify-center">
                    <CircleDollarSign className="h-4 w-4 text-amber-600" />
                  </div>
                  <span className="text-sm text-slate-600">Active Commitments</span>
                </div>
                <span className="font-bold text-slate-800">
                  {FF3_COMMITMENTS.filter(c => c.status === 'active' || c.status === 'partially_paid').length}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  )
}
