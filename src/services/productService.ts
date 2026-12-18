import { supabaseAdmin } from '../config/supabase';
import type { Product, ProductWithDetails, ProductImage, CreateProductDTO, UpdateProductDTO } from '../types';

interface ProductFilters {
  category?: string;
  gender?: string;
  featured?: boolean;
  available?: boolean;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
}

function buildSlug(name: string): string {
  return name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

export async function getAllProducts(filters: ProductFilters = {}): Promise<Product[]> {
  let query = supabaseAdmin
    .from('products')
    .select(`
      *,
      category:categories(id, name, slug, gender, created_at),
      images:product_images(id, image_url, display_order, is_primary)
    `)
    .order('created_at', { ascending: false });

  if (filters.available !== undefined) {
    query = query.eq('is_available', filters.available);
  }
  if (filters.featured !== undefined) {
    query = query.eq('is_featured', filters.featured);
  }
  if (filters.category) {
    query = query.eq('category_id', filters.category);
  }
  if (filters.gender) {
    query = query.eq('gender', filters.gender);
  }
  if (filters.search) {
    query = query.ilike('name', `%${filters.search}%`);
  }
  if (filters.minPrice !== undefined) {
    query = query.gte('price', filters.minPrice);
  }
  if (filters.maxPrice !== undefined) {
    query = query.lte('price', filters.maxPrice);
  }

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data as Product[];
}

export async function getProductById(id: string): Promise<ProductWithDetails | null> {
  const { data: product, error: productError } = await supabaseAdmin
    .from('products')
    .select('*, category:categories(id, name, slug, gender, created_at)')
    .eq('id', id)
    .single();

  if (productError) {
    if (productError.code === 'PGRST116') return null;
    throw new Error(productError.message);
  }

  // Get images
  const { data: images, error: imagesError } = await supabaseAdmin
    .from('product_images')
    .select('*')
    .eq('product_id', id)
    .order('display_order', { ascending: true });

  if (imagesError) throw new Error(imagesError.message);

  // Get variants
  const { data: variants, error: variantsError } = await supabaseAdmin
    .from('product_variants')
    .select('*')
    .eq('product_id', id)
    .order('size', { ascending: true });

  if (variantsError) throw new Error(variantsError.message);

  // Extract unique sizes and colors
  const available_sizes = [...new Set(variants?.map(v => v.size) || [])];
  const available_colors = [...new Set(variants?.map(v => v.color) || [])];

  return {
    ...product,
    images: images || [],
    variants: variants || [],
    available_sizes,
    available_colors,
  } as ProductWithDetails;
}

export async function getProductBySlug(slug: string): Promise<ProductWithDetails | null> {
  const { data: product, error: productError } = await supabaseAdmin
    .from('products')
    .select('*, category:categories(id, name, slug, gender, created_at)')
    .eq('slug', slug)
    .single();

  if (productError) {
    if (productError.code === 'PGRST116') return null;
    throw new Error(productError.message);
  }

  return getProductById(product.id);
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const { data, error } = await supabaseAdmin
    .from('products')
    .select(`
      *,
      category:categories(id, name, slug, gender, created_at),
      images:product_images(id, image_url, display_order, is_primary)
    `)
    .eq('is_featured', true)
    .eq('is_available', true)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) throw new Error(error.message);
  return data as Product[];
}

export async function createProduct(input: CreateProductDTO): Promise<Product> {
  const slug = buildSlug(input.name);

  const { data, error } = await supabaseAdmin
    .from('products')
    .insert({
      ...input,
      slug,
      is_featured: input.is_featured ?? false,
      is_available: input.is_available ?? true,
    })
    .select('*, category:categories(id, name, slug, gender, created_at)')
    .single();

  if (error) throw new Error(error.message);
  return data as Product;
}

export async function updateProduct(id: string, input: UpdateProductDTO): Promise<Product> {
  const updates: Record<string, unknown> = { ...input };

  if (input.name) {
    updates['slug'] = buildSlug(input.name);
  }

  const { data, error } = await supabaseAdmin
    .from('products')
    .update(updates)
    .eq('id', id)
    .select('*, category:categories(id, name, slug, gender, created_at)')
    .single();

  if (error) throw new Error(error.message);
  return data as Product;
}

export async function deleteProduct(id: string): Promise<void> {
  // Delete associated images first
  const { error: imagesError } = await supabaseAdmin
    .from('product_images')
    .delete()
    .eq('product_id', id);

  if (imagesError) throw new Error(imagesError.message);

  // Delete associated variants
  const { error: variantsError } = await supabaseAdmin
    .from('product_variants')
    .delete()
    .eq('product_id', id);

  if (variantsError) throw new Error(variantsError.message);

  // Delete product
  const { error } = await supabaseAdmin
    .from('products')
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
}

// ── PRODUCT IMAGES ──────────────────────────────────────────

export async function addProductImage(
  product_id: string,
  image_url: string,
  display_order: number = 0,
  is_primary: boolean = false
): Promise<ProductImage> {
  const { data, error } = await supabaseAdmin
    .from('product_images')
    .insert({
      product_id,
      image_url,
      display_order,
      is_primary,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as ProductImage;
}

export async function deleteProductImage(id: string): Promise<void> {
  const { error } = await supabaseAdmin
    .from('product_images')
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
}

export async function updateImageOrder(id: string, display_order: number): Promise<void> {
  const { error } = await supabaseAdmin
    .from('product_images')
    .update({ display_order })
    .eq('id', id);

  if (error) throw new Error(error.message);
}

export async function setPrimaryImage(product_id: string, image_id: string): Promise<void> {
  // First, unset all images as non-primary
  await supabaseAdmin
    .from('product_images')
    .update({ is_primary: false })
    .eq('product_id', product_id);

  // Then set the selected image as primary
  const { error } = await supabaseAdmin
    .from('product_images')
    .update({ is_primary: true })
    .eq('id', image_id);

  if (error) throw new Error(error.message);
}
