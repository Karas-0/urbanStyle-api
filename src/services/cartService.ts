import { supabaseAdmin } from '../config/supabase';
import type { CartItem, AddToCartDTO, UpdateCartDTO } from '../types';

// Shared select — always include product images so the frontend can render them
const CART_SELECT = `
  *,
  product:products(
    id, name, slug, price, original_price, is_available,
    category:categories(id, name, slug, gender),
    images:product_images(id, image_url, display_order, is_primary)
  ),
  variant:product_variants(
    id, size, color, stock_quantity, is_available, sku
  )
`;

export async function getCart(session_id: string): Promise<CartItem[]> {
  const { data, error } = await supabaseAdmin
    .from('cart')
    .select(CART_SELECT)
    .eq('session_id', session_id)
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data as CartItem[];
}

export async function addToCart(input: AddToCartDTO): Promise<CartItem> {
  // If item already exists, increment quantity
  const { data: existing } = await supabaseAdmin
    .from('cart')
    .select('*')
    .eq('session_id', input.session_id)
    .eq('variant_id', input.variant_id)
    .single();

  if (existing) {
    return updateCartQuantity(existing.id, {
      quantity: existing.quantity + input.quantity,
    });
  }

  const { data, error } = await supabaseAdmin
    .from('cart')
    .insert(input)
    .select(CART_SELECT)
    .single();

  if (error) throw new Error(error.message);
  return data as CartItem;
}

export async function updateCartQuantity(cart_id: string, input: UpdateCartDTO): Promise<CartItem> {
  const { data, error } = await supabaseAdmin
    .from('cart')
    .update(input)
    .eq('id', cart_id)
    .select(CART_SELECT)
    .single();

  if (error) throw new Error(error.message);
  return data as CartItem;
}

export async function removeFromCart(cart_id: string): Promise<void> {
  const { error } = await supabaseAdmin
    .from('cart')
    .delete()
    .eq('id', cart_id);

  if (error) throw new Error(error.message);
}

export async function clearCart(session_id: string): Promise<void> {
  const { error } = await supabaseAdmin
    .from('cart')
    .delete()
    .eq('session_id', session_id);

  if (error) throw new Error(error.message);
}

export async function getCartItemCount(session_id: string): Promise<number> {
  const { data, error } = await supabaseAdmin
    .from('cart')
    .select('quantity')
    .eq('session_id', session_id);

  if (error) throw new Error(error.message);
  return data.reduce((total, item) => total + item.quantity, 0);
}
