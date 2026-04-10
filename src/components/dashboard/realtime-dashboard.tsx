'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Api } from '@/lib/api/client'
import { OverviewKpis } from './overview-kpis'
import { AnalyticsSection } from './analytics-section'
import { SystemFeed } from './system-feed'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from 'sonner'

import { TopSellingItems } from './top-selling-items'
import { RecentReviews } from './recent-reviews'
import { QuickActions } from './quick-actions'

interface RealtimeDashboardProps {
  initialStats: any
  initialHistory: any[]
  initialOrders: any[]
  initialItems: any[]
  initialReviews: any[]
  restaurantId: string
}

export function RealtimeDashboard({ 
  initialStats, 
  initialHistory, 
  initialOrders,
  initialItems,
  initialReviews,
  restaurantId 
}: RealtimeDashboardProps) {
  const [stats, setStats] = useState(initialStats)
  const [history, setHistory] = useState(initialHistory)
  const [orders, setOrders] = useState(initialOrders)
  const [items, setItems] = useState(initialItems)
  const [reviews, setReviews] = useState(initialReviews)
  const supabase = createClient()

  useEffect(() => {
    if (!restaurantId) return

    const channel = supabase
      .channel('dashboard-realtime')
      .on(
        'postgres_changes',
        { 
          event: '*', 
          schema: 'public', 
          table: 'orders',
          filter: `restaurant_id=eq.${restaurantId}`
        },
        () => {
          refreshData()
        }
      )
      .on(
        'postgres_changes',
        { 
          event: '*', 
          schema: 'public', 
          table: 'reviews',
          filter: `restaurant_id=eq.${restaurantId}`
        },
        () => {
          refreshData()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [restaurantId])

  async function refreshData() {
    try {
      const [{ data: newStats }, newHistory, newOrders, newItems, { data: newReviews }] = await Promise.all([
        Api.getDashboardStats(),
        Api.getHistoricalStats(restaurantId),
        Api.getActiveOrders(restaurantId),
        Api.getTopSellingItems(restaurantId),
        Api.getRecentReviews(restaurantId)
      ])

      setStats(newStats)
      setHistory(newHistory)
      setOrders(newOrders.data || [])
      setItems(newItems)
      setReviews(newReviews || [])
      
      toast.info("Dashboard Synchronized", {
        description: "Real-time data stream updated.",
        duration: 2000
      })
    } catch (error) {
      console.error("Failed to refresh dashboard:", error)
    }
  }

  return (
    <div className="space-y-12">
      <OverviewKpis stats={stats} />

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Left Column - Analytics & Tracking */}
        <div className="lg:col-span-8 space-y-8">
           <AnalyticsSection data={history} />
           
           <div className="grid gap-8 sm:grid-cols-2">
             <TopSellingItems items={items} />
             <RecentReviews reviews={reviews as any} />
           </div>
        </div>

        {/* Right Column - Feed & Actions */}
        <div className="lg:col-span-4 space-y-8">
           <QuickActions pendingCount={orders.filter(o => o.status === 'pending').length} />
           
           <Card className="border-none shadow-sm bg-white rounded-4xl overflow-hidden">
             <CardHeader className="p-8 sm:p-10 pb-4">
               <CardTitle className="text-xl font-bold tracking-tight">System Pulse</CardTitle>
               <CardDescription className="text-xs font-medium text-muted-foreground mt-1 uppercase tracking-widest">Real-time Order Activity</CardDescription>
             </CardHeader>
             <CardContent className="p-0">
               <div className="max-h-[600px] overflow-y-auto no-scrollbar">
                  <SystemFeed orders={orders} />
               </div>
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  )
}
