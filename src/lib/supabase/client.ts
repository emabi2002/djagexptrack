import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}

export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://gfbfoxihmiyfffwrkunm.supabase.co',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdmYmZveGlobWl5ZmZmd3JrdW5tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ1NTUxMjgsImV4cCI6MjA5MDEzMTEyOH0.K_-7CODq418R7ePoZiUxHoaWXefaTdrRqq6Eap0jVsY'
)
