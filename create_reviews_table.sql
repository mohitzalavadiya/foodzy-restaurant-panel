-- Create reviews table
create table reviews (
  id uuid default gen_random_uuid() primary key,
  order_id uuid references orders(id) on delete cascade not null,
  restaurant_id uuid references restaurants(id) on delete cascade not null,
  customer_id uuid references auth.users(id) on delete set null,
  rating integer check (rating >= 1 and rating <= 5) not null,
  comment text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS Policies
alter table reviews enable row level security;

create policy "Anyone can view reviews" on reviews for select using (true);
create policy "Owners can manage reviews for their restaurants" on reviews for all
  using (exists (select 1 from restaurants where id = reviews.restaurant_id and owner_id = auth.uid()));

-- Realtime
alter publication supabase_realtime add table reviews;
