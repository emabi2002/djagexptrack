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
  Calendar,
  Plus,
  Download,
  CheckCircle2,
  Clock,
  ArrowRight,
} from 'lucide-react'
import {
  QUARTERLY_RELEASES,
  BUDGET_ALLOCATIONS,
  CHART_OF_ACCOUNTS,
  formatCurrency,
} from '@/lib/data/demo-data'

export default function QuarterlyReleasesPage() {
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

  const getAccountName = (allocationId: string) => {
    const allocation = BUDGET_ALLOCATIONS.find(b => b.id === allocationId)
    if (!allocation) return 'Unknown'
    return CHART_OF_ACCOUNTS.find(a => a.id === allocation.account_id)?.name || 'Unknown'
  }

  const getAccountCode = (allocationId: string) => {
    const allocation = BUDGET_ALLOCATIONS.find(b => b.id === allocationId)
    if (!allocation) return '-'
    return CHART_OF_ACCOUNTS.find(a => a.id === allocation.account_id)?.code || '-'
  }

  const getBudgetAmount = (allocationId: string) => {
    const allocation = BUDGET_ALLOCATIONS.find(b => b.id === allocationId)
    return allocation?.revised_budget || 0
  }

  // Group releases by quarter
  const quarterData = [1, 2, 3, 4].map(q => {
    const releases = QUARTERLY_RELEASES.filter(r => r.quarter === q)
    const totalReleased = releases.reduce((sum, r) => sum + r.release_amount, 0)
    return {
      quarter: q,
      label: `Q${q}`,
      fullLabel: `Quarter ${q}`,
      releases,
      totalReleased,
      status: releases.length > 0 ? 'released' : 'pending'
    }
  })

  const totalAnnualBudget = BUDGET_ALLOCATIONS.reduce((sum, b) => sum + b.revised_budget, 0)
  const totalReleased = QUARTERLY_RELEASES.reduce((sum, r) => sum + r.release_amount, 0)
  const releaseProgress = (totalReleased / totalAnnualBudget) * 100

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Quarterly Releases</h1>
            <p className="text-slate-500">Manage quarterly budget warrant releases for FY 2026</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Release
            </Button>
          </div>
        </div>

        {/* Release Progress Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Annual Release Progress</CardTitle>
            <CardDescription>
              {formatCurrency(totalReleased)} of {formatCurrency(totalAnnualBudget)} released
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={releaseProgress} className="h-4 mb-4" />
            <div className="grid grid-cols-4 gap-4">
              {quarterData.map(q => (
                <div
                  key={q.quarter}
                  className={`p-4 rounded-lg border text-center ${
                    q.status === 'released'
                      ? 'bg-emerald-50 border-emerald-200'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2 mb-2">
                    {q.status === 'released' ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    ) : (
                      <Clock className="h-5 w-5 text-slate-400" />
                    )}
                    <span className="font-semibold">{q.fullLabel}</span>
                  </div>
                  <p className={`text-lg font-bold ${
                    q.status === 'released' ? 'text-emerald-700' : 'text-slate-400'
                  }`}>
                    {formatCurrency(q.totalReleased)}
                  </p>
                  <Badge
                    variant="outline"
                    className={q.status === 'released'
                      ? 'bg-emerald-100 text-emerald-700 border-emerald-300'
                      : 'bg-slate-100 text-slate-500 border-slate-300'
                    }
                  >
                    {q.status === 'released' ? 'Released' : 'Pending'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Q1 Releases Detail */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-emerald-600" />
                  Quarter 1 Releases (Jan - Mar 2026)
                </CardTitle>
                <CardDescription>
                  {QUARTERLY_RELEASES.filter(r => r.quarter === 1).length} budget lines released
                </CardDescription>
              </div>
              <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">
                {formatCurrency(quarterData[0].totalReleased)} Total
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>Account</th>
                    <th>Budget Amount</th>
                    <th>Release Amount</th>
                    <th>Release %</th>
                    <th>Reference</th>
                    <th>Release Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {QUARTERLY_RELEASES.filter(r => r.quarter === 1).map(release => {
                    const budgetAmount = getBudgetAmount(release.budget_allocation_id)
                    const releasePercent = (release.release_amount / budgetAmount) * 100

                    return (
                      <tr key={release.id}>
                        <td>
                          <div>
                            <p className="font-medium text-slate-800">
                              {getAccountCode(release.budget_allocation_id)}
                            </p>
                            <p className="text-xs text-slate-500">
                              {getAccountName(release.budget_allocation_id)}
                            </p>
                          </div>
                        </td>
                        <td className="text-slate-600">
                          {formatCurrency(budgetAmount)}
                        </td>
                        <td className="font-medium text-emerald-600">
                          {formatCurrency(release.release_amount)}
                        </td>
                        <td>
                          <div className="flex items-center gap-2">
                            <Progress value={releasePercent} className="h-2 w-16" />
                            <span className="text-sm text-slate-500">
                              {releasePercent.toFixed(0)}%
                            </span>
                          </div>
                        </td>
                        <td className="text-slate-600">{release.release_reference}</td>
                        <td className="text-slate-600">{release.release_date}</td>
                        <td>
                          <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">
                            Released
                          </Badge>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Pending Quarters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[2, 3, 4].map(q => (
            <Card key={q} className="border-dashed">
              <CardContent className="pt-6 text-center">
                <Clock className="h-10 w-10 text-slate-300 mx-auto mb-3" />
                <h3 className="font-semibold text-slate-800 mb-1">Quarter {q}</h3>
                <p className="text-sm text-slate-500 mb-4">
                  {q === 2 ? 'Apr - Jun' : q === 3 ? 'Jul - Sep' : 'Oct - Dec'} 2026
                </p>
                <Badge variant="outline" className="text-slate-500">
                  Pending Release
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  )
}
