/*
# Create watches and orders tables for the watch store

1. New Tables
- `watches` — the product catalog the store browses:
  - `id` (uuid, primary key)
  - `name` (text, not null) — model name shown on cards and detail screen
  - `brand_line` (text, not null) — collection line, e.g. "Chrono", "Dress", "Diver"
  - `description` (text, not null) — marketing copy for the detail screen
  - `price` (numeric, not null) — selling price
  - `compare_at_price` (numeric, nullable) — original price when discounted
  - `movement` (text, not null) — e.g. "Automatic"
  - `case_material` (text, not null)
  - `case_size_mm` (numeric, not null)
  - `water_resistance` (text, not null)
  - `strap` (text, not null)
  - `category` (text, not null) — one of: all, chronograph, dress, diver, minimalist, smart
  - `badge` (text, nullable) — short label like "New" or "Bestseller"
  - `rating` (numeric, not null) — average review rating
  - `review_count` (integer, not null)
  - `image_url` (text, not null) — product photo
  - `gallery_urls` (jsonb, not null) — additional photos for the detail screen
  - `featured` (boolean, not null) — shown in the home hero carousel
  - `is_active` (boolean, not null) — soft visibility flag
  - `sort_order` (integer, not null) — manual ordering
  - `created_at` (timestamp)
- `orders` — records of placed orders from the checkout flow:
  - `id` (uuid, primary key)
  - `customer_name` (text, not null)
  - `email` (text, not null)
  - `address` (text, not null)
  - `items` (jsonb, not null) — array of { watch_id, name, price, quantity }
  - `total` (numeric, not null)
  - `created_at` (timestamp)

2. Security
- Enable RLS on both tables.
- The app has no sign-in, so policies apply `TO anon, authenticated`.
- `watches` is a public catalog: SELECT is intentionally open (USING (true));
  no write policies or grants, so only service code can modify catalog rows.
- `orders` allows INSERT only (checkout submission); no one can read or modify
  placed orders through the public API.
- Grants: SELECT on `watches`, INSERT (customer_name, email, address, items, total)
  on `orders` to `anon` and `authenticated`.

3. Notes
- Catalog rows are seeded by a follow-up migration referencing rows by name,
  never by generated ids.
- No destructive operations; schema is fully idempotent.
*/

CREATE TABLE IF NOT EXISTS watches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  brand_line text NOT NULL,
  description text NOT NULL,
  price numeric(10,2) NOT NULL,
  compare_at_price numeric(10,2),
  movement text NOT NULL,
  case_material text NOT NULL,
  case_size_mm numeric(4,1) NOT NULL,
  water_resistance text NOT NULL,
  strap text NOT NULL,
  category text NOT NULL,
  badge text,
  rating numeric(2,1) NOT NULL DEFAULT 4.5,
  review_count integer NOT NULL DEFAULT 0,
  image_url text NOT NULL,
  gallery_urls jsonb NOT NULL DEFAULT '[]'::jsonb,
  featured boolean NOT NULL DEFAULT false,
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  email text NOT NULL,
  address text NOT NULL,
  items jsonb NOT NULL,
  total numeric(10,2) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_watches_category ON watches (category);
CREATE INDEX IF NOT EXISTS idx_watches_featured ON watches (featured) WHERE featured;

ALTER TABLE watches ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON watches TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can browse the catalog" ON watches;
CREATE POLICY "Anyone can browse the catalog"
ON watches FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can place an order" ON orders;
CREATE POLICY "Anyone can place an order"
ON orders FOR INSERT
TO anon, authenticated
WITH CHECK (true);

GRANT INSERT (customer_name, email, address, items, total) ON orders TO anon, authenticated;
