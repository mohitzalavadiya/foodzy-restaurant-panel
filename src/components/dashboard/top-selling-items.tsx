import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight, Award, Flame } from "lucide-react"

interface TopItem {
  name: string
  count: number
  revenue: number
}

export function TopSellingItems({ items }: { items: TopItem[] }) {
  const maxCount = items.length > 0 ? Math.max(...items.map(item => item.count)) : 1

  return (
    <Card className="border-none shadow-sm bg-white rounded-[2.5rem] h-full overflow-hidden group hover:shadow-2xl transition-all duration-700">
      <CardHeader className="p-10 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-black tracking-tight text-zinc-900">Best Sellers</CardTitle>
            <CardDescription className="text-[10px] font-black text-muted-foreground mt-1 uppercase tracking-[0.2em] opacity-50">High-Volume Insights</CardDescription>
          </div>
          <div className="h-12 w-12 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center shadow-inner">
             <Flame className="h-6 w-6" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-10 pt-4 space-y-8">
        {items.length === 0 ? (
           <div className="h-[300px] flex flex-col items-center justify-center text-muted-foreground italic text-sm">
              Insufficient data volume for ranking.
           </div>
        ) : (
          items.map((item, i) => (
            <div key={i} className="group/item cursor-default">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-4">
                   <div className="text-[10px] font-black text-zinc-200 group-hover/item:text-primary transition-colors duration-500">0{i+1}</div>
                   <div className="font-black text-sm text-zinc-900 group-hover/item:text-primary transition-colors duration-500">{item.name}</div>
                </div>
                <div className="text-right">
                   <p className="text-xs font-black text-zinc-900">₹{item.revenue.toLocaleString()}</p>
                   <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mt-0.5">{item.count} Sold</p>
                </div>
              </div>
              <div className="h-2 w-full bg-secondary rounded-full overflow-hidden border border-zinc-50">
                <div 
                   className="h-full bg-primary transition-all duration-1000 ease-in-out rounded-full shadow-[0_0_12px_rgba(255,107,0,0.3)]" 
                   style={{ width: `${(item.count / maxCount) * 100}%` }}
                />
              </div>
            </div>
          ))
        )}
        
        {items.length > 0 && (
           <div className="mt-10 p-6 bg-secondary/40 rounded-3xl border border-primary/5 flex items-center justify-between gap-4 group/star hover:bg-white hover:shadow-xl transition-all duration-500">
              <div className="flex items-center gap-4">
                 <div className="h-10 w-10 rounded-2xl bg-white flex items-center justify-center shadow-lg shadow-primary/10 group-hover:scale-110 transition-transform">
                    <Award className="h-5 w-5 text-primary" />
                 </div>
                 <p className="text-[10px] font-black uppercase text-zinc-400 tracking-[0.2em]">Star of the Week</p>
              </div>
              <p className="text-xs font-black text-zinc-900 uppercase tracking-tighter truncate max-w-[150px]">{items[0].name}</p>
           </div>
        )}
      </CardContent>
    </Card>
  )
}
