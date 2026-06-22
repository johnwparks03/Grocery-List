ALTER TABLE stores ADD COLUMN IF NOT EXISTS color text;
ALTER TABLE categories ADD COLUMN IF NOT EXISTS color text;

-- Seed default colors for existing categories
UPDATE categories SET color = '#6b8e3e' WHERE name = 'Produce' AND color IS NULL;
UPDATE categories SET color = '#a86b8e' WHERE name = 'Meats' AND color IS NULL;
UPDATE categories SET color = '#cf8b4a' WHERE name = 'Dairy' AND color IS NULL;
UPDATE categories SET color = '#b9743f' WHERE name = 'Bread/Bakery' AND color IS NULL;
UPDATE categories SET color = '#5b9aa0' WHERE name = 'Frozen' AND color IS NULL;
UPDATE categories SET color = '#5b9aa0' WHERE name = 'Snacks' AND color IS NULL;
UPDATE categories SET color = '#cf8b4a' WHERE name = 'Beverages' AND color IS NULL;
UPDATE categories SET color = '#a86b8e' WHERE name = 'Canned Goods' AND color IS NULL;
UPDATE categories SET color = '#c8a23c' WHERE name = 'Condiments' AND color IS NULL;
UPDATE categories SET color = '#a86b8e' WHERE name = 'Household' AND color IS NULL;
UPDATE categories SET color = '#c8a23c' WHERE name = 'Other' AND color IS NULL;
