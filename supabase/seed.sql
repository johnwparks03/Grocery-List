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
