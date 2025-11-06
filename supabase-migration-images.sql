-- =============================================
-- Migration: Add images column to products table
-- =============================================
-- Run this in Supabase SQL Editor if you already ran the initial schema

-- Add images column if it doesn't exist
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS images TEXT[];

-- Update existing products to have empty array if needed
UPDATE products 
SET images = ARRAY[]::TEXT[] 
WHERE images IS NULL;

-- Success!
SELECT 'Migration completed successfully!' as message;
