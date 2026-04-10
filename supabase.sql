-- Profiles table to store user roles
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  role text check (role in ('owner', 'customer')) default 'customer',
  full_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Restaurants table
create table restaurants (
  id uuid default gen_random_uuid() primary key,
  owner_id uuid references auth.users on delete cascade not null,
  name text not null,
  description text,
  address text,
  image_url text,
  status text check (status in ('pending', 'active', 'inactive')) default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Menu items table
create table menu_items (
  id uuid default gen_random_uuid() primary key,
  restaurant_id uuid references restaurants on delete cascade not null,
  name text not null,
  description text,
  price decimal(10,2) not null,
  image_url text,
  category text,
  is_available boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Orders table
create table orders (
  id uuid default gen_random_uuid() primary key,
  restaurant_id uuid references restaurants on delete cascade not null,
  customer_id uuid references auth.users on delete set null,
  items jsonb not null, -- Array of { menu_item_id, quantity, price }
  total_price decimal(10,2) not null,
  status text check (status in ('pending', 'preparing', 'delivered', 'cancelled')) default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS Policies

-- Profiles: Users can read their own profile
alter table profiles enable row level security;
create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);

-- Restaurants: Owners can manage their own restaurants
alter table restaurants enable row level security;
create policy "Owners can view their restaurants" on restaurants for select 
  using (auth.uid() = owner_id);
create policy "Owners can insert their restaurants" on restaurants for insert 
  with check (auth.uid() = owner_id);
create policy "Owners can update their restaurants" on restaurants for update 
  using (auth.uid() = owner_id);

-- Menu Items: Owners can manage items of their own restaurants
alter table menu_items enable row level security;
create policy "Owners can view menu items" on menu_items for select 
  using (exists (select 1 from restaurants where id = menu_items.restaurant_id and owner_id = auth.uid()));
create policy "Owners can manage menu items" on menu_items for all 
  using (exists (select 1 from restaurants where id = menu_items.restaurant_id and owner_id = auth.uid()));

-- Orders: Owners can view and update orders of their own restaurants
alter table orders enable row level security;
create policy "Owners can view their restaurant orders" on orders for select 
  using (exists (select 1 from restaurants where id = orders.restaurant_id and owner_id = auth.uid()));
create policy "Owners can update their restaurant orders" on orders for update 
  using (exists (select 1 from restaurants where id = orders.restaurant_id and owner_id = auth.uid()));

-- Realtime: Enable realtime for orders
alter publication supabase_realtime add table orders;
