import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PlusCircle, ListOrdered, Settings, Zap } from "lucide-react"
import Link from "next/link"

export function QuickActions({ pendingCount = 0 }: { pendingCount?: number }) {
  const actions: { title: string, description: string, icon: any, href?: string, color: string, bg: string, badge?: any, onClick?: () => void }[] = [
    {
      title: "Add Menu Item",
      description: "Expand your offerings",
      icon: PlusCircle,
      href: "/dashboard/menu",
      color: "text-emerald-500",
      bg: "bg-emerald-50",
    },
    {
      title: "View Orders",
      description: "Manage fulfillment",
      icon: ListOrdered,
      href: "/dashboard/orders",
      color: "text-primary",
      bg: "bg-primary/5",
      badge: pendingCount > 0 ? pendingCount : null
    },
    {
      title: "Seed Sample Data",
      description: "Populate for demo",
      icon: Zap,
      color: "text-amber-500",
      bg: "bg-amber-50",
      onClick: async () => {
        const res = await fetch('/api/seed-dashboard')
        if (res.ok) window.location.reload()
      }
    },
    {
       title: "Restaurant Info",
       description: "Update details",
       icon: Settings,
       href: "/dashboard/settings",
       color: "text-zinc-600",
       bg: "bg-zinc-50",
     },
  ]

  return (
    <Card className="border border-zinc-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] bg-white rounded-[2.5rem] overflow-hidden group relative">
      <div className="absolute -top-10 -right-10 p-12 opacity-5 rotate-12 transition-transform group-hover:rotate-0 duration-1000">
         <Zap className="h-64 w-64 text-primary fill-primary" />
      </div>
      <CardHeader className="p-10 pb-4 relative z-10">
        <CardTitle className="text-xl font-black tracking-tighter text-zinc-900">Tactical Hub</CardTitle>
        <CardDescription className="text-[10px] font-black text-zinc-400 mt-1 uppercase tracking-[0.2em]">Operational Shortcuts</CardDescription>
      </CardHeader>
      <CardContent className="p-10 pt-4 space-y-4 relative z-10">
        {actions.map((action, i) => (
          <Button 
            key={i}
            asChild={!action.onClick}
            variant="ghost" 
            onClick={action.onClick}
            className="w-full justify-start h-20 rounded-[1.5rem] bg-zinc-50/50 hover:bg-secondary/80 transition-all duration-300 group/btn px-6 border border-zinc-50 hover:border-primary/10 cursor-pointer"
          >
            {action.onClick ? (
               <div className="flex items-center gap-5 w-full">
                  <div className={`h-12 w-12 rounded-2xl ${action.bg} ${action.color} flex items-center justify-center transition-all duration-500 group-hover/btn:scale-110 group-hover/btn:rotate-6 shadow-sm`}>
                     <action.icon className="h-6 w-6" />
                  </div>
                  <div className="text-left flex-1 min-w-0">
                     <p className="text-xs font-black uppercase tracking-widest text-zinc-900 group-hover/btn:text-primary transition-colors">{action.title}</p>
                     <p className="text-[10px] font-black text-zinc-400 uppercase tracking-tighter mt-0.5 truncate">{action.description}</p>
                  </div>
               </div>
            ) : (
               <Link href={action.href!} className="flex items-center gap-5 w-full">
                  <div className={`h-12 w-12 rounded-2xl ${action.bg} ${action.color} flex items-center justify-center transition-all duration-500 group-hover/btn:scale-110 group-hover/btn:rotate-6 shadow-sm`}>
                     <action.icon className="h-6 w-6" />
                  </div>
                  <div className="text-left flex-1 min-w-0">
                     <p className="text-xs font-black uppercase tracking-widest text-zinc-900 group-hover/btn:text-primary transition-colors">{action.title}</p>
                     <p className="text-[10px] font-black text-zinc-400 uppercase tracking-tighter mt-0.5 truncate">{action.description}</p>
                  </div>
                  {action.badge && (
                     <div className="h-6 min-w-[1.5rem] px-2 rounded-full bg-primary text-white text-[9px] font-black flex items-center justify-center animate-pulse shadow-lg shadow-primary/20">
                        {action.badge}
                     </div>
                  )}
               </Link>
            )}
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}
