'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useAuthStore, useHasHydrated } from '@/lib/store/auth-store'
import {
  CircleDollarSign,
  FileText,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Download,
} from 'lucide-react'
import {
  FF3_COMMITMENTS,
  FF3_HEADERS,
  formatCurrency,
} from '@/lib/data/demo-data'

export default function CommitmentsPage() {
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-blue-50 text-blue-700 border-blue-200'
      case 'partially_paid':
        return 'bg-amber-50 text-amber-700 border-amber-200'
      case 'fully_paid':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200'
      case 'cancelled':
      case 'reversed':
        return 'bg-red-50 text-red-700 border-red-200'
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200'
    }
  }

  const getStatusLabel = (status: string) => {
    return status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())
  }

  const totalCommitted = FF3_COMMITMENTS.reduce((sum, c) => sum + c.commitment_amount, 0)
  const totalUtilized = FF3_COMMITMENTS.reduce((sum, c) => sum + c.utilized_amount, 0)
  const totalRemaining = FF3_COMMITMENTS.reduce((sum, c) => sum + c.remaining_balance, 0)

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Commitment Ledger</h1>
            <p className="text-slate-500">Track and manage all financial commitments</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                    Total Committed
                  </p>
                  <p className="text-2xl font-bold text-slate-800 mt-1">
                    {formatCurrency(totalCommitted)}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {FF3_COMMITMENTS.length} active commitments
                  </p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center">
                  <CircleDollarSign className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                    Utilized Amount
                  </p>
                  <p className="text-2xl font-bold text-slate-800 mt-1">
                    {formatCurrency(totalUtilized)}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3 text-emerald-600" />
                    <span className="text-xs text-emerald-600">
                      {((totalUtilized / totalCommitted) * 100).toFixed(1)}% utilized
                    </span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-lg bg-emerald-50 flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                    Remaining Balance
                  </p>
                  <p className="text-2xl font-bold text-slate-800 mt-1">
                    {formatCurrency(totalRemaining)}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Available for payment
                  </p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-amber-50 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Commitments List */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Active Commitments</CardTitle>
            <CardDescription>All commitment records from approved FF3 requisitions</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>Commitment No.</th>
                    <th>Linked FF3</th>
                    <th>Commitment Date</th>
                    <th>Committed Amount</th>
                    <th>Utilized</th>
                    <th>Remaining</th>
                    <th>Status</th>
                    <th>Utilization</th>
                  </tr>
                </thead>
                <tbody>
                  {FF3_COMMITMENTS.map(commitment => {
                    const ff3 = FF3_HEADERS.find(f => f.id === commitment.ff3_header_id)
                    const utilizationRate = (commitment.utilized_amount / commitment.commitment_amount) * 100

                    return (
                      <tr key={commitment.id}>
                        <td className="font-medium text-primary">
                          {commitment.commitment_number}
                        </td>
                        <td>
                          <Link
                            href={`/ff3/${commitment.ff3_header_id}`}
                            className="text-primary hover:underline"
                          >
                            {ff3?.ff3_number || 'Unknown'}
                          </Link>
                        </td>
                        <td className="text-slate-600">{commitment.commitment_date}</td>
                        <td className="font-medium">{formatCurrency(commitment.commitment_amount)}</td>
                        <td className="text-emerald-600">{formatCurrency(commitment.utilized_amount)}</td>
                        <td className="text-amber-600">{formatCurrency(commitment.remaining_balance)}</td>
                        <td>
                          <Badge variant="outline" className={getStatusColor(commitment.status)}>
                            {getStatusLabel(commitment.status)}
                          </Badge>
                        </td>
                        <td>
                          <div className="w-24">
                            <Progress value={utilizationRate} className="h-2" />
                            <p className="text-xs text-slate-500 mt-1">
                              {utilizationRate.toFixed(0)}%
                            </p>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {FF3_COMMITMENTS.length === 0 && (
              <div className="text-center py-12">
                <CircleDollarSign className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-800 mb-2">No commitments yet</h3>
                <p className="text-slate-500">
                  Commitments are created when FF3 requisitions are approved
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
