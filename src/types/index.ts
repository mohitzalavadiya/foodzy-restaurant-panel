export type UserRole = 'customer' | 'owner' | 'admin';

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  role: UserRole;
  created_at?: string;
}

export interface Restaurant {
  id: string;
  owner_id: string;
  name: string;
  description: string | null;
  address: string;
  status: 'pending' | 'approved' | 'active' | 'suspended';
  cuisine?: string | null;
  rating?: number | null;
  created_at?: string;
}

export interface MenuItem {
  id: string;
  restaurant_id: string;
  name: string;
  price: number;
  category: string;
  image_url: string | null;
  is_available: boolean;
  created_at?: string;
}

export type OrderStatus = 'pending' | 'preparing' | 'dispatched' | 'ready' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  restaurant_id: string;
  customer_id: string;
  status: OrderStatus;
  total_amount: number;
  items: any[]; // Decoupled to allow flexible JSON structure
  created_at?: string;
}
