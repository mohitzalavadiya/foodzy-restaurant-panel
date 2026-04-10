'use client'

import { cn } from "@/lib/utils"
import { ShoppingBag, Clock, CheckCircle2 } from "lucide-react"

interface Order {
  id: string
  status: string
  created_at: string
  total_amount: number
}

interface SystemFeedProps {
  orders: Order[]
}

export function SystemFeed({ orders }: SystemFeedProps) {
  if (!orders || orders.length === 0) {
    return (
      <div className="py-20 text-center space-y-4">
        <div className="h-12 w-12 rounded-full bg-zinc-50 flex items-center justify-center mx-auto">
          <ShoppingBag className="h-5 w-5 text-zinc-300" />
        </div>
        <div className="space-y-1">
          <p className="text-[10px] font-black uppercase text-zinc-400 tracking-[0.2em]">Silence Detected</p>
          <p className="text-[9px] font-bold text-zinc-300 italic">No incoming orders in this cycle.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="divide-y divide-zinc-50">
      {orders.slice(0, 6).map((order) => (
        <div 
          key={order.id} 
          className="flex items-center gap-6 px-10 py-7 hover:bg-secondary/30 transition-all duration-500 cursor-pointer group relative overflow-hidden"
        >
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />
          
          <div className="h-14 w-14 rounded-2xl bg-secondary border border-primary/5 flex items-center justify-center font-black text-primary group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-500 shadow-sm text-[10px] tracking-tighter">
            #{order.id.slice(0, 4).toUpperCase()}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-black text-zinc-900 uppercase tracking-tight truncate group-hover:text-primary transition-colors">
                Order Intelligence
              </span>
              <div className={cn(
                "px-2.5 py-1 rounded-full text-[8px] font-black uppercase tracking-widest",
                order.status === 'pending' ? 'bg-secondary text-primary' : 
                order.status === 'preparing' ? 'bg-blue-50 text-blue-600' :
                'bg-emerald-50 text-emerald-600'
              )}>
                {order.status}
              </div>
            </div>
            
            <div className="flex items-center gap-4 mt-2">
               <div className="flex items-center text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em]">
                 <Clock className="h-3 w-3 mr-1.5 opacity-50" /> 
                 {new Date(order.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
               </div>
               <span className="text-zinc-200 font-bold">•</span>
               <div className="text-[9px] font-black text-zinc-300 uppercase tracking-widest overflow-hidden whitespace-nowrap text-ellipsis">
                 Ref: {order.id.slice(-6).toUpperCase()}
               </div>
            </div>
          </div>

          <div className="text-right">
             <div className="text-base font-black text-zinc-900 leading-none group-hover:text-primary transition-colors">₹{order.total_amount || (order as any).total_price}</div>
             <div className="text-[8px] font-black text-zinc-300 uppercase tracking-[0.25em] mt-2">Liquidity</div>
          </div>
        </div>
      ))}
    </div>
  )
}
