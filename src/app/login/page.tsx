'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useAuthStore } from '@/lib/store/auth-store'
import { Loader2, Lock, Mail, Shield } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const { login, isLoading } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please enter both email and password')
      return
    }

    const success = await login(email, password)

    if (success) {
      router.push('/dashboard')
    } else {
      setError('Invalid credentials. Use one of the demo accounts below.')
    }
  }

  const demoAccounts = [
    { email: 'admin@djag.gov.pg', role: 'System Administrator' },
    { email: 'manager@djag.gov.pg', role: 'Manager' },
    { email: 'finance@djag.gov.pg', role: 'Finance Officer' },
    { email: 'staff@djag.gov.pg', role: 'Staff / Requisition Officer' },
    { email: 'director@djag.gov.pg', role: 'Director / Executive' },
  ]

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 gov-header flex-col justify-center items-center p-12">
        <div className="max-w-md text-center">
          <img
            src="/images/png-emblem.png"
            alt="National Emblem of Papua New Guinea"
            className="h-28 w-auto mx-auto mb-8"
          />
          <h1 className="text-3xl font-bold text-white mb-4">
            Department of Justice and Attorney General
          </h1>
          <h2 className="text-xl text-white/90 mb-6">
            Financial Requisition & Expense Management System
          </h2>
          <div className="w-20 h-1 bg-[#FCD116] mx-auto mb-6" />
          <p className="text-white/80 text-sm">
            A secure platform for managing FF3 requisitions, FF4 payments,
            budget control, and expenditure tracking for the Government of Papua New Guinea.
          </p>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md">
          <div className="lg:hidden text-center mb-8">
            <img
              src="/images/png-emblem.png"
              alt="National Emblem of Papua New Guinea"
              className="h-16 w-auto mx-auto mb-4"
            />
            <h1 className="text-xl font-bold text-slate-800">DJAG FREMS</h1>
          </div>

          <Card className="border-0 shadow-lg">
            <CardHeader className="space-y-1 text-center pb-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-2xl">Welcome Back</CardTitle>
              <CardDescription>
                Sign in to access the financial management system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <Alert variant="destructive" className="mb-4">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="name@djag.gov.pg"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="pl-10"
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="pl-10"
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    'Sign In'
                  )}
                </Button>
              </form>

              <div className="mt-6 pt-6 border-t border-slate-200">
                <p className="text-xs text-slate-500 text-center mb-3">
                  Demo Accounts (use any password)
                </p>
                <div className="space-y-2">
                  {demoAccounts.map(account => (
                    <button
                      key={account.email}
                      type="button"
                      onClick={() => {
                        setEmail(account.email)
                        setPassword('demo123')
                      }}
                      className="w-full text-left px-3 py-2 rounded-md text-sm hover:bg-slate-100 transition-colors"
                    >
                      <span className="font-medium text-slate-700">{account.email}</span>
                      <span className="text-slate-500 ml-2">({account.role})</span>
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <p className="text-center text-xs text-slate-500 mt-6">
            DJAG FREMS v1.0 | Department of Justice and Attorney General<br />
            Independent State of Papua New Guinea
          </p>
        </div>
      </div>
    </div>
  )
}
