'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useAuthStore, useHasHydrated } from '@/lib/store/auth-store'
import {
  Wallet,
  Plus,
  Download,
  TrendingUp,
  Calendar,
  Building2,
} from 'lucide-react'
import {
  BUDGET_ALLOCATIONS,
  QUARTERLY_RELEASES,
  DEPARTMENTS,
  CHART_OF_ACCOUNTS,
  FUNDING_SOURCES,
  formatCurrency,
} from '@/lib/data/demo-data'

export default function BudgetAllocationsPage() {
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

  const getDepartmentName = (id: string) => DEPARTMENTS.find(d => d.id === id)?.name || 'Unknown'
  const getAccountName = (id: string) => CHART_OF_ACCOUNTS.find(a => a.id === id)?.name || 'Unknown'
  const getAccountCode = (id: string) => CHART_OF_ACCOUNTS.find(a => a.id === id)?.code || '-'
  const getFundingName = (id?: string) => id ? FUNDING_SOURCES.find(f => f.id === id)?.code || 'Unknown' : '-'

  const getQuarterlyReleased = (allocationId: string) => {
    return QUARTERLY_RELEASES
      .filter(r => r.budget_allocation_id === allocationId)
      .reduce((sum, r) => sum + r.release_amount, 0)
  }

  const totalOriginal = BUDGET_ALLOCATIONS.reduce((sum, b) => sum + b.original_budget, 0)
  const totalSupplemental = BUDGET_ALLOCATIONS.reduce((sum, b) => sum + b.supplemental_budget, 0)
  const totalRevised = BUDGET_ALLOCATIONS.reduce((sum, b) => sum + b.revised_budget, 0)
  const totalReleased = BUDGET_ALLOCATIONS.reduce((sum, b) => sum + getQuarterlyReleased(b.id), 0)

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Budget Allocations</h1>
            <p className="text-slate-500">Manage budget allocations for FY 2026</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Allocation
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                    Original Budget
                  </p>
                  <p className="text-2xl font-bold text-slate-800 mt-1">
                    {formatCurrency(totalOriginal)}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Wallet className="h-5 w-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                    Supplemental
                  </p>
                  <p className="text-2xl font-bold text-slate-800 mt-1">
                    {formatCurrency(totalSupplemental)}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3 text-emerald-600" />
                    <span className="text-xs text-emerald-600">
                      +{((totalSupplemental / totalOriginal) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                  <Plus className="h-5 w-5 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                    Revised Budget
                  </p>
                  <p className="text-2xl font-bold text-slate-800 mt-1">
                    {formatCurrency(totalRevised)}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                  <Wallet className="h-5 w-5 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                    Q1 Released
                  </p>
                  <p className="text-2xl font-bold text-slate-800 mt-1">
                    {formatCurrency(totalReleased)}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {((totalReleased / totalRevised) * 100).toFixed(1)}% of revised
                  </p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Budget Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Budget Lines</CardTitle>
            <CardDescription>All budget allocations for the current financial year</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>Account</th>
                    <th>Department</th>
                    <th>Funding</th>
                    <th className="text-right">Original</th>
                    <th className="text-right">Supplemental</th>
                    <th className="text-right">Revised</th>
                    <th className="text-right">Q1 Released</th>
                    <th>Status</th>
                    <th>Release %</th>
                  </tr>
                </thead>
                <tbody>
                  {BUDGET_ALLOCATIONS.map(allocation => {
                    const released = getQuarterlyReleased(allocation.id)
                    const releasePercent = (released / allocation.revised_budget) * 100

                    return (
                      <tr key={allocation.id}>
                        <td>
                          <div>
                            <p className="font-medium text-slate-800">
                              {getAccountCode(allocation.account_id)}
                            </p>
                            <p className="text-xs text-slate-500">
                              {getAccountName(allocation.account_id)}
                            </p>
                          </div>
                        </td>
                        <td>
                          <div className="flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-slate-400" />
                            <span className="text-sm">{getDepartmentName(allocation.department_id)}</span>
                          </div>
                        </td>
                        <td>
                          <Badge variant="outline">
                            {getFundingName(allocation.funding_source_id)}
                          </Badge>
                        </td>
                        <td className="text-right font-medium">
                          {formatCurrency(allocation.original_budget)}
                        </td>
                        <td className="text-right text-emerald-600">
                          {allocation.supplemental_budget > 0
                            ? `+${formatCurrency(allocation.supplemental_budget)}`
                            : '-'}
                        </td>
                        <td className="text-right font-bold">
                          {formatCurrency(allocation.revised_budget)}
                        </td>
                        <td className="text-right text-amber-600">
                          {formatCurrency(released)}
                        </td>
                        <td>
                          <Badge
                            variant="outline"
                            className={
                              allocation.status === 'active'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-slate-50 text-slate-700 border-slate-200'
                            }
                          >
                            {allocation.status}
                          </Badge>
                        </td>
                        <td>
                          <div className="w-20">
                            <Progress value={releasePercent} className="h-2" />
                            <p className="text-xs text-slate-500 mt-1 text-center">
                              {releasePercent.toFixed(0)}%
                            </p>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
                <tfoot className="bg-slate-50 font-bold">
                  <tr>
                    <td colSpan={3}>Total</td>
                    <td className="text-right">{formatCurrency(totalOriginal)}</td>
                    <td className="text-right text-emerald-600">+{formatCurrency(totalSupplemental)}</td>
                    <td className="text-right">{formatCurrency(totalRevised)}</td>
                    <td className="text-right text-amber-600">{formatCurrency(totalReleased)}</td>
                    <td colSpan={2} />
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
