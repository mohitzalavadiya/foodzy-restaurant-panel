import { createClient } from "@/lib/supabase/server"
import { Restaurant, MenuItem, Order, Profile } from "@/types"

export class Api {
  /**
   * Restaurants API
   */
  static async getRestaurants() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) throw new Error("Unauthorized")

    return supabase
      .from('restaurants')
      .select('*')
      .eq('owner_id', user.id)
      .order('created_at', { ascending: false })
  }

  static async createRestaurant(data: Partial<Restaurant>) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) throw new Error("Unauthorized")

    return supabase.from('restaurants').insert({
      ...data,
      owner_id: user.id,
      status: 'pending'
    })
  }

  /**
   * Menu Items API
   */
  static async getMenuItems(restaurantId: string) {
    const supabase = await createClient()
    return supabase
      .from('menu_items')
      .select('*')
      .eq('restaurant_id', restaurantId)
      .order('category', { ascending: true })
  }

  /**
   * Orders API (KDS)
   */
  static async getActiveOrders(restaurantId: string) {
    const supabase = await createClient()
    return supabase
      .from('orders')
      .select('*')
      .eq('restaurant_id', restaurantId)
      .neq('status', 'delivered')
      .order('created_at', { ascending: false })
  }

  static async updateOrderStatus(orderId: string, status: string) {
    const supabase = await createClient()
    return supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId)
  }

  /**
   * Menu Management
   */
  static async createMenuItem(data: Partial<MenuItem>) {
    const supabase = await createClient()
    return supabase.from('menu_items').insert(data)
  }

  static async updateMenuItem(id: string, data: Partial<MenuItem>) {
    const supabase = await createClient()
    return supabase.from('menu_items').update(data).eq('id', id)
  }

  static async deleteMenuItem(id: string) {
    const supabase = await createClient()
    return supabase.from('menu_items').delete().eq('id', id)
  }

  /**
   * Dashboard Statistics
   */
  static async getDashboardStats() {
    const supabase = await createClient()
    const { data: restaurants } = await this.getRestaurants()
    const restaurantIds = restaurants?.map(r => r.id) || []
    
    if (restaurantIds.length === 0) return { data: null }

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const todayStr = today.toISOString()

    // Aggregate metrics
    const { data: allOrders } = await supabase
      .from('orders')
      .select('total_price, status, created_at')
      .in('restaurant_id', restaurantIds)

    const { data: reviews } = await supabase
      .from('reviews')
      .select('rating')
      .in('restaurant_id', restaurantIds)

    const { count: menuItemsCount } = await supabase
      .from('menu_items')
      .select('*', { count: 'exact', head: true })
      .in('restaurant_id', restaurantIds)

    const todayOrders = allOrders?.filter(o => o.created_at >= todayStr) || []
    const todayRevenue = todayOrders.reduce((acc, o) => acc + (Number(o.total_price) || 0), 0)
    const todayCancelled = todayOrders.filter(o => o.status === 'cancelled').length
    
    const totalRevenue = allOrders?.reduce((acc, o) => acc + (Number(o.total_price) || 0), 0) || 0
    const activeOrders = allOrders?.filter(o => ['pending', 'preparing', 'dispatched'].includes(o.status)).length || 0
    const totalOrders = allOrders?.length || 0
    
    const avgRating = reviews?.length 
      ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length 
      : 0

    return {
      data: {
        totalRevenue,
        activeOrders,
        totalOrders,
        todayRevenue,
        todayOrdersCount: todayOrders.length,
        todayCancelled,
        avgRating: Math.round(avgRating * 10) / 10,
        totalMenuItems: menuItemsCount || 0
      }
    }
  }

  static async getTopSellingItems(restaurantId: string) {
    const supabase = await createClient()
    const { data: orders } = await supabase
      .from('orders')
      .select('items')
      .eq('restaurant_id', restaurantId)
      .neq('status', 'cancelled')

    const itemStats: Record<string, { count: number, revenue: number, name: string }> = {}

    orders?.forEach(order => {
      const items = order.items as any[]
      items.forEach(item => {
        if (!itemStats[item.name]) {
          itemStats[item.name] = { count: 0, revenue: 0, name: item.name }
        }
        itemStats[item.name].count += item.quantity
        itemStats[item.name].revenue += (item.price * item.quantity)
      })
    })

    return Object.values(itemStats)
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
  }

  static async getRecentReviews(restaurantId: string) {
    const supabase = await createClient()
    const { data } = await supabase
      .from('reviews')
      .select('*, profiles(full_name)')
      .eq('restaurant_id', restaurantId)
      .order('created_at', { ascending: false })
      .limit(5)
    
    return { data }
  }

  static async getHistoricalStats(restaurantId: string) {
    const supabase = await createClient()
    const last7Days = new Date()
    last7Days.setDate(last7Days.getDate() - 7)
    last7Days.setHours(0, 0, 0, 0)
    
    const { data: orders } = await supabase
      .from('orders')
      .select('total_price, created_at')
      .eq('restaurant_id', restaurantId)
      .gte('created_at', last7Days.toISOString())
      .neq('status', 'cancelled')
      .order('created_at', { ascending: true })

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    const historyMap: Record<string, { name: string, revenue: number, orders: number }> = {}

    // Initialize last 7 days
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const dayName = days[d.getDay()]
      const dateKey = d.toISOString().split('T')[0]
      historyMap[dateKey] = { name: dayName, revenue: 0, orders: 0 }
    }

    orders?.forEach(order => {
      const dateKey = order.created_at.split('T')[0]
      if (historyMap[dateKey]) {
        historyMap[dateKey].revenue += Number(order.total_price) || 0
        historyMap[dateKey].orders += 1
      }
    })

    return Object.values(historyMap)
  }
}
