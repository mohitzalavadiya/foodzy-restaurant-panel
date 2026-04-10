'use client'

import { useState } from 'react'
import { login, signup } from '@/app/auth/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Store } from 'lucide-react'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

function LoginForm() {
  const [tab, setTab] = useState<'login' | 'register'>('login')
  const searchParams = useSearchParams()
  const error = searchParams.get('error')

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-50 via-white to-primary/5 dark:from-zinc-950 dark:via-zinc-900 dark:to-primary/10 p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="h-16 w-16 rounded-2xl bg-primary flex items-center justify-center shadow-xl shadow-primary/20 dark:shadow-primary/30 mb-4">
            <Store className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-zinc-100">
            Restaurant Portal
          </h1>
          <p className="text-sm text-zinc-400 mt-1">Manage your restaurant with ease</p>
        </div>

        {/* Card */}
        <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl shadow-zinc-200/50 dark:shadow-zinc-900 border border-zinc-100 dark:border-zinc-800 overflow-hidden">
          {/* Tabs Header */}
          <div className="grid grid-cols-2 border-b border-zinc-100 dark:border-zinc-800">
            <button
              onClick={() => setTab('login')}
              className={`py-4 text-sm font-bold uppercase tracking-widest transition-all ${
                tab === 'login'
                  ? 'text-primary border-b-2 border-primary bg-primary/5 dark:bg-primary/10'
                  : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setTab('register')}
              className={`py-4 text-sm font-bold uppercase tracking-widest transition-all ${
                tab === 'register'
                  ? 'text-primary border-b-2 border-primary bg-primary/5 dark:bg-primary/10'
                  : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'
              }`}
            >
              Register
            </button>
          </div>

          {/* Form Body */}
          <div className="p-8">
            {error && (
              <div className="p-3 mb-6 text-sm font-medium text-red-600 bg-red-50 border border-red-100 rounded-2xl dark:bg-red-950/30 dark:border-red-900 dark:text-red-400">
                {error}
              </div>
            )}

            {tab === 'login' ? (
              <form action={login} className="space-y-5">
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-zinc-500">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="owner@example.com" required />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="password" className="text-xs font-bold uppercase tracking-widest text-zinc-500">Password</Label>
                  <Input id="password" name="password" type="password" required />
                </div>
                <Button type="submit" className="w-full mt-2">
                  Sign In
                </Button>
              </form>
            ) : (
              <form action={signup} className="space-y-5">
                <div className="space-y-1.5">
                  <Label htmlFor="full_name" className="text-xs font-bold uppercase tracking-widest text-zinc-500">Full Name</Label>
                  <Input id="full_name" name="full_name" placeholder="John Doe" required />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="reg_email" className="text-xs font-bold uppercase tracking-widest text-zinc-500">Email</Label>
                  <Input id="reg_email" name="email" type="email" placeholder="owner@example.com" required />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="reg_password" className="text-xs font-bold uppercase tracking-widest text-zinc-500">Password</Label>
                  <Input id="reg_password" name="password" type="password" required />
                </div>
                <Button type="submit" className="w-full mt-2">
                  Create Account
                </Button>
              </form>
            )}
          </div>

          <div className="px-8 pb-6 text-center">
            <p className="text-xs text-zinc-400">
              By signing in, you agree to our{' '}
              <span className="text-primary hover:underline cursor-pointer">Terms of Service</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}
