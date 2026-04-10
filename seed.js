const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

dotenv.config();

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('Missing environment variables: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (Service Role Key is required for Auth user creation)');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

const SURAT_LOCATIONS = ['Adajan', 'Vesu', 'Piplod', 'Varachha', 'Katargam', 'Pal', 'Rander', 'City Light', 'Amroli', 'Mota Varachha', 'Udhana', 'Bhatar'];

const RESTAURANT_NAMES = [
  "Sasuji Gujarati Thali", "Kansar Gujarati Thali", "Sugar N Spice", "Gordhan Thal", "Bhagwati Chola Kulcha",
  "Jani Locho & Khaman", "Madhav Thal", "Avadh Utopia", "Lords Plaza", "The Grand Bhagwati",
  "Leonardo Italian Kitchen", "Mysore Masala", "Radhe Dhokla", "Real Paprika", "William John's Pizza",
  "La Pino'z Pizza", "Dil Se Desi", "The Yellow Chilli", "Barbeque Nation", "Mainland China",
  "Sizzling Salsa", "Coffee Culture", "Black Bunny", "The Jungle Book", "Table 101",
  "Kailash Parbat", "Gopal Locho", "Suruchi Thali", "Iscon Thal", "Vishalla",
  "Blue Coriander", "The Lime Tree", "Pepperazi", "Sardar Patel Restaurant", "Shree Hari",
  "Welcome Restaurant", "Taste of India", "Dastarkhwan", "Delhi Dastarkhwan", "Ganesh Omelette",
  "Rajwadu", "Agashiye", "Green Leaf", "Pure Veggie", "Nature's Basket",
  "The Food Court", "Street Food Surat", "Surti Locho Hub", "Khaman House", "Dhokla Express"
];

const MENU_CATEGORIES = ['Gujarati', 'Punjabi', 'South Indian', 'Chinese', 'Fast Food', 'Beverages'];

const MENU_ITEMS_TEMPLATES = {
  'Gujarati': [
    { name: 'Full Gujarati Thali', price: 250 },
    { name: 'Khaman Dhokla', price: 120 },
    { name: 'Surti Locho', price: 100 },
    { name: 'Handvo', price: 150 },
    { name: 'Undhiyu (Seasonal)', price: 200 }
  ],
  'Punjabi': [
    { name: 'Paneer Butter Masala', price: 220 },
    { name: 'Dal Makhani', price: 180 },
    { name: 'Butter Naan', price: 40 },
    { name: 'Chana Masala', price: 160 },
    { name: 'Veg Pulao', price: 150 }
  ],
  'South Indian': [
    { name: 'Masala Dosa', price: 120 },
    { name: 'Idli Sambhar', price: 80 },
    { name: 'Medu Vada', price: 90 },
    { name: 'Uttapam', price: 110 },
    { name: 'Rava Dosa', price: 130 }
  ],
  'Chinese': [
    { name: 'Veg Manchurian', price: 180 },
    { name: 'Hakka Noodles', price: 160 },
    { name: 'Fried Rice', price: 150 },
    { name: 'Spring Rolls', price: 140 },
    { name: 'Paneer Chilli', price: 200 }
  ],
  'Fast Food': [
    { name: 'Veg Burger', price: 120 },
    { name: 'Cheese Pizza', price: 250 },
    { name: 'French Fries', price: 80 },
    { name: 'Sandwich', price: 100 },
    { name: 'Pav Bhaji', price: 140 }
  ],
  'Beverages': [
    { name: 'Masala Chaas', price: 30 },
    { name: 'Fresh Lime Soda', price: 50 },
    { name: 'Cold Coffee', price: 90 },
    { name: 'Mango Lassi', price: 70 },
    { name: 'Rose Milk', price: 60 }
  ]
};

async function seed() {
  console.log("🚀 Starting Data Seeding for 50 Restaurants in Surat...");

  for (let i = 0; i < 50; i++) {
    const email = `owner${i + 1}@demo.com`;
    const password = 'password123';
    const fullName = `Owner ${i + 1}`;
    const restName = RESTAURANT_NAMES[i] || `Restaurant ${i + 1}`;
    const location = SURAT_LOCATIONS[i % SURAT_LOCATIONS.length];
    
    console.log(`\n[${i + 1}/50] Processing: ${restName} (${email})`);

    // 1. Create Auth User
    const { data: authUser, error: authError } = await supabase.auth.admin.createUser({
      email: email,
      password: password,
      email_confirm: true,
      user_metadata: { full_name: fullName }
    });

    if (authError) {
      if (authError.message.includes('already registered')) {
        console.log(`   User ${email} already exists, skipping auth creation.`);
        // Note: In a real script, you'd fetch the existing user ID here
      } else {
        console.error(`   Error creating auth user:`, authError.message);
        continue;
      }
    }

    const userId = authUser?.user?.id;
    if (!userId) {
       // Fetch existing user if they already exist
       const { data: searchUser } = await supabase.auth.admin.listUsers();
       const existingUser = searchUser?.users?.find(u => u.email === email);
       if (!existingUser) continue;
       userId = existingUser.id;
    }

    // 2. Insert into Profiles (upsert to be safe)
    const { error: profileError } = await supabase.from('profiles').upsert({
      id: userId,
      email: email,
      full_name: fullName,
      role: 'owner'
    });

    if (profileError) {
      console.error(`   Error inserting profile:`, profileError.message);
      continue;
    }

    // 3. Insert Restaurant
    const { data: restaurant, error: restError } = await supabase.from('restaurants').insert({
      name: restName,
      description: `Premium Vegetarian Cuisine in the heart of ${location}, Surat. Dedicated to authentic flavors and quality.`,
      address: `${Math.floor(Math.random() * 500) + 1}, Main Road, ${location}, Surat, Gujarat`,
      owner_id: userId,
      status: 'approved',
      cuisine: 'Gujarati, Punjabi, Indian Veg',
      rating: (Math.random() * (5 - 3.5) + 3.5).toFixed(1)
    }).select().single();

    if (restError) {
      console.error(`   Error inserting restaurant:`, restError.message);
      continue;
    }

    // 4. Insert Menu Items (10-20 per restaurant)
    const menuItemsCount = Math.floor(Math.random() * 11) + 10; // 10 to 20
    const menuItemsToInsert = [];

    for (let j = 0; j < menuItemsCount; j++) {
      const category = MENU_CATEGORIES[Math.floor(Math.random() * MENU_CATEGORIES.length)];
      const templates = MENU_ITEMS_TEMPLATES[category];
      const template = templates[Math.floor(Math.random() * templates.length)];

      menuItemsToInsert.push({
        restaurant_id: restaurant.id,
        name: template.name,
        price: template.price + (Math.floor(Math.random() * 5) * 10), // Adding some variation
        category: category,
        image_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80',
        is_available: true
      });
    }

    const { error: menuError } = await supabase.from('menu_items').insert(menuItemsToInsert);

    if (menuError) {
      console.error(`   Error inserting menu items:`, menuError.message);
    } else {
      console.log(`   Successfully seeded ${menuItemsToInsert.length} menu items.`);
    }
  }

  console.log("\n✅ Seeding Completed Successfully for 50 Restaurants.");
}

seed();
