/*
# Reprice catalog into the ₹1-3 lakh band

1. Changes
- Updates every `watches` row's `price` (and `compare_at_price` where set) so
  the full collection sits between roughly ₹1,00,000 and ₹3,00,000, per the
  store owner's pricing direction. Discount percentages stay similar to before.
- Order totals are computed from these prices at checkout, so no order-side
  change is needed. Updates are keyed by name and safe to re-run.

2. Security
- No policy, grant, or schema changes.
*/

UPDATE watches SET price = 295000, compare_at_price = 335000 WHERE name = 'Crimson Sovereign';
UPDATE watches SET price = 215000, compare_at_price = NULL        WHERE name = 'Midnight Meridian';
UPDATE watches SET price = 175000, compare_at_price = 195000      WHERE name = 'Azure Regatta';
UPDATE watches SET price = 145000, compare_at_price = NULL        WHERE name = 'Obsidian Monolith';
UPDATE watches SET price = 275000, compare_at_price = NULL        WHERE name = 'Aurum Chrono';
UPDATE watches SET price = 245000, compare_at_price = 279000      WHERE name = 'Stellar Grand Prix';
UPDATE watches SET price = 195000, compare_at_price = NULL        WHERE name = 'Onyx Diver Pro';
UPDATE watches SET price = 160000, compare_at_price = 189000      WHERE name = 'Velvet Rouge';
UPDATE watches SET price = 299000, compare_at_price = NULL        WHERE name = 'Sable Skeleton';
UPDATE watches SET price = 105000, compare_at_price = NULL        WHERE name = 'Solstice Mesh';
UPDATE watches SET price = 185000, compare_at_price = 209000      WHERE name = 'Nocturne Automatic';
UPDATE watches SET price = 99000,  compare_at_price = 119000      WHERE name = 'Titan Pulse';
