'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useAuthStore, useHasHydrated } from '@/lib/store/auth-store'
import {
  ArrowLeft,
  Plus,
  Trash2,
  Upload,
  AlertCircle,
  CheckCircle2,
  Info,
  FileText,
  Send,
  Save,
  Banknote,
  Building,
  User,
  CreditCard,
} from 'lucide-react'
import {
  FF3_HEADERS,
  FF3_COMMITMENTS,
  CHART_OF_ACCOUNTS,
  formatCurrency,
} from '@/lib/data/demo-data'

interface FF4Item {
  id: string
  description: string
  quantity: number
  unit_price: number
  account_id: string
}

export default function NewFF4Page() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const hasHydrated = useHasHydrated()

  // Form state
  const [ff3Id, setFF3Id] = useState('')
  const [payeeType, setPayeeType] = useState('supplier')
  const [payeeName, setPayeeName] = useState('')
  const [supplierCode, setSupplierCode] = useState('')
  const [invoiceNumber, setInvoiceNumber] = useState('')
  const [invoiceDate, setInvoiceDate] = useState('')
  const [bankName, setBankName] = useState('')
  const [bankAccount, setBankAccount] = useState('')
  const [bankBranch, setBankBranch] = useState('')
  const [paymentDescription, setPaymentDescription] = useState('')
  const [grossAmount, setGrossAmount] = useState(0)
  const [taxAmount, setTaxAmount] = useState(0)
  const [deductions, setDeductions] = useState(0)
  const [paymentMethod, setPaymentMethod] = useState('')

  // Items state
  const [items, setItems] = useState<FF4Item[]>([
    { id: '1', description: '', quantity: 1, unit_price: 0, account_id: '' }
  ])

  const [isSubmitting, setIsSubmitting] = useState(false)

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

  // Get approved FF3s that can be used for FF4
  const approvedFF3s = FF3_HEADERS.filter(f => f.status === 'approved')
  const selectedFF3 = approvedFF3s.find(f => f.id === ff3Id)
  const linkedCommitment = ff3Id ? FF3_COMMITMENTS.find(c => c.ff3_header_id === ff3Id) : null

  const netAmount = grossAmount - taxAmount - deductions

  const addItem = () => {
    setItems([...items, {
      id: String(Date.now()),
      description: '',
      quantity: 1,
      unit_price: 0,
      account_id: ''
    }])
  }

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id))
    }
  }

  const updateItem = (id: string, field: keyof FF4Item, value: string | number) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  const handleSaveDraft = () => {
    alert('Draft saved successfully!')
  }

  const handleSubmit = () => {
    if (!ff3Id) {
      alert('Please select an approved FF3')
      return
    }
    if (!payeeName) {
      alert('Please enter payee name')
      return
    }
    if (grossAmount <= 0) {
      alert('Please enter a valid amount')
      return
    }

    setIsSubmitting(true)
    setTimeout(() => {
      alert('FF4 submitted successfully!')
      router.push('/ff4')
    }, 1500)
  }

  return (
    <MainLayout>
      <div className="space-y-6 max-w-5xl mx-auto">
        {/* Page Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">New FF4 Payment</h1>
            <p className="text-slate-500">Create a new expense payment request</p>
          </div>
        </div>

        {/* Section A: Linked FF3 */}
        <Card>
          <CardHeader className="bg-slate-50 border-b">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                A
              </div>
              <div>
                <CardTitle className="text-base">Link to Approved FF3</CardTitle>
                <CardDescription>Select the approved requisition for this payment</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div>
                <Label className="form-label form-required">Approved FF3 Requisition</Label>
                <Select value={ff3Id} onValueChange={setFF3Id}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select approved FF3" />
                  </SelectTrigger>
                  <SelectContent>
                    {approvedFF3s.map(ff3 => (
                      <SelectItem key={ff3.id} value={ff3.id}>
                        {ff3.ff3_number} - {ff3.purpose.substring(0, 50)}...
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedFF3 && linkedCommitment && (
                <Alert>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <AlertTitle>Commitment Found</AlertTitle>
                  <AlertDescription>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                      <div>
                        <p className="text-xs text-slate-500">Commitment No.</p>
                        <p className="font-medium">{linkedCommitment.commitment_number}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Committed Amount</p>
                        <p className="font-medium">{formatCurrency(linkedCommitment.commitment_amount)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Utilized</p>
                        <p className="font-medium">{formatCurrency(linkedCommitment.utilized_amount)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Available</p>
                        <p className="font-medium text-emerald-600">{formatCurrency(linkedCommitment.remaining_balance)}</p>
                      </div>
                    </div>
                  </AlertDescription>
                </Alert>
              )}

              {selectedFF3 && !linkedCommitment && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>No Commitment Found</AlertTitle>
                  <AlertDescription>
                    This FF3 does not have an associated commitment. Please contact finance.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Section B: Payee Details */}
        <Card>
          <CardHeader className="bg-slate-50 border-b">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                B
              </div>
              <div>
                <CardTitle className="text-base">Payee Details</CardTitle>
                <CardDescription>Information about the payment recipient</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="form-label form-required">Payee Type</Label>
                <Select value={payeeType} onValueChange={setPayeeType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="supplier">Supplier</SelectItem>
                    <SelectItem value="employee">Employee</SelectItem>
                    <SelectItem value="government_agency">Government Agency</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="form-label form-required">Payee Name</Label>
                <Input
                  placeholder="Enter payee name"
                  value={payeeName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPayeeName(e.target.value)}
                />
              </div>

              <div>
                <Label className="form-label">Supplier Code</Label>
                <Input
                  placeholder="SUP-XXX"
                  value={supplierCode}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSupplierCode(e.target.value)}
                />
              </div>

              <div>
                <Label className="form-label">Invoice Number</Label>
                <Input
                  placeholder="Invoice reference"
                  value={invoiceNumber}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInvoiceNumber(e.target.value)}
                />
              </div>

              <div>
                <Label className="form-label">Invoice Date</Label>
                <Input
                  type="date"
                  value={invoiceDate}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInvoiceDate(e.target.value)}
                />
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label className="form-label">Bank Name</Label>
                <Input
                  placeholder="Bank name"
                  value={bankName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBankName(e.target.value)}
                />
              </div>

              <div>
                <Label className="form-label">Bank Account Number</Label>
                <Input
                  placeholder="Account number"
                  value={bankAccount}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBankAccount(e.target.value)}
                />
              </div>

              <div>
                <Label className="form-label">Bank Branch</Label>
                <Input
                  placeholder="Branch name"
                  value={bankBranch}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBankBranch(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section C: Payment Details */}
        <Card>
          <CardHeader className="bg-slate-50 border-b">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                C
              </div>
              <div>
                <CardTitle className="text-base">Payment Details</CardTitle>
                <CardDescription>Expense amounts and payment method</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <div>
              <Label className="form-label form-required">Payment Description</Label>
              <Textarea
                placeholder="Describe what this payment is for..."
                value={paymentDescription}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setPaymentDescription(e.target.value)}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <Label className="form-label form-required">Gross Amount (PGK)</Label>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={grossAmount || ''}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setGrossAmount(Number(e.target.value))}
                />
              </div>

              <div>
                <Label className="form-label">Tax Amount (PGK)</Label>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={taxAmount || ''}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTaxAmount(Number(e.target.value))}
                />
              </div>

              <div>
                <Label className="form-label">Deductions (PGK)</Label>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={deductions || ''}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDeductions(Number(e.target.value))}
                />
              </div>

              <div>
                <Label className="form-label">Net Amount (PGK)</Label>
                <div className="h-10 px-3 py-2 bg-emerald-50 border border-emerald-200 rounded-md text-emerald-700 font-bold">
                  {formatCurrency(netAmount)}
                </div>
              </div>
            </div>

            <div>
              <Label className="form-label">Payment Method</Label>
              <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                <SelectTrigger className="w-full md:w-1/2">
                  <SelectValue placeholder="Select payment method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cheque">Cheque</SelectItem>
                  <SelectItem value="eft">Electronic Fund Transfer (EFT)</SelectItem>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {linkedCommitment && netAmount > linkedCommitment.remaining_balance && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Amount Exceeds Commitment</AlertTitle>
                <AlertDescription>
                  The net amount ({formatCurrency(netAmount)}) exceeds the available commitment balance ({formatCurrency(linkedCommitment.remaining_balance)}).
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Section D: Attachments */}
        <Card>
          <CardHeader className="bg-slate-50 border-b">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                D
              </div>
              <div>
                <CardTitle className="text-base">Supporting Documents</CardTitle>
                <CardDescription>Upload invoice, receipts, and other documents</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="border-2 border-dashed border-slate-200 rounded-lg p-8 text-center">
              <Upload className="h-10 w-10 text-slate-400 mx-auto mb-4" />
              <p className="text-sm text-slate-600 mb-2">Drag and drop files here, or click to browse</p>
              <p className="text-xs text-slate-400 mb-4">Supported: PDF, JPG, PNG (max 10MB each)</p>
              <Button variant="outline">
                <Upload className="mr-2 h-4 w-4" />
                Upload Files
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex items-center justify-between py-6 border-t bg-white sticky bottom-0">
          <Button variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleSaveDraft}>
              <Save className="mr-2 h-4 w-4" />
              Save Draft
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting || !ff3Id || netAmount <= 0 || Boolean(linkedCommitment && netAmount > linkedCommitment.remaining_balance)}
            >
              <Send className="mr-2 h-4 w-4" />
              {isSubmitting ? 'Submitting...' : 'Submit for Verification'}
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
