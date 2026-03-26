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
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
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
  Calculator,
  Send,
  Save,
  Calendar,
  DollarSign,
  Building2,
  MapPin,
  Briefcase,
} from 'lucide-react'
import {
  DEPARTMENTS,
  SECTIONS,
  PROVINCES,
  PROJECTS,
  FUNDING_SOURCES,
  CHART_OF_ACCOUNTS,
  ANNUAL_PLAN_LINES,
  BUDGET_ALLOCATIONS,
  QUARTERLY_RELEASES,
  formatCurrency,
} from '@/lib/data/demo-data'

interface FF3Item {
  id: string
  description: string
  specifications: string
  quantity: number
  unit_of_measure: string
  estimated_unit_price: number
  account_id: string
}

interface Quotation {
  id: string
  supplier_name: string
  supplier_contact: string
  quotation_number: string
  quotation_date: string
  quotation_amount: number
  is_selected: boolean
  file?: File | null
}

export default function NewFF3Page() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const hasHydrated = useHasHydrated()

  // Form state
  const [purpose, setPurpose] = useState('')
  const [justification, setJustification] = useState('')
  const [requiredByDate, setRequiredByDate] = useState('')
  const [urgencyLevel, setUrgencyLevel] = useState('normal')
  const [procurementMethod, setProcurementMethod] = useState('quotation')
  const [departmentId, setDepartmentId] = useState('')
  const [sectionId, setSectionId] = useState('')
  const [provinceId, setProvinceId] = useState('')
  const [projectId, setProjectId] = useState('')
  const [fundingSourceId, setFundingSourceId] = useState('')
  const [isPlanned, setIsPlanned] = useState(true)
  const [annualPlanLineId, setAnnualPlanLineId] = useState('')

  // Items state
  const [items, setItems] = useState<FF3Item[]>([
    { id: '1', description: '', specifications: '', quantity: 1, unit_of_measure: 'units', estimated_unit_price: 0, account_id: '' }
  ])

  // Quotations state
  const [quotations, setQuotations] = useState<Quotation[]>([
    { id: '1', supplier_name: '', supplier_contact: '', quotation_number: '', quotation_date: '', quotation_amount: 0, is_selected: false },
    { id: '2', supplier_name: '', supplier_contact: '', quotation_number: '', quotation_date: '', quotation_amount: 0, is_selected: false },
    { id: '3', supplier_name: '', supplier_contact: '', quotation_number: '', quotation_date: '', quotation_amount: 0, is_selected: false },
  ])
  const [supplierJustification, setSupplierJustification] = useState('')

  // Validation state
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (hasHydrated && !isAuthenticated) {
      router.push('/login')
    }
  }, [hasHydrated, isAuthenticated, router])

  useEffect(() => {
    if (user?.department_id) {
      setDepartmentId(user.department_id)
    }
    if (user?.section_id) {
      setSectionId(user.section_id)
    }
  }, [user])

  if (!hasHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    )
  }

  if (!isAuthenticated) return null

  const filteredSections = SECTIONS.filter(s => s.department_id === departmentId)

  const totalAmount = items.reduce((sum, item) => sum + (item.quantity * item.estimated_unit_price), 0)

  const selectedQuotation = quotations.find(q => q.is_selected)
  const validQuotations = quotations.filter(q => q.supplier_name && q.quotation_amount > 0)

  // Budget check simulation
  const getBudgetCheck = () => {
    if (!fundingSourceId || totalAmount === 0) return null

    const allocation = BUDGET_ALLOCATIONS.find(b => b.funding_source_id === fundingSourceId)
    if (!allocation) return { status: 'warning', message: 'No budget allocation found for selected funding source' }

    const releases = QUARTERLY_RELEASES.filter(r => r.budget_allocation_id === allocation.id)
    const totalReleased = releases.reduce((sum, r) => sum + r.release_amount, 0)
    const committed = 35000 // Demo committed amount
    const available = totalReleased - committed

    if (totalAmount > available) {
      return {
        status: 'error',
        message: `Insufficient funds. Available: ${formatCurrency(available)}, Requested: ${formatCurrency(totalAmount)}`,
        details: { revised_budget: allocation.revised_budget, released: totalReleased, committed, available }
      }
    }

    return {
      status: 'success',
      message: 'Budget check passed',
      details: { revised_budget: allocation.revised_budget, released: totalReleased, committed, available }
    }
  }

  const budgetCheck = getBudgetCheck()

  const addItem = () => {
    setItems([...items, {
      id: String(Date.now()),
      description: '',
      specifications: '',
      quantity: 1,
      unit_of_measure: 'units',
      estimated_unit_price: 0,
      account_id: ''
    }])
  }

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id))
    }
  }

  const updateItem = (id: string, field: keyof FF3Item, value: string | number) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  const addQuotation = () => {
    setQuotations([...quotations, {
      id: String(Date.now()),
      supplier_name: '',
      supplier_contact: '',
      quotation_number: '',
      quotation_date: '',
      quotation_amount: 0,
      is_selected: false
    }])
  }

  const updateQuotation = (id: string, field: keyof Quotation, value: string | number | boolean) => {
    setQuotations(quotations.map(q => {
      if (field === 'is_selected' && value === true) {
        return { ...q, is_selected: q.id === id }
      }
      return q.id === id ? { ...q, [field]: value } : q
    }))
  }

  const removeQuotation = (id: string) => {
    if (quotations.length > 3) {
      setQuotations(quotations.filter(q => q.id !== id))
    }
  }

  const handleSaveDraft = () => {
    alert('Draft saved successfully!')
  }

  const handleSubmit = () => {
    const newErrors: Record<string, string> = {}

    if (!purpose.trim()) newErrors.purpose = 'Purpose is required'
    if (!departmentId) newErrors.department = 'Department is required'
    if (!fundingSourceId) newErrors.funding = 'Funding source is required'
    if (items.some(i => !i.description.trim())) newErrors.items = 'All items must have a description'
    if (validQuotations.length < 3) newErrors.quotations = 'Minimum 3 quotations are required'
    if (!selectedQuotation) newErrors.selected = 'Please select a supplier'
    if (!supplierJustification.trim()) newErrors.justification = 'Supplier selection justification is required'

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true)
      setTimeout(() => {
        alert('FF3 submitted successfully!')
        router.push('/ff3')
      }, 1500)
    }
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
            <h1 className="text-2xl font-bold text-slate-800">New FF3 Requisition</h1>
            <p className="text-slate-500">Create a new expenditure requisition request</p>
          </div>
        </div>

        {/* Section A: Requisition Header */}
        <Card>
          <CardHeader className="bg-slate-50 border-b">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                A
              </div>
              <div>
                <CardTitle className="text-base">Requisition Header</CardTitle>
                <CardDescription>Basic requisition information</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="form-label form-required">Department</Label>
                <Select value={departmentId} onValueChange={setDepartmentId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    {DEPARTMENTS.map(dept => (
                      <SelectItem key={dept.id} value={dept.id}>
                        {dept.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="form-label">Section</Label>
                <Select value={sectionId} onValueChange={setSectionId} disabled={!departmentId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select section" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredSections.map(section => (
                      <SelectItem key={section.id} value={section.id}>
                        {section.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="form-label">Province</Label>
                <Select value={provinceId} onValueChange={setProvinceId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select province" />
                  </SelectTrigger>
                  <SelectContent>
                    {PROVINCES.map(province => (
                      <SelectItem key={province.id} value={province.id}>
                        {province.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="form-label">Project/Portfolio</Label>
                <Select value={projectId} onValueChange={setProjectId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select project (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    {PROJECTS.map(project => (
                      <SelectItem key={project.id} value={project.id}>
                        {project.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="form-label form-required">Funding Source</Label>
                <Select value={fundingSourceId} onValueChange={setFundingSourceId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select funding source" />
                  </SelectTrigger>
                  <SelectContent>
                    {FUNDING_SOURCES.map(source => (
                      <SelectItem key={source.id} value={source.id}>
                        {source.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.funding && <p className="text-sm text-red-500 mt-1">{errors.funding}</p>}
              </div>

              <div>
                <Label className="form-label">Required By Date</Label>
                <Input
                  type="date"
                  value={requiredByDate}
                  onChange={e => setRequiredByDate(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section B: Planning Linkage */}
        <Card>
          <CardHeader className="bg-slate-50 border-b">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                B
              </div>
              <div>
                <CardTitle className="text-base">Planning & Budget Linkage</CardTitle>
                <CardDescription>Link to annual plan and budget allocation</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <div className="flex items-center gap-4">
              <Checkbox
                id="isPlanned"
                checked={isPlanned}
                onCheckedChange={(checked) => setIsPlanned(checked as boolean)}
              />
              <Label htmlFor="isPlanned">This requisition is part of the approved Annual Activity Plan</Label>
            </div>

            {isPlanned && (
              <div>
                <Label className="form-label">Annual Plan Activity</Label>
                <Select value={annualPlanLineId} onValueChange={setAnnualPlanLineId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select activity from annual plan" />
                  </SelectTrigger>
                  <SelectContent>
                    {ANNUAL_PLAN_LINES.map(line => (
                      <SelectItem key={line.id} value={line.id}>
                        {line.activity_code} - {line.activity_description}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {!isPlanned && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Unplanned Expenditure</AlertTitle>
                <AlertDescription>
                  This requisition is not linked to an approved annual plan. Additional justification and approvals may be required.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Section C: Request Details */}
        <Card>
          <CardHeader className="bg-slate-50 border-b">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                C
              </div>
              <div>
                <CardTitle className="text-base">Request Details</CardTitle>
                <CardDescription>Purpose and justification for the requisition</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <div>
              <Label className="form-label form-required">Purpose of Expenditure</Label>
              <Textarea
                placeholder="Describe the purpose of this requisition..."
                value={purpose}
                onChange={e => setPurpose(e.target.value)}
                rows={3}
              />
              {errors.purpose && <p className="text-sm text-red-500 mt-1">{errors.purpose}</p>}
            </div>

            <div>
              <Label className="form-label">Justification</Label>
              <Textarea
                placeholder="Provide additional justification if needed..."
                value={justification}
                onChange={e => setJustification(e.target.value)}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="form-label">Urgency Level</Label>
                <RadioGroup value={urgencyLevel} onValueChange={setUrgencyLevel} className="flex gap-4 mt-2">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="normal" id="normal" />
                    <Label htmlFor="normal" className="font-normal">Normal</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="urgent" id="urgent" />
                    <Label htmlFor="urgent" className="font-normal text-amber-600">Urgent</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="critical" id="critical" />
                    <Label htmlFor="critical" className="font-normal text-red-600">Critical</Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label className="form-label">Procurement Method</Label>
                <Select value={procurementMethod} onValueChange={setProcurementMethod}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="quotation">Quotation (3+ quotes)</SelectItem>
                    <SelectItem value="tender">Tender</SelectItem>
                    <SelectItem value="direct_purchase">Direct Purchase</SelectItem>
                    <SelectItem value="framework_agreement">Framework Agreement</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section D: Item Details */}
        <Card>
          <CardHeader className="bg-slate-50 border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                  D
                </div>
                <div>
                  <CardTitle className="text-base">Item Details</CardTitle>
                  <CardDescription>List all items/services being requested</CardDescription>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={addItem}>
                <Plus className="mr-2 h-4 w-4" />
                Add Item
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {items.map((item, index) => (
                <div key={item.id} className="p-4 border border-slate-200 rounded-lg space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">Item {index + 1}</Badge>
                    {items.length > 1 && (
                      <Button variant="ghost" size="sm" onClick={() => removeItem(item.id)}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <Label className="form-label form-required">Description</Label>
                      <Input
                        placeholder="Item description"
                        value={item.description}
                        onChange={e => updateItem(item.id, 'description', e.target.value)}
                      />
                    </div>

                    <div className="md:col-span-2">
                      <Label className="form-label">Specifications</Label>
                      <Input
                        placeholder="Technical specifications"
                        value={item.specifications}
                        onChange={e => updateItem(item.id, 'specifications', e.target.value)}
                      />
                    </div>

                    <div>
                      <Label className="form-label">Quantity</Label>
                      <Input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={e => updateItem(item.id, 'quantity', Number(e.target.value))}
                      />
                    </div>

                    <div>
                      <Label className="form-label">Unit of Measure</Label>
                      <Select value={item.unit_of_measure} onValueChange={v => updateItem(item.id, 'unit_of_measure', v)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="units">Units</SelectItem>
                          <SelectItem value="boxes">Boxes</SelectItem>
                          <SelectItem value="pieces">Pieces</SelectItem>
                          <SelectItem value="sets">Sets</SelectItem>
                          <SelectItem value="lots">Lots</SelectItem>
                          <SelectItem value="days">Days</SelectItem>
                          <SelectItem value="months">Months</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="form-label">Unit Price (PGK)</Label>
                      <Input
                        type="number"
                        min="0"
                        step="0.01"
                        value={item.estimated_unit_price}
                        onChange={e => updateItem(item.id, 'estimated_unit_price', Number(e.target.value))}
                      />
                    </div>

                    <div>
                      <Label className="form-label">Total Amount</Label>
                      <div className="h-10 px-3 py-2 bg-slate-100 rounded-md text-slate-800 font-medium">
                        {formatCurrency(item.quantity * item.estimated_unit_price)}
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <Label className="form-label">Account Code</Label>
                      <Select value={item.account_id} onValueChange={v => updateItem(item.id, 'account_id', v)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select account" />
                        </SelectTrigger>
                        <SelectContent>
                          {CHART_OF_ACCOUNTS.map(account => (
                            <SelectItem key={account.id} value={account.id}>
                              {account.code} - {account.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              ))}

              {errors.items && <p className="text-sm text-red-500">{errors.items}</p>}
            </div>

            <Separator className="my-6" />

            <div className="flex justify-end">
              <div className="text-right">
                <p className="text-sm text-slate-500">Total Estimated Amount</p>
                <p className="text-2xl font-bold text-slate-800">{formatCurrency(totalAmount)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section E: Quotations */}
        <Card>
          <CardHeader className="bg-slate-50 border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                  E
                </div>
                <div>
                  <CardTitle className="text-base">Supplier Quotations</CardTitle>
                  <CardDescription>Minimum 3 quotations required for procurement</CardDescription>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={addQuotation}>
                <Plus className="mr-2 h-4 w-4" />
                Add Quotation
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <Alert className="mb-6">
              <Info className="h-4 w-4" />
              <AlertDescription>
                At least 3 valid quotations are required. Select the preferred supplier and provide justification for the selection.
              </AlertDescription>
            </Alert>

            <div className="space-y-4">
              {quotations.map((quotation, index) => (
                <div
                  key={quotation.id}
                  className={`p-4 border rounded-lg space-y-4 ${quotation.is_selected ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200'}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={quotation.is_selected}
                        onCheckedChange={() => updateQuotation(quotation.id, 'is_selected', true)}
                      />
                      <Badge variant={quotation.is_selected ? 'default' : 'outline'}>
                        Quotation {index + 1}
                        {quotation.is_selected && ' - Selected'}
                      </Badge>
                    </div>
                    {quotations.length > 3 && (
                      <Button variant="ghost" size="sm" onClick={() => removeQuotation(quotation.id)}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <Label className="form-label form-required">Supplier Name</Label>
                      <Input
                        placeholder="Company name"
                        value={quotation.supplier_name}
                        onChange={e => updateQuotation(quotation.id, 'supplier_name', e.target.value)}
                      />
                    </div>

                    <div>
                      <Label className="form-label">Contact</Label>
                      <Input
                        placeholder="Email or phone"
                        value={quotation.supplier_contact}
                        onChange={e => updateQuotation(quotation.id, 'supplier_contact', e.target.value)}
                      />
                    </div>

                    <div>
                      <Label className="form-label">Quotation Number</Label>
                      <Input
                        placeholder="Reference number"
                        value={quotation.quotation_number}
                        onChange={e => updateQuotation(quotation.id, 'quotation_number', e.target.value)}
                      />
                    </div>

                    <div>
                      <Label className="form-label form-required">Quotation Date</Label>
                      <Input
                        type="date"
                        value={quotation.quotation_date}
                        onChange={e => updateQuotation(quotation.id, 'quotation_date', e.target.value)}
                      />
                    </div>

                    <div>
                      <Label className="form-label form-required">Amount (PGK)</Label>
                      <Input
                        type="number"
                        min="0"
                        step="0.01"
                        value={quotation.quotation_amount || ''}
                        onChange={e => updateQuotation(quotation.id, 'quotation_amount', Number(e.target.value))}
                      />
                    </div>

                    <div>
                      <Label className="form-label">Quotation Document</Label>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="w-full">
                          <Upload className="mr-2 h-4 w-4" />
                          Upload
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {errors.quotations && <p className="text-sm text-red-500">{errors.quotations}</p>}
              {errors.selected && <p className="text-sm text-red-500">{errors.selected}</p>}
            </div>

            <Separator className="my-6" />

            <div>
              <Label className="form-label form-required">Supplier Selection Justification</Label>
              <Textarea
                placeholder="Explain why the selected supplier was chosen (e.g., lowest price, best quality, delivery time, etc.)"
                value={supplierJustification}
                onChange={e => setSupplierJustification(e.target.value)}
                rows={3}
              />
              {errors.justification && <p className="text-sm text-red-500 mt-1">{errors.justification}</p>}
            </div>
          </CardContent>
        </Card>

        {/* Section F: Budget Validation */}
        <Card>
          <CardHeader className="bg-slate-50 border-b">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                F
              </div>
              <div>
                <CardTitle className="text-base">Budget Validation</CardTitle>
                <CardDescription>Automatic budget availability check</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            {budgetCheck ? (
              <>
                <Alert variant={budgetCheck.status === 'error' ? 'destructive' : budgetCheck.status === 'warning' ? 'default' : 'default'} className={budgetCheck.status === 'success' ? 'border-emerald-500 bg-emerald-50' : ''}>
                  {budgetCheck.status === 'success' ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <AlertCircle className="h-4 w-4" />
                  )}
                  <AlertTitle>{budgetCheck.status === 'success' ? 'Budget Check Passed' : budgetCheck.status === 'warning' ? 'Warning' : 'Budget Check Failed'}</AlertTitle>
                  <AlertDescription>{budgetCheck.message}</AlertDescription>
                </Alert>

                {budgetCheck.details && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                    <div className="p-4 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-500 uppercase tracking-wide">Revised Budget</p>
                      <p className="text-lg font-bold text-slate-800">{formatCurrency(budgetCheck.details.revised_budget)}</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-500 uppercase tracking-wide">Quarterly Released</p>
                      <p className="text-lg font-bold text-slate-800">{formatCurrency(budgetCheck.details.released)}</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-500 uppercase tracking-wide">Committed</p>
                      <p className="text-lg font-bold text-slate-800">{formatCurrency(budgetCheck.details.committed)}</p>
                    </div>
                    <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                      <p className="text-xs text-emerald-600 uppercase tracking-wide">Available Balance</p>
                      <p className="text-lg font-bold text-emerald-700">{formatCurrency(budgetCheck.details.available)}</p>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-8 text-slate-500">
                <Calculator className="h-12 w-12 mx-auto mb-3 text-slate-300" />
                <p>Select a funding source and add items to run budget validation</p>
              </div>
            )}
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
              disabled={isSubmitting || (budgetCheck?.status === 'error')}
            >
              <Send className="mr-2 h-4 w-4" />
              {isSubmitting ? 'Submitting...' : 'Submit for Approval'}
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
