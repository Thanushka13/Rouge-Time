/*
# Seed the watches catalog with 12 products

1. Changes
- Adds a unique constraint on `watches.name` so catalog rows can be keyed by
  name (required for idempotent seeding and rebuild replay).
- Inserts 12 catalog rows with licensed Pexels photography (free for
  commercial use) as placeholder imagery.
- The unique constraint makes ON CONFLICT (name) DO NOTHING idempotent: this
  migration can be safely re-run or replayed on a fresh database.

2. Security
- No policy or grant changes; relies on the public SELECT policy from the
  previous migration.
*/

ALTER TABLE watches ADD CONSTRAINT watches_name_unique UNIQUE (name);

INSERT INTO watches (name, brand_line, description, price, compare_at_price, movement, case_material, case_size_mm, water_resistance, strap, category, badge, rating, review_count, image_url, gallery_urls, featured, is_active, sort_order)
VALUES
(
  'Crimson Sovereign', 'Sovereign Collection',
  'Our flagship chronograph. A scarlet sunray dial framed by a polished steel case, powered by a mechanical automatic movement visible through the exhibition back. Built for those who lead, not follow.',
  12950.00, 14900.00, 'Automatic', 'Brushed stainless steel', 41.0, '100m', 'Italian crimson leather', 'chronograph', 'Bestseller', 4.9, 214,
  'https://images.pexels.com/photos/7664537/pexels-photo-7664537.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900',
  '["https://images.pexels.com/photos/10591429/pexels-photo-10591429.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900","https://images.pexels.com/photos/39620400/pexels-photo-39620400.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900"]'::jsonb,
  true, true, 1
),
(
  'Midnight Meridian', 'Meridian Collection',
  'A matte black dial with luminous hands, paired with a supple black leather strap. Understated confidence for evenings that matter.',
  8450.00, NULL, 'Automatic', 'Polished steel', 40.0, '50m', 'Black calfskin leather', 'dress', 'New', 4.8, 156,
  'https://images.pexels.com/photos/22032446/pexels-photo-22032446.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900',
  '["https://images.pexels.com/photos/22032443/pexels-photo-22032443.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900","https://images.pexels.com/photos/16093243/pexels-photo-16093243.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900"]'::jsonb,
  true, true, 2
),
(
  'Azure Regatta', 'Regatta Collection',
  'A deep sapphire-blue dial on a lightweight mesh bracelet. Inspired by open water, engineered for it too.',
  6900.00, 7600.00, 'Automatic', 'Titanium', 42.0, '200m', 'Blue steel mesh', 'diver', NULL, 4.7, 98,
  'https://images.pexels.com/photos/3766111/pexels-photo-3766111.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900',
  '["https://images.pexels.com/photos/31110072/pexels-photo-31110072.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900"]'::jsonb,
  true, true, 3
),
(
  'Obsidian Monolith', 'Monolith Collection',
  'Pure geometry. A jet-black dial, black case, and black strap for a watch that says everything without a word.',
  5200.00, NULL, 'Automatic', 'Black DLC steel', 41.5, '100m', 'Black woven nylon', 'minimalist', NULL, 4.6, 87,
  'https://images.pexels.com/photos/25682459/pexels-photo-25682459.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900',
  '["https://images.pexels.com/photos/16739804/pexels-photo-16739804.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900","https://images.pexels.com/photos/16739805/pexels-photo-16739805.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900"]'::jsonb,
  false, true, 4
),
(
  'Aurum Chrono', 'Sovereign Collection',
  'A gold-finished chronograph with a warm champagne dial and chestnut leather strap. Classic proportions, modern precision.',
  11400.00, NULL, 'Automatic chronograph', 'Gold-plated steel', 42.0, '100m', 'Chestnut leather', 'chronograph', 'Limited', 4.9, 173,
  'https://images.pexels.com/photos/10591429/pexels-photo-10591429.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900',
  '["https://images.pexels.com/photos/8711225/pexels-photo-8711225.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900"]'::jsonb,
  false, true, 5
),
(
  'Stellar Grand Prix', 'Grand Prix Collection',
  'A racing chronograph with tachymeter bezel and bold subdials. The spirit of the circuit, on your wrist.',
  9800.00, 11200.00, 'Automatic chronograph', 'Brushed steel', 44.0, '100m', 'Perforated black leather', 'chronograph', NULL, 4.8, 121,
  'https://images.pexels.com/photos/39620400/pexels-photo-39620400.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900',
  '["https://images.pexels.com/photos/29639117/pexels-photo-29639117.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900"]'::jsonb,
  false, true, 6
),
(
  'Onyx Diver Pro', 'Regatta Collection',
  'A professional dive watch rated to 300 metres. Ceramic bezel, high-lume dial, and a solid link bracelet that shrugs off salt water.',
  7600.00, NULL, 'Automatic', 'Steel with ceramic bezel', 43.0, '300m', 'Solid steel bracelet', 'diver', 'Bestseller', 4.9, 240,
  'https://images.pexels.com/photos/31049999/pexels-photo-31049999.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900',
  '["https://images.pexels.com/photos/10436602/pexels-photo-10436602.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900","https://images.pexels.com/photos/10414974/pexels-photo-10414974.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900"]'::jsonb,
  false, true, 7
),
(
  'Velvet Rouge', 'Sovereign Collection',
  'An elegant three-hand dress watch with a burgundy lacquer dial. Slim enough to slide under a cuff, striking enough to be noticed.',
  6100.00, 7300.00, 'Automatic', 'Polished steel', 38.0, '50m', 'Burgundy suede leather', 'dress', 'New', 4.7, 64,
  'https://images.pexels.com/photos/6813126/pexels-photo-6813126.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900',
  '["https://images.pexels.com/photos/41581112/pexels-photo-41581112.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900"]'::jsonb,
  false, true, 8
),
(
  'Sable Skeleton', 'Monolith Collection',
  'An open-worked skeleton dial that reveals the beating movement inside. A tribute to watchmaking as an art form.',
  13800.00, NULL, 'Skeleton automatic', 'Blackened steel', 42.5, '50m', 'Black leather', 'minimalist', 'Limited', 5.0, 51,
  'https://images.pexels.com/photos/7627873/pexels-photo-7627873.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900',
  '["https://images.pexels.com/photos/25682459/pexels-photo-25682459.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900"]'::jsonb,
  false, true, 9
),
(
  'Solstice Mesh', 'Meridian Collection',
  'Featherweight minimalist with a silvered dial and fine mesh bracelet. The everyday watch you will never want to take off.',
  3400.00, NULL, 'Quartz', 'Steel', 39.0, '50m', 'Silver mesh', 'minimalist', NULL, 4.5, 189,
  'https://images.pexels.com/photos/31110072/pexels-photo-31110072.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900',
  '["https://images.pexels.com/photos/7330090/pexels-photo-7330090.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900"]'::jsonb,
  false, true, 10
),
(
  'Nocturne Automatic', 'Meridian Collection',
  'A dark and moody automatic with applied indices and a domed crystal. Evening elegance with a mechanical heart.',
  7200.00, 8100.00, 'Automatic', 'Polished steel', 40.5, '50m', 'Black leather', 'dress', NULL, 4.6, 77,
  'https://images.pexels.com/photos/8401620/pexels-photo-8401620.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900',
  '["https://images.pexels.com/photos/9423289/pexels-photo-9423289.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900"]'::jsonb,
  false, true, 11
),
(
  'Titan Pulse', 'Grand Prix Collection',
  'A connected smartwatch with an always-on AMOLED display, heart-rate tracking, and 10-day battery life. Performance, quantified.',
  2450.00, 2900.00, 'Smart quartz', 'Titanium', 45.0, '100m', 'Black silicone', 'smart', 'New', 4.4, 312,
  'https://images.pexels.com/photos/23474/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=1200&w=900',
  '["https://images.pexels.com/photos/33423911/pexels-photo-33423911.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900"]'::jsonb,
  false, true, 12
)
ON CONFLICT (name) DO NOTHING;
