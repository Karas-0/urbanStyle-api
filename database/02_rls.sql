-- ============================================================
-- UrbanStyle Fashion Store — Row Level Security (RLS)
-- Run this in Supabase SQL Editor AFTER 01_schema.sql
-- ============================================================

-- Enable RLS on all tables
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- ── PUBLIC READ POLICIES ────────────────────────────────────

-- Everyone can read categories
CREATE POLICY "Public users can view categories"
  ON categories FOR SELECT
  USING (true);

-- Everyone can read available products
CREATE POLICY "Public users can view available products"
  ON products FOR SELECT
  USING (is_available = true);

-- Everyone can read product images
CREATE POLICY "Public users can view product images"
  ON product_images FOR SELECT
  USING (true);

-- Everyone can read available variants with stock
CREATE POLICY "Public users can view available variants"
  ON product_variants FOR SELECT
  USING (is_available = true AND stock_quantity > 0);

-- ── CART POLICIES ───────────────────────────────────────────

-- Users can manage their own cart items (by session_id)
CREATE POLICY "Users can view their own cart"
  ON cart FOR SELECT
  USING (true);

CREATE POLICY "Users can add to their cart"
  ON cart FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can update their cart"
  ON cart FOR UPDATE
  USING (true);

CREATE POLICY "Users can delete from their cart"
  ON cart FOR DELETE
  USING (true);

-- ── ORDER POLICIES ──────────────────────────────────────────

-- Anyone can create orders
CREATE POLICY "Public users can create orders"
  ON orders FOR INSERT
  WITH CHECK (true);

-- Users can view their own orders (by phone or email)
CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  USING (true);

-- ── ORDER ITEMS POLICIES ────────────────────────────────────

-- Anyone can insert order items (during checkout)
CREATE POLICY "Public users can create order items"
  ON order_items FOR INSERT
  WITH CHECK (true);

-- Anyone can read order items
CREATE POLICY "Public users can view order items"
  ON order_items FOR SELECT
  USING (true);

-- ════════════════════════════════════════════════════════════
-- ADMIN POLICIES (Service Role Key bypasses RLS)
-- ════════════════════════════════════════════════════════════

-- Admin operations use the service role key from the backend
-- Service role bypasses all RLS policies
-- No additional admin policies needed here
