const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Supabase URL or Key missing');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  // 1. Get first restaurant
  const { data: restaurants } = await supabase.from('restaurants').select('id, owner_id').limit(1);
  if (!restaurants || restaurants.length === 0) {
    console.log('No restaurants found to seed.');
    return;
  }
  const restaurantId = restaurants[0].id;
  const ownerId = restaurants[0].owner_id;

  console.log(`Seeding data for restaurant: ${restaurantId}`);

  // 2. Create some menu items if none exist
  const { data: menuItems } = await supabase.from('menu_items').select('id').eq('restaurant_id', restaurantId);
  if (menuItems.length === 0) {
    await supabase.from('menu_items').insert([
      { restaurant_id: restaurantId, name: 'Paneer Tikka', price: 280, category: 'Starters' },
      { restaurant_id: restaurantId, name: 'Butter Kulcha', price: 60, category: 'Breads' },
      { restaurant_id: restaurantId, name: 'Dal Makhani', price: 320, category: 'Main Course' },
      { restaurant_id: restaurantId, name: 'Veg Pulao', price: 220, category: 'Rice' }
    ]);
  }

  // 3. Create orders for the last 7 days
  const orders = [];
  for (let i = 0; i < 20; i++) {
    const daysAgo = Math.floor(Math.random() * 7);
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    
    orders.push({
      restaurant_id: restaurantId,
      customer_id: ownerId, // Just using owner as placeholder customer
      items: [
        { name: 'Paneer Tikka', quantity: 1, price: 280 },
        { name: 'Butter Kulcha', quantity: 2, price: 60 }
      ],
      total_price: 400 + Math.floor(Math.random() * 600),
      status: i % 5 === 0 ? 'delivered' : 'preparing',
      created_at: date.toISOString()
    });
  }
  await supabase.from('orders').insert(orders);

  // 4. Create reviews
  await supabase.from('reviews').insert([
    { restaurant_id: restaurantId, order_id: null, rating: 5, comment: 'Amazing experience! The Paneer Tikka was exceptional.' },
    { restaurant_id: restaurantId, order_id: null, rating: 4, comment: 'Great service and authentic taste.' }
  ]);

  console.log('Seed completed successfully.');
}

seed().catch(console.error);
