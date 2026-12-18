import { supabaseAdmin } from '../config/supabase';
import type { ProductVariant, CreateVariantDTO, UpdateVariantDTO } from '../types';

export async function getVariantsByProduct(product_id: string): Promise<ProductVariant[]> {
  const { data, error } = await supabaseAdmin
    .from('product_variants')
    .select('*')
    .eq('product_id', product_id)
    .order('size', { ascending: true });

  if (error) throw new Error(error.message);
  return data as ProductVariant[];
}

export async function getVariantById(id: string): Promise<ProductVariant | null> {
  const { data, error } = await supabaseAdmin
    .from('product_variants')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw new Error(error.message);
  }
  return data as ProductVariant;
}

export async function createVariant(input: CreateVariantDTO): Promise<ProductVariant> {
  const { data, error } = await supabaseAdmin
    .from('product_variants')
    .insert({
      ...input,
      is_available: input.is_available ?? true,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as ProductVariant;
}

export async function updateVariant(id: string, input: UpdateVariantDTO): Promise<ProductVariant> {
  const { data, error } = await supabaseAdmin
    .from('product_variants')
    .update(input)
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as ProductVariant;
}

export async function deleteVariant(id: string): Promise<void> {
  const { error } = await supabaseAdmin
    .from('product_variants')
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
}

export async function updateVariantStock(id: string, stock_quantity: number): Promise<ProductVariant> {
  const { data, error } = await supabaseAdmin
    .from('product_variants')
    .update({ stock_quantity })
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as ProductVariant;
}

export async function checkVariantAvailability(variant_id: string, quantity: number): Promise<boolean> {
  const variant = await getVariantById(variant_id);
  if (!variant) return false;
  if (!variant.is_available) return false;
  if (variant.stock_quantity < quantity) return false;
  return true;
}

export async function reserveStock(variant_id: string, quantity: number): Promise<boolean> {
  const { data, error } = await supabaseAdmin.rpc('reserve_stock', {
    p_variant_id: variant_id,
    p_quantity: quantity,
  });

  if (error) throw new Error(error.message);
  return data as boolean;
}

export async function restoreStock(variant_id: string, quantity: number): Promise<void> {
  const { error } = await supabaseAdmin.rpc('restore_stock', {
    p_variant_id: variant_id,
    p_quantity: quantity,
  });

  if (error) throw new Error(error.message);
}
