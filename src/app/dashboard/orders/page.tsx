'use client'

import { useEffect, useState, useMemo } from 'react'
import { 
  ShoppingBag, 
  Clock, 
  CheckCircle2, 
  Timer, 
  Search,
  ChevronRight, 
  MoreVertical,
  Bell,
  UtensilsCrossed,
  IndianRupee,
  MapPin,
  Truck,
  Filter,
  XCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import { Api } from '@/lib/api/client'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [ownedRestaurantIds, setOwnedRestaurantIds] = useState<string[]>([])
  const supabase = createClient()

  useEffect(() => {
    initOrders()
    
    // Setup Realtime Subscription
    const subscription = supabase
      .channel('orders-channel')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'orders' },
        (payload) => handleNewOrder(payload.new)
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'orders' },
        (payload) => handleUpdateOrder(payload.new)
      )
      .subscribe()

    return () => {
      supabase.removeChannel(subscription)
    }
  }, []) // Removed ownedRestaurantIds from dependencies

  async function initOrders(filterOverride?: string) {
    try {
      setLoading(true)
      const { data: restaurants } = await Api.getRestaurants()
      const ids = restaurants?.map(r => r.id) || []
      setOwnedRestaurantIds(ids)

      if (ids.length > 0) {
        const query = activeFilter === 'delivered' || filterOverride === 'delivered'
          ? supabase.from('orders').select('*').in('restaurant_id', ids).eq('status', 'delivered')
          : supabase.from('orders').select('*').in('restaurant_id', ids).neq('status', 'delivered')

        const { data: ordersData, error } = await query.order('created_at', { ascending: false })
        
        if (error) {
          toast.error("Failed to fetch orders")
        } else {
          setOrders(ordersData || [])
        }
      }
    } catch (err) {
      toast.error("An error occurred while initializing orders")
    } finally {
      setLoading(false)
    }
  }

  // Refetch when filter changes for accurate data (Delivered vs Active)
  useEffect(() => {
    if (ownedRestaurantIds.length > 0) {
      initOrders()
    }
  }, [activeFilter])

  function handleNewOrder(newOrder: any) {
    // Use a stable check if possible, or just add if we're in the right context
    setOrders(prev => {
      if (prev.find(o => o.id === newOrder.id)) return prev
      // Only add if it's not delivered and we're not in the delivered view
      if (newOrder.status === 'delivered' && activeFilter !== 'delivered') return prev
      if (newOrder.status !== 'delivered' && activeFilter === 'delivered') return prev
      return [newOrder, ...prev]
    })
    
    toast("Incoming Transmission!", {
      description: `Order #${newOrder.id.slice(0, 8)} detected.`,
    })
  }

  function handleUpdateOrder(updatedOrder: any) {
    setOrders(prev => {
      const exists = prev.find(o => o.id === updatedOrder.id)
      if (!exists) {
        // If it now matches our current view, add it
        if (updatedOrder.status === 'delivered' && activeFilter === 'delivered') return [updatedOrder, ...prev]
        if (updatedOrder.status !== 'delivered' && activeFilter !== 'delivered') return [updatedOrder, ...prev]
        return prev
      }

      // If it no longer matches our view (e.g. became delivered while in 'all'), remove it
      if (updatedOrder.status === 'delivered' && activeFilter !== 'delivered') {
        return prev.filter(o => o.id !== updatedOrder.id)
      }
      if (updatedOrder.status !== 'delivered' && activeFilter === 'delivered') {
        return prev.filter(o => o.id !== updatedOrder.id)
      }

      // Otherwise just update
      return prev.map(o => o.id === updatedOrder.id ? { ...o, ...updatedOrder } : o)
    })
  }

  async function updateStatus(id: string, status: string) {
    // Optimistic Update
    const previousOrders = [...orders]
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o))
    
    // If it's becoming delivered and we're not in delivered view, it will be filtered out by handleUpdateOrder
    // but we can also do it here for immediate feedback if we want
    if (status === 'delivered' && activeFilter !== 'delivered') {
        setOrders(prev => prev.filter(o => o.id !== id))
    }

    const { error } = await Api.updateOrderStatus(id, status)
    if (error) {
      setOrders(previousOrders) // Rollback
      toast.error("Fulfillment update failed")
    } else {
      toast.success(`Order set to ${status.toUpperCase()}`)
    }
  }

  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesFilter = activeFilter === 'all' || activeFilter === 'delivered' || order.status === activeFilter
      return matchesSearch && matchesFilter
    })
  }, [orders, searchQuery, activeFilter])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-amber-100 text-amber-600'
      case 'preparing': return 'bg-primary/10 text-primary'
      case 'dispatched': return 'bg-blue-100 text-blue-600'
      case 'delivered': return 'bg-emerald-100 text-emerald-600'
      case 'cancelled': return 'bg-red-100 text-red-600'
      default: return 'bg-zinc-100 text-zinc-600'
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b">
        <div className="space-y-1">
           <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Live <span className="text-primary italic">Operations</span>
          </h1>
          <p className="text-sm text-muted-foreground font-medium">Mission Control | Real-time Fulfillment Stream</p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-600 px-4 py-2 rounded-full border border-emerald-500/20">
           <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
           <span className="text-xs font-semibold uppercase tracking-wider">Synchronized Feed Active</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 bg-card p-4 rounded-xl border shadow-sm">
        <div className="flex items-center gap-1 bg-muted p-1 rounded-lg w-full lg:w-auto">
          {['all', 'pending', 'preparing', 'dispatched', 'delivered'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "px-6 py-2 rounded-md text-xs font-semibold uppercase tracking-wider transition-all text-nowrap",
                activeFilter === filter 
                  ? "bg-primary text-primary-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground hover:bg-background"
              )}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search Order ID / Reference..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-10 bg-muted/50 border-muted focus-visible:ring-primary/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-6">
          {loading ? (
             <div className="space-y-6">
                {[1, 2, 3].map((_, i) => (
                  <div key={i} className="h-56 bg-zinc-50/50 rounded-[2.5rem] animate-pulse border border-zinc-100" />
                ))}
             </div>
          ) : filteredOrders.length === 0 ? (
            <div className="h-[400px] flex flex-col items-center justify-center bg-white border-2 border-dashed border-zinc-100 rounded-[3rem] text-zinc-300">
               <div className="h-16 w-16 rounded-2xl bg-zinc-50 flex items-center justify-center mb-6">
                  <XCircle className="h-8 w-8 opacity-20" />
               </div>
               <p className="font-black uppercase text-[10px] tracking-[0.2em]">Zero Matching Signals</p>
               <p className="text-[9px] font-bold mt-2 italic opacity-50">Filter reset recommended for broader coverage.</p>
            </div>
          ) : (
            <div className="grid gap-6">
              {filteredOrders.map((order) => (
                <Card key={order.id} className="group border shadow-sm transition-all duration-300 hover:shadow-md overflow-hidden">
                   <CardHeader className="flex flex-row items-center justify-between p-6">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-xs group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                        #{order.id.slice(0, 4).toUpperCase()}
                      </div>
                      <div>
                        <CardTitle className="text-lg font-bold">
                            {order.restaurants?.name || "Premium Client"}
                        </CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                           <div className="flex items-center text-xs font-medium text-muted-foreground whitespace-nowrap">
                             <Clock className="h-3 w-3 mr-1 text-primary/60" /> 
                             {new Date(order.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                           </div>
                           <Badge variant="secondary" className={cn(
                               "font-semibold text-[10px] uppercase tracking-wider px-2 py-0.5",
                               getStatusColor(order.status)
                             )}>
                               {order.status}
                             </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                       <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider block mb-0.5">Total Amount</span>
                       <span className="text-xl font-bold">₹{order.total_amount || order.total_price}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="px-6 py-0">
                     <div className="bg-muted/30 rounded-xl p-6 border border-border/50">
                        <div className="grid gap-4">
                          {order.items?.map((item: any, i: number) => (
                            <div key={i} className="flex items-center justify-between group/item">
                              <div className="flex items-center gap-3">
                                 <div className="flex h-7 w-7 items-center justify-center rounded-md bg-background border text-xs font-semibold">{item.quantity}</div>
                                 <div>
                                   <p className="font-semibold text-sm text-foreground">{item.name}</p>
                                   <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest mt-0.5">Price: ₹{item.price}</p>
                                 </div>
                              </div>
                              <span className="font-bold text-foreground text-sm">₹{(item.price * item.quantity).toLocaleString()}</span>
                            </div>
                          ))}
                        </div>
                     </div>
                  </CardContent>
                  <CardFooter className="flex flex-col sm:flex-row items-center justify-between p-6 bg-muted/20 border-t mt-6 gap-6 rounded-b-xl">
                    <div className="flex items-center gap-8">
                       <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-lg bg-background border flex items-center justify-center shadow-sm">
                             <MapPin className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                             <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">Location</span>
                             <span className="text-xs font-bold text-foreground uppercase tracking-tighter leading-none">Global Sector High</span>
                          </div>
                       </div>
                    </div>
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      {order.status === 'pending' && (
                        <Button 
                          onClick={() => updateStatus(order.id, 'preparing')}
                          className="flex-1 sm:flex-none h-11 px-8 font-bold uppercase tracking-wider text-[10px]"
                        >
                           <UtensilsCrossed className="h-4 w-4 mr-2" /> Start Preparation
                        </Button>
                      )}
                      {order.status === 'preparing' && (
                        <Button 
                          onClick={() => updateStatus(order.id, 'dispatched')}
                          className="flex-1 sm:flex-none h-11 px-8 font-bold uppercase tracking-wider text-[10px] bg-blue-600 hover:bg-blue-700 text-white border-none"
                        >
                           <Truck className="h-4 w-4 mr-2" /> Mark as Dispatched
                        </Button>
                      )}
                      {order.status === 'dispatched' && (
                         <Button 
                           onClick={() => updateStatus(order.id, 'delivered')}
                           className="flex-1 sm:flex-none h-11 px-8 font-bold uppercase tracking-wider text-[10px] bg-emerald-600 hover:bg-emerald-700 text-white border-none"
                         >
                            <CheckCircle2 className="h-4 w-4 mr-2" /> Complete Delivery
                         </Button>
                       )}
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-11 w-11"
                        >
                          <MoreVertical className="h-5 w-5" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="min-w-[200px]">
                          <DropdownMenuLabel className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground p-3">Operations Console</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="cursor-pointer font-bold uppercase text-[10px] tracking-wider py-3" onClick={() => toast.info("Priority Notification Sent")}>
                            <Bell className="mr-3 h-4 w-4 text-primary" /> Priority Notification
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="cursor-pointer font-bold uppercase text-[10px] tracking-wider py-3 text-destructive" onClick={() => updateStatus(order.id, 'cancelled')}>
                            <XCircle className="mr-3 h-4 w-4" /> Terminate Order
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-4 space-y-8">
           <Card className="border-none shadow-2xl shadow-primary/10 bg-zinc-900 text-white overflow-hidden rounded-[2.5rem] relative">
              <div className="absolute -top-10 -right-10 p-8 opacity-10">
                 <ShoppingBag className="h-48 w-48" />
              </div>
              <CardHeader className="pb-4 relative z-10 p-10">
                <CardTitle className="font-black uppercase tracking-tighter text-2xl">Kitchen <span className="text-primary italic">Intelligence</span></CardTitle>
                <CardDescription className="text-zinc-400 font-bold uppercase text-[10px] tracking-widest mt-2">Real-time Fulfillment Capacity</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 relative z-10 px-10 pb-10">
                 <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                    <div className="flex items-center justify-between mb-2">
                       <p className="text-[9px] font-black uppercase text-zinc-500 tracking-widest">In Kitchen</p>
                       <Timer className="h-4 w-4 text-primary" />
                    </div>
                    <p className="text-5xl font-black tabular-nums tracking-tighter leading-none">{orders.filter(o => o.status === 'preparing').length}</p>
                 </div>
                 <div className="bg-primary/10 p-6 rounded-3xl border border-primary/20">
                    <div className="flex items-center justify-between mb-2">
                       <p className="text-[9px] font-black uppercase text-primary tracking-widest">Active Requests</p>
                       <Bell className="h-4 w-4 text-primary animate-bounce" />
                    </div>
                    <p className="text-5xl font-black tabular-nums tracking-tighter leading-none text-white">{orders.filter(o => o.status === 'pending').length}</p>
                 </div>
              </CardContent>
              <div className="bg-white/5 border-t border-white/5 px-10 py-6 flex items-center justify-between">
                 <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Fleet Efficiency</span>
                 <span className="font-black text-sm text-emerald-400">98.4%</span>
              </div>
           </Card>

           <Card className="border-none shadow-xl shadow-zinc-100 bg-white rounded-[2.5rem]">
              <CardHeader className="p-10 pb-6">
                <CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-zinc-400">Tactical Controls</CardTitle>
              </CardHeader>
              <CardContent className="px-10 pb-10 grid gap-3">
                 <Button variant="outline" className="w-full justify-start h-14 rounded-2xl border-zinc-100 font-black uppercase text-[10px] tracking-widest hover:border-primary/20 hover:bg-primary/5 hover:text-primary transition-all shadow-sm">
                    <IndianRupee className="h-5 w-5 mr-4 text-zinc-300 group-hover:text-primary" /> Revenue Ledger
                 </Button>
                 <Button variant="outline" className="w-full justify-start h-14 rounded-2xl border-zinc-100 font-black uppercase text-[10px] tracking-widest hover:border-primary/20 hover:bg-primary/5 hover:text-primary transition-all shadow-sm">
                    <Truck className="h-5 w-5 mr-4 text-zinc-300 group-hover:text-primary" /> Dispatch Logs
                 </Button>
                 <Button variant="outline" className="w-full justify-start h-14 rounded-2xl border-zinc-100 font-black uppercase text-[10px] tracking-widest hover:border-primary/20 hover:bg-primary/5 hover:text-primary transition-all shadow-sm">
                    <Bell className="h-5 w-5 mr-4 text-zinc-300 group-hover:text-primary" /> Global Broadcast
                 </Button>
              </CardContent>
           </Card>
        </div>
      </div>
    </div>
  )
}
