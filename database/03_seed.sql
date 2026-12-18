-- ============================================================
-- UrbanStyle Fashion Store — Seed Data v2
-- Run this AFTER 01_schema.sql and 02_rls.sql
-- Safe to re-run (deletes then re-inserts)
-- ============================================================

-- ── CLEAN ───────────────────────────────────────────────────
DELETE FROM order_items;
DELETE FROM orders;
DELETE FROM cart;
DELETE FROM product_variants;
DELETE FROM product_images;
DELETE FROM products;
DELETE FROM categories;

-- ── CATEGORIES ──────────────────────────────────────────────
INSERT INTO categories (id, name, slug, gender) VALUES
  ('a1000000-0000-0000-0000-000000000001', 'T-Shirts',    't-shirts',    'men'),
  ('a1000000-0000-0000-0000-000000000002', 'Shirts',      'shirts',      'men'),
  ('a1000000-0000-0000-0000-000000000003', 'Trousers',    'trousers',    'men'),
  ('a1000000-0000-0000-0000-000000000004', 'Jackets',     'jackets',     'men'),
  ('a1000000-0000-0000-0000-000000000005', 'Dresses',     'dresses',     'women'),
  ('a1000000-0000-0000-0000-000000000006', 'Tops',        'tops',        'women'),
  ('a1000000-0000-0000-0000-000000000007', 'Skirts',      'skirts',      'women'),
  ('a1000000-0000-0000-0000-000000000008', 'Coats',       'coats',       'women'),
  ('a1000000-0000-0000-0000-000000000009', 'Sneakers',    'sneakers',    'unisex'),
  ('a1000000-0000-0000-0000-000000000010', 'Accessories', 'accessories', 'unisex');

-- ── PRODUCTS ────────────────────────────────────────────────
INSERT INTO products (id, name, slug, description, category_id, gender, price, original_price, is_featured, is_available) VALUES

-- ── MEN T-SHIRTS ────────────────────────────────────────────
('b1000000-0000-0000-0000-000000000001', 'Essential Cotton Tee', 'essential-cotton-tee',
 'Heavyweight 100% organic cotton t-shirt with a relaxed fit. The go-to basic for every wardrobe.',
 'a1000000-0000-0000-0000-000000000001', 'men', 29.99, NULL, TRUE, TRUE),

('b1000000-0000-0000-0000-000000000002', 'Oversized Graphic Tee', 'oversized-graphic-tee',
 'Dropped-shoulder silhouette with an abstract graphic print. Street-ready comfort.',
 'a1000000-0000-0000-0000-000000000001', 'men', 39.99, 54.99, TRUE, TRUE),

('b1000000-0000-0000-0000-000000000003', 'Slim-Fit V-Neck Tee', 'slim-fit-v-neck-tee',
 'Tailored slim cut in breathable piqué cotton. Effortlessly polished.',
 'a1000000-0000-0000-0000-000000000001', 'men', 24.99, NULL, FALSE, TRUE),

-- ── MEN SHIRTS ──────────────────────────────────────────────
('b1000000-0000-0000-0000-000000000004', 'Classic Oxford Shirt', 'classic-oxford-shirt',
 'Timeless Oxford weave in a relaxed fit. Versatile enough for desk or weekend.',
 'a1000000-0000-0000-0000-000000000002', 'men', 69.99, NULL, TRUE, TRUE),

('b1000000-0000-0000-0000-000000000005', 'Linen Summer Shirt', 'linen-summer-shirt',
 'Lightweight pure linen with a slightly textured finish. Breathable and refined.',
 'a1000000-0000-0000-0000-000000000002', 'men', 79.99, 99.99, FALSE, TRUE),

('b1000000-0000-0000-0000-000000000006', 'Flannel Check Shirt', 'flannel-check-shirt',
 'Brushed flannel in a classic check pattern. Warm, soft and endlessly wearable.',
 'a1000000-0000-0000-0000-000000000002', 'men', 59.99, NULL, FALSE, TRUE),

-- ── MEN TROUSERS ────────────────────────────────────────────
('b1000000-0000-0000-0000-000000000007', 'Slim Chino Trousers', 'slim-chino-trousers',
 'Stretch cotton chinos with a tapered leg. Clean, modern lines for any occasion.',
 'a1000000-0000-0000-0000-000000000003', 'men', 89.99, NULL, TRUE, TRUE),

('b1000000-0000-0000-0000-000000000008', 'Cargo Utility Pants', 'cargo-utility-pants',
 'Relaxed-fit cargo pants with multiple pockets. Functional meets streetwear.',
 'a1000000-0000-0000-0000-000000000003', 'men', 99.99, 129.99, FALSE, TRUE),

-- ── MEN JACKETS ─────────────────────────────────────────────
('b1000000-0000-0000-0000-000000000009', 'Minimal Bomber Jacket', 'minimal-bomber-jacket',
 'Clean-cut bomber in water-resistant nylon. Ribbed cuffs and a timeless silhouette.',
 'a1000000-0000-0000-0000-000000000004', 'men', 149.99, NULL, TRUE, TRUE),

('b1000000-0000-0000-0000-000000000010', 'Wool Overshirt Jacket', 'wool-overshirt-jacket',
 'Italian-blend wool in a relaxed overshirt cut. Lightweight enough to layer.',
 'a1000000-0000-0000-0000-000000000004', 'men', 189.99, 229.99, FALSE, TRUE),

-- ── WOMEN DRESSES ───────────────────────────────────────────
('b1000000-0000-0000-0000-000000000011', 'Midi Wrap Dress', 'midi-wrap-dress',
 'Fluid midi dress in a classic wrap silhouette. Flattering for every body.',
 'a1000000-0000-0000-0000-000000000005', 'women', 109.99, NULL, TRUE, TRUE),

('b1000000-0000-0000-0000-000000000012', 'Linen Shirt Dress', 'linen-shirt-dress',
 'Relaxed shirt dress in breathable linen. Effortless summer dressing.',
 'a1000000-0000-0000-0000-000000000005', 'women', 89.99, 119.99, TRUE, TRUE),

('b1000000-0000-0000-0000-000000000013', 'Knit Mini Dress', 'knit-mini-dress',
 'Body-skimming ribbed knit in a mini length. Perfect from day to evening.',
 'a1000000-0000-0000-0000-000000000005', 'women', 79.99, NULL, FALSE, TRUE),

-- ── WOMEN TOPS ──────────────────────────────────────────────
('b1000000-0000-0000-0000-000000000014', 'Fitted Ribbed Tank', 'fitted-ribbed-tank',
 'Stretchy ribbed cotton blend tank top. A layering essential.',
 'a1000000-0000-0000-0000-000000000006', 'women', 29.99, NULL, FALSE, TRUE),

('b1000000-0000-0000-0000-000000000015', 'Off-Shoulder Blouse', 'off-shoulder-blouse',
 'Lightweight off-shoulder blouse in crinkle chiffon. Romantic and feminine.',
 'a1000000-0000-0000-0000-000000000006', 'women', 59.99, 74.99, TRUE, TRUE),

('b1000000-0000-0000-0000-000000000016', 'Cropped Utility Jacket', 'cropped-utility-jacket',
 'Cropped safari-style jacket in heavy-washed cotton. Cool and effortless.',
 'a1000000-0000-0000-0000-000000000006', 'women', 99.99, NULL, FALSE, TRUE),

-- ── WOMEN SKIRTS ────────────────────────────────────────────
('b1000000-0000-0000-0000-000000000017', 'Pleated Midi Skirt', 'pleated-midi-skirt',
 'Fluid pleated midi with an elasticated waist. Moves beautifully.',
 'a1000000-0000-0000-0000-000000000007', 'women', 69.99, NULL, TRUE, TRUE),

('b1000000-0000-0000-0000-000000000018', 'Denim Mini Skirt', 'denim-mini-skirt',
 'Classic five-pocket mini in rigid denim. The wardrobe staple reinterpreted.',
 'a1000000-0000-0000-0000-000000000007', 'women', 59.99, 74.99, FALSE, TRUE),

-- ── WOMEN COATS ─────────────────────────────────────────────
('b1000000-0000-0000-0000-000000000019', 'Belted Wool Coat', 'belted-wool-coat',
 'Double-faced wool-blend coat with a self-tie belt. Investment-worthy elegance.',
 'a1000000-0000-0000-0000-000000000008', 'women', 299.99, NULL, TRUE, TRUE),

('b1000000-0000-0000-0000-000000000020', 'Oversized Trench Coat', 'oversized-trench-coat',
 'The modern trench in an oversized silhouette with clean proportions.',
 'a1000000-0000-0000-0000-000000000008', 'women', 249.99, 319.99, TRUE, TRUE),

-- ── UNISEX SNEAKERS ─────────────────────────────────────────
('b1000000-0000-0000-0000-000000000021', 'Low-Top Canvas Sneaker', 'low-top-canvas-sneaker',
 'Vulcanized low-top in premium canvas. The sneaker stripped back to its essentials.',
 'a1000000-0000-0000-0000-000000000009', 'unisex', 79.99, NULL, TRUE, TRUE),

('b1000000-0000-0000-0000-000000000022', 'Chunky Sole Trainer', 'chunky-sole-trainer',
 'Exaggerated platform sole on a sleek upper. Bold proportions, clean finish.',
 'a1000000-0000-0000-0000-000000000009', 'unisex', 129.99, 159.99, FALSE, TRUE),

-- ── ACCESSORIES ─────────────────────────────────────────────
('b1000000-0000-0000-0000-000000000023', 'Merino Wool Beanie', 'merino-wool-beanie',
 '100% merino wool beanie with a relaxed, slouchy fit. Warm without the bulk.',
 'a1000000-0000-0000-0000-000000000010', 'unisex', 34.99, NULL, FALSE, TRUE),

('b1000000-0000-0000-0000-000000000024', 'Leather Card Wallet', 'leather-card-wallet',
 'Slim bifold in full-grain leather. Holds 8 cards and bills without the bulk.',
 'a1000000-0000-0000-0000-000000000010', 'unisex', 49.99, 64.99, FALSE, TRUE),

('b1000000-0000-0000-0000-000000000025', 'Canvas Tote Bag', 'canvas-tote-bag',
 'Heavy-duty canvas tote with leather handles. Generous enough for everyday carry.',
 'a1000000-0000-0000-0000-000000000010', 'unisex', 44.99, NULL, TRUE, TRUE);

-- ── PRODUCT IMAGES (unique per product) ─────────────────────
-- Each product gets its own relevant Unsplash photo
INSERT INTO product_images (product_id, image_url, display_order, is_primary) VALUES

-- Men T-Shirts — plain tee, graphic tee, v-neck
('b1000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=80', 1, FALSE),
('b1000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=80', 1, FALSE),
('b1000000-0000-0000-0000-000000000003', 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80', 0, TRUE),

-- Men Shirts — oxford, linen, flannel
('b1000000-0000-0000-0000-000000000004', 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000004', 'https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=800&q=80', 1, FALSE),
('b1000000-0000-0000-0000-000000000005', 'https://images.unsplash.com/photo-1594938298603-c8148c4b4b13?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000006', 'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=800&q=80', 0, TRUE),

-- Men Trousers — chino, cargo
('b1000000-0000-0000-0000-000000000007', 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000007', 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80', 1, FALSE),
('b1000000-0000-0000-0000-000000000008', 'https://images.unsplash.com/photo-1517940310602-26535839fe84?w=800&q=80', 0, TRUE),

-- Men Jackets — bomber, wool overshirt
('b1000000-0000-0000-0000-000000000009', 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000009', 'https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=800&q=80', 1, FALSE),
('b1000000-0000-0000-0000-000000000010', 'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=800&q=80', 0, TRUE),

-- Women Dresses — wrap, linen, knit
('b1000000-0000-0000-0000-000000000011', 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000011', 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80', 1, FALSE),
('b1000000-0000-0000-0000-000000000012', 'https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000013', 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000013', 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80', 1, FALSE),

-- Women Tops — tank, blouse, cropped jacket
('b1000000-0000-0000-0000-000000000014', 'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000015', 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000015', 'https://images.unsplash.com/photo-1532453288672-3a17ac36f0d0?w=800&q=80', 1, FALSE),
('b1000000-0000-0000-0000-000000000016', 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80', 0, TRUE),

-- Women Skirts — pleated, denim
('b1000000-0000-0000-0000-000000000017', 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000017', 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80', 1, FALSE),
('b1000000-0000-0000-0000-000000000018', 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&q=80', 0, TRUE),

-- Women Coats — belted wool, trench
('b1000000-0000-0000-0000-000000000019', 'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000019', 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80', 1, FALSE),
('b1000000-0000-0000-0000-000000000020', 'https://images.unsplash.com/photo-1512353087810-25dfcd100962?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000020', 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&q=80', 1, FALSE),

-- Sneakers — canvas, chunky
('b1000000-0000-0000-0000-000000000021', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000021', 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80', 1, FALSE),
('b1000000-0000-0000-0000-000000000022', 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000022', 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&q=80', 1, FALSE),

-- Accessories — beanie, wallet, tote
('b1000000-0000-0000-0000-000000000023', 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000024', 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000024', 'https://images.unsplash.com/photo-1517254456976-04f45bc2ea22?w=800&q=80', 1, FALSE),
('b1000000-0000-0000-0000-000000000025', 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80', 0, TRUE),
('b1000000-0000-0000-0000-000000000025', 'https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=800&q=80', 1, FALSE);

-- ── PRODUCT VARIANTS ────────────────────────────────────────
INSERT INTO product_variants (product_id, sku, size, color, stock_quantity) VALUES
-- Essential Cotton Tee
('b1000000-0000-0000-0000-000000000001','ECT-S-WHT','S','White',25),
('b1000000-0000-0000-0000-000000000001','ECT-M-WHT','M','White',30),
('b1000000-0000-0000-0000-000000000001','ECT-L-WHT','L','White',20),
('b1000000-0000-0000-0000-000000000001','ECT-XL-WHT','XL','White',15),
('b1000000-0000-0000-0000-000000000001','ECT-M-BLK','M','Black',35),
('b1000000-0000-0000-0000-000000000001','ECT-L-BLK','L','Black',25),
('b1000000-0000-0000-0000-000000000001','ECT-M-NVY','M','Navy',20),
-- Oversized Graphic Tee
('b1000000-0000-0000-0000-000000000002','OGT-S-BLK','S','Black',15),
('b1000000-0000-0000-0000-000000000002','OGT-M-BLK','M','Black',20),
('b1000000-0000-0000-0000-000000000002','OGT-L-BLK','L','Black',18),
('b1000000-0000-0000-0000-000000000002','OGT-M-WHT','M','White',12),
-- Slim V-Neck Tee
('b1000000-0000-0000-0000-000000000003','SVN-M-GRY','M','Grey',18),
('b1000000-0000-0000-0000-000000000003','SVN-L-GRY','L','Grey',14),
('b1000000-0000-0000-0000-000000000003','SVN-M-WHT','M','White',16),
-- Classic Oxford Shirt
('b1000000-0000-0000-0000-000000000004','COS-M-WHT','M','White',15),
('b1000000-0000-0000-0000-000000000004','COS-L-WHT','L','White',12),
('b1000000-0000-0000-0000-000000000004','COS-M-BLU','M','Blue',10),
('b1000000-0000-0000-0000-000000000004','COS-L-BLU','L','Blue',10),
-- Linen Summer Shirt
('b1000000-0000-0000-0000-000000000005','LSS-M-BEI','M','Beige',12),
('b1000000-0000-0000-0000-000000000005','LSS-L-BEI','L','Beige',10),
('b1000000-0000-0000-0000-000000000005','LSS-M-WHT','M','White',8),
-- Flannel Check Shirt
('b1000000-0000-0000-0000-000000000006','FCS-M-RED','M','Red Check',12),
('b1000000-0000-0000-0000-000000000006','FCS-L-RED','L','Red Check',10),
('b1000000-0000-0000-0000-000000000006','FCS-M-GRN','M','Green Check',8),
-- Slim Chino Trousers
('b1000000-0000-0000-0000-000000000007','SCT-30-KHK','30','Khaki',10),
('b1000000-0000-0000-0000-000000000007','SCT-32-KHK','32','Khaki',15),
('b1000000-0000-0000-0000-000000000007','SCT-34-KHK','34','Khaki',12),
('b1000000-0000-0000-0000-000000000007','SCT-32-NVY','32','Navy',10),
('b1000000-0000-0000-0000-000000000007','SCT-32-BLK','32','Black',12),
-- Cargo Utility Pants
('b1000000-0000-0000-0000-000000000008','CUP-32-OLV','32','Olive',12),
('b1000000-0000-0000-0000-000000000008','CUP-34-OLV','34','Olive',10),
('b1000000-0000-0000-0000-000000000008','CUP-32-BLK','32','Black',8),
-- Minimal Bomber Jacket
('b1000000-0000-0000-0000-000000000009','MBJ-M-BLK','M','Black',10),
('b1000000-0000-0000-0000-000000000009','MBJ-L-BLK','L','Black',8),
('b1000000-0000-0000-0000-000000000009','MBJ-M-OLV','M','Olive',6),
('b1000000-0000-0000-0000-000000000009','MBJ-L-OLV','L','Olive',5),
-- Wool Overshirt Jacket
('b1000000-0000-0000-0000-000000000010','WOJ-M-CML','M','Camel',5),
('b1000000-0000-0000-0000-000000000010','WOJ-L-CML','L','Camel',7),
('b1000000-0000-0000-0000-000000000010','WOJ-M-GRY','M','Grey',4),
-- Midi Wrap Dress
('b1000000-0000-0000-0000-000000000011','MWD-S-FLR','S','Floral',12),
('b1000000-0000-0000-0000-000000000011','MWD-M-FLR','M','Floral',10),
('b1000000-0000-0000-0000-000000000011','MWD-S-BLK','S','Black',10),
('b1000000-0000-0000-0000-000000000011','MWD-M-BLK','M','Black',12),
-- Linen Shirt Dress
('b1000000-0000-0000-0000-000000000012','LSD-S-WHT','S','White',8),
('b1000000-0000-0000-0000-000000000012','LSD-M-WHT','M','White',10),
('b1000000-0000-0000-0000-000000000012','LSD-M-BEI','M','Beige',8),
-- Knit Mini Dress
('b1000000-0000-0000-0000-000000000013','KMD-S-CRM','S','Cream',8),
('b1000000-0000-0000-0000-000000000013','KMD-M-CRM','M','Cream',7),
('b1000000-0000-0000-0000-000000000013','KMD-S-BLK','S','Black',10),
('b1000000-0000-0000-0000-000000000013','KMD-M-BLK','M','Black',9),
-- Fitted Ribbed Tank
('b1000000-0000-0000-0000-000000000014','FRT-S-WHT','S','White',20),
('b1000000-0000-0000-0000-000000000014','FRT-M-WHT','M','White',18),
('b1000000-0000-0000-0000-000000000014','FRT-S-BLK','S','Black',15),
('b1000000-0000-0000-0000-000000000014','FRT-M-BLK','M','Black',12),
-- Off-Shoulder Blouse
('b1000000-0000-0000-0000-000000000015','OSB-S-WHT','S','White',10),
('b1000000-0000-0000-0000-000000000015','OSB-M-WHT','M','White',9),
('b1000000-0000-0000-0000-000000000015','OSB-S-BLK','S','Black',7),
-- Cropped Utility Jacket
('b1000000-0000-0000-0000-000000000016','CUJ-S-KHK','S','Khaki',8),
('b1000000-0000-0000-0000-000000000016','CUJ-M-KHK','M','Khaki',7),
('b1000000-0000-0000-0000-000000000016','CUJ-S-BLK','S','Black',6),
-- Pleated Midi Skirt
('b1000000-0000-0000-0000-000000000017','PMS-S-BEI','S','Beige',12),
('b1000000-0000-0000-0000-000000000017','PMS-M-BEI','M','Beige',10),
('b1000000-0000-0000-0000-000000000017','PMS-S-BLK','S','Black',10),
('b1000000-0000-0000-0000-000000000017','PMS-M-BLK','M','Black',8),
-- Denim Mini Skirt
('b1000000-0000-0000-0000-000000000018','DMS-S-BLU','S','Blue Denim',10),
('b1000000-0000-0000-0000-000000000018','DMS-M-BLU','M','Blue Denim',8),
('b1000000-0000-0000-0000-000000000018','DMS-S-BLK','S','Black Denim',7),
-- Belted Wool Coat
('b1000000-0000-0000-0000-000000000019','BWC-S-CML','S','Camel',5),
('b1000000-0000-0000-0000-000000000019','BWC-M-CML','M','Camel',5),
('b1000000-0000-0000-0000-000000000019','BWC-S-BLK','S','Black',4),
('b1000000-0000-0000-0000-000000000019','BWC-M-BLK','M','Black',4),
-- Oversized Trench Coat
('b1000000-0000-0000-0000-000000000020','OTC-S-BEI','S','Beige',5),
('b1000000-0000-0000-0000-000000000020','OTC-M-BEI','M','Beige',5),
('b1000000-0000-0000-0000-000000000020','OTC-L-BEI','L','Beige',3),
-- Low-Top Canvas Sneaker
('b1000000-0000-0000-0000-000000000021','LCS-40-WHT','40','White',12),
('b1000000-0000-0000-0000-000000000021','LCS-41-WHT','41','White',10),
('b1000000-0000-0000-0000-000000000021','LCS-42-WHT','42','White',10),
('b1000000-0000-0000-0000-000000000021','LCS-40-BLK','40','Black',10),
('b1000000-0000-0000-0000-000000000021','LCS-41-BLK','41','Black',8),
-- Chunky Sole Trainer
('b1000000-0000-0000-0000-000000000022','CST-40-WHT','40','White',8),
('b1000000-0000-0000-0000-000000000022','CST-41-WHT','41','White',7),
('b1000000-0000-0000-0000-000000000022','CST-42-WHT','42','White',6),
-- Merino Wool Beanie
('b1000000-0000-0000-0000-000000000023','MWB-OS-CHR','One Size','Charcoal',20),
('b1000000-0000-0000-0000-000000000023','MWB-OS-CML','One Size','Camel',15),
('b1000000-0000-0000-0000-000000000023','MWB-OS-BLK','One Size','Black',25),
-- Leather Card Wallet
('b1000000-0000-0000-0000-000000000024','LCW-OS-BRN','One Size','Brown',18),
('b1000000-0000-0000-0000-000000000024','LCW-OS-BLK','One Size','Black',20),
('b1000000-0000-0000-0000-000000000024','LCW-OS-TAN','One Size','Tan',12),
-- Canvas Tote Bag
('b1000000-0000-0000-0000-000000000025','CTB-OS-NTR','One Size','Natural',30),
('b1000000-0000-0000-0000-000000000025','CTB-OS-BLK','One Size','Black',25),
('b1000000-0000-0000-0000-000000000025','CTB-OS-NVY','One Size','Navy',20);

-- ── SAMPLE ORDERS ────────────────────────────────────────────
INSERT INTO orders (id, order_number, customer_name, customer_phone, customer_email,
                    delivery_address, city, status, payment_method, total_price)
VALUES
  ('c1000000-0000-0000-0000-000000000001','ORD-20270101-0001',
   'Sarah Mitchell','+20 1012 345678','sarah@email.com',
   '14 Nile Corniche, Apt 7','Cairo','delivered','cod',219.97),
  ('c1000000-0000-0000-0000-000000000002','ORD-20270101-0002',
   'Ahmed Hassan','+20 1098 765432','ahmed@email.com',
   '56 Tahrir Square District','Cairo','confirmed','cod',149.99),
  ('c1000000-0000-0000-0000-000000000003','ORD-20270101-0003',
   'Lena Hoffmann','+49 171 2345678',NULL,
   'Alexanderplatz 5','Berlin','pending','cod',334.98);

INSERT INTO order_items (order_id, product_id, variant_id, product_name,
                         selected_size, selected_color, sku, unit_price, quantity, subtotal)
SELECT 'c1000000-0000-0000-0000-000000000001', v.product_id, v.id,
       'Midi Wrap Dress', 'M', 'Black', 'MWD-M-BLK', 109.99, 1, 109.99
FROM product_variants v WHERE v.sku = 'MWD-M-BLK' LIMIT 1;

INSERT INTO order_items (order_id, product_id, variant_id, product_name,
                         selected_size, selected_color, sku, unit_price, quantity, subtotal)
SELECT 'c1000000-0000-0000-0000-000000000001', v.product_id, v.id,
       'Low-Top Canvas Sneaker', '41', 'White', 'LCS-41-WHT', 79.99, 1, 79.99
FROM product_variants v WHERE v.sku = 'LCS-41-WHT' LIMIT 1;

INSERT INTO order_items (order_id, product_id, variant_id, product_name,
                         selected_size, selected_color, sku, unit_price, quantity, subtotal)
SELECT 'c1000000-0000-0000-0000-000000000002', v.product_id, v.id,
       'Minimal Bomber Jacket', 'M', 'Black', 'MBJ-M-BLK', 149.99, 1, 149.99
FROM product_variants v WHERE v.sku = 'MBJ-M-BLK' LIMIT 1;

INSERT INTO order_items (order_id, product_id, variant_id, product_name,
                         selected_size, selected_color, sku, unit_price, quantity, subtotal)
SELECT 'c1000000-0000-0000-0000-000000000003', v.product_id, v.id,
       'Belted Wool Coat', 'S', 'Camel', 'BWC-S-CML', 299.99, 1, 299.99
FROM product_variants v WHERE v.sku = 'BWC-S-CML' LIMIT 1;

INSERT INTO order_items (order_id, product_id, variant_id, product_name,
                         selected_size, selected_color, sku, unit_price, quantity, subtotal)
SELECT 'c1000000-0000-0000-0000-000000000003', v.product_id, v.id,
       'Merino Wool Beanie', 'One Size', 'Black', 'MWB-OS-BLK', 34.99, 1, 34.99
FROM product_variants v WHERE v.sku = 'MWB-OS-BLK' LIMIT 1;
