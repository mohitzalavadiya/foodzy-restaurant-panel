CREATE TABLE IF NOT EXISTS categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Ensure unique constraint exists if table already existed
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'categories_name_unique') THEN
        ALTER TABLE categories ADD CONSTRAINT categories_name_unique UNIQUE (name);
    END IF;
END $$;

-- Ensure restaurants table has required columns for seeding
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='restaurants' AND column_name='cuisine') THEN
        ALTER TABLE restaurants ADD COLUMN cuisine TEXT;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='restaurants' AND column_name='rating') THEN
        ALTER TABLE restaurants ADD COLUMN rating NUMERIC DEFAULT 0;
    END IF;
END $$;

-- 2. Insert Base Categories
INSERT INTO categories (name) VALUES 
('Gujarati'), 
('Punjabi'), 
('South Indian'), 
('Chinese'), 
('Fast Food'), 
('Snacks'),
('Beverages')
ON CONFLICT ON CONSTRAINT categories_name_unique DO NOTHING;

-- 3. SQL for Restaurants (Placeholder owner_ids will be linked by Node.js script or manual mapping)
-- This section provides the structure. The Node.js script will handle the actual insertion 
-- to ensure Supabase Auth UUIDs are correctly linked.

-- 4. Sample SQL for Menu Items (Used by the Node.js script for generation logic)
-- Table: menu_items
-- Columns: id, restaurant_id, name, price, category, image_url, is_available, created_at
