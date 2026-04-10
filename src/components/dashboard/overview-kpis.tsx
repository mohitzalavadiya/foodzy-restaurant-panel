import { 
  ShoppingBag, 
  ArrowUpRight, 
  ArrowDownRight,
  CheckCircle2,
  BarChart3,
  IndianRupee,
  Star,
  Utensils,
  XCircle
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface KpiStats {
  totalRevenue: number
  activeOrders: number
  totalOrders: number
  todayRevenue: number
  todayOrdersCount: number
  todayCancelled: number
  avgRating: number
  totalMenuItems: number
}

export function OverviewKpis({ stats }: { stats: KpiStats | null }) {
  const kpis = [
    {
      title: "Today's Revenue",
      value: `₹${(stats?.todayRevenue || 0).toLocaleString()}`,
      description: "Gross takings today",
      icon: IndianRupee,
      trend: "+12.5%",
      trendType: "up",
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      title: "Today's Orders",
      value: (stats?.todayOrdersCount || 0).toString(),
      description: "Total volume today",
      icon: ShoppingBag,
      trend: "+5.2%",
      trendType: "up",
      color: "text-primary",
      bg: "bg-primary/5",
    },
    {
      title: "Active Orders",
      value: (stats?.activeOrders || 0).toString(),
      description: "Live fulfillment",
      icon: Utensils,
      trend: "Live",
      trendType: "neutral",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
       title: "Cancelled Orders",
       value: (stats?.todayCancelled || 0).toString(),
       description: "Terminated today",
       icon: XCircle,
       trend: "Today",
       trendType: "neutral",
       color: "text-red-600",
       bg: "bg-red-50",
     },
    {
      title: "Average Rating",
      value: (stats?.avgRating || 0).toFixed(1),
      description: "Customer satisfaction",
      icon: Star,
      trend: "Top 5%",
      trendType: "up",
      color: "text-amber-500",
      bg: "bg-amber-50",
    },
    {
      title: "Menu Items",
      value: (stats?.totalMenuItems || 0).toString(),
      description: "Active inventory",
      icon: CheckCircle2,
      trend: "Stable",
      trendType: "neutral",
      color: "text-zinc-600",
      bg: "bg-zinc-50",
    },
  ]

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {kpis.map((kpi, i) => (
        <Card key={i} className="border border-zinc-50 shadow-[0_4px_20px_rgba(0,0,0,0.03)] bg-white rounded-3xl overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 p-6">
            <div className={cn(
              "h-12 w-12 rounded-2xl flex items-center justify-center transition-all duration-500",
              kpi.bg, 
              kpi.color,
              "shadow-inner"
            )}>
              <kpi.icon className="h-6 w-6 transition-transform duration-500 group-hover:scale-110" />
            </div>
            {kpi.trendType !== 'neutral' ? (
                <div className={cn(
                    "flex items-center text-[10px] font-black px-2.5 py-1 rounded-full transition-all duration-500",
                    kpi.trendType === 'up' ? "text-emerald-600 bg-emerald-50" : "text-red-500 bg-red-50"
                  )}>
                    {kpi.trendType === 'up' ? <ArrowUpRight className="h-3 w-3 mr-0.5" /> : <ArrowDownRight className="h-3 w-3 mr-0.5" />}
                    {kpi.trend}
                  </div>
            ) : (
                <div className="text-[10px] font-black text-zinc-400 bg-zinc-50 px-2.5 py-1 rounded-full transition-all duration-500">
                    {kpi.trend}
                </div>
            )}
          </CardHeader>
          <CardContent className="p-6 pt-2">
            <div className="text-3xl font-black tracking-tight text-zinc-900 group-hover:text-primary transition-colors duration-500">{kpi.value}</div>
            <p className="text-[10px] font-bold text-zinc-400 mt-1 uppercase tracking-wider group-hover:text-zinc-600 transition-colors duration-500">
              {kpi.title}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
