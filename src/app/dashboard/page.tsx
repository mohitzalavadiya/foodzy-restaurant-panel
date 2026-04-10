import { RealtimeDashboard } from "@/components/dashboard/realtime-dashboard"
import { Activity } from "lucide-react"
import { Api } from "@/lib/api/server"

export default async function DashboardPage() {
  const { data: statsData } = await Api.getDashboardStats()
  const { data: restaurants } = await Api.getRestaurants()
  
  const restaurantIds = restaurants?.map(r => r.id) || []
  const firstRestaurantId = restaurantIds[0] || ""

  // Parallel data fetching for performance
  const [activeOrdersRes, topItems, reviewsRes, historicalStats] = await Promise.all([
    firstRestaurantId ? Api.getActiveOrders(firstRestaurantId) : Promise.resolve({ data: [] }),
    firstRestaurantId ? Api.getTopSellingItems(firstRestaurantId) : Promise.resolve([]),
    firstRestaurantId ? Api.getRecentReviews(firstRestaurantId) : Promise.resolve({ data: [] }),
    firstRestaurantId ? Api.getHistoricalStats(firstRestaurantId) : Promise.resolve([])
  ])

  const activeOrders = activeOrdersRes?.data || []
  const recentReviews = reviewsRes?.data || []

  return (
    <div className="min-h-screen bg-background p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="max-w-[1600px] mx-auto space-y-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-5xl font-black tracking-tighter text-zinc-900 leading-none">
            Business <span className="text-primary">Intelligence</span>
          </h1>
          <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em]">
            {restaurants?.[0]?.name || "Central Command"} • Real-time Operations
          </p>
        </div>
        <div className="flex items-center gap-4 bg-white p-3 rounded-[2rem] border border-zinc-100 shadow-sm ring-1 ring-primary/5">
           <div className="flex flex-col items-end px-4">
              <span className="text-[10px] font-black uppercase text-zinc-400 tracking-widest leading-none">System Status</span>
              <span className="text-xs font-bold text-emerald-500 uppercase mt-1.5 flex items-center gap-2">
                 <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                 Operational
              </span>
           </div>
           <div className="h-10 w-px bg-zinc-100" />
           <div className="px-6 py-3 bg-zinc-900 rounded-2xl text-white flex items-center gap-3 shadow-xl shadow-zinc-200 group cursor-pointer hover:bg-primary transition-all duration-500">
              <Activity className="h-4 w-4 text-primary group-hover:text-white animate-bounce" />
              <span className="text-[10px] font-black uppercase tracking-widest">Live Feed</span>
           </div>
        </div>
      </div>

      {/* Real-time Dashboard Wrapper */}
      <RealtimeDashboard 
        initialStats={statsData}
        initialHistory={historicalStats}
        initialOrders={activeOrders}
        initialItems={topItems}
        initialReviews={recentReviews}
        restaurantId={firstRestaurantId}
      />
      </div>
    </div>
  )
}
