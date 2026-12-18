import { Router } from 'express';
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} from '../controllers/cartController';

const router = Router();

// All cart routes are public (session-based, no auth needed)
router.get('/:session_id', getCart);
router.post('/', addToCart);
router.put('/:cart_id', updateCartItem);
router.delete('/item/:cart_id', removeFromCart);
router.delete('/clear/:session_id', clearCart);

export default router;
