/*
# Seed Data - Categories, Artisans, and Products

1. Overview
This migration inserts initial seed data for the Pottery Digital Hub:
- 6 product categories
- 6 artisan profiles
- 12 products across all categories
All seed data uses placeholder UUIDs for artisan profile_id (NULL) since
these are demo artisans not tied to real auth accounts.

2. Data Inserted
- Categories: Clay Pots, Traditional Pottery, Decorative Pottery, Kitchenware, Ceramic Products, Handmade Crafts
- Artisans: 6 artisans with varied specialties and locations
- Products: 12 products with images, prices, ratings, and artisan references
*/

-- Seed Categories
INSERT INTO categories (name, slug, description, image_url) VALUES
('Clay Pots', 'clay-pots', 'Traditional earthen clay pots for water storage and cooking', 'https://images.pexels.com/photos/34004100/pexels-photo-34004100.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
('Traditional Pottery', 'traditional-pottery', 'Age-old pottery techniques passed down through generations', 'https://images.pexels.com/photos/18373966/pexels-photo-18373966.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
('Decorative Pottery', 'decorative-pottery', 'Beautiful decorative pieces to adorn your home', 'https://images.pexels.com/photos/12965824/pexels-photo-12965824.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
('Kitchenware', 'kitchenware', 'Handcrafted ceramic kitchen essentials', 'https://images.pexels.com/photos/12699966/pexels-photo-12699966.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
('Ceramic Products', 'ceramic-products', 'Modern ceramic products with traditional craftsmanship', 'https://images.pexels.com/photos/34299318/pexels-photo-34299318.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
('Handmade Crafts', 'handmade-crafts', 'Unique handmade pottery crafts and gifts', 'https://images.pexels.com/photos/32212371/pexels-photo-32212371.jpeg?auto=compress&cs=tinysrgb&h=650&w=940')
ON CONFLICT (slug) DO NOTHING;

-- Seed Artisans
INSERT INTO artisans (name, location, years_experience, specialty, bio, photo_url) VALUES
('Ramesh Kumar', 'Khurja, Uttar Pradesh', 25, 'Traditional Clay Pots', 'Master potter specializing in traditional Indian clay water pots and cooking vessels. Learned the craft from his father and grandfather.', 'https://images.pexels.com/photos/18373966/pexels-photo-18373966.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
('Sarah Chen', 'Jingdezhen, China', 18, 'Ceramic Art', 'Contemporary ceramic artist blending traditional Chinese techniques with modern minimalist design.', 'https://images.pexels.com/photos/15402564/pexels-photo-15402564.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
('Mehmet Ozdemir', 'Avanos, Turkey', 30, 'Terracotta & Decorative', 'Third-generation potter from the famous pottery town of Avanos, known for distinctive terracotta designs.', 'https://images.pexels.com/photos/37821669/pexels-photo-37821669.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
('Lakshmi Devi', 'Pokhran, Rajasthan', 22, 'Handmade Crafts', 'Award-winning artisan creating delicate handmade pottery and decorative items inspired by Rajasthani motifs.', 'https://images.pexels.com/photos/28867385/pexels-photo-28867385.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
('David Okonkwo', 'Igbo-Ukwu, Nigeria', 15, 'African Pottery', 'Preserves ancient Igbo pottery traditions, creating both functional and ceremonial vessels.', 'https://images.pexels.com/photos/10482701/pexels-photo-10482701.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
('Yuki Tanaka', 'Mashiko, Japan', 20, 'Mingei Folk Pottery', 'Practitioner of the Mingei folk art movement, creating simple, beautiful everyday pottery.', 'https://images.pexels.com/photos/19664363/pexels-photo-19664363.jpeg?auto=compress&cs=tinysrgb&h=650&w=940')
ON CONFLICT DO NOTHING;

-- Seed Products
INSERT INTO products (name, description, price, image_url, gallery, category_id, artisan_id, rating, review_count, stock, materials, dimensions, is_featured, is_new, popularity) VALUES
(
  'Handmade Clay Pot',
  'A beautifully handcrafted clay water pot made using traditional techniques. Natural cooling properties keep water fresh and at the perfect temperature.',
  850.00,
  'https://images.pexels.com/photos/34004100/pexels-photo-34004100.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['https://images.pexels.com/photos/34004100/pexels-photo-34004100.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/33633350/pexels-photo-33633350.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
  (SELECT id FROM categories WHERE slug = 'clay-pots'),
  (SELECT id FROM artisans WHERE name = 'Ramesh Kumar'),
  4.8, 24, 50, 'Natural red clay', '25cm x 20cm', true, false, 95
),
(
  'Traditional Water Pot',
  'Classic terracotta water pot with elegant curves. Ideal for storing drinking water with natural cooling.',
  1200.00,
  'https://images.pexels.com/photos/33633350/pexels-photo-33633350.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['https://images.pexels.com/photos/33633350/pexels-photo-33633350.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/33878987/pexels-photo-33878987.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
  (SELECT id FROM categories WHERE slug = 'clay-pots'),
  (SELECT id FROM artisans WHERE name = 'Ramesh Kumar'),
  4.7, 18, 35, 'Terracotta clay', '30cm x 25cm', true, false, 88
),
(
  'Terracotta Vase',
  'A stunning decorative terracotta vase with intricate hand-painted patterns. Perfect for dried flowers or as a standalone centerpiece.',
  1500.00,
  'https://images.pexels.com/photos/12965824/pexels-photo-12965824.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['https://images.pexels.com/photos/12965824/pexels-photo-12965824.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
  (SELECT id FROM categories WHERE slug = 'decorative-pottery'),
  (SELECT id FROM artisans WHERE name = 'Mehmet Ozdemir'),
  4.9, 31, 25, 'Glazed terracotta', '35cm x 15cm', true, true, 92
),
(
  'Ceramic Coffee Mug',
  'Hand-thrown ceramic coffee mug with a comfortable handle and smooth glaze. Each mug is unique with subtle variations.',
  450.00,
  'https://images.pexels.com/photos/34299318/pexels-photo-34299318.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['https://images.pexels.com/photos/34299318/pexels-photo-34299318.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/34299319/pexels-photo-34299319.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
  (SELECT id FROM categories WHERE slug = 'ceramic-products'),
  (SELECT id FROM artisans WHERE name = 'Yuki Tanaka'),
  4.6, 42, 100, 'Stoneware ceramic, food-safe glaze', '10cm x 8cm', true, false, 110
),
(
  'Decorative Clay Lamp',
  'A charming clay lamp with decorative cutwork patterns that cast beautiful shadows when lit. Perfect for ambient lighting.',
  950.00,
  'https://images.pexels.com/photos/34144282/pexels-photo-34144282.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['https://images.pexels.com/photos/34144282/pexels-photo-34144282.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
  (SELECT id FROM categories WHERE slug = 'handmade-crafts'),
  (SELECT id FROM artisans WHERE name = 'Lakshmi Devi'),
  4.5, 15, 40, 'Natural clay, vegetable dyes', '15cm x 12cm', false, true, 70
),
(
  'Handmade Cooking Pot',
  'Durable clay cooking pot perfect for slow-cooked stews and traditional recipes. Enhances flavors naturally.',
  1800.00,
  'https://images.pexels.com/photos/33878987/pexels-photo-33878987.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['https://images.pexels.com/photos/33878987/pexels-photo-33878987.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/34004100/pexels-photo-34004100.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
  (SELECT id FROM categories WHERE slug = 'kitchenware'),
  (SELECT id FROM artisans WHERE name = 'Ramesh Kumar'),
  4.7, 22, 30, 'Fire-resistant clay', '28cm x 22cm', false, false, 85
),
(
  'Blue Ceramic Tea Set',
  'Elegant blue and white ceramic tea set including a teapot and four cups. Traditional Chinese design with modern appeal.',
  2200.00,
  'https://images.pexels.com/photos/39529869/pexels-photo-39529869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['https://images.pexels.com/photos/39529869/pexels-photo-39529869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
  (SELECT id FROM categories WHERE slug = 'ceramic-products'),
  (SELECT id FROM artisans WHERE name = 'Sarah Chen'),
  4.9, 28, 20, 'Porcelain, cobalt blue glaze', 'Teapot: 18cm, Cups: 8cm', true, false, 90
),
(
  'Rustic Pottery Bowl Set',
  'Set of four rustic handmade bowls, each with unique texture and earthy tones. Perfect for everyday dining.',
  1100.00,
  'https://images.pexels.com/photos/6611415/pexels-photo-6611415.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['https://images.pexels.com/photos/6611415/pexels-photo-6611415.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/32212371/pexels-photo-32212371.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
  (SELECT id FROM categories WHERE slug = 'kitchenware'),
  (SELECT id FROM artisans WHERE name = 'Yuki Tanaka'),
  4.6, 19, 60, 'Stoneware, matte glaze', '15cm diameter each', false, true, 75
),
(
  'African Ceramic Vessel',
  'Handcrafted ceremonial vessel featuring traditional Igbo patterns and motifs. A true statement piece.',
  2800.00,
  'https://images.pexels.com/photos/10482701/pexels-photo-10482701.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['https://images.pexels.com/photos/10482701/pexels-photo-10482701.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
  (SELECT id FROM categories WHERE slug = 'traditional-pottery'),
  (SELECT id FROM artisans WHERE name = 'David Okonkwo'),
  4.8, 12, 15, 'Red earthenware, natural pigments', '40cm x 25cm', true, false, 65
),
(
  'Decorative Ceramic Plates',
  'Set of three hand-painted decorative ceramic plates with traditional Turkish designs. Wall-mountable.',
  1650.00,
  'https://images.pexels.com/photos/34299335/pexels-photo-34299335.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['https://images.pexels.com/photos/34299335/pexels-photo-34299335.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
  (SELECT id FROM categories WHERE slug = 'decorative-pottery'),
  (SELECT id FROM artisans WHERE name = 'Mehmet Ozdemir'),
  4.5, 16, 35, 'Ceramic, underglaze colors', '25cm diameter each', false, false, 60
),
(
  'Vintage Clay Jug',
  'Traditional water jug with a classic shape and natural clay finish. Both functional and decorative.',
  750.00,
  'https://images.pexels.com/photos/28867393/pexels-photo-28867393.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['https://images.pexels.com/photos/28867393/pexels-photo-28867393.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
  (SELECT id FROM categories WHERE slug = 'traditional-pottery'),
  (SELECT id FROM artisans WHERE name = 'Lakshmi Devi'),
  4.4, 10, 45, 'Natural grey clay', '22cm x 18cm', false, true, 55
),
(
  'Artisan Pottery Planter',
  'Beautiful handcrafted planter with a drainage hole and textured exterior. Perfect for indoor plants.',
  980.00,
  'https://images.pexels.com/photos/33878971/pexels-photo-33878971.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ARRAY['https://images.pexels.com/photos/33878971/pexels-photo-33878971.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
  (SELECT id FROM categories WHERE slug = 'handmade-crafts'),
  (SELECT id FROM artisans WHERE name = 'Sarah Chen'),
  4.7, 21, 55, 'Stoneware, matte glaze', '18cm x 15cm', false, true, 80
)
ON CONFLICT DO NOTHING;