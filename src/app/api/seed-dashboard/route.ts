import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  const supabase = await createClient()
  
  // 1. Get current user
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  // 2. Get first restaurant
  const { data: restaurants } = await supabase
    .from('restaurants')
    .select('id')
    .eq('owner_id', user.id)
    .limit(1)

  if (!restaurants || restaurants.length === 0) {
    return NextResponse.json({ error: 'No restaurant found for this user' }, { status: 404 })
  }
  const restaurantId = restaurants[0].id

  // 3. Clear existing data for this restaurant (Optional, but good for clean demo)
  // await supabase.from('orders').delete().eq('restaurant_id', restaurantId)

  // 4. Create 30 orders spread over last 7 days
  const orders = []
  const statuses = ['pending', 'preparing', 'dispatched', 'delivered']
  
  for (let i = 0; i < 30; i++) {
    const daysAgo = Math.floor(Math.random() * 8)
    const date = new Date()
    date.setDate(date.getDate() - daysAgo)
    date.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60))

    orders.push({
      restaurant_id: restaurantId,
      customer_id: null, // Avoid auth lookup for speed/reliability in seed
      items: [
        { name: 'Paneer Tikka', quantity: 2, price: 280 },
        { name: 'Butter Kulcha', quantity: 1, price: 60 }
      ],
      total_price: 620,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      created_at: date.toISOString()
    })
  }

  const { error: orderError } = await supabase.from('orders').insert(orders)
  if (orderError) return NextResponse.json({ error: orderError.message }, { status: 500 })

  // 5. Create reviews
  const reviews = [
    { restaurant_id: restaurantId, rating: 5, comment: 'Phenomenal taste! The best Paneer Tikka in Surat.', customer_id: user.id },
    { restaurant_id: restaurantId, rating: 4, comment: 'Quick delivery and warm food.', customer_id: user.id },
    { restaurant_id: restaurantId, rating: 5, comment: 'Highly recommended for authentic veggie food.', customer_id: user.id }
  ]
  await supabase.from('reviews').insert(reviews)

  return NextResponse.json({ success: true, message: 'Dashboard seeded with 30 orders and 3 reviews' })
}
