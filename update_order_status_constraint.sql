-- Update orders status constraint to include 'dispatched'
ALTER TABLE orders DROP CONSTRAINT IF EXISTS orders_status_check;
ALTER TABLE orders ADD CONSTRAINT orders_status_check CHECK (status IN ('pending', 'preparing', 'dispatched', 'delivered', 'cancelled'));
