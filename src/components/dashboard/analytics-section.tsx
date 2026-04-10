"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Area, 
  AreaChart, 
  ResponsiveContainer, 
  Tooltip, 
  XAxis, 
  YAxis,
  CartesianGrid 
} from "recharts"
import { TrendingUp, ShoppingBag, IndianRupee } from "lucide-react"
import { cn } from "@/lib/utils"

interface AnalyticsSectionProps {
  data: {
    name: string
    revenue: number
    orders: number
  }[]
}

export function AnalyticsSection({ data }: AnalyticsSectionProps) {
  const [metric, setMetric] = useState<'revenue' | 'orders'>('revenue')

  return (
    <Card className="border border-zinc-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] bg-white rounded-[2.5rem] overflow-hidden group hover:shadow-xl transition-all duration-700">
      <CardHeader className="p-8 sm:p-12 pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="text-2xl font-black tracking-tighter text-zinc-900">Financial Profile</CardTitle>
            <CardDescription className="text-[10px] font-black text-zinc-400 mt-1 uppercase tracking-[0.2em]">7-Day Performance Insight</CardDescription>
          </div>
          <div className="flex p-1.5 bg-secondary/50 rounded-2xl w-fit ring-1 ring-primary/5">
            <button
               onClick={() => setMetric('revenue')}
               className={cn(
                 "flex items-center gap-2 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300",
                 metric === 'revenue' ? "bg-white text-primary shadow-sm" : "text-zinc-400 hover:text-zinc-900"
               )}
            >
              <IndianRupee className="h-3.5 w-3.5" /> Revenue
            </button>
            <button
               onClick={() => setMetric('orders')}
               className={cn(
                 "flex items-center gap-2 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300",
                 metric === 'orders' ? "bg-white text-primary shadow-sm" : "text-zinc-400 hover:text-zinc-900"
               )}
            >
              <ShoppingBag className="h-3.5 w-3.5" /> Orders
            </button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-8 sm:p-12 pt-4">
        <div className="h-[400px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="0" stroke="hsl(var(--primary) / 0.05)" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fontWeight: '900', fill: '#D1D1D1' }}
                dy={15}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fontWeight: '900', fill: '#D1D1D1' }}
              />
              <Tooltip 
                 cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, strokeDasharray: '4 4' }}
                 content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                       return (
                          <div className="bg-white p-5 rounded-3xl border border-zinc-50 shadow-2xl">
                             <p className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-2">{payload[0].payload.name}</p>
                             <p className="text-xl font-black text-primary tracking-tight">
                                {metric === 'revenue' ? `₹${payload[0].value?.toLocaleString()}` : `${payload[0].value} Orders`}
                             </p>
                          </div>
                       )
                    }
                    return null
                 }}
              />
              <Area 
                type="monotone" 
                dataKey={metric} 
                stroke="hsl(var(--primary))" 
                strokeWidth={5}
                strokeLinecap="round"
                fillOpacity={1} 
                fill="url(#colorMetric)" 
                animationDuration={2000}
                animationEasing="ease-in-out"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-12 pt-10 border-t border-zinc-50 flex flex-col sm:flex-row items-center justify-between gap-8">
           <div className="flex items-center gap-5">
              <div className="h-14 w-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-inner ring-1 ring-emerald-100">
                 <TrendingUp className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                 <p className="text-[10px] font-black uppercase text-zinc-400 tracking-[0.2em] leading-none">Weekly Growth</p>
                 <p className="text-2xl font-black text-emerald-600">+24.5% <span className="text-xs font-bold text-zinc-300 italic ml-2 opacity-50">vs last week</span></p>
              </div>
           </div>
           <div className="flex -space-x-4 group/avatars">
              {[1,2,3,4].map(i => (
                 <div key={i} className="h-12 w-12 rounded-full bg-secondary/30 border-4 border-white flex items-center justify-center text-[10px] font-black uppercase transition-all duration-300 group-hover/avatars:translate-x-1 hover:z-10 hover:scale-110 shadow-sm text-primary">
                    S{i}
                 </div>
              ))}
              <div className="h-12 w-12 rounded-full bg-primary text-white border-4 border-white flex items-center justify-center text-[10px] font-black uppercase transition-all duration-300 group-hover/avatars:translate-x-1 hover:scale-110 shadow-2xl shadow-primary/40 relative z-20">
                 +12
              </div>
           </div>
        </div>
      </CardContent>
    </Card>
  )
}
