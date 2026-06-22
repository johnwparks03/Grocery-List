-- Run this in the Supabase SQL Editor to set up the database

-- Stores table
CREATE TABLE stores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Categories table
CREATE TABLE categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Grocery items table
CREATE TABLE grocery_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  store_id uuid REFERENCES stores(id) ON DELETE SET NULL,
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  is_purchased boolean DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_grocery_items_purchased ON grocery_items(is_purchased);
CREATE INDEX idx_grocery_items_store ON grocery_items(store_id);

-- Disable RLS so the anon key can access everything (no auth)
ALTER TABLE stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE grocery_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all access to stores" ON stores FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all access to categories" ON categories FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all access to grocery_items" ON grocery_items FOR ALL USING (true) WITH CHECK (true);

-- Seed default stores
INSERT INTO stores (name, sort_order) VALUES
  ('Walmart', 0),
  ('Sam''s Club', 1),
  ('Kroger', 2),
  ('Trader Joe''s', 3);

-- Seed default categories
INSERT INTO categories (name, sort_order) VALUES
  ('Produce', 0),
  ('Meats', 1),
  ('Dairy', 2),
  ('Bread/Bakery', 3),
  ('Frozen', 4),
  ('Snacks', 5),
  ('Beverages', 6),
  ('Canned Goods', 7),
  ('Condiments', 8),
  ('Household', 9),
  ('Other', 10);
