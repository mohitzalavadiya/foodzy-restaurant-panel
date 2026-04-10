'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  AreaChart,
  Area
} from 'recharts'
import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  IndianRupee, 
  ArrowUpRight, 
  Calendar,
  Filter,
  Download
} from "lucide-react"
import { Button } from "@/components/ui/button"

const data = [
  { name: 'Mon', revenue: 42000, orders: 40 },
  { name: 'Tue', revenue: 38000, orders: 35 },
  { name: 'Wed', revenue: 55000, orders: 52 },
  { name: 'Thu', revenue: 48000, orders: 45 },
  { name: 'Fri', revenue: 72000, orders: 68 },
  { name: 'Sat', revenue: 85000, orders: 82 },
  { name: 'Sun', revenue: 78000, orders: 75 },
]

const topItems = [
  { name: 'Margherita Pizza', sales: 450, revenue: 134550, growth: '+12%' },
  { name: 'Paneer Butter Masala', sales: 380, revenue: 114000, growth: '+8%' },
  { name: 'Chicken Biryani', sales: 320, revenue: 96000, growth: '+15%' },
  { name: 'Dal Makhani', sales: 290, revenue: 58000, growth: '-2%' },
  { name: 'Garlic Naan', sales: 250, revenue: 12500, growth: '+20%' },
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Performance Analytics</h1>
          <p className="text-sm text-muted-foreground font-medium">Detailed performance metrics across all your establishments.</p>
        </div>
        <div className="flex items-center gap-2">
           <Button variant="outline" className="h-10 px-4 text-xs font-bold">
              <Calendar className="h-4 w-4 mr-2" /> Last 7 Days
           </Button>
           <Button variant="outline" className="h-10 px-4 text-xs font-bold">
              <Download className="h-4 w-4 mr-2" /> Export
           </Button>
           <Button className="h-10 px-6 text-xs font-bold shadow-sm">
              <Filter className="h-4 w-4 mr-2" /> More Filters
           </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border shadow-sm bg-primary text-primary-foreground overflow-hidden relative">
           <CardHeader className="pb-2 p-6">
              <CardDescription className="text-primary-foreground/70 font-bold uppercase text-[10px] tracking-wider">Gross Revenue</CardDescription>
              <CardTitle className="text-3xl font-bold tracking-tight">₹4.2L</CardTitle>
           </CardHeader>
           <CardContent className="px-6 pb-6">
              <div className="flex items-center text-primary-foreground font-bold text-xs uppercase bg-white/10 w-fit px-2 py-0.5 rounded-full">
                 <ArrowUpRight className="h-3 w-3 mr-1" /> 18.2% Growth
              </div>
           </CardContent>
        </Card>
        <Card className="border shadow-sm bg-card overflow-hidden">
            <CardHeader className="pb-2 p-6">
              <CardDescription className="text-muted-foreground font-bold uppercase text-[10px] tracking-wider">Total Orders</CardDescription>
              <CardTitle className="text-3xl font-bold tracking-tight text-foreground">1,280</CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6">
              <div className="flex items-center text-emerald-600 font-bold text-xs uppercase bg-emerald-500/10 w-fit px-2 py-0.5 rounded-full">
                 <ArrowUpRight className="h-3 w-3 mr-1" /> 5.4% Growth
              </div>
            </CardContent>
        </Card>
        <Card className="border shadow-sm bg-card overflow-hidden">
             <CardHeader className="pb-2 p-6">
              <CardDescription className="text-muted-foreground font-bold uppercase text-[10px] tracking-wider">New Customers</CardDescription>
              <CardTitle className="text-3xl font-bold tracking-tight text-foreground">450</CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6">
              <div className="flex items-center text-emerald-600 font-bold text-xs uppercase bg-emerald-500/10 w-fit px-2 py-0.5 rounded-full">
                 <ArrowUpRight className="h-3 w-3 mr-1" /> 12.1% Growth
              </div>
            </CardContent>
        </Card>
        <Card className="border shadow-sm bg-secondary text-secondary-foreground overflow-hidden relative">
           <CardHeader className="pb-2 p-6">
              <CardDescription className="text-secondary-foreground/70 font-bold uppercase text-[10px] tracking-wider">Avg. Order Value</CardDescription>
              <CardTitle className="text-3xl font-bold tracking-tight">₹328</CardTitle>
           </CardHeader>
           <CardContent className="px-6 pb-6">
              <div className="flex items-center text-secondary-foreground font-bold text-xs uppercase bg-white/10 w-fit px-2 py-0.5 rounded-full">
                 <ArrowUpRight className="h-3 w-3 mr-1" /> 2.1% Growth
              </div>
           </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 border shadow-sm bg-card overflow-hidden">
          <CardHeader className="bg-muted/10 border-b p-6">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-bold tracking-tight">Revenue Progression</CardTitle>
                <CardDescription className="font-medium text-xs">Timeline of earnings over the last 7 days.</CardDescription>
              </div>
              <TrendingUp className="h-5 w-5 text-primary/40" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4F5F" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#EF4F5F" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#a1a1aa', fontSize: 10, fontWeight: 700}} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#a1a1aa', fontSize: 10, fontWeight: 700}} 
                  />
                  <Tooltip 
                    contentStyle={{borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontWeight: 600, fontSize: '12px'}}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3 border shadow-sm bg-card overflow-hidden">
          <CardHeader className="bg-muted/10 border-b p-6">
            <CardTitle className="text-lg font-bold tracking-tight">Bestselling Items</CardTitle>
            <CardDescription className="font-medium text-xs">Top performing products by sales volume.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {topItems.map((item, i) => (
              <div key={i} className="flex items-center justify-between p-1 rounded-lg transition-colors hover:bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-md bg-muted flex items-center justify-center font-bold text-xs text-muted-foreground">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-foreground">{item.name}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{item.sales} Orders</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sm text-foreground leading-none">₹{item.revenue.toLocaleString()}</p>
                  <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider mt-1">{item.growth}</p>
                </div>
              </div>
            ))}
            <Button variant="ghost" className="w-full text-[10px] font-black underline uppercase tracking-widest text-zinc-400 hover:text-primary mt-4">
               View Full Catalog Report
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
