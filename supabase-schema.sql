-- =============================================
-- WeGfit3D E-Commerce Database Schema
-- =============================================
-- Run this SQL in your Supabase SQL Editor
-- Go to: https://xvnkxtfmonnubuogprhj.supabase.co/project/_/sql

-- =============================================
-- 1. PRODUCTS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
  image_url TEXT,
  image_emoji TEXT, -- For emoji representation
  images TEXT[], -- Array of image URLs
  category VARCHAR(100),
  rating DECIMAL(3, 2) DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
  stock_quantity INTEGER DEFAULT 0 CHECK (stock_quantity >= 0),
  is_active BOOLEAN DEFAULT true,
  is_customizable BOOLEAN DEFAULT false,
  customization_options JSONB, -- Store customization fields as JSON
  tags TEXT[], -- Array of tags for better search
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- 2. CUSTOMERS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255),
  phone VARCHAR(20),
  address JSONB, -- Store address as JSON {line1, line2, city, state, zip, country}
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- 3. ORDERS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
  customer_email VARCHAR(255) NOT NULL,
  customer_name VARCHAR(255),
  customer_phone VARCHAR(20),
  shipping_address JSONB NOT NULL,
  billing_address JSONB,
  
  subtotal DECIMAL(10, 2) NOT NULL,
  shipping_cost DECIMAL(10, 2) DEFAULT 10.00,
  tax DECIMAL(10, 2) DEFAULT 0,
  total DECIMAL(10, 2) NOT NULL,
  
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded')),
  payment_status VARCHAR(50) DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  payment_method VARCHAR(50),
  
  notes TEXT,
  tracking_number VARCHAR(255),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- 4. ORDER ITEMS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  
  product_name VARCHAR(255) NOT NULL,
  product_image TEXT,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price DECIMAL(10, 2) NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  
  customization_data JSONB, -- Store customer's customization choices
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- 5. PRODUCT CATEGORIES TABLE (Optional)
-- =============================================
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  image_url TEXT,
  parent_category_id UUID REFERENCES categories(id) ON DELETE CASCADE,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- INDEXES FOR PERFORMANCE
-- =============================================
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_products_created ON products(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_email ON orders(customer_email);

CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_product ON order_items(product_id);

CREATE INDEX IF NOT EXISTS idx_customers_email ON customers(email);

-- =============================================
-- TRIGGERS FOR UPDATED_AT
-- =============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_customers_updated_at BEFORE UPDATE ON customers
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =============================================
-- INSERT SAMPLE PRODUCTS (from your existing data)
-- =============================================
INSERT INTO products (name, description, price, image_emoji, category, rating, stock_quantity, is_customizable, customization_options) VALUES
('Custom Photo Lamp', 'Personalized 3D-printed lamp with your favorite photo', 89.00, '💡', 'Lamps & Lights', 4.9, 50, true, 
  '{"fields": [{"name": "photo", "type": "image", "label": "Upload Photo", "required": true}, {"name": "size", "type": "select", "label": "Size", "options": ["Small", "Medium", "Large"], "required": true}]}'::jsonb),

('Personalized Keychain', 'Custom engraved keychain with your name or message', 29.00, '🔑', 'Keychains & Tags', 4.8, 100, true,
  '{"fields": [{"name": "text", "type": "text", "label": "Engraving Text", "maxLength": 20, "required": true}, {"name": "font", "type": "select", "label": "Font Style", "options": ["Classic", "Modern", "Cursive"], "required": true}]}'::jsonb),

('Smart NFC Gift Tag', 'Interactive NFC tag that links to your custom message', 49.00, '📱', 'NFC Smart Gifting', 4.7, 75, true,
  '{"fields": [{"name": "message", "type": "textarea", "label": "Your Message", "maxLength": 500, "required": true}, {"name": "url", "type": "url", "label": "Link URL (optional)", "required": false}]}'::jsonb),

('3D Printed Photo Frame', 'Elegant frame with your custom 3D-printed design', 59.00, '🖼️', 'Frames & Posters', 4.9, 60, true,
  '{"fields": [{"name": "design", "type": "select", "label": "Frame Design", "options": ["Classic", "Modern", "Vintage", "Minimalist"], "required": true}, {"name": "color", "type": "color", "label": "Color", "required": true}]}'::jsonb),

('Custom Badge Set', 'Set of personalized badges with your designs', 39.00, '🏆', 'Badges & Souvenirs', 4.6, 80, true,
  '{"fields": [{"name": "quantity", "type": "number", "label": "Number of Badges", "min": 1, "max": 10, "required": true}, {"name": "text", "type": "text", "label": "Badge Text", "required": true}]}'::jsonb),

('Premium Gift Box', 'Luxury 3D-printed gift box with custom compartments', 99.00, '🎁', '3D Printed Gifts', 4.8, 40, true,
  '{"fields": [{"name": "compartments", "type": "number", "label": "Number of Compartments", "min": 1, "max": 6, "required": true}, {"name": "material", "type": "select", "label": "Material", "options": ["PLA", "PETG", "ABS"], "required": true}]}'::jsonb)
ON CONFLICT DO NOTHING;

-- =============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =============================================
-- Enable RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

-- Products: Public read access, authenticated write
CREATE POLICY "Public can view active products" ON products
  FOR SELECT USING (is_active = true);

CREATE POLICY "Authenticated users can manage products" ON products
  FOR ALL USING (auth.role() = 'authenticated');

-- Customers: Users can only see their own data
CREATE POLICY "Users can view own customer data" ON customers
  FOR SELECT USING (auth.jwt() ->> 'email' = email);

CREATE POLICY "Users can insert own customer data" ON customers
  FOR INSERT WITH CHECK (auth.jwt() ->> 'email' = email);

CREATE POLICY "Users can update own customer data" ON customers
  FOR UPDATE USING (auth.jwt() ->> 'email' = email);

-- Orders: Users can see their own orders, admins see all
CREATE POLICY "Users can view own orders" ON orders
  FOR SELECT USING (customer_email = auth.jwt() ->> 'email');

CREATE POLICY "Users can create orders" ON orders
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Authenticated users can update orders" ON orders
  FOR UPDATE USING (auth.role() = 'authenticated');

-- Order Items: Accessible through orders
CREATE POLICY "Users can view own order items" ON order_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_items.order_id 
      AND orders.customer_email = auth.jwt() ->> 'email'
    )
  );

CREATE POLICY "Users can insert order items" ON order_items
  FOR INSERT WITH CHECK (true);

-- Categories: Public read
CREATE POLICY "Public can view active categories" ON categories
  FOR SELECT USING (is_active = true);

CREATE POLICY "Authenticated users can manage categories" ON categories
  FOR ALL USING (auth.role() = 'authenticated');

-- =============================================
-- HELPFUL VIEWS
-- =============================================
-- View for order summary with items
CREATE OR REPLACE VIEW order_summary AS
SELECT 
  o.id,
  o.customer_name,
  o.customer_email,
  o.total,
  o.status,
  o.payment_status,
  o.created_at,
  COUNT(oi.id) as item_count,
  SUM(oi.quantity) as total_items
FROM orders o
LEFT JOIN order_items oi ON o.id = oi.order_id
GROUP BY o.id, o.customer_name, o.customer_email, o.total, o.status, o.payment_status, o.created_at;

-- =============================================
-- COMPLETED!
-- =============================================
-- After running this, go to your Supabase dashboard:
-- 1. Navigate to SQL Editor
-- 2. Paste and run this entire script
-- 3. Check the "Table Editor" to verify tables were created
-- 4. Check "Authentication" -> "Policies" to see RLS policies
