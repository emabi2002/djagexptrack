'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuthStore, useHasHydrated } from '@/lib/store/auth-store'
import {
  Plus,
  Search,
  MoreHorizontal,
  Eye,
  Edit,
  Banknote,
  Download,
  Printer,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  RefreshCcw,
} from 'lucide-react'
import {
  FF4_HEADERS,
  FF3_HEADERS,
  formatCurrency,
  getStatusLabel,
  getStatusColorClass,
} from '@/lib/data/demo-data'

export default function FF4ListPage() {
  const router = useRouter()
  const { isAuthenticated } = useAuthStore()
  const hasHydrated = useHasHydrated()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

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

  const filteredFF4 = FF4_HEADERS.filter(ff4 => {
    const matchesSearch =
      ff4.ff4_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ff4.payee_name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || ff4.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getLinkedFF3 = (ff3Id: string) => {
    return FF3_HEADERS.find(f => f.id === ff3Id)
  }

  const statusCounts = {
    all: FF4_HEADERS.length,
    draft: FF4_HEADERS.filter(f => f.status === 'draft').length,
    submitted: FF4_HEADERS.filter(f => f.status === 'submitted').length,
    verified: FF4_HEADERS.filter(f => f.status === 'verified').length,
    paid: FF4_HEADERS.filter(f => f.status === 'paid').length,
    reconciled: FF4_HEADERS.filter(f => f.status === 'reconciled').length,
  }

  const totalPaid = FF4_HEADERS.filter(f => f.status === 'paid' || f.status === 'reconciled')
    .reduce((sum, f) => sum + f.net_amount, 0)

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">FF4 Payments</h1>
            <p className="text-slate-500">Manage expense payments and tracking</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button asChild>
              <Link href="/ff4/new">
                <Plus className="mr-2 h-4 w-4" />
                New FF4
              </Link>
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">{FF4_HEADERS.length}</p>
                  <p className="text-sm text-slate-500">Total FF4s</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">{statusCounts.submitted + statusCounts.verified}</p>
                  <p className="text-sm text-slate-500">Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">{statusCounts.paid}</p>
                  <p className="text-sm text-slate-500">Paid</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                  <Banknote className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">{formatCurrency(totalPaid)}</p>
                  <p className="text-sm text-slate-500">Total Paid</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {Object.entries(statusCounts).map(([status, count]) => (
            <Button
              key={status}
              variant={statusFilter === status ? 'default' : 'outline'}
              size="sm"
              onClick={() => setStatusFilter(status)}
              className="whitespace-nowrap"
            >
              {status === 'all' ? 'All' : getStatusLabel(status)}
              <Badge
                variant="secondary"
                className={`ml-2 ${statusFilter === status ? 'bg-white/20 text-white' : ''}`}
              >
                {count}
              </Badge>
            </Button>
          ))}
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search by FF4 number or payee..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select defaultValue="2026">
                <SelectTrigger className="w-[140px]">
                  <Calendar className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2026">FY 2026</SelectItem>
                  <SelectItem value="2025">FY 2025</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* FF4 List Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>FF4 Number</th>
                    <th>Linked FF3</th>
                    <th>Payee</th>
                    <th>Net Amount (PGK)</th>
                    <th>Payment Method</th>
                    <th>Payment Date</th>
                    <th>Status</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFF4.map(ff4 => {
                    const linkedFF3 = getLinkedFF3(ff4.ff3_header_id)

                    return (
                      <tr key={ff4.id}>
                        <td>
                          <Link
                            href={`/ff4/${ff4.id}`}
                            className="font-medium text-primary hover:underline"
                          >
                            {ff4.ff4_number}
                          </Link>
                        </td>
                        <td>
                          {linkedFF3 && (
                            <Link
                              href={`/ff3/${linkedFF3.id}`}
                              className="text-primary hover:underline text-sm"
                            >
                              {linkedFF3.ff3_number}
                            </Link>
                          )}
                        </td>
                        <td>
                          <div>
                            <p className="text-slate-800">{ff4.payee_name}</p>
                            {ff4.invoice_number && (
                              <p className="text-xs text-slate-500">Inv: {ff4.invoice_number}</p>
                            )}
                          </div>
                        </td>
                        <td className="font-medium text-slate-800">
                          {formatCurrency(ff4.net_amount)}
                        </td>
                        <td>
                          <Badge variant="outline" className="capitalize">
                            {ff4.payment_method?.replace('_', ' ') || 'Pending'}
                          </Badge>
                        </td>
                        <td className="text-slate-600">
                          {ff4.payment_date || '-'}
                        </td>
                        <td>
                          <Badge className={getStatusColorClass(ff4.status)} variant="outline">
                            {getStatusLabel(ff4.status)}
                          </Badge>
                        </td>
                        <td>
                          <div className="flex justify-end">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem asChild>
                                  <Link href={`/ff4/${ff4.id}`}>
                                    <Eye className="mr-2 h-4 w-4" />
                                    View Details
                                  </Link>
                                </DropdownMenuItem>
                                {ff4.status === 'draft' && (
                                  <DropdownMenuItem>
                                    <Edit className="mr-2 h-4 w-4" />
                                    Edit
                                  </DropdownMenuItem>
                                )}
                                {ff4.status === 'paid' && (
                                  <DropdownMenuItem>
                                    <RefreshCcw className="mr-2 h-4 w-4" />
                                    Reconcile
                                  </DropdownMenuItem>
                                )}
                                <DropdownMenuItem>
                                  <Printer className="mr-2 h-4 w-4" />
                                  Print
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {filteredFF4.length === 0 && (
              <div className="text-center py-12">
                <Banknote className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-800 mb-2">No payments found</h3>
                <p className="text-slate-500 mb-4">
                  {searchTerm || statusFilter !== 'all'
                    ? 'Try adjusting your search or filters'
                    : 'Create an FF4 payment from an approved FF3'}
                </p>
                <Button asChild>
                  <Link href="/ff4/new">
                    <Plus className="mr-2 h-4 w-4" />
                    Create FF4
                  </Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
