'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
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
  Filter,
  MoreHorizontal,
  Eye,
  Edit,
  FileText,
  Download,
  Printer,
  Calendar,
  Building2,
  ArrowUpDown,
} from 'lucide-react'
import {
  FF3_HEADERS,
  formatCurrency,
  getStatusLabel,
  getStatusColorClass,
  DEPARTMENTS,
  SECTIONS,
} from '@/lib/data/demo-data'

export default function FF3ListPage() {
  const router = useRouter()
  const { isAuthenticated } = useAuthStore()
  const hasHydrated = useHasHydrated()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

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

  const filteredFF3 = FF3_HEADERS.filter(ff3 => {
    const matchesSearch =
      ff3.ff3_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ff3.purpose.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || ff3.status === statusFilter
    return matchesSearch && matchesStatus
  }).sort((a, b) => {
    const dateA = new Date(a.request_date).getTime()
    const dateB = new Date(b.request_date).getTime()
    return sortOrder === 'desc' ? dateB - dateA : dateA - dateB
  })

  const getDepartmentName = (id: string) => {
    return DEPARTMENTS.find(d => d.id === id)?.name || 'Unknown'
  }

  const getSectionName = (id?: string) => {
    if (!id) return '-'
    return SECTIONS.find(s => s.id === id)?.name || 'Unknown'
  }

  const statusCounts = {
    all: FF3_HEADERS.length,
    draft: FF3_HEADERS.filter(f => f.status === 'draft').length,
    submitted: FF3_HEADERS.filter(f => f.status === 'submitted').length,
    pending: FF3_HEADERS.filter(f => ['supervisor_endorsed', 'section_head_endorsed'].includes(f.status)).length,
    approved: FF3_HEADERS.filter(f => f.status === 'approved').length,
    rejected: FF3_HEADERS.filter(f => f.status === 'rejected').length,
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">FF3 Requisitions</h1>
            <p className="text-slate-500">Manage and track all requisition requests</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button asChild>
              <Link href="/ff3/new">
                <Plus className="mr-2 h-4 w-4" />
                New FF3
              </Link>
            </Button>
          </div>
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

        {/* Filters and Search */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search by FF3 number or purpose..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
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
                <Button
                  variant="outline"
                  onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
                >
                  <ArrowUpDown className="mr-2 h-4 w-4" />
                  {sortOrder === 'desc' ? 'Newest' : 'Oldest'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* FF3 List Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>FF3 Number</th>
                    <th>Purpose</th>
                    <th>Department / Section</th>
                    <th>Amount (PGK)</th>
                    <th>Request Date</th>
                    <th>Status</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFF3.map(ff3 => (
                    <tr key={ff3.id}>
                      <td>
                        <Link
                          href={`/ff3/${ff3.id}`}
                          className="font-medium text-primary hover:underline"
                        >
                          {ff3.ff3_number}
                        </Link>
                      </td>
                      <td>
                        <div className="max-w-[300px]">
                          <p className="truncate text-slate-800">{ff3.purpose}</p>
                          {ff3.is_planned && (
                            <Badge variant="outline" className="mt-1 text-xs">
                              Planned Activity
                            </Badge>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="flex items-start gap-2">
                          <Building2 className="h-4 w-4 text-slate-400 mt-0.5" />
                          <div>
                            <p className="text-sm text-slate-800">{getDepartmentName(ff3.department_id)}</p>
                            <p className="text-xs text-slate-500">{getSectionName(ff3.section_id)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="font-medium text-slate-800">
                        {formatCurrency(ff3.total_estimated_amount)}
                      </td>
                      <td className="text-slate-600">{ff3.request_date}</td>
                      <td>
                        <Badge className={getStatusColorClass(ff3.status)} variant="outline">
                          {getStatusLabel(ff3.status)}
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
                                <Link href={`/ff3/${ff3.id}`}>
                                  <Eye className="mr-2 h-4 w-4" />
                                  View Details
                                </Link>
                              </DropdownMenuItem>
                              {ff3.status === 'draft' && (
                                <DropdownMenuItem asChild>
                                  <Link href={`/ff3/${ff3.id}/edit`}>
                                    <Edit className="mr-2 h-4 w-4" />
                                    Edit
                                  </Link>
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem>
                                <Printer className="mr-2 h-4 w-4" />
                                Print
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Download className="mr-2 h-4 w-4" />
                                Export PDF
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredFF3.length === 0 && (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-800 mb-2">No requisitions found</h3>
                <p className="text-slate-500 mb-4">
                  {searchTerm || statusFilter !== 'all'
                    ? 'Try adjusting your search or filters'
                    : 'Get started by creating your first FF3 requisition'}
                </p>
                <Button asChild>
                  <Link href="/ff3/new">
                    <Plus className="mr-2 h-4 w-4" />
                    Create FF3
                  </Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pagination */}
        {filteredFF3.length > 0 && (
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Showing {filteredFF3.length} of {FF3_HEADERS.length} requisitions
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>
                Previous
              </Button>
              <Button variant="outline" size="sm" disabled>
                Next
              </Button>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  )
}
