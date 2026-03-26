'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useAuthStore, useHasHydrated } from '@/lib/store/auth-store'
import {
  Download,
  FileText,
  Printer,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Calendar,
} from 'lucide-react'
import {
  BUDGET_ALLOCATIONS,
  QUARTERLY_RELEASES,
  FF3_COMMITMENTS,
  FF4_HEADERS,
  CHART_OF_ACCOUNTS,
  DEPARTMENTS,
  formatCurrency,
  getBudgetSummary,
} from '@/lib/data/demo-data'

export default function BudgetReportsPage() {
  const router = useRouter()
  const { isAuthenticated } = useAuthStore()
  const hasHydrated = useHasHydrated()

  useEffect(() => {
    if (hasHydrated && !isAuthenticated) {
      router.push('/login')
    }
  }, [hasHydrated, isAuthenticated, router])

  if (!hasHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    )
  }

  if (!isAuthenticated) return null

  const budgetSummary = getBudgetSummary()

  // Calculate budget breakdown by account
  const accountBreakdown = BUDGET_ALLOCATIONS.map(allocation => {
    const account = CHART_OF_ACCOUNTS.find(a => a.id === allocation.account_id)
    const releases = QUARTERLY_RELEASES.filter(r => r.budget_allocation_id === allocation.id)
    const totalReleased = releases.reduce((sum, r) => sum + r.release_amount, 0)
    const commitments = FF3_COMMITMENTS.filter(c => c.budget_allocation_id === allocation.id)
    const totalCommitted = commitments.reduce((sum, c) => sum + c.commitment_amount, 0)
    const payments = FF4_HEADERS.filter(f =>
      commitments.some(c => c.id === f.commitment_id) &&
      (f.status === 'paid' || f.status === 'reconciled')
    )
    const totalPaid = payments.reduce((sum, p) => sum + p.net_amount, 0)

    return {
      code: account?.code || 'Unknown',
      name: account?.name || 'Unknown',
      budget: allocation.revised_budget,
      released: totalReleased,
      committed: totalCommitted,
      paid: totalPaid,
      available: totalReleased - totalCommitted,
      utilizationRate: totalReleased > 0 ? (totalCommitted / totalReleased) * 100 : 0,
    }
  })

  const totalPaid = FF4_HEADERS
    .filter(f => f.status === 'paid' || f.status === 'reconciled')
    .reduce((sum, f) => sum + f.net_amount, 0)

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Budget Reports</h1>
            <p className="text-slate-500">Financial Year 2026 - Budget vs Commitment vs Expenditure Analysis</p>
          </div>
          <div className="flex gap-3">
            <Select defaultValue="2026">
              <SelectTrigger className="w-[140px]">
                <Calendar className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2026">FY 2026</SelectItem>
                <SelectItem value="2025">FY 2025</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Printer className="mr-2 h-4 w-4" />
              Print
            </Button>
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Executive Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="pt-6">
              <p className="text-blue-100 text-sm font-medium">Total Budget</p>
              <p className="text-3xl font-bold mt-1">{formatCurrency(budgetSummary.revised_budget)}</p>
              <div className="flex items-center gap-2 mt-2 text-sm text-blue-100">
                <TrendingUp className="h-4 w-4" />
                <span>+{((budgetSummary.supplemental_budget / budgetSummary.total_budget) * 100).toFixed(1)}% supplemental</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
            <CardContent className="pt-6">
              <p className="text-emerald-100 text-sm font-medium">Q1 Released</p>
              <p className="text-3xl font-bold mt-1">{formatCurrency(budgetSummary.quarterly_released)}</p>
              <div className="flex items-center gap-2 mt-2 text-sm text-emerald-100">
                <span>{((budgetSummary.quarterly_released / budgetSummary.revised_budget) * 100).toFixed(1)}% of annual budget</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white">
            <CardContent className="pt-6">
              <p className="text-amber-100 text-sm font-medium">Total Committed</p>
              <p className="text-3xl font-bold mt-1">{formatCurrency(budgetSummary.committed)}</p>
              <div className="flex items-center gap-2 mt-2 text-sm text-amber-100">
                <span>{((budgetSummary.committed / budgetSummary.quarterly_released) * 100).toFixed(1)}% of released</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="pt-6">
              <p className="text-purple-100 text-sm font-medium">Actual Expenditure</p>
              <p className="text-3xl font-bold mt-1">{formatCurrency(totalPaid)}</p>
              <div className="flex items-center gap-2 mt-2 text-sm text-purple-100">
                <span>{((totalPaid / budgetSummary.committed) * 100).toFixed(1)}% of committed</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Budget Utilization Chart Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                Budget vs Commitment vs Expenditure
              </CardTitle>
              <CardDescription>Comparison by account category</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {accountBreakdown.map((account, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{account.code} - {account.name}</span>
                      <span className="text-slate-500">{account.utilizationRate.toFixed(0)}%</span>
                    </div>
                    <div className="relative h-6 bg-slate-100 rounded-full overflow-hidden">
                      {/* Budget (gray background) */}
                      <div
                        className="absolute h-full bg-slate-200 rounded-full"
                        style={{ width: '100%' }}
                      />
                      {/* Released (blue) */}
                      <div
                        className="absolute h-full bg-blue-400 rounded-full"
                        style={{ width: `${(account.released / account.budget) * 100}%` }}
                      />
                      {/* Committed (amber) */}
                      <div
                        className="absolute h-full bg-amber-400 rounded-full"
                        style={{ width: `${(account.committed / account.budget) * 100}%` }}
                      />
                      {/* Paid (green) */}
                      <div
                        className="absolute h-full bg-emerald-500 rounded-full"
                        style={{ width: `${(account.paid / account.budget) * 100}%` }}
                      />
                    </div>
                    <div className="flex gap-4 text-xs text-slate-500">
                      <span>Budget: {formatCurrency(account.budget)}</span>
                      <span>Committed: {formatCurrency(account.committed)}</span>
                      <span>Paid: {formatCurrency(account.paid)}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4 mt-6 pt-4 border-t justify-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-400" />
                  <span className="text-xs text-slate-600">Released</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <span className="text-xs text-slate-600">Committed</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-xs text-slate-600">Paid</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <PieChart className="h-5 w-5 text-primary" />
                Expenditure Summary
              </CardTitle>
              <CardDescription>Current quarter financial position</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center py-8">
                <div className="relative w-48 h-48">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    {/* Background circle */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#e2e8f0"
                      strokeWidth="12"
                    />
                    {/* Committed portion */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="12"
                      strokeDasharray={`${(budgetSummary.committed / budgetSummary.quarterly_released) * 251.2} 251.2`}
                    />
                    {/* Paid portion */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="12"
                      strokeDasharray={`${(totalPaid / budgetSummary.quarterly_released) * 251.2} 251.2`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-slate-800">
                      {((budgetSummary.committed / budgetSummary.quarterly_released) * 100).toFixed(0)}%
                    </span>
                    <span className="text-sm text-slate-500">Utilized</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mt-4">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="text-sm text-slate-600">Available Balance</span>
                  </div>
                  <span className="font-semibold text-slate-800">
                    {formatCurrency(budgetSummary.available_balance)}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <span className="text-sm text-slate-600">Committed (Unpaid)</span>
                  </div>
                  <span className="font-semibold text-slate-800">
                    {formatCurrency(budgetSummary.committed - totalPaid)}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                    <span className="text-sm text-slate-600">Unreleased Budget</span>
                  </div>
                  <span className="font-semibold text-slate-800">
                    {formatCurrency(budgetSummary.unreleased)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Detailed Budget Report</CardTitle>
            <CardDescription>Complete breakdown by expense category</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>Account Code</th>
                    <th>Description</th>
                    <th className="text-right">Revised Budget</th>
                    <th className="text-right">Q1 Released</th>
                    <th className="text-right">Committed</th>
                    <th className="text-right">Actual Paid</th>
                    <th className="text-right">Available</th>
                    <th>Utilization</th>
                  </tr>
                </thead>
                <tbody>
                  {accountBreakdown.map((account, index) => (
                    <tr key={index}>
                      <td className="font-medium text-primary">{account.code}</td>
                      <td>{account.name}</td>
                      <td className="text-right">{formatCurrency(account.budget)}</td>
                      <td className="text-right text-blue-600">{formatCurrency(account.released)}</td>
                      <td className="text-right text-amber-600">{formatCurrency(account.committed)}</td>
                      <td className="text-right text-emerald-600">{formatCurrency(account.paid)}</td>
                      <td className="text-right font-medium">{formatCurrency(account.available)}</td>
                      <td>
                        <div className="flex items-center gap-2">
                          <Progress value={account.utilizationRate} className="h-2 w-16" />
                          <span className="text-sm text-slate-500">
                            {account.utilizationRate.toFixed(0)}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-slate-50 font-bold">
                  <tr>
                    <td colSpan={2}>TOTAL</td>
                    <td className="text-right">{formatCurrency(budgetSummary.revised_budget)}</td>
                    <td className="text-right text-blue-600">{formatCurrency(budgetSummary.quarterly_released)}</td>
                    <td className="text-right text-amber-600">{formatCurrency(budgetSummary.committed)}</td>
                    <td className="text-right text-emerald-600">{formatCurrency(totalPaid)}</td>
                    <td className="text-right">{formatCurrency(budgetSummary.available_balance)}</td>
                    <td />
                  </tr>
                </tfoot>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
