import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Store, ArrowRight, ShieldCheck, Zap, BarChart3 } from 'lucide-react'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (profile?.role === 'owner') {
      redirect('/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="flex justify-center mb-4">
          <div className="h-20 w-20 rounded-3xl bg-primary flex items-center justify-center shadow-2xl shadow-primary/20 animate-bounce">
            <Store className="h-10 w-10 text-white" />
          </div>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black tracking-tight text-zinc-900 uppercase leading-[0.9]">
          Elevate Your <span className="text-primary">Restaurant</span> Operations
        </h1>
        
        <p className="text-lg md:text-xl text-zinc-500 font-medium max-w-2xl mx-auto italic">
          The all-in-one production-grade dashboard for modern restaurateurs. Manage menus, track live orders, and analyze growth in real-time.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 h-14 px-10 text-lg font-bold shadow-xl shadow-primary/10 uppercase tracking-tight">
              <Link href="/login">Get Started Now <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="h-14 px-10 text-lg font-bold border-zinc-200 uppercase tracking-tight">
              <Link href="/dashboard">Owner Portal</Link>
          </Button>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 border-t border-zinc-200/60 mt-20">
           <div className="space-y-2">
              <div className="flex justify-center text-primary mb-2">
                 <ShieldCheck className="h-8 w-8" />
              </div>
              <h3 className="font-black uppercase text-sm tracking-widest text-zinc-900">Secure Access</h3>
              <p className="text-xs text-zinc-400 font-medium">Enterprise-grade Supabase authentication for complete data privacy.</p>
           </div>
           <div className="space-y-2">
              <div className="flex justify-center text-primary mb-2">
                 <Zap className="h-8 w-8" />
              </div>
              <h3 className="font-black uppercase text-sm tracking-widest text-zinc-900">Realtime Hub</h3>
              <p className="text-xs text-zinc-400 font-medium">Instant order notifications and status updates with zero delay.</p>
           </div>
           <div className="space-y-2">
              <div className="flex justify-center text-primary mb-2">
                 <BarChart3 className="h-8 w-8" />
              </div>
              <h3 className="font-black uppercase text-sm tracking-widest text-zinc-900">Smart Insights</h3>
              <p className="text-xs text-zinc-400 font-medium">Visual data analytics to help you make informed business decisions.</p>
           </div>
        </div>
      </div>
      
      <footer className="mt-auto py-12 text-zinc-400">
         <p className="text-[10px] font-black uppercase tracking-[0.2em]">built with next.js • supabase • shadcn</p>
      </footer>
    </div>
  )
}
