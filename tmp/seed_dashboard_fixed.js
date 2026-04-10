const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

// Simple env parser for .env.local
const envFile = fs.readFileSync('.env.local', 'utf8');
const env = Object.fromEntries(
  envFile.split('\n')
    .filter(line => line && !line.startsWith('#'))
    .map(line => line.split('='))
);

const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const supabaseKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

if (!supabaseUrl || !supabaseKey) {
  console.error('Supabase URL or Key missing');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  // 1. Get first restaurant
  const { data: restaurants } = await supabase.from('restaurants').select('id, owner_id').limit(1);
  if (!restaurants || restaurants.length === 0) {
    console.log('No restaurants found to seed. Please create one first.');
    return;
  }
  const restaurantId = restaurants[0].id;
  const ownerId = restaurants[0].owner_id;

  console.log(`Seeding data for restaurant: ${restaurantId}`);

  // 2. Ensure menu items exist
  const { data: menuItems } = await supabase.from('menu_items').select('id, name, price').eq('restaurant_id', restaurantId);
  let itemsToUse = menuItems;
  if (menuItems.length === 0) {
    const { data: insertedItems } = await supabase.from('menu_items').insert([
      { restaurant_id: restaurantId, name: 'Paneer Tikka', price: 280, category: 'Starters' },
      { restaurant_id: restaurantId, name: 'Butter Kulcha', price: 60, category: 'Breads' },
      { restaurant_id: restaurantId, name: 'Dal Makhani', price: 320, category: 'Main Course' },
      { restaurant_id: restaurantId, name: 'Veg Pulao', price: 220, category: 'Rice' }
    ]).select();
    itemsToUse = insertedItems;
  }

  // 3. Create 30 orders spread over last 7 days
  const orders = [];
  for (let i = 0; i < 30; i++) {
    const daysAgo = Math.floor(Math.random() * 8); // 0-7 days ago
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    
    // Randomize time
    date.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));

    const item1 = itemsToUse[Math.floor(Math.random() * itemsToUse.length)];
    const item2 = itemsToUse[Math.floor(Math.random() * itemsToUse.length)];
    
    const qty1 = Math.floor(Math.random() * 3) + 1;
    const qty2 = Math.floor(Math.random() * 2) + 1;

    orders.push({
      restaurant_id: restaurantId,
      items: [
        { name: item1.name, quantity: qty1, price: item1.price },
        { name: item2.name, quantity: qty2, price: item2.price }
      ],
      total_price: (item1.price * qty1) + (item2.price * qty2),
      status: i < 5 ? 'pending' : (i < 10 ? 'preparing' : 'delivered'),
      created_at: date.toISOString()
    });
  }

  const { error: orderError } = await supabase.from('orders').insert(orders);
  if (orderError) console.error('Order Error:', orderError);

  // 4. Create reviews
  const reviews = [
    { restaurant_id: restaurantId, rating: 5, comment: 'Phenomenal taste! The best Paneer Tikka in Surat.', created_at: new Date().toISOString() },
    { restaurant_id: restaurantId, rating: 4, comment: 'Quick delivery and warm food.', created_at: new Date(Date.now() - 86400000).toISOString() },
    { restaurant_id: restaurantId, rating: 5, comment: 'Highly recommended for authentic veggie food.', created_at: new Date(Date.now() - 172800000).toISOString() }
  ];
  await supabase.from('reviews').insert(reviews);

  console.log('Successfully seeded 30 orders and 3 reviews.');
}

seed().catch(console.error);
