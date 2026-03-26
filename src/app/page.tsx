'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore, useHasHydrated } from '@/lib/store/auth-store'

export default function Home() {
  const router = useRouter()
  const { isAuthenticated } = useAuthStore()
  const hasHydrated = useHasHydrated()

  useEffect(() => {
    if (hasHydrated) {
      if (isAuthenticated) {
        router.push('/dashboard')
      } else {
        router.push('/login')
      }
    }
  }, [hasHydrated, isAuthenticated, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <img
          src="/images/png-emblem.png"
          alt="PNG Emblem"
          className="h-20 w-auto mx-auto mb-4"
        />
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
        <p className="text-slate-500">Loading DJAG FREMS...</p>
      </div>
    </div>
  )
}
