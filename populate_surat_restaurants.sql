
-- Final Reset & Populate 50 Categorized Surat Veg Restaurants
-- Fixed: status used 'approved' instead of 'active' to avoid constraint violation

DO $$
DECLARE
    v_owner_id UUID := '9e6c719e-c2f7-4a05-be1d-a1e143763a4a'; -- mzpatel1444@gmail.com
    v_rest_id UUID;
BEGIN
    -- 1. Correct Schema for Restaurants
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='restaurants' AND column_name='description') THEN
        ALTER TABLE restaurants ADD COLUMN description TEXT;
    END IF;

    -- 2. Create menu_items table if missing
    IF NOT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name='menu_items' AND table_schema='public') THEN
        CREATE TABLE public.menu_items (
            id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
            restaurant_id UUID REFERENCES restaurants(id) ON DELETE CASCADE NOT NULL,
            name TEXT NOT NULL,
            description TEXT,
            price DECIMAL(10,2) NOT NULL,
            image_url TEXT,
            category TEXT,
            is_available BOOLEAN DEFAULT TRUE,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
        );
        ALTER TABLE public.menu_items ENABLE ROW LEVEL SECURITY;
        CREATE POLICY "Owners can manage menu items" ON menu_items FOR ALL 
          USING (EXISTS (SELECT 1 FROM restaurants WHERE id = menu_items.restaurant_id AND owner_id = auth.uid()));
        CREATE POLICY "Public can view menu items" ON menu_items FOR SELECT USING (true);
    END IF;

    -- 3. Cleanup existing for this owner
    DELETE FROM restaurants WHERE owner_id = v_owner_id;

    -- 4. Insert 50 Categorized Restaurants

    -- [1] Sasuji Gujarati Thali (THALI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Sasuji Gujarati Thali', 'Premium thali cuisine in Adajan, Surat.', '332, Main Road, Adajan, Surat, Gujarat', v_owner_id, 'approved', 'Gujarati Thali, Traditional', 4.7)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Premium Gujarati Thali', 355, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Executive Thali', 240, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Buttermilk (Chaas)', 50, 'Beverage', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Gulab Jamun', 85, 'Sweet', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Extra Aamras (Seasonal)', 125, 'Sweet', true);

    -- [2] Kansar Gujarati Thali (THALI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Kansar Gujarati Thali', 'Premium thali cuisine in Vesu, Surat.', '159, Main Road, Vesu, Surat, Gujarat', v_owner_id, 'approved', 'Gujarati Thali, Traditional', 3.8)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Premium Gujarati Thali', 355, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Executive Thali', 240, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Buttermilk (Chaas)', 35, 'Beverage', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Gulab Jamun', 80, 'Sweet', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Extra Aamras (Seasonal)', 110, 'Sweet', true);

    -- [3] Gordhan Thal (THALI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Gordhan Thal', 'Premium thali cuisine in Piplod, Surat.', '182, Main Road, Piplod, Surat, Gujarat', v_owner_id, 'approved', 'Gujarati Thali, Traditional', 4.4)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Premium Gujarati Thali', 340, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Executive Thali', 240, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Buttermilk (Chaas)', 40, 'Beverage', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Gulab Jamun', 70, 'Sweet', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Extra Aamras (Seasonal)', 125, 'Sweet', true);

    -- [4] Bhagwati Chola Kulcha (SNACKS)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Bhagwati Chola Kulcha', 'Premium snacks cuisine in Varachha, Surat.', '353, Main Road, Varachha, Surat, Gujarat', v_owner_id, 'approved', 'Street Food, Bites', 4.4)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Special Surti Locho', 95, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Khamni', 70, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Nylon Khaman', 75, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Idada (White Dhokla)', 80, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Cold Coco', 65, 'Beverage', true);

    -- [5] Jani Locho & Khaman (SNACKS)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Jani Locho & Khaman', 'Premium snacks cuisine in Katargam, Surat.', '433, Main Road, Katargam, Surat, Gujarat', v_owner_id, 'approved', 'Street Food, Bites', 4.0)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Special Surti Locho', 100, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Khamni', 90, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Nylon Khaman', 80, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Idada (White Dhokla)', 85, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Cold Coco', 60, 'Beverage', true);

    -- [6] Madhav Thal (THALI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Madhav Thal', 'Premium thali cuisine in Pal, Surat.', '368, Main Road, Pal, Surat, Gujarat', v_owner_id, 'approved', 'Gujarati Thali, Traditional', 4.1)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Premium Gujarati Thali', 345, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Executive Thali', 255, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Buttermilk (Chaas)', 40, 'Beverage', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Gulab Jamun', 85, 'Sweet', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Extra Aamras (Seasonal)', 110, 'Sweet', true);

    -- [7] Avadh Utopia (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Avadh Utopia', 'Premium multi cuisine in Rander, Surat.', '220, Main Road, Rander, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.8)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 265, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 180, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 75, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 170, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 160, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 150, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 345, 'Continental', true);

    -- [8] Lords Plaza (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Lords Plaza', 'Premium multi cuisine in City Light, Surat.', '157, Main Road, City Light, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.8)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 270, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 175, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 65, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 180, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 155, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 150, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 360, 'Continental', true);

    -- [9] The Grand Bhagwati (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('The Grand Bhagwati', 'Premium multi cuisine in Amroli, Surat.', '117, Main Road, Amroli, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.4)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 270, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 190, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 60, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 180, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 170, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 140, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 350, 'Continental', true);

    -- [10] Leonardo Italian Kitchen (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Leonardo Italian Kitchen', 'Premium multi cuisine in Mota Varachha, Surat.', '315, Main Road, Mota Varachha, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 3.9)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 255, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 170, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 60, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 190, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 165, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 150, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 340, 'Continental', true);

    -- [11] Mysore Masala (SOUTH_INDIAN)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Mysore Masala', 'Premium south indian cuisine in Udhana, Surat.', '293, Main Road, Udhana, Surat, Gujarat', v_owner_id, 'approved', 'South Indian, Authentic', 4.0)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mysore Masala Dosa', 160, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Rava Onion Dosa', 145, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paper Plain Dosa', 90, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Idli Sambhar', 90, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Filter Coffee', 55, 'Beverage', true);

    -- [12] Radhe Dhokla (SNACKS)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Radhe Dhokla', 'Premium snacks cuisine in Bhatar, Surat.', '438, Main Road, Bhatar, Surat, Gujarat', v_owner_id, 'approved', 'Street Food, Bites', 4.9)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Special Surti Locho', 95, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Khamni', 90, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Nylon Khaman', 80, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Idada (White Dhokla)', 95, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Cold Coco', 55, 'Beverage', true);

    -- [13] Real Paprika (FAST_FOOD)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Real Paprika', 'Premium fast food cuisine in Adajan, Surat.', '197, Main Road, Adajan, Surat, Gujarat', v_owner_id, 'approved', 'Italian, Pizza, Burgers', 4.0)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Margherita Pizza', 245, 'Pizza', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Peri Peri Fries', 120, 'Sides', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Cheese Burger', 140, 'Burger', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Red Sauce Pasta', 200, 'Pasta', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mocktail of the day', 145, 'Beverage', true);

    -- [14] William John''s Pizza (FAST_FOOD)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('William John''s Pizza', 'Premium fast food cuisine in Vesu, Surat.', '330, Main Road, Vesu, Surat, Gujarat', v_owner_id, 'approved', 'Italian, Pizza, Burgers', 4.5)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Margherita Pizza', 230, 'Pizza', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Peri Peri Fries', 125, 'Sides', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Cheese Burger', 130, 'Burger', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Red Sauce Pasta', 205, 'Pasta', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mocktail of the day', 140, 'Beverage', true);

    -- [15] La Pino''z Pizza (FAST_FOOD)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('La Pino''z Pizza', 'Premium fast food cuisine in Piplod, Surat.', '204, Main Road, Piplod, Surat, Gujarat', v_owner_id, 'approved', 'Italian, Pizza, Burgers', 4.2)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Margherita Pizza', 250, 'Pizza', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Peri Peri Fries', 130, 'Sides', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Cheese Burger', 140, 'Burger', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Red Sauce Pasta', 210, 'Pasta', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mocktail of the day', 160, 'Beverage', true);

    -- [16] Dil Se Desi (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Dil Se Desi', 'Premium multi cuisine in Varachha, Surat.', '193, Main Road, Varachha, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.0)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 260, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 190, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 70, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 175, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 155, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 140, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 355, 'Continental', true);

    -- [17] The Yellow Chilli (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('The Yellow Chilli', 'Premium multi cuisine in Katargam, Surat.', '149, Main Road, Katargam, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 3.9)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 270, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 190, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 80, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 185, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 165, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 145, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 355, 'Continental', true);

    -- [18] Barbeque Nation (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Barbeque Nation', 'Premium multi cuisine in Pal, Surat.', '434, Main Road, Pal, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.8)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 270, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 170, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 80, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 170, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 150, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 140, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 355, 'Continental', true);

    -- [19] Mainland China (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Mainland China', 'Premium multi cuisine in Rander, Surat.', '433, Main Road, Rander, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.5)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 250, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 185, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 70, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 170, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 150, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 135, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 340, 'Continental', true);

    -- [20] Sizzling Salsa (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Sizzling Salsa', 'Premium multi cuisine in City Light, Surat.', '194, Main Road, City Light, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.4)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 260, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 170, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 70, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 170, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 150, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 130, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 355, 'Continental', true);

    -- [21] Coffee Culture (FAST_FOOD)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Coffee Culture', 'Premium fast food cuisine in Amroli, Surat.', '234, Main Road, Amroli, Surat, Gujarat', v_owner_id, 'approved', 'Italian, Pizza, Burgers', 4.8)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Margherita Pizza', 240, 'Pizza', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Peri Peri Fries', 110, 'Sides', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Cheese Burger', 145, 'Burger', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Red Sauce Pasta', 205, 'Pasta', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mocktail of the day', 150, 'Beverage', true);

    -- [22] Black Bunny (FAST_FOOD)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Black Bunny', 'Premium fast food cuisine in Mota Varachha, Surat.', '473, Main Road, Mota Varachha, Surat, Gujarat', v_owner_id, 'approved', 'Italian, Pizza, Burgers', 4.8)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Margherita Pizza', 235, 'Pizza', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Peri Peri Fries', 110, 'Sides', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Cheese Burger', 135, 'Burger', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Red Sauce Pasta', 210, 'Pasta', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mocktail of the day', 140, 'Beverage', true);

    -- [23] The Jungle Book (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('The Jungle Book', 'Premium multi cuisine in Udhana, Surat.', '426, Main Road, Udhana, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 3.9)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 255, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 190, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 65, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 175, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 150, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 135, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 360, 'Continental', true);

    -- [24] Table 101 (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Table 101', 'Premium multi cuisine in Bhatar, Surat.', '51, Main Road, Bhatar, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.9)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 260, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 190, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 70, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 175, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 170, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 140, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 360, 'Continental', true);

    -- [25] Kailash Parbat (SOUTH_INDIAN)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Kailash Parbat', 'Premium south indian cuisine in Adajan, Surat.', '381, Main Road, Adajan, Surat, Gujarat', v_owner_id, 'approved', 'South Indian, Authentic', 4.0)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mysore Masala Dosa', 155, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Rava Onion Dosa', 145, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paper Plain Dosa', 110, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Idli Sambhar', 80, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Filter Coffee', 40, 'Beverage', true);

    -- [26] Gopal Locho (SNACKS)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Gopal Locho', 'Premium snacks cuisine in Vesu, Surat.', '72, Main Road, Vesu, Surat, Gujarat', v_owner_id, 'approved', 'Street Food, Bites', 3.8)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Special Surti Locho', 105, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Khamni', 75, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Nylon Khaman', 65, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Idada (White Dhokla)', 80, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Cold Coco', 70, 'Beverage', true);

    -- [27] Suruchi Thali (THALI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Suruchi Thali', 'Premium thali cuisine in Piplod, Surat.', '1, Main Road, Piplod, Surat, Gujarat', v_owner_id, 'approved', 'Gujarati Thali, Traditional', 4.8)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Premium Gujarati Thali', 350, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Executive Thali', 240, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Buttermilk (Chaas)', 30, 'Beverage', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Gulab Jamun', 90, 'Sweet', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Extra Aamras (Seasonal)', 110, 'Sweet', true);

    -- [28] Iscon Thal (THALI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Iscon Thal', 'Premium thali cuisine in Varachha, Surat.', '225, Main Road, Varachha, Surat, Gujarat', v_owner_id, 'approved', 'Gujarati Thali, Traditional', 4.6)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Premium Gujarati Thali', 345, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Executive Thali', 245, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Buttermilk (Chaas)', 35, 'Beverage', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Gulab Jamun', 85, 'Sweet', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Extra Aamras (Seasonal)', 125, 'Sweet', true);

    -- [29] Vishalla (THALI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Vishalla', 'Premium thali cuisine in Katargam, Surat.', '227, Main Road, Katargam, Surat, Gujarat', v_owner_id, 'approved', 'Gujarati Thali, Traditional', 4.7)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Premium Gujarati Thali', 345, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Executive Thali', 240, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Buttermilk (Chaas)', 30, 'Beverage', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Gulab Jamun', 75, 'Sweet', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Extra Aamras (Seasonal)', 110, 'Sweet', true);

    -- [30] Blue Coriander (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Blue Coriander', 'Premium multi cuisine in Pal, Surat.', '23, Main Road, Pal, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.9)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 265, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 190, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 70, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 190, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 150, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 140, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 350, 'Continental', true);

    -- [31] The Lime Tree (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('The Lime Tree', 'Premium multi cuisine in Rander, Surat.', '467, Main Road, Rander, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.5)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 270, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 180, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 60, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 190, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 170, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 135, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 355, 'Continental', true);

    -- [32] Pepperazi (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Pepperazi', 'Premium multi cuisine in City Light, Surat.', '403, Main Road, City Light, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.1)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 255, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 185, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 70, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 185, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 165, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 145, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 355, 'Continental', true);

    -- [33] Sardar Patel Restaurant (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Sardar Patel Restaurant', 'Premium multi cuisine in Amroli, Surat.', '235, Main Road, Amroli, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.7)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 255, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 185, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 75, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 180, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 160, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 135, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 355, 'Continental', true);

    -- [34] Shree Hari (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Shree Hari', 'Premium multi cuisine in Mota Varachha, Surat.', '301, Main Road, Mota Varachha, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.0)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 270, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 175, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 70, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 175, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 160, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 140, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 345, 'Continental', true);

    -- [35] Welcome Restaurant (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Welcome Restaurant', 'Premium multi cuisine in Udhana, Surat.', '197, Main Road, Udhana, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.7)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 265, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 175, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 60, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 170, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 170, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 130, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 340, 'Continental', true);

    -- [36] Taste of India (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Taste of India', 'Premium multi cuisine in Bhatar, Surat.', '357, Main Road, Bhatar, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.3)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 250, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 180, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 75, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 180, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 150, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 130, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 350, 'Continental', true);

    -- [37] Dastarkhwan (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Dastarkhwan', 'Premium multi cuisine in Adajan, Surat.', '54, Main Road, Adajan, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 3.8)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 265, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 170, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 60, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 180, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 170, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 150, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 350, 'Continental', true);

    -- [38] Delhi Dastarkhwan (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Delhi Dastarkhwan', 'Premium multi cuisine in Vesu, Surat.', '255, Main Road, Vesu, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 3.9)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 255, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 175, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 80, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 190, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 150, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 140, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 355, 'Continental', true);

    -- [39] Ganesh Omelette (SNACKS)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Ganesh Omelette', 'Premium snacks cuisine in Piplod, Surat.', '296, Main Road, Piplod, Surat, Gujarat', v_owner_id, 'approved', 'Street Food, Bites', 4.6)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Special Surti Locho', 110, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Khamni', 85, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Nylon Khaman', 75, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Idada (White Dhokla)', 85, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Cold Coco', 65, 'Beverage', true);

    -- [40] Rajwadu (THALI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Rajwadu', 'Premium thali cuisine in Varachha, Surat.', '285, Main Road, Varachha, Surat, Gujarat', v_owner_id, 'approved', 'Gujarati Thali, Traditional', 4.9)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Premium Gujarati Thali', 340, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Executive Thali', 250, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Buttermilk (Chaas)', 30, 'Beverage', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Gulab Jamun', 85, 'Sweet', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Extra Aamras (Seasonal)', 110, 'Sweet', true);

    -- [41] Agashiye (THALI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Agashiye', 'Premium thali cuisine in Katargam, Surat.', '498, Main Road, Katargam, Surat, Gujarat', v_owner_id, 'approved', 'Gujarati Thali, Traditional', 4.8)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Premium Gujarati Thali', 360, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Executive Thali', 260, 'Main', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Buttermilk (Chaas)', 45, 'Beverage', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Gulab Jamun', 70, 'Sweet', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Extra Aamras (Seasonal)', 115, 'Sweet', true);

    -- [42] Green Leaf (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Green Leaf', 'Premium multi cuisine in Pal, Surat.', '477, Main Road, Pal, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.9)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 255, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 170, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 70, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 180, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 160, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 150, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 345, 'Continental', true);

    -- [43] Pure Veggie (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Pure Veggie', 'Premium multi cuisine in Rander, Surat.', '452, Main Road, Rander, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.0)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 265, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 180, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 60, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 190, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 170, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 135, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 340, 'Continental', true);

    -- [44] Nature''s Basket (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Nature''s Basket', 'Premium multi cuisine in City Light, Surat.', '344, Main Road, City Light, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.9)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 265, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 180, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 70, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 190, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 170, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 130, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 340, 'Continental', true);

    -- [45] The Food Court (MULTI)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('The Food Court', 'Premium multi cuisine in Amroli, Surat.', '142, Main Road, Amroli, Surat, Gujarat', v_owner_id, 'approved', 'North Indian, Chinese, Continental', 4.8)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Paneer Tikka Masala', 250, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Dal Tadka', 175, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Butter Garlic Naan', 65, 'Punjabi', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Manchurian Dry', 190, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Hakka Noodles', 150, 'Chinese', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mexican Taco', 140, 'Mexican', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Sizzler Special', 345, 'Continental', true);

    -- [46] Street Food Surat (SNACKS)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Street Food Surat', 'Premium snacks cuisine in Mota Varachha, Surat.', '436, Main Road, Mota Varachha, Surat, Gujarat', v_owner_id, 'approved', 'Street Food, Bites', 4.5)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Special Surti Locho', 90, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Khamni', 75, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Nylon Khaman', 80, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Idada (White Dhokla)', 100, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Cold Coco', 60, 'Beverage', true);

    -- [47] Surti Locho Hub (SNACKS)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Surti Locho Hub', 'Premium snacks cuisine in Udhana, Surat.', '88, Main Road, Udhana, Surat, Gujarat', v_owner_id, 'approved', 'Street Food, Bites', 4.5)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Special Surti Locho', 95, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Khamni', 85, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Nylon Khaman', 65, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Idada (White Dhokla)', 100, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Cold Coco', 70, 'Beverage', true);

    -- [48] Khaman House (SNACKS)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Khaman House', 'Premium snacks cuisine in Bhatar, Surat.', '25, Main Road, Bhatar, Surat, Gujarat', v_owner_id, 'approved', 'Street Food, Bites', 4.1)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Special Surti Locho', 100, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Khamni', 85, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Nylon Khaman', 65, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Idada (White Dhokla)', 100, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Cold Coco', 55, 'Beverage', true);

    -- [49] Dhokla Express (SNACKS)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Dhokla Express', 'Premium snacks cuisine in Adajan, Surat.', '161, Main Road, Adajan, Surat, Gujarat', v_owner_id, 'approved', 'Street Food, Bites', 4.5)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Special Surti Locho', 110, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Khamni', 90, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Nylon Khaman', 75, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Idada (White Dhokla)', 85, 'Snacks', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Cold Coco', 65, 'Beverage', true);

    -- [50] Sugar N Spice (FAST_FOOD)
    INSERT INTO restaurants (name, description, address, owner_id, status, cuisine, rating)
    VALUES ('Sugar N Spice', 'Premium fast food cuisine in Vesu, Surat.', '124, Main Road, Vesu, Surat, Gujarat', v_owner_id, 'approved', 'Italian, Pizza, Burgers', 4.6)
    RETURNING id INTO v_rest_id;
      INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Margherita Pizza', 250, 'Pizza', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Peri Peri Fries', 120, 'Sides', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Veg Cheese Burger', 140, 'Burger', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Red Sauce Pasta', 190, 'Pasta', true);
    INSERT INTO menu_items (restaurant_id, name, price, category, is_available) VALUES (v_rest_id, 'Mocktail of the day', 145, 'Beverage', true);

END $$;

