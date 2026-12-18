import { supabaseAdmin } from '../config/supabase';
import type { Order, OrderItem, OrderStatus, OrderWithItems, CreateOrderDTO } from '../types';
import * as variantService from './variantService';
import * as productService from './productService';

export async function createOrder(input: CreateOrderDTO): Promise<OrderWithItems> {
  // Validate all items and calculate total
  let totalPrice = 0;
  const orderItemsData: Array<{
    product_id: string;
    variant_id: string;
    product_name: string;
    selected_size: string;
    selected_color: string;
    sku: string | null;
    unit_price: number;
    quantity: number;
    subtotal: number;
  }> = [];

  for (const item of input.items) {
    // Fetch product details
    const product = await productService.getProductById(item.product_id);
    if (!product || !product.is_available) {
      throw new Error(`Product ${item.product_id} is not available`);
    }

    // Fetch variant details
    const variant = await variantService.getVariantById(item.variant_id);
    if (!variant || !variant.is_available) {
      throw new Error(`Selected variant is not available`);
    }

    // Check stock availability
    const hasStock = await variantService.checkVariantAvailability(
      item.variant_id,
      item.quantity
    );
    if (!hasStock) {
      throw new Error(`Insufficient stock for ${product.name} (${variant.size}/${variant.color})`);
    }

    // Reserve stock
    const reserved = await variantService.reserveStock(item.variant_id, item.quantity);
    if (!reserved) {
      throw new Error(`Failed to reserve stock for ${product.name}`);
    }

    const unitPrice = product.price;
    const subtotal = unitPrice * item.quantity;
    totalPrice += subtotal;

    orderItemsData.push({
      product_id: product.id,
      variant_id: variant.id,
      product_name: product.name,
      selected_size: variant.size,
      selected_color: variant.color,
      sku: variant.sku,
      unit_price: unitPrice,
      quantity: item.quantity,
      subtotal,
    });
  }

  // Create the order
  const { data: order, error: orderError } = await supabaseAdmin
    .from('orders')
    .insert({
      customer_name: input.customer_name,
      customer_phone: input.customer_phone,
      customer_email: input.customer_email || null,
      delivery_address: input.delivery_address,
      city: input.city,
      notes: input.notes || null,
      payment_method: input.payment_method || 'cod',
      status: 'pending',
      total_price: totalPrice,
    })
    .select()
    .single();

  if (orderError || !order) {
    // Restore stock if order creation failed
    for (const itemData of orderItemsData) {
      await variantService.restoreStock(itemData.variant_id, itemData.quantity).catch(() => { });
    }
    throw new Error(orderError?.message ?? 'Failed to create order');
  }

  // Create order items
  const orderItemsToInsert = orderItemsData.map(item => ({
    ...item,
    order_id: order.id,
  }));

  const { data: orderItems, error: itemsError } = await supabaseAdmin
    .from('order_items')
    .insert(orderItemsToInsert)
    .select();

  if (itemsError || !orderItems) {
    throw new Error(itemsError?.message ?? 'Failed to create order items');
  }

  return {
    ...(order as Order),
    order_items: orderItems as OrderItem[],
  };
}

export async function getAllOrders(filters: {
  status?: OrderStatus;
  search?: string;
  page?: number;
  pageSize?: number;
} = {}): Promise<{ orders: OrderWithItems[]; total: number }> {
  const page = filters.page ?? 1;
  const pageSize = filters.pageSize ?? 20;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabaseAdmin
    .from('orders')
    .select('*, order_items(*)', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, to);

  if (filters.status) {
    query = query.eq('status', filters.status);
  }

  if (filters.search) {
    query = query.or(
      `customer_name.ilike.%${filters.search}%,customer_phone.ilike.%${filters.search}%,order_number.ilike.%${filters.search}%`
    );
  }

  const { data, error, count } = await query;

  if (error) throw new Error(error.message);

  return {
    orders: data as OrderWithItems[],
    total: count ?? 0,
  };
}

export async function getOrderById(id: string): Promise<OrderWithItems | null> {
  const { data, error } = await supabaseAdmin
    .from('orders')
    .select('*, order_items(*)')
    .eq('id', id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw new Error(error.message);
  }
  return data as OrderWithItems;
}

export async function getOrderByNumber(order_number: string): Promise<OrderWithItems | null> {
  const { data, error } = await supabaseAdmin
    .from('orders')
    .select('*, order_items(*)')
    .eq('order_number', order_number)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw new Error(error.message);
  }
  return data as OrderWithItems;
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus
): Promise<Order> {
  // If order is being cancelled, restore stock
  if (status === 'cancelled') {
    const order = await getOrderById(id);
    if (order) {
      for (const item of order.order_items) {
        if (item.variant_id) {
          await variantService.restoreStock(item.variant_id, item.quantity).catch(() => { });
        }
      }
    }
  }

  const { data, error } = await supabaseAdmin
    .from('orders')
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as Order;
}

export async function getOrderStats(): Promise<{
  total: number;
  pending: number;
  confirmed: number;
  processing: number;
  shipped: number;
  delivered: number;
  cancelled: number;
}> {
  const { data, error } = await supabaseAdmin
    .from('orders')
    .select('status');

  if (error) throw new Error(error.message);

  const stats = {
    total: data.length,
    pending: 0,
    confirmed: 0,
    processing: 0,
    shipped: 0,
    delivered: 0,
    cancelled: 0,
  };

  for (const row of data) {
    const s = row.status as OrderStatus;
    if (s in stats) {
      (stats as Record<string, number>)[s]++;
    }
  }

  return stats;
}

export async function getDashboardStats(): Promise<{
  totalProducts: number;
  totalOrders: number;
  pendingOrders: number;
  deliveredOrders: number;
  totalSales: number;
  lowStockProducts: number;
}> {
  // Get products count
  const { count: productsCount } = await supabaseAdmin
    .from('products')
    .select('*', { count: 'exact', head: true });

  // Get orders stats
  const { data: ordersData } = await supabaseAdmin
    .from('orders')
    .select('status, total_price');

  const totalOrders = ordersData?.length || 0;
  const pendingOrders = ordersData?.filter(o => o.status === 'pending').length || 0;
  const deliveredOrders = ordersData?.filter(o => o.status === 'delivered').length || 0;
  const totalSales = ordersData
    ?.filter(o => o.status === 'delivered')
    .reduce((sum, o) => sum + Number(o.total_price), 0) || 0;

  // Get low stock products (stock < 5)
  const { data: variantsData } = await supabaseAdmin
    .from('product_variants')
    .select('product_id')
    .lt('stock_quantity', 5)
    .gt('stock_quantity', 0);

  const lowStockProducts = new Set(variantsData?.map(v => v.product_id)).size;

  return {
    totalProducts: productsCount || 0,
    totalOrders,
    pendingOrders,
    deliveredOrders,
    totalSales,
    lowStockProducts,
  };
}

