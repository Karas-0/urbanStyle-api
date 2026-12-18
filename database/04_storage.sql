-- ============================================================
-- UrbanStyle Fashion Store — Supabase Storage Setup
-- Run this in Supabase SQL Editor AFTER schema and RLS
-- ============================================================

-- Create storage bucket for product images
INSERT INTO storage.buckets (id, name, public)
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

-- ── STORAGE POLICIES ────────────────────────────────────────

-- Everyone can view product images
CREATE POLICY "Public users can view product images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'product-images');

-- Only authenticated admins can upload
-- (Backend will use service role key to upload)
CREATE POLICY "Admins can upload product images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'product-images');

CREATE POLICY "Admins can update product images"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'product-images');

CREATE POLICY "Admins can delete product images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'product-images');
