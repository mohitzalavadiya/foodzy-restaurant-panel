"use client"

import { usePathname } from "next/navigation"
import { ChevronRight, User, Bell, Search } from "lucide-react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { ThemeToggle } from "./theme-toggle"

export function DashboardHeader({ userEmail }: { userEmail?: string | null }) {
  const pathname = usePathname()
  
  const getBreadcrumb = () => {
    const segments = pathname.split('/').filter(Boolean)
    if (segments.length <= 1) return "Overview"
    return segments[segments.length - 1].replace(/-/g, ' ')
  }

  return (
    <header className="h-24 flex items-center justify-between px-10 border-b border-zinc-100 bg-[#F8F9FB]/80 backdrop-blur-xl sticky top-0 z-20 transition-all">
      <div className="flex items-center gap-6">
        <SidebarTrigger className="h-10 w-10 text-zinc-400 hover:text-zinc-900 transition-colors" />
        <div className="h-8 w-px bg-zinc-100 hidden md:block" />
        <nav className="hidden md:flex items-center gap-2">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">System</span>
          <ChevronRight className="h-3 w-3 text-zinc-300" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-900">
            {getBreadcrumb()}
          </span>
        </nav>
      </div>

      <div className="hidden lg:flex items-center relative w-full max-w-sm mx-10">
        <Search className="absolute left-4 h-3.5 w-3.5 text-zinc-400" />
        <Input 
          placeholder="Command Palette | Search anything..." 
          className="pl-12 h-10 bg-zinc-50 border-none rounded-2xl text-[11px] font-bold focus:ring-2 focus:ring-primary/10 transition-all shadow-inner placeholder:text-zinc-400"
        />
        <div className="absolute right-4 flex items-center gap-1">
           <kbd className="h-5 w-5 rounded border border-zinc-200 bg-white flex items-center justify-center text-[10px] font-bold text-zinc-400 shadow-sm">⌘</kbd>
           <kbd className="h-5 w-5 rounded border border-zinc-200 bg-white flex items-center justify-center text-[10px] font-bold text-zinc-400 shadow-sm">K</kbd>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <ThemeToggle />
        
        <button className="h-10 w-10 rounded-xl bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-primary hover:bg-white dark:hover:bg-zinc-900 border border-transparent hover:border-zinc-100 dark:hover:border-zinc-700 transition-all relative">
          <Bell className="h-4 w-4" />
          <span className="absolute top-3 right-3 h-1.5 w-1.5 rounded-full bg-primary border-2 border-white dark:border-zinc-900" />
        </button>

        <div className="h-8 w-px bg-zinc-100 hidden sm:block" />

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[11px] font-black uppercase tracking-tight text-zinc-900 leading-none">{userEmail?.split('@')[0] || "Executive"}</span>
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mt-1">Prime Account</span>
          </div>
          <div className="relative group cursor-pointer">
            <div className="h-10 w-10 rounded-2xl bg-zinc-900 flex items-center justify-center text-white border-2 border-white shadow-lg shadow-zinc-200 transition-all group-hover:scale-105 duration-500 overflow-hidden">
               <User className="h-5 w-5 text-zinc-400 group-hover:text-white transition-colors" />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
