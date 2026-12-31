/*
# Add customer accounts: saved addresses and per-user order history

1. New Tables
- `addresses` — saved shipping addresses for signed-in customers:
  - `id` (uuid, primary key)
  - `user_id` (uuid, not null, defaults to the authenticated user, references auth.users, cascade delete)
  - `full_name` (text, not null)
  - `phone` (text, nullable)
  - `street` (text, not null)
  - `city` (text, not null)
  - `postal_code` (text, not null)
  - `country` (text, not null)
  - `is_default` (boolean, default false) — used to prefill checkout
  - `created_at` (timestamp)

2. Modified Tables
- `orders`: added nullable `user_id` (uuid, defaults to auth.uid(), references auth.users,
  ON DELETE SET NULL). Guest orders keep a null user_id and stay invisible to other
  customers; signed-in orders are linked to their buyer.

3. Security
- Enable RLS on `addresses`.
- `addresses`: full owner-scoped CRUD for authenticated users only (auth.uid() = user_id).
  Grants: SELECT, INSERT, UPDATE, DELETE to `authenticated`.
- `orders`: replaced the open INSERT policy with one that allows guests (user_id null)
  and authenticated buyers (user_id = auth.uid(), filled by the column default). Added an
  owner-scoped SELECT policy so customers can view only their own order history.
- Grants on `orders`: SELECT to `authenticated`; INSERT to `anon, authenticated` including
  the new `user_id` column.
- No destructive operations; fully idempotent.
*/

ALTER TABLE orders ADD COLUMN IF NOT EXISTS user_id uuid DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE SET NULL;

CREATE TABLE IF NOT EXISTS addresses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  phone text,
  street text NOT NULL,
  city text NOT NULL,
  postal_code text NOT NULL,
  country text NOT NULL,
  is_default boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_addresses_user ON addresses (user_id);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders (user_id);

ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON addresses TO authenticated;

DROP POLICY IF EXISTS "Users can view own addresses" ON addresses;
CREATE POLICY "Users can view own addresses"
ON addresses FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can create own addresses" ON addresses;
CREATE POLICY "Users can create own addresses"
ON addresses FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own addresses" ON addresses;
CREATE POLICY "Users can update own addresses"
ON addresses FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own addresses" ON addresses;
CREATE POLICY "Users can delete own addresses"
ON addresses FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Anyone can place an order" ON orders;
CREATE POLICY "Anyone can place an order"
ON orders FOR INSERT
TO anon, authenticated
WITH CHECK (user_id IS NULL OR user_id = auth.uid());

DROP POLICY IF EXISTS "Users can view own orders" ON orders;
CREATE POLICY "Users can view own orders"
ON orders FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

GRANT SELECT ON orders TO authenticated;
GRANT INSERT (customer_name, email, address, items, total, user_id) ON orders TO anon, authenticated;
