/*
# Reprice catalog for the Indian market (INR)

1. Changes
- Updates every `watches` row's `price` and `compare_at_price` from the initial
  USD-figured values to realistic Indian luxury-watch pricing in rupees.
  Values were chosen so discounts keep the same "save X%" feel as before.
- Order totals are computed from these prices at checkout, so no order-side
  change is needed. The frontend already renders amounts with Indian digit
  grouping (e.g. ₹10,95,000).
- Row updates are keyed by name and safe to re-run.

2. Security
- No policy, grant, or schema changes.
*/

UPDATE watches SET price = 1095000, compare_at_price = 1240000 WHERE name = 'Crimson Sovereign';
UPDATE watches SET price = 745000,  compare_at_price = NULL          WHERE name = 'Midnight Meridian';
UPDATE watches SET price = 595000,  compare_at_price = 650000        WHERE name = 'Azure Regatta';
UPDATE watches SET price = 445000,  compare_at_price = NULL          WHERE name = 'Obsidian Monolith';
UPDATE watches SET price = 985000,  compare_at_price = NULL          WHERE name = 'Aurum Chrono';
UPDATE watches SET price = 845000,  compare_at_price = 960000        WHERE name = 'Stellar Grand Prix';
UPDATE watches SET price = 655000,  compare_at_price = NULL          WHERE name = 'Onyx Diver Pro';
UPDATE watches SET price = 525000,  compare_at_price = 625000        WHERE name = 'Velvet Rouge';
UPDATE watches SET price = 1185000, compare_at_price = NULL          WHERE name = 'Sable Skeleton';
UPDATE watches SET price = 295000,  compare_at_price = NULL          WHERE name = 'Solstice Mesh';
UPDATE watches SET price = 615000,  compare_at_price = 690000        WHERE name = 'Nocturne Automatic';
UPDATE watches SET price = 195000,  compare_at_price = 235000        WHERE name = 'Titan Pulse';
