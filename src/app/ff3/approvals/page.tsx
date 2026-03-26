'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useAuthStore, useHasHydrated, getRoleLabel } from '@/lib/store/auth-store'
import {
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  FileText,
  AlertTriangle,
  ChevronRight,
  User,
  Calendar,
  Building2,
  DollarSign,
} from 'lucide-react'
import {
  FF3_HEADERS,
  DEPARTMENTS,
  SECTIONS,
  formatCurrency,
  getStatusLabel,
  getStatusColorClass,
} from '@/lib/data/demo-data'

export default function FF3ApprovalsPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const hasHydrated = useHasHydrated()
  const [selectedFF3, setSelectedFF3] = useState<typeof FF3_HEADERS[0] | null>(null)
  const [showApproveDialog, setShowApproveDialog] = useState(false)
  const [showRejectDialog, setShowRejectDialog] = useState(false)
  const [comments, setComments] = useState('')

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

  if (!isAuthenticated || !user) return null

  const pendingApprovals = FF3_HEADERS.filter(f =>
    ['submitted', 'supervisor_endorsed', 'section_head_endorsed'].includes(f.status)
  )

  const getDepartmentName = (id: string) => DEPARTMENTS.find(d => d.id === id)?.name || 'Unknown'
  const getSectionName = (id?: string) => id ? SECTIONS.find(s => s.id === id)?.name || 'Unknown' : '-'

  const handleApprove = () => {
    alert(`FF3 ${selectedFF3?.ff3_number} has been approved!`)
    setShowApproveDialog(false)
    setSelectedFF3(null)
    setComments('')
  }

  const handleReject = () => {
    if (!comments.trim()) {
      alert('Please provide a reason for rejection')
      return
    }
    alert(`FF3 ${selectedFF3?.ff3_number} has been rejected.`)
    setShowRejectDialog(false)
    setSelectedFF3(null)
    setComments('')
  }

  const getNextAction = (status: string) => {
    switch (status) {
      case 'submitted':
        return { action: 'Endorse', role: 'Supervisor' }
      case 'supervisor_endorsed':
        return { action: 'Endorse', role: 'Section Head' }
      case 'section_head_endorsed':
        return { action: 'Approve', role: 'Manager' }
      default:
        return { action: 'Review', role: 'Unknown' }
    }
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Approval Inbox</h1>
            <p className="text-slate-500">
              FF3 requisitions pending your action as {getRoleLabel(user.role)}
            </p>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">{pendingApprovals.length}</p>
                  <p className="text-sm text-slate-500">Pending Approval</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">
                    {pendingApprovals.filter(f => f.urgency_level === 'urgent' || f.urgency_level === 'critical').length}
                  </p>
                  <p className="text-sm text-slate-500">Urgent Items</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                  <DollarSign className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">
                    {formatCurrency(pendingApprovals.reduce((sum, f) => sum + f.total_estimated_amount, 0))}
                  </p>
                  <p className="text-sm text-slate-500">Total Value</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Approvals List */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Pending Actions</CardTitle>
            <CardDescription>Review and process pending FF3 requisitions</CardDescription>
          </CardHeader>
          <CardContent>
            {pendingApprovals.length > 0 ? (
              <div className="space-y-4">
                {pendingApprovals.map(ff3 => {
                  const nextAction = getNextAction(ff3.status)

                  return (
                    <div
                      key={ff3.id}
                      className="p-4 border border-slate-200 rounded-lg hover:border-slate-300 transition-colors"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                              <FileText className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={`/ff3/${ff3.id}`}
                                  className="font-semibold text-primary hover:underline"
                                >
                                  {ff3.ff3_number}
                                </Link>
                                {(ff3.urgency_level === 'urgent' || ff3.urgency_level === 'critical') && (
                                  <Badge variant="destructive" className="text-xs">
                                    {ff3.urgency_level.toUpperCase()}
                                  </Badge>
                                )}
                                <Badge className={getStatusColorClass(ff3.status)} variant="outline">
                                  {getStatusLabel(ff3.status)}
                                </Badge>
                              </div>
                              <p className="text-slate-700 mt-1">{ff3.purpose}</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div className="flex items-center gap-2 text-slate-500">
                              <Building2 className="h-4 w-4" />
                              <span>{getDepartmentName(ff3.department_id)}</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-500">
                              <User className="h-4 w-4" />
                              <span>{getSectionName(ff3.section_id)}</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-500">
                              <Calendar className="h-4 w-4" />
                              <span>{ff3.request_date}</span>
                            </div>
                            <div className="flex items-center gap-2 font-medium text-slate-800">
                              <DollarSign className="h-4 w-4" />
                              <span>{formatCurrency(ff3.total_estimated_amount)}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col lg:items-end gap-2">
                          <div className="text-sm text-slate-500 mb-2">
                            Next: <span className="font-medium text-slate-700">{nextAction.role} {nextAction.action}</span>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              asChild
                            >
                              <Link href={`/ff3/${ff3.id}`}>
                                <Eye className="mr-2 h-4 w-4" />
                                View
                              </Link>
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              onClick={() => {
                                setSelectedFF3(ff3)
                                setShowRejectDialog(true)
                              }}
                            >
                              <XCircle className="mr-2 h-4 w-4" />
                              Reject
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => {
                                setSelectedFF3(ff3)
                                setShowApproveDialog(true)
                              }}
                            >
                              <CheckCircle2 className="mr-2 h-4 w-4" />
                              {nextAction.action}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <CheckCircle2 className="h-16 w-16 text-emerald-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-800 mb-2">All caught up!</h3>
                <p className="text-slate-500">You have no pending approvals at this time.</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Approve Dialog */}
        <Dialog open={showApproveDialog} onOpenChange={setShowApproveDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                Approve Requisition
              </DialogTitle>
              <DialogDescription>
                You are about to approve {selectedFF3?.ff3_number}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <Alert>
                <AlertDescription>
                  <strong>Amount:</strong> {selectedFF3 && formatCurrency(selectedFF3.total_estimated_amount)}<br />
                  <strong>Purpose:</strong> {selectedFF3?.purpose}
                </AlertDescription>
              </Alert>
              <div>
                <label className="text-sm font-medium">Comments (Optional)</label>
                <Textarea
                  placeholder="Add any comments..."
                  value={comments}
                  onChange={e => setComments(e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowApproveDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleApprove} className="bg-emerald-600 hover:bg-emerald-700">
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Confirm Approval
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Reject Dialog */}
        <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-red-600">
                <XCircle className="h-5 w-5" />
                Reject Requisition
              </DialogTitle>
              <DialogDescription>
                You are about to reject {selectedFF3?.ff3_number}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  This action will return the requisition to the requestor for revision.
                </AlertDescription>
              </Alert>
              <div>
                <label className="text-sm font-medium">Reason for Rejection *</label>
                <Textarea
                  placeholder="Please provide a reason for rejection..."
                  value={comments}
                  onChange={e => setComments(e.target.value)}
                  className="mt-1"
                  required
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowRejectDialog(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleReject}>
                <XCircle className="mr-2 h-4 w-4" />
                Confirm Rejection
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  )
}
