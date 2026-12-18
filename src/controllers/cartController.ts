import { Request, Response } from 'express';
import * as cartService from '../services/cartService';
import * as variantService from '../services/variantService';

export async function getCart(req: Request, res: Response): Promise<void> {
  try {
    const { session_id } = req.params as { session_id: string };
    if (!session_id?.trim()) {
      res.status(400).json({ success: false, error: 'session_id is required' });
      return;
    }
    const items = await cartService.getCart(session_id);
    res.json({ success: true, data: items });
  } catch {
    res.status(500).json({ success: false, error: 'Failed to fetch cart' });
  }
}

export async function addToCart(req: Request, res: Response): Promise<void> {
  try {
    const body = req.body as {
      session_id?: string;
      product_id?: string;
      variant_id?: string;
      quantity?: number | string;
    };

    if (!body.session_id?.trim() || !body.product_id?.trim() || !body.variant_id?.trim()) {
      res.status(400).json({ success: false, error: 'session_id, product_id, and variant_id are required' });
      return;
    }

    const quantity = Number(body.quantity ?? 1);
    if (isNaN(quantity) || quantity < 1 || !Number.isInteger(quantity)) {
      res.status(400).json({ success: false, error: 'quantity must be a positive integer' });
      return;
    }

    // Validate stock availability
    const isAvailable = await variantService.checkVariantAvailability(body.variant_id, quantity);
    if (!isAvailable) {
      res.status(400).json({ success: false, error: 'Selected variant is out of stock or unavailable' });
      return;
    }

    const item = await cartService.addToCart({
      session_id: body.session_id.trim(),
      product_id: body.product_id.trim(),
      variant_id: body.variant_id.trim(),
      quantity,
    });

    res.status(201).json({ success: true, data: item });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to add to cart';
    res.status(500).json({ success: false, error: message });
  }
}

export async function updateCartItem(req: Request, res: Response): Promise<void> {
  try {
    const { cart_id } = req.params as { cart_id: string };
    const { quantity } = req.body as { quantity?: number | string };

    const qty = Number(quantity);
    if (isNaN(qty) || qty < 1 || !Number.isInteger(qty)) {
      res.status(400).json({ success: false, error: 'quantity must be a positive integer' });
      return;
    }

    const item = await cartService.updateCartQuantity(cart_id, { quantity: qty });
    res.json({ success: true, data: item });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update cart item';
    res.status(500).json({ success: false, error: message });
  }
}

export async function removeFromCart(req: Request, res: Response): Promise<void> {
  try {
    const { cart_id } = req.params as { cart_id: string };
    await cartService.removeFromCart(cart_id);
    res.status(204).send();
  } catch {
    res.status(500).json({ success: false, error: 'Failed to remove cart item' });
  }
}

export async function clearCart(req: Request, res: Response): Promise<void> {
  try {
    const { session_id } = req.params as { session_id: string };
    await cartService.clearCart(session_id);
    res.status(204).send();
  } catch {
    res.status(500).json({ success: false, error: 'Failed to clear cart' });
  }
}
